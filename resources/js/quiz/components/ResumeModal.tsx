import { useEffect } from 'react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import type { QuizSession } from '../types';
import { TimerBadge } from './TimerBadge';

type ResumeModalProps = {
    open: boolean;
    session: QuizSession;
    remainingSeconds: number;
    onResume: () => void;
    onStartNew: () => void;
    onDismiss: () => void;
};

export function ResumeModal({
    open,
    session,
    remainingSeconds,
    onResume,
    onStartNew,
    onDismiss,
}: ResumeModalProps) {
    useEffect(() => {
        if (!open) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onDismiss();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onDismiss]);

    if (!open) {
        return null;
    }

    const totalQuestions = session.questions.length;
    const answeredCount = Object.keys(session.answers).length;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4"
        >
            <div className="quiz-enter w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2
                            id="resume-modal-title"
                            className="text-lg font-semibold text-[#0F172A]"
                        >
                            Sesi kuis tersimpan
                        </h2>
                        <p className="mt-1 text-sm text-[#475569]">
                            Anda memiliki kuis yang belum selesai di browser ini
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onDismiss}
                        aria-label="Tutup dialog"
                        className="flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                    >
                        <X className="size-4" strokeWidth={1.5} />
                    </button>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div>
                        <div className="text-xs font-medium text-[#64748B]">
                            Posisi soal
                        </div>
                        <div className="mt-1 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                            Soal {session.currentIndex + 1} dari{' '}
                            {totalQuestions}
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-medium text-[#64748B]">
                            Dikerjakan
                        </div>
                        <div className="mt-1 font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                            {answeredCount} / {totalQuestions}
                        </div>
                    </div>

                    <div className="col-span-2 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                        <span className="text-xs font-medium text-[#64748B]">
                            Sisa waktu berjalan
                        </span>
                        <TimerBadge remainingSeconds={remainingSeconds} />
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <button
                        type="button"
                        onClick={onResume}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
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
                        onClick={onStartNew}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-sm font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] active:scale-[0.98]"
                    >
                        <RotateCcw
                            aria-hidden="true"
                            className="size-4 text-[#64748B]"
                            strokeWidth={1.5}
                        />
                        <span>Mulai Kuis Baru</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
