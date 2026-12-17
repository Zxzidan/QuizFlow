import { useEffect, useState } from 'react';
import {
    AlertCircle,
    ArrowRight,
    Loader2,
    Play,
    RotateCcw,
} from 'lucide-react';
import {
    DEFAULT_QUIZ_FORM,
    DIFFICULTY_OPTIONS,
    DURATION_OPTIONS,
    FALLBACK_CATEGORIES,
    QUESTION_AMOUNT_OPTIONS,
    TYPE_OPTIONS,
    type QuizFormValues,
} from '../constants/quizDefaults';
import { fetchCategories } from '../services/opentdb';
import type { QuizCategory, QuizConfig, QuizSession } from '../types';
import {
    formatDurationLabel,
    resolveDurationSeconds,
} from '../utils/quizHelpers';
import { Header } from './Header';
import { TimerBadge } from './TimerBadge';

type SetupViewProps = {
    username: string;
    savedSession: QuizSession | null;
    remainingSeconds: number;
    isLoading: boolean;
    errorMessage: string | null;
    cooldownSeconds: number;
    onStartQuiz: (config: QuizConfig) => void;
    onResumeQuiz: () => void;
    onDiscardSavedSession: () => void;
    onLogoutClick: () => void;
};

export function SetupView({
    username,
    savedSession,
    remainingSeconds,
    isLoading,
    errorMessage,
    cooldownSeconds,
    onStartQuiz,
    onResumeQuiz,
    onDiscardSavedSession,
    onLogoutClick,
}: SetupViewProps) {
    const [form, setForm] = useState<QuizFormValues>(DEFAULT_QUIZ_FORM);
    const [categories, setCategories] =
        useState<QuizCategory[]>(FALLBACK_CATEGORIES);

    useEffect(() => {
        let active = true;

        void fetchCategories().then((list) => {
            if (active && list.length > 0) {
                setCategories(list);
            }
        });

        return () => {
            active = false;
        };
    }, []);

    const durationSeconds = resolveDurationSeconds(
        form.durationPreset,
        form.amount,
    );

    const selectedCategoryName =
        form.category === ''
            ? 'Semua Kategori'
            : (categories.find((cat) => String(cat.id) === form.category)
                  ?.name ?? 'Kategori Dipilih');

    const selectedDifficultyLabel =
        DIFFICULTY_OPTIONS.find((item) => item.value === form.difficulty)
            ?.label ?? 'Semua';

    const selectedTypeLabel =
        TYPE_OPTIONS.find((item) => item.value === form.type)?.label ??
        'Pilihan Ganda';

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isLoading || cooldownSeconds > 0) {
            return;
        }

        onStartQuiz({
            amount: form.amount,
            category: form.category,
            difficulty: form.difficulty,
            type: form.type,
            durationSeconds,
            durationPreset: form.durationPreset,
        });
    };

    const hasResumableSession =
        savedSession !== null &&
        savedSession.status === 'in_progress' &&
        remainingSeconds > 0;

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Header username={username} onLogoutClick={onLogoutClick} />

            <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6">
                {hasResumableSession && savedSession && (
                    <section className="quiz-enter rounded-2xl border border-[#16A34A]/40 bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="flex flex-col gap-1.5">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <span className="inline-flex items-center rounded-md bg-[#DCFCE7] px-2 py-0.5 text-xs font-medium text-[#15803D]">
                                        Sesi kuis tersimpan
                                    </span>
                                    <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                                        Soal {savedSession.currentIndex + 1}{' '}
                                        dari {savedSession.questions.length}
                                    </span>
                                    <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                                        Terjawab:{' '}
                                        {
                                            Object.keys(savedSession.answers)
                                                .length
                                        }{' '}
                                        / {savedSession.questions.length}
                                    </span>
                                </div>
                                <p className="text-sm text-[#475569]">
                                    Lanjutkan sesi terakhir Anda atau mulai
                                    pengaturan soal yang baru
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <TimerBadge
                                    remainingSeconds={remainingSeconds}
                                />
                                <button
                                    type="button"
                                    onClick={onResumeQuiz}
                                    className="inline-flex h-9 items-center gap-2 rounded-[10px] bg-[#15803D] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] active:scale-[0.98]"
                                >
                                    <span>Lanjutkan Kuis</span>
                                    <ArrowRight
                                        aria-hidden="true"
                                        className="size-4"
                                        strokeWidth={1.5}
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={onDiscardSavedSession}
                                    className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] active:scale-[0.98]"
                                >
                                    <RotateCcw
                                        aria-hidden="true"
                                        className="size-4 text-[#64748B]"
                                        strokeWidth={1.5}
                                    />
                                    <span>Mulai Baru</span>
                                </button>
                            </div>
                        </div>
                    </section>
                )}

                <div>
                    <h1 className="text-2xl font-semibold text-[#0F172A] sm:text-[28px]">
                        Pengaturan kuis
                    </h1>
                    <p className="mt-1.5 text-sm text-[#475569]">
                        Pilih jumlah soal, filter materi, dan durasi sebelum
                        memulai
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid gap-6 md:grid-cols-[1.35fr_0.65fr]"
                >
                    <section className="flex flex-col gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-[#0F172A]">
                                Jumlah soal
                            </span>
                            <div className="grid grid-cols-4 gap-2">
                                {QUESTION_AMOUNT_OPTIONS.map((amount) => {
                                    const active = form.amount === amount;
                                    return (
                                        <button
                                            key={amount}
                                            type="button"
                                            onClick={() =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    amount,
                                                }))
                                            }
                                            aria-pressed={active}
                                            className={`h-11 rounded-[10px] border font-mono text-sm font-medium tabular-nums transition-colors duration-150 active:scale-[0.98] ${
                                                active
                                                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                            }`}
                                        >
                                            {amount}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="quiz-category"
                                className="text-sm font-medium text-[#0F172A]"
                            >
                                Kategori
                            </label>
                            <select
                                id="quiz-category"
                                value={form.category}
                                onChange={(event) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        category: event.target.value,
                                    }))
                                }
                                className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                            >
                                <option value="">Semua Kategori</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={String(cat.id)}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-[#0F172A]">
                                Tingkat kesulitan
                            </span>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {DIFFICULTY_OPTIONS.map((option) => {
                                    const active =
                                        form.difficulty === option.value;
                                    return (
                                        <button
                                            key={option.value || 'all'}
                                            type="button"
                                            onClick={() =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    difficulty: option.value,
                                                }))
                                            }
                                            aria-pressed={active}
                                            className={`h-11 rounded-[10px] border px-3 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                                                active
                                                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                            }`}
                                        >
                                            {option.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-[#0F172A]">
                                Tipe soal
                            </span>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {TYPE_OPTIONS.map((option) => {
                                    const active = form.type === option.value;
                                    return (
                                        <button
                                            key={option.value || 'mixed'}
                                            type="button"
                                            onClick={() =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    type: option.value,
                                                }))
                                            }
                                            aria-pressed={active}
                                            className={`h-11 rounded-[10px] border px-3 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                                                active
                                                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                            }`}
                                        >
                                            {option.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-[#0F172A]">
                                Durasi kuis
                            </span>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                {DURATION_OPTIONS.map((option) => {
                                    const active =
                                        form.durationPreset === option.value;
                                    return (
                                        <button
                                            key={String(option.value)}
                                            type="button"
                                            onClick={() =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    durationPreset:
                                                        option.value,
                                                }))
                                            }
                                            aria-pressed={active}
                                            className={`h-11 rounded-[10px] border px-3 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                                                active
                                                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                            }`}
                                        >
                                            {option.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        <div>
                            <h2 className="text-base font-semibold text-[#0F172A]">
                                Ringkasan sesi
                            </h2>

                            <dl className="mt-4 flex flex-col gap-3 text-sm">
                                <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
                                    <dt className="text-[#64748B]">
                                        Jumlah soal
                                    </dt>
                                    <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                                        {form.amount} soal
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
                                    <dt className="text-[#64748B]">Tipe</dt>
                                    <dd className="font-medium text-[#0F172A]">
                                        {selectedTypeLabel}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
                                    <dt className="text-[#64748B]">
                                        Kesulitan
                                    </dt>
                                    <dd className="font-medium text-[#0F172A]">
                                        {selectedDifficultyLabel}
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
                                    <dt className="shrink-0 text-[#64748B]">
                                        Kategori
                                    </dt>
                                    <dd className="text-right font-medium text-[#0F172A]">
                                        {selectedCategoryName}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-[#64748B]">
                                        Total waktu
                                    </dt>
                                    <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                                        {formatDurationLabel(durationSeconds)}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="flex flex-col gap-3">
                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2.5 rounded-[10px] border border-[#DC2626]/30 bg-[#FEE2E2] p-3 text-xs leading-5 font-medium text-[#B91C1C]"
                                >
                                    <AlertCircle
                                        aria-hidden="true"
                                        className="mt-0.5 size-4 shrink-0"
                                        strokeWidth={1.5}
                                    />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading || cooldownSeconds > 0}
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2
                                            aria-hidden="true"
                                            className="size-4 animate-spin"
                                            strokeWidth={1.5}
                                        />
                                        <span>Memuat Soal...</span>
                                    </>
                                ) : cooldownSeconds > 0 ? (
                                    <span className="font-mono tabular-nums">
                                        Tunggu {cooldownSeconds} detik
                                    </span>
                                ) : (
                                    <>
                                        <Play
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                        <span>Mulai Kuis</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </aside>
                </form>
            </main>
        </div>
    );
}
