import { Head, router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { logout } from '@/routes';
import { LoginView } from '@/quiz/components/LoginView';
import { LogoutConfirmDialog } from '@/quiz/components/LogoutConfirmDialog';
import { QuizView } from '@/quiz/components/QuizView';
import { ResultView } from '@/quiz/components/ResultView';
import { ResumeModal } from '@/quiz/components/ResumeModal';
import { SetupView } from '@/quiz/components/SetupView';
import { SESSION_SCHEMA_VERSION } from '@/quiz/constants/quizDefaults';
import { fetchQuizQuestions, OpenTdbError } from '@/quiz/services/opentdb';
import type {
    AppScreen,
    AuthSession,
    QuizConfig,
    QuizSession,
} from '@/quiz/types';
import { getRemainingSeconds } from '@/quiz/utils/quizHelpers';
import {
    clearAuthSession,
    clearQuizSession,
    readAuthSession,
    readQuizSession,
    saveAuthSession,
    saveQuizSession,
} from '@/quiz/utils/storage';

function resolveInitialQuizSession(): QuizSession | null {
    const saved = readQuizSession();

    if (!saved) {
        return null;
    }

    if (
        saved.status === 'in_progress' &&
        getRemainingSeconds(saved.endsAt) <= 0
    ) {
        const finalized: QuizSession = {
            ...saved,
            status: 'finished',
            finishReason: 'timeout',
            completedAt: saved.endsAt,
        };
        saveQuizSession(finalized);
        return finalized;
    }

    return saved;
}

export default function QuizDot() {
    const { auth: pageAuth } = usePage().props;
    const serverUser = pageAuth?.user ?? null;

    const [isHydrated, setIsHydrated] = useState(false);
    const [auth, setAuth] = useState<AuthSession | null>(null);
    const [session, setSession] = useState<QuizSession | null>(null);
    const [screen, setScreen] = useState<AppScreen>('login');
    const [remainingSeconds, setRemainingSeconds] = useState(0);

    const [showResumeModal, setShowResumeModal] = useState(false);
    const [showLogoutDialog, setShowLogoutDialog] = useState(false);

    const [isFetchingQuiz, setIsFetchingQuiz] = useState(false);
    const [fetchError, setFetchError] = useState<string | null>(null);
    const [cooldownSeconds, setCooldownSeconds] = useState(0);

    const isFetchingRef = useRef(false);
    const sessionRef = useRef<QuizSession | null>(null);
    const authRef = useRef<AuthSession | null>(null);

    useEffect(() => {
        sessionRef.current = session;
    }, [session]);

    useEffect(() => {
        authRef.current = auth;
    }, [auth]);

    useEffect(() => {
        const initialAuth: AuthSession | null = serverUser
            ? {
                  username: serverUser.name || serverUser.email,
                  loggedInAt: Date.now(),
              }
            : readAuthSession();

        if (serverUser && initialAuth) {
            saveAuthSession(initialAuth);
        }

        const initialSession = resolveInitialQuizSession();

        authRef.current = initialAuth;
        sessionRef.current = initialSession;

        setAuth(initialAuth);
        setSession(initialSession);

        if (!initialAuth) {
            setScreen('login');
        } else if (initialSession?.status === 'in_progress') {
            setRemainingSeconds(getRemainingSeconds(initialSession.endsAt));
            setScreen('setup');
            setShowResumeModal(true);
        } else if (initialSession?.status === 'finished') {
            setScreen('result');
        } else {
            setScreen('setup');
        }

        setIsHydrated(true);
    }, [serverUser]);

    useEffect(() => {
        if (session?.status !== 'in_progress') {
            return;
        }

        const syncRemaining = () => {
            const current = sessionRef.current;

            if (!current || current.status !== 'in_progress') {
                return;
            }

            const remaining = getRemainingSeconds(current.endsAt);
            setRemainingSeconds(remaining);

            if (remaining <= 0) {
                const timedOut: QuizSession = {
                    ...current,
                    status: 'finished',
                    finishReason: 'timeout',
                    completedAt: Date.now(),
                };

                sessionRef.current = timedOut;
                saveQuizSession(timedOut);
                setSession(timedOut);
                setShowResumeModal(false);
                setShowLogoutDialog(false);

                if (authRef.current) {
                    setScreen('result');
                }
            }
        };

        syncRemaining();

        const intervalId = window.setInterval(syncRemaining, 250);
        const handleVisibility = () => {
            syncRemaining();
        };

        document.addEventListener('visibilitychange', handleVisibility);
        window.addEventListener('focus', handleVisibility);

        return () => {
            window.clearInterval(intervalId);
            document.removeEventListener('visibilitychange', handleVisibility);
            window.removeEventListener('focus', handleVisibility);
        };
    }, [session?.status, session?.endsAt]);

    useEffect(() => {
        if (cooldownSeconds <= 0) {
            return;
        }

        const timerId = window.setTimeout(() => {
            setCooldownSeconds((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => window.clearTimeout(timerId);
    }, [cooldownSeconds]);

    const handleLogin = useCallback((username: string) => {
        const nextAuth: AuthSession = {
            username,
            loggedInAt: Date.now(),
        };

        saveAuthSession(nextAuth);
        authRef.current = nextAuth;
        setAuth(nextAuth);
        setFetchError(null);

        const saved = resolveInitialQuizSession();
        sessionRef.current = saved;
        setSession(saved);

        if (saved?.status === 'in_progress') {
            setRemainingSeconds(getRemainingSeconds(saved.endsAt));
            setScreen('setup');
            setShowResumeModal(true);
        } else if (saved?.status === 'finished') {
            setScreen('result');
        } else {
            setScreen('setup');
        }
    }, []);

    const performLogout = useCallback(() => {
        clearAuthSession();
        authRef.current = null;
        setAuth(null);
        setShowLogoutDialog(false);
        setShowResumeModal(false);
        setFetchError(null);

        if (serverUser) {
            router.post(logout.url());
            return;
        }

        setScreen('login');
    }, [serverUser]);

    const handleLogoutClick = useCallback(() => {
        if (screen === 'quiz' && sessionRef.current?.status === 'in_progress') {
            setShowLogoutDialog(true);
            return;
        }

        performLogout();
    }, [performLogout, screen]);

    const handleStartQuiz = useCallback(async (config: QuizConfig) => {
        if (isFetchingRef.current) {
            return;
        }

        isFetchingRef.current = true;
        setIsFetchingQuiz(true);
        setFetchError(null);

        try {
            const questions = await fetchQuizQuestions(config);
            const now = Date.now();
            const newSession: QuizSession = {
                version: SESSION_SCHEMA_VERSION,
                status: 'in_progress',
                finishReason: null,
                config,
                questions,
                currentIndex: 0,
                answers: {},
                startedAt: now,
                endsAt: now + config.durationSeconds * 1000,
                completedAt: null,
            };

            saveQuizSession(newSession);
            sessionRef.current = newSession;
            setSession(newSession);
            setRemainingSeconds(config.durationSeconds);
            setShowResumeModal(false);
            setScreen('quiz');
        } catch (error) {
            if (error instanceof OpenTdbError) {
                setFetchError(error.message);

                if (error.code === 'rate_limit') {
                    setCooldownSeconds(error.retryAfterSeconds ?? 5);
                }
            } else {
                setFetchError(
                    'Terjadi kesalahan saat memuat soal. Silakan coba lagi',
                );
            }
        } finally {
            isFetchingRef.current = false;
            setIsFetchingQuiz(false);
        }
    }, []);

    const handleResumeQuiz = useCallback(() => {
        const current = sessionRef.current;

        if (!current) {
            return;
        }

        const remaining = getRemainingSeconds(current.endsAt);

        if (remaining <= 0) {
            const timedOut: QuizSession = {
                ...current,
                status: 'finished',
                finishReason: 'timeout',
                completedAt: Date.now(),
            };
            saveQuizSession(timedOut);
            sessionRef.current = timedOut;
            setSession(timedOut);
            setShowResumeModal(false);
            setScreen('result');
            return;
        }

        setRemainingSeconds(remaining);
        setShowResumeModal(false);
        setScreen('quiz');
    }, []);

    const handleDiscardSavedSession = useCallback(() => {
        clearQuizSession();
        sessionRef.current = null;
        setSession(null);
        setRemainingSeconds(0);
        setShowResumeModal(false);
        setFetchError(null);
        setScreen('setup');
    }, []);

    const handleSelectAnswer = useCallback(
        (questionIndex: number, answer: string) => {
            const current = sessionRef.current;

            if (!current || current.status !== 'in_progress') {
                return;
            }

            const updated: QuizSession = {
                ...current,
                answers: {
                    ...current.answers,
                    [String(questionIndex)]: answer,
                },
            };

            sessionRef.current = updated;
            saveQuizSession(updated);
            setSession(updated);
        },
        [],
    );

    const handleAdvanceQuestion = useCallback((answeredIndex: number) => {
        const current = sessionRef.current;

        if (!current || current.status !== 'in_progress') {
            return;
        }

        if (getRemainingSeconds(current.endsAt) <= 0) {
            const timedOut: QuizSession = {
                ...current,
                status: 'finished',
                finishReason: 'timeout',
                completedAt: Date.now(),
            };
            sessionRef.current = timedOut;
            saveQuizSession(timedOut);
            setSession(timedOut);
            setScreen('result');
            return;
        }

        const nextIndex = answeredIndex + 1;

        if (nextIndex < current.questions.length) {
            const nextSession: QuizSession = {
                ...current,
                currentIndex: nextIndex,
            };
            sessionRef.current = nextSession;
            saveQuizSession(nextSession);
            setSession(nextSession);
            return;
        }

        const completedSession: QuizSession = {
            ...current,
            status: 'finished',
            finishReason: 'completed',
            completedAt: Date.now(),
        };
        sessionRef.current = completedSession;
        saveQuizSession(completedSession);
        setSession(completedSession);
        setScreen('result');
    }, []);

    const handlePlayAgain = useCallback(() => {
        clearQuizSession();
        sessionRef.current = null;
        setSession(null);
        setRemainingSeconds(0);
        setFetchError(null);
        setScreen('setup');
    }, []);

    return (
        <>
            <Head title="QuizDOT" />

            <div className="min-h-screen bg-[#F8FAFC] font-[var(--font-quiz)] text-[#0F172A] antialiased">
                {!isHydrated ? (
                    <div className="min-h-screen bg-[#F8FAFC]" />
                ) : screen === 'login' || !auth ? (
                    <LoginView onLogin={handleLogin} />
                ) : screen === 'quiz' &&
                  session &&
                  session.status === 'in_progress' ? (
                    <QuizView
                        username={auth.username}
                        session={session}
                        remainingSeconds={remainingSeconds}
                        isModalOpen={showLogoutDialog}
                        onSelectAnswer={handleSelectAnswer}
                        onAdvanceQuestion={handleAdvanceQuestion}
                        onLogoutClick={handleLogoutClick}
                    />
                ) : screen === 'result' && session ? (
                    <ResultView
                        username={auth.username}
                        session={session}
                        onPlayAgain={handlePlayAgain}
                        onLogoutClick={handleLogoutClick}
                    />
                ) : (
                    <SetupView
                        username={auth.username}
                        savedSession={session}
                        remainingSeconds={remainingSeconds}
                        isLoading={isFetchingQuiz}
                        errorMessage={fetchError}
                        cooldownSeconds={cooldownSeconds}
                        onStartQuiz={handleStartQuiz}
                        onResumeQuiz={handleResumeQuiz}
                        onDiscardSavedSession={handleDiscardSavedSession}
                        onLogoutClick={handleLogoutClick}
                    />
                )}

                {auth &&
                    session &&
                    session.status === 'in_progress' &&
                    remainingSeconds > 0 && (
                        <ResumeModal
                            open={showResumeModal}
                            session={session}
                            remainingSeconds={remainingSeconds}
                            onResume={handleResumeQuiz}
                            onStartNew={handleDiscardSavedSession}
                            onDismiss={() => setShowResumeModal(false)}
                        />
                    )}

                <LogoutConfirmDialog
                    open={showLogoutDialog}
                    onCancel={() => setShowLogoutDialog(false)}
                    onConfirm={performLogout}
                />
            </div>
        </>
    );
}
