import { LogOut } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ProgressBar } from './ProgressBar';
import { TimerBadge } from './TimerBadge';

type HeaderProps = {
    username: string;
    onLogoutClick: () => void;
    quizInfo?: {
        currentIndex: number;
        totalQuestions: number;
        answeredCount: number;
        remainingSeconds: number;
    };
};

export function Header({ username, onLogoutClick, quizInfo }: HeaderProps) {
    const userInitial = username.trim().charAt(0).toUpperCase() || 'P';

    return (
        <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]">
            <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-4">
                    <BrandLogo size={quizInfo ? 'sm' : 'md'} />

                    {quizInfo && (
                        <div className="hidden items-center gap-3 border-l border-[#E2E8F0] pl-4 sm:flex">
                            <span className="font-mono text-sm font-medium text-[#0F172A] tabular-nums">
                                Soal {quizInfo.currentIndex + 1} dari{' '}
                                {quizInfo.totalQuestions}
                            </span>
                            <span className="rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-1 font-mono text-xs font-medium text-[#475569] tabular-nums">
                                Terjawab: {quizInfo.answeredCount} /{' '}
                                {quizInfo.totalQuestions}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    {quizInfo ? (
                        <TimerBadge
                            remainingSeconds={quizInfo.remainingSeconds}
                        />
                    ) : (
                        <div className="flex items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5">
                            <span
                                aria-hidden="true"
                                className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#E2E8F0] text-xs font-semibold text-[#0F172A]"
                            >
                                {userInitial}
                            </span>
                            <span className="max-w-[140px] truncate text-sm font-medium text-[#0F172A] sm:max-w-[200px]">
                                {username}
                            </span>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={onLogoutClick}
                        className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                    >
                        <LogOut
                            aria-hidden="true"
                            className="size-4 shrink-0 text-[#64748B]"
                            strokeWidth={1.5}
                        />
                        <span className={quizInfo ? 'hidden sm:inline' : ''}>
                            Keluar
                        </span>
                    </button>
                </div>
            </div>

            {quizInfo && (
                <>
                    <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 sm:hidden">
                        <span className="font-mono text-xs font-medium text-[#0F172A] tabular-nums">
                            Soal {quizInfo.currentIndex + 1} dari{' '}
                            {quizInfo.totalQuestions}
                        </span>
                        <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                            Dikerjakan: {quizInfo.answeredCount} /{' '}
                            {quizInfo.totalQuestions}
                        </span>
                    </div>
                    <ProgressBar
                        current={quizInfo.answeredCount}
                        total={quizInfo.totalQuestions}
                    />
                </>
            )}
        </header>
    );
}
