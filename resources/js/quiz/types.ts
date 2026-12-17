export type AuthSession = {
    username: string;
    loggedInAt: number;
};

export type QuizDifficulty = '' | 'easy' | 'medium' | 'hard';

export type QuizQuestionType = '' | 'multiple' | 'boolean';

export type DurationPreset = 120 | 300 | 600 | 900 | 'per_question_30';

export type QuizConfig = {
    amount: number;
    category: string;
    difficulty: QuizDifficulty;
    type: QuizQuestionType;
    durationSeconds: number;
    durationPreset?: DurationPreset;
};

export type QuizCategory = {
    id: number;
    name: string;
};

export type QuizQuestion = {
    id: string;
    category: string;
    difficulty: string;
    type: 'multiple' | 'boolean';
    question: string;
    correctAnswer: string;
    options: string[];
};

export type QuizSessionStatus = 'in_progress' | 'finished';

export type QuizFinishReason = null | 'completed' | 'timeout';

export type QuizSession = {
    version: 1;
    status: QuizSessionStatus;
    finishReason: QuizFinishReason;
    config: QuizConfig;
    questions: QuizQuestion[];
    currentIndex: number;
    answers: Record<string, string>;
    startedAt: number;
    endsAt: number;
    completedAt: number | null;
};

export type QuizStats = {
    totalQuestions: number;
    answeredCount: number;
    correctCount: number;
    wrongCount: number;
    unansweredCount: number;
    accuracyPercent: number;
    elapsedSeconds: number;
};

export type AppScreen = 'login' | 'setup' | 'quiz' | 'result';
