import {
    AUTH_STORAGE_KEY,
    CATEGORIES_CACHE_KEY,
    CATEGORIES_CACHE_TTL_MS,
    SESSION_SCHEMA_VERSION,
    SESSION_STORAGE_KEY,
} from '../constants/quizDefaults';
import type { AuthSession, QuizCategory, QuizSession } from '../types';

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStorage(): Storage | null {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        return window.localStorage;
    } catch {
        return null;
    }
}

function safeRemoveItem(key: string): void {
    const storage = getStorage();

    if (!storage) {
        return;
    }

    try {
        storage.removeItem(key);
    } catch {
        // Ignore storage errors (private mode / quota restrictions)
    }
}

export function readAuthSession(): AuthSession | null {
    const storage = getStorage();

    if (!storage) {
        return null;
    }

    try {
        const raw = storage.getItem(AUTH_STORAGE_KEY);

        if (!raw) {
            return null;
        }

        const parsed: unknown = JSON.parse(raw);

        if (
            !isPlainObject(parsed) ||
            typeof parsed.username !== 'string' ||
            parsed.username.trim().length < 3 ||
            typeof parsed.loggedInAt !== 'number' ||
            !Number.isFinite(parsed.loggedInAt)
        ) {
            safeRemoveItem(AUTH_STORAGE_KEY);
            return null;
        }

        return {
            username: parsed.username.trim(),
            loggedInAt: parsed.loggedInAt,
        };
    } catch {
        safeRemoveItem(AUTH_STORAGE_KEY);
        return null;
    }
}

export function saveAuthSession(auth: AuthSession): boolean {
    const storage = getStorage();

    if (!storage) {
        return false;
    }

    try {
        storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
        return true;
    } catch {
        return false;
    }
}

export function clearAuthSession(): void {
    safeRemoveItem(AUTH_STORAGE_KEY);
}

function isValidQuizSession(value: unknown): value is QuizSession {
    if (!isPlainObject(value)) {
        return false;
    }

    if (value.version !== SESSION_SCHEMA_VERSION) {
        return false;
    }

    if (value.status !== 'in_progress' && value.status !== 'finished') {
        return false;
    }

    if (
        value.finishReason !== null &&
        value.finishReason !== 'completed' &&
        value.finishReason !== 'timeout'
    ) {
        return false;
    }

    if (
        !isPlainObject(value.config) ||
        typeof value.config.amount !== 'number' ||
        typeof value.config.durationSeconds !== 'number'
    ) {
        return false;
    }

    if (!Array.isArray(value.questions) || value.questions.length === 0) {
        return false;
    }

    const questionsValid = value.questions.every((item) => {
        if (!isPlainObject(item)) {
            return false;
        }

        return (
            typeof item.id === 'string' &&
            typeof item.category === 'string' &&
            typeof item.difficulty === 'string' &&
            (item.type === 'multiple' || item.type === 'boolean') &&
            typeof item.question === 'string' &&
            item.question.length > 0 &&
            typeof item.correctAnswer === 'string' &&
            item.correctAnswer.length > 0 &&
            Array.isArray(item.options) &&
            item.options.length > 0 &&
            item.options.every(
                (opt) => typeof opt === 'string' && opt.length > 0,
            )
        );
    });

    if (!questionsValid) {
        return false;
    }

    if (
        typeof value.currentIndex !== 'number' ||
        !Number.isInteger(value.currentIndex) ||
        value.currentIndex < 0 ||
        value.currentIndex >= value.questions.length
    ) {
        return false;
    }

    if (!isPlainObject(value.answers)) {
        return false;
    }

    const answersValid = Object.values(value.answers).every(
        (ans) => typeof ans === 'string',
    );

    if (!answersValid) {
        return false;
    }

    if (
        typeof value.startedAt !== 'number' ||
        !Number.isFinite(value.startedAt) ||
        typeof value.endsAt !== 'number' ||
        !Number.isFinite(value.endsAt)
    ) {
        return false;
    }

    if (
        value.completedAt !== null &&
        (typeof value.completedAt !== 'number' ||
            !Number.isFinite(value.completedAt))
    ) {
        return false;
    }

    return true;
}

export function readQuizSession(): QuizSession | null {
    const storage = getStorage();

    if (!storage) {
        return null;
    }

    try {
        const raw = storage.getItem(SESSION_STORAGE_KEY);

        if (!raw) {
            return null;
        }

        const parsed: unknown = JSON.parse(raw);

        if (!isValidQuizSession(parsed)) {
            safeRemoveItem(SESSION_STORAGE_KEY);
            return null;
        }

        return parsed;
    } catch {
        safeRemoveItem(SESSION_STORAGE_KEY);
        return null;
    }
}

export function saveQuizSession(session: QuizSession): boolean {
    const storage = getStorage();

    if (!storage) {
        return false;
    }

    try {
        storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
        return true;
    } catch {
        return false;
    }
}

export function clearQuizSession(): void {
    safeRemoveItem(SESSION_STORAGE_KEY);
}

export function readCachedCategories(): QuizCategory[] | null {
    const storage = getStorage();

    if (!storage) {
        return null;
    }

    try {
        const raw = storage.getItem(CATEGORIES_CACHE_KEY);

        if (!raw) {
            return null;
        }

        const parsed: unknown = JSON.parse(raw);

        if (
            !isPlainObject(parsed) ||
            typeof parsed.cachedAt !== 'number' ||
            Date.now() - parsed.cachedAt > CATEGORIES_CACHE_TTL_MS ||
            !Array.isArray(parsed.categories)
        ) {
            safeRemoveItem(CATEGORIES_CACHE_KEY);
            return null;
        }

        const valid = parsed.categories.every(
            (cat) =>
                isPlainObject(cat) &&
                typeof cat.id === 'number' &&
                typeof cat.name === 'string',
        );

        if (!valid) {
            safeRemoveItem(CATEGORIES_CACHE_KEY);
            return null;
        }

        return parsed.categories as QuizCategory[];
    } catch {
        safeRemoveItem(CATEGORIES_CACHE_KEY);
        return null;
    }
}

export function saveCachedCategories(categories: QuizCategory[]): void {
    const storage = getStorage();

    if (!storage) {
        return;
    }

    try {
        storage.setItem(
            CATEGORIES_CACHE_KEY,
            JSON.stringify({
                cachedAt: Date.now(),
                categories,
            }),
        );
    } catch {
        // Ignore storage errors
    }
}
