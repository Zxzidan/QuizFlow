import type { DurationPreset, QuizSession, QuizStats } from '../types';

export function sanitizeText(text: string): string {
    return text.replace(/\u00ad/g, '').trim();
}

export function decodeUrl3986(value: string): string {
    try {
        return sanitizeText(decodeURIComponent(value));
    } catch {
        return sanitizeText(value);
    }
}

export function shuffleArray<T>(items: readonly T[]): T[] {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = result[i];
        result[i] = result[j];
        result[j] = temp;
    }

    return result;
}

export function getRemainingSeconds(
    endsAt: number,
    now: number = Date.now(),
): number {
    return Math.max(0, Math.ceil((endsAt - now) / 1000));
}

export function formatTimeMMSS(totalSeconds: number): string {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const minutes = Math.floor(clamped / 60);
    const seconds = clamped % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatDurationLabel(totalSeconds: number): string {
    const clamped = Math.max(0, Math.round(totalSeconds));
    const minutes = Math.floor(clamped / 60);
    const seconds = clamped % 60;

    if (minutes > 0 && seconds > 0) {
        return `${minutes} menit ${seconds} detik`;
    }

    if (minutes > 0) {
        return `${minutes} menit`;
    }

    return `${seconds} detik`;
}

export function resolveDurationSeconds(
    preset: DurationPreset,
    amount: number,
): number {
    if (preset === 'per_question_30') {
        return amount * 30;
    }

    return preset;
}

export function calculateQuizStats(session: QuizSession): QuizStats {
    const totalQuestions = session.questions.length;
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;

    session.questions.forEach((question, index) => {
        const userAnswer = session.answers[String(index)];

        if (typeof userAnswer === 'string' && userAnswer.length > 0) {
            answeredCount += 1;

            if (userAnswer === question.correctAnswer) {
                correctCount += 1;
            } else {
                wrongCount += 1;
            }
        }
    });

    const unansweredCount = Math.max(0, totalQuestions - answeredCount);
    const accuracyPercent =
        totalQuestions > 0
            ? Math.round((correctCount / totalQuestions) * 100)
            : 0;

    const endTimestamp = session.completedAt ?? session.endsAt;
    const rawElapsed = Math.max(
        0,
        Math.round((endTimestamp - session.startedAt) / 1000),
    );
    const elapsedSeconds = Math.min(session.config.durationSeconds, rawElapsed);

    return {
        totalQuestions,
        answeredCount,
        correctCount,
        wrongCount,
        unansweredCount,
        accuracyPercent,
        elapsedSeconds,
    };
}

export function getDifficultyLabel(difficulty: string): string {
    switch (difficulty) {
        case 'easy':
            return 'Mudah';
        case 'medium':
            return 'Sedang';
        case 'hard':
            return 'Sulit';
        default:
            return difficulty.length > 0
                ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
                : 'Umum';
    }
}

export function getOptionKeyLabel(
    option: string,
    index: number,
    type: 'multiple' | 'boolean',
): string {
    if (type === 'boolean') {
        if (option.toLowerCase() === 'true') {
            return 'T';
        }

        if (option.toLowerCase() === 'false') {
            return 'F';
        }
    }

    return ['A', 'B', 'C', 'D'][index] ?? String(index + 1);
}
