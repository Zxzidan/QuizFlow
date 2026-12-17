import { useState } from 'react';
import {
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    Clock,
    RotateCcw,
} from 'lucide-react';
import type { QuizSession } from '../types';
import { calculateQuizStats, formatDurationLabel } from '../utils/quizHelpers';
import { Header } from './Header';

type ResultViewProps = {
    username: string;
    session: QuizSession;
    onPlayAgain: () => void;
    onLogoutClick: () => void;
};

export function ResultView({
    username,
    session,
    onPlayAgain,
    onLogoutClick,
}: ResultViewProps) {
    const [showReview, setShowReview] = useState(false);
    const stats = calculateQuizStats(session);
    const isTimeout = session.finishReason === 'timeout';

    const correctWidth =
        stats.totalQuestions > 0
            ? (stats.correctCount / stats.totalQuestions) * 100
            : 0;
    const wrongWidth =
        stats.totalQuestions > 0
            ? (stats.wrongCount / stats.totalQuestions) * 100
            : 0;
    const unansweredWidth = Math.max(0, 100 - correctWidth - wrongWidth);

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Header username={username} onLogoutClick={onLogoutClick} />

            <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
                <section className="quiz-enter rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A]">
                            {isTimeout ? (
                                <>
                                    <Clock
                                        aria-hidden="true"
                                        className="size-4 text-[#D97706]"
                                        strokeWidth={1.5}
                                    />
                                    <span>Waktu Habis</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="size-4 text-[#059669]"
                                        strokeWidth={1.5}
                                    />
                                    <span>Kuis Selesai</span>
                                </>
                            )}
                        </div>

                        <div className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                            {username} ·{' '}
                            {formatDurationLabel(stats.elapsedSeconds)}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-2">
                        <span className="text-sm font-medium text-[#475569]">
                            Akurasi skor
                        </span>
                        <div className="flex flex-wrap items-baseline gap-3">
                            <span className="font-mono text-4xl leading-none font-semibold text-[#0F172A] tabular-nums sm:text-5xl">
                                {stats.accuracyPercent}%
                            </span>
                            <span className="text-sm text-[#475569] tabular-nums">
                                {stats.correctCount} dari {stats.totalQuestions}{' '}
                                soal terjawab benar
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                        <div
                            aria-hidden="true"
                            className="flex h-3 w-full overflow-hidden rounded-md bg-[#E2E8F0]"
                        >
                            {correctWidth > 0 && (
                                <div
                                    className="h-full bg-[#16A34A]"
                                    style={{ width: `${correctWidth}%` }}
                                />
                            )}
                            {wrongWidth > 0 && (
                                <div
                                    className="h-full bg-[#DC2626]"
                                    style={{ width: `${wrongWidth}%` }}
                                />
                            )}
                            {unansweredWidth > 0 && (
                                <div
                                    className="h-full bg-[#CBD5E1]"
                                    style={{ width: `${unansweredWidth}%` }}
                                />
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#475569]">
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-xs bg-[#16A34A]" />
                                <span className="tabular-nums">
                                    Benar ({stats.correctCount})
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-xs bg-[#DC2626]" />
                                <span className="tabular-nums">
                                    Salah ({stats.wrongCount})
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2.5 rounded-xs bg-[#CBD5E1]" />
                                <span className="tabular-nums">
                                    Tidak dijawab ({stats.unansweredCount})
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 sm:flex-row">
                        <button
                            type="button"
                            onClick={onPlayAgain}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                        >
                            <RotateCcw
                                aria-hidden="true"
                                className="size-4"
                                strokeWidth={1.5}
                            />
                            <span>Main Lagi</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowReview((prev) => !prev)}
                            aria-expanded={showReview}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] active:scale-[0.98]"
                        >
                            <span>
                                {showReview
                                    ? 'Tutup Pembahasan'
                                    : 'Lihat Pembahasan'}
                            </span>
                            {showReview ? (
                                <ChevronUp
                                    aria-hidden="true"
                                    className="size-4 text-[#64748B]"
                                    strokeWidth={1.5}
                                />
                            ) : (
                                <ChevronDown
                                    aria-hidden="true"
                                    className="size-4 text-[#64748B]"
                                    strokeWidth={1.5}
                                />
                            )}
                        </button>
                    </div>
                </section>

                <section
                    aria-label="Statistik hasil kuis"
                    className="grid grid-cols-2 gap-4 md:grid-cols-4"
                >
                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div className="text-xs font-medium text-[#64748B]">
                            Dijawab
                        </div>
                        <div className="mt-2 font-mono text-2xl leading-none font-semibold text-[#0F172A] tabular-nums">
                            {stats.answeredCount} / {stats.totalQuestions}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div className="text-xs font-medium text-[#64748B]">
                            Benar
                        </div>
                        <div className="mt-2 font-mono text-2xl leading-none font-semibold text-[#059669] tabular-nums">
                            {stats.correctCount}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div className="text-xs font-medium text-[#64748B]">
                            Salah
                        </div>
                        <div className="mt-2 font-mono text-2xl leading-none font-semibold text-[#DC2626] tabular-nums">
                            {stats.wrongCount}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div className="text-xs font-medium text-[#64748B]">
                            Tidak dijawab
                        </div>
                        <div className="mt-2 font-mono text-2xl leading-none font-semibold text-[#64748B] tabular-nums">
                            {stats.unansweredCount}
                        </div>
                    </div>
                </section>

                {showReview && (
                    <section
                        aria-label="Pembahasan soal"
                        className="flex flex-col gap-3"
                    >
                        <h2 className="text-lg font-semibold text-[#0F172A]">
                            Pembahasan soal
                        </h2>

                        {session.questions.map((question, index) => {
                            const userAnswer = session.answers[String(index)];
                            const hasAnswered =
                                typeof userAnswer === 'string' &&
                                userAnswer.length > 0;
                            const isCorrect =
                                hasAnswered &&
                                userAnswer === question.correctAnswer;

                            let statusLabel = 'Tidak dijawab';
                            let statusClasses =
                                'border-[#E2E8F0] bg-[#F1F5F9] text-[#475569]';

                            if (isCorrect) {
                                statusLabel = 'Benar';
                                statusClasses =
                                    'border-[#16A34A]/30 bg-[#DCFCE7] text-[#166534]';
                            } else if (hasAnswered) {
                                statusLabel = 'Salah';
                                statusClasses =
                                    'border-[#DC2626]/30 bg-[#FEE2E2] text-[#B91C1C]';
                            }

                            return (
                                <article
                                    key={question.id}
                                    className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                                                Soal{' '}
                                                {String(index + 1).padStart(
                                                    2,
                                                    '0',
                                                )}
                                            </span>
                                            <span className="text-xs text-[#CBD5E1]">
                                                /
                                            </span>
                                            <span className="text-xs font-medium text-[#64748B]">
                                                {question.category}
                                            </span>
                                        </div>

                                        <span
                                            className={`rounded-md border px-2 py-0.5 text-xs font-medium ${statusClasses}`}
                                        >
                                            {statusLabel}
                                        </span>
                                    </div>

                                    <p className="mt-3 text-[15px] leading-6 font-medium break-words text-[#0F172A]">
                                        {question.question}
                                    </p>

                                    <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                                        <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                                            <div className="text-xs font-medium text-[#64748B]">
                                                Jawaban Anda
                                            </div>
                                            <div
                                                className={`mt-1 font-medium break-words ${
                                                    isCorrect
                                                        ? 'text-[#059669]'
                                                        : hasAnswered
                                                          ? 'text-[#DC2626]'
                                                          : 'text-[#64748B]'
                                                }`}
                                            >
                                                {hasAnswered
                                                    ? userAnswer
                                                    : 'Belum dijawab'}
                                            </div>
                                        </div>

                                        <div className="rounded-[10px] border border-[#16A34A]/25 bg-[#DCFCE7]/50 px-3.5 py-2.5">
                                            <div className="text-xs font-medium text-[#15803D]">
                                                Jawaban benar
                                            </div>
                                            <div className="mt-1 font-medium break-words text-[#166534]">
                                                {question.correctAnswer}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}
            </main>
        </div>
    );
}
