import { FALLBACK_CATEGORIES } from '../constants/quizDefaults';
import type { QuizCategory, QuizConfig, QuizQuestion } from '../types';
import { decodeUrl3986, shuffleArray } from '../utils/quizHelpers';
import { readCachedCategories, saveCachedCategories } from '../utils/storage';

export type OpenTdbErrorCode =
    | 'no_results'
    | 'invalid_parameter'
    | 'rate_limit'
    | 'network'
    | 'unknown';

export class OpenTdbError extends Error {
    public readonly code: OpenTdbErrorCode;
    public readonly retryAfterSeconds?: number;

    public constructor(
        code: OpenTdbErrorCode,
        message: string,
        retryAfterSeconds?: number,
    ) {
        super(message);
        this.name = 'OpenTdbError';
        this.code = code;
        this.retryAfterSeconds = retryAfterSeconds;
    }
}

type RawCategoryResponse = {
    trivia_categories?: Array<{
        id: number;
        name: string;
    }>;
};

type RawQuizResult = {
    type: string;
    difficulty: string;
    category: string;
    question: string;
    correct_answer: string;
    incorrect_answers: string[];
};

type RawQuizResponse = {
    response_code: number;
    results?: RawQuizResult[];
};

let pendingCategoriesPromise: Promise<QuizCategory[]> | null = null;

export async function fetchCategories(): Promise<QuizCategory[]> {
    const cached = readCachedCategories();

    if (cached && cached.length > 0) {
        return cached;
    }

    if (pendingCategoriesPromise) {
        return pendingCategoriesPromise;
    }

    pendingCategoriesPromise = (async () => {
        try {
            const response = await fetch(
                'https://opentdb.com/api_category.php',
                {
                    method: 'GET',
                    signal: AbortSignal.timeout(8000),
                },
            );

            if (!response.ok) {
                return FALLBACK_CATEGORIES;
            }

            const data = (await response.json()) as RawCategoryResponse;

            if (
                !Array.isArray(data.trivia_categories) ||
                data.trivia_categories.length === 0
            ) {
                return FALLBACK_CATEGORIES;
            }

            const sorted = [...data.trivia_categories].sort((a, b) =>
                a.name.localeCompare(b.name),
            );

            saveCachedCategories(sorted);
            return sorted;
        } catch {
            return FALLBACK_CATEGORIES;
        } finally {
            pendingCategoriesPromise = null;
        }
    })();

    return pendingCategoriesPromise;
}

export async function fetchQuizQuestions(
    config: QuizConfig,
): Promise<QuizQuestion[]> {
    const params = new URLSearchParams({
        amount: String(config.amount),
        encode: 'url3986',
    });

    if (config.category) {
        params.set('category', config.category);
    }

    if (config.difficulty) {
        params.set('difficulty', config.difficulty);
    }

    if (config.type) {
        params.set('type', config.type);
    }

    let response: Response;

    try {
        response = await fetch(
            `https://opentdb.com/api.php?${params.toString()}`,
            {
                method: 'GET',
                signal: AbortSignal.timeout(12000),
            },
        );
    } catch {
        throw new OpenTdbError(
            'network',
            'Gagal terhubung ke Open Trivia DB. Periksa koneksi internet Anda lalu coba lagi',
        );
    }

    if (response.status === 429) {
        throw new OpenTdbError(
            'rate_limit',
            'Terlalu banyak permintaan ke Open Trivia DB. Tunggu 5 detik sebelum mencoba lagi',
            5,
        );
    }

    if (!response.ok) {
        throw new OpenTdbError(
            'unknown',
            `Server Open Trivia DB mengembalikan status ${response.status}. Coba beberapa saat lagi`,
        );
    }

    let data: RawQuizResponse;

    try {
        data = (await response.json()) as RawQuizResponse;
    } catch {
        throw new OpenTdbError(
            'unknown',
            'Respons Open Trivia DB tidak dapat dibaca. Coba beberapa saat lagi',
        );
    }

    switch (data.response_code) {
        case 0:
            break;
        case 1:
            throw new OpenTdbError(
                'no_results',
                'Jumlah soal tidak mencukupi untuk filter yang dipilih. Kurangi jumlah soal atau ubah kategori dan tingkat kesulitan',
            );
        case 2:
            throw new OpenTdbError(
                'invalid_parameter',
                'Parameter kuis tidak valid. Periksa kembali konfigurasi soal Anda',
            );
        case 5:
            throw new OpenTdbError(
                'rate_limit',
                'Terlalu banyak permintaan ke Open Trivia DB. Tunggu 5 detik sebelum mencoba lagi',
                5,
            );
        default:
            throw new OpenTdbError(
                'unknown',
                'Gagal memuat soal dari Open Trivia DB. Silakan coba lagi',
            );
    }

    if (!Array.isArray(data.results) || data.results.length === 0) {
        throw new OpenTdbError(
            'no_results',
            'Tidak ada soal yang diterima untuk filter saat ini',
        );
    }

    return data.results.map((item, index) => {
        const type =
            decodeUrl3986(item.type) === 'boolean' ? 'boolean' : 'multiple';
        const correctAnswer = decodeUrl3986(item.correct_answer);
        const incorrectAnswers = item.incorrect_answers.map((ans) =>
            decodeUrl3986(ans),
        );

        const options =
            type === 'boolean'
                ? ['True', 'False']
                : shuffleArray([correctAnswer, ...incorrectAnswers]);

        return {
            id: `q_${index}_${Date.now()}`,
            category: decodeUrl3986(item.category),
            difficulty: decodeUrl3986(item.difficulty),
            type,
            question: decodeUrl3986(item.question),
            correctAnswer,
            options,
        };
    });
}
