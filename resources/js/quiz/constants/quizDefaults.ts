import type {
    DurationPreset,
    QuizCategory,
    QuizDifficulty,
    QuizQuestionType,
} from '../types';

export const AUTH_STORAGE_KEY = 'quizdot_auth_v1';
export const SESSION_STORAGE_KEY = 'quizdot_session_v1';
export const CATEGORIES_CACHE_KEY = 'quizdot_categories_v1';
export const SESSION_SCHEMA_VERSION = 1 as const;
export const CATEGORIES_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export const DUMMY_ACCOUNT = {
    name: 'Peserta Demo',
    email: 'peserta@quizdot.id',
    password: 'quizdot123',
} as const;

export const QUESTION_AMOUNT_OPTIONS = [5, 10, 15, 20] as const;

export const DIFFICULTY_OPTIONS: ReadonlyArray<{
    value: QuizDifficulty;
    label: string;
}> = [
    { value: '', label: 'Semua' },
    { value: 'easy', label: 'Mudah' },
    { value: 'medium', label: 'Sedang' },
    { value: 'hard', label: 'Sulit' },
];

export const TYPE_OPTIONS: ReadonlyArray<{
    value: QuizQuestionType;
    label: string;
}> = [
    { value: 'multiple', label: 'Pilihan Ganda' },
    { value: 'boolean', label: 'Benar / Salah' },
    { value: '', label: 'Campuran' },
];

export const DURATION_OPTIONS: ReadonlyArray<{
    value: DurationPreset;
    label: string;
}> = [
    { value: 120, label: '2 Menit' },
    { value: 300, label: '5 Menit' },
    { value: 600, label: '10 Menit' },
    { value: 900, label: '15 Menit' },
    { value: 'per_question_30', label: '30 Detik / Soal' },
];

export const FALLBACK_CATEGORIES: QuizCategory[] = [
    { id: 9, name: 'General Knowledge' },
    { id: 10, name: 'Entertainment: Books' },
    { id: 11, name: 'Entertainment: Film' },
    { id: 12, name: 'Entertainment: Music' },
    { id: 17, name: 'Science & Nature' },
    { id: 18, name: 'Science: Computers' },
    { id: 19, name: 'Science: Mathematics' },
    { id: 20, name: 'Mythology' },
    { id: 21, name: 'Sports' },
    { id: 22, name: 'Geography' },
    { id: 23, name: 'History' },
    { id: 25, name: 'Art' },
    { id: 27, name: 'Animals' },
    { id: 28, name: 'Vehicles' },
];

export type QuizFormValues = {
    amount: number;
    category: string;
    difficulty: QuizDifficulty;
    type: QuizQuestionType;
    durationPreset: DurationPreset;
};

export const DEFAULT_QUIZ_FORM: QuizFormValues = {
    amount: 10,
    category: '',
    difficulty: '',
    type: 'multiple',
    durationPreset: 300,
};
