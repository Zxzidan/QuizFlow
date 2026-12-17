import { useCallback, useEffect, useRef, useState } from 'react';
import type { QuizSession } from '../types';
import { getDifficultyLabel, getOptionKeyLabel } from '../utils/quizHelpers';
import { Header } from './Header';

type QuizViewProps = {
    username: string;
    session: QuizSession;
    remainingSeconds: number;
    isModalOpen: boolean;
    onSelectAnswer: (questionIndex: number, answer: string) => void;
    onAdvanceQuestion: (answeredIndex: number) => void;
    onLogoutClick: () => void;
};

export function QuizView({
    username,
    session,
    remainingSeconds,
    isModalOpen,
    onSelectAnswer,
    onAdvanceQuestion,
    onLogoutClick,
}: QuizViewProps) {
    const currentIndex = session.currentIndex;
    const currentQuestion = session.questions[currentIndex];
    const totalQuestions = session.questions.length;
    const answeredCount = Object.keys(session.answers).length;

    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [lockedIndex, setLockedIndex] = useState<number | null>(null);
    const isLockedRef = useRef(false);
    const advanceTimeoutRef = useRef<number | null>(null);

    const clearAdvanceTimeout = useCallback(() => {
        if (advanceTimeoutRef.current !== null) {
            window.clearTimeout(advanceTimeoutRef.current);
            advanceTimeoutRef.current = null;
        }
    }, []);

    useEffect(() => {
        isLockedRef.current = false;
        setLockedIndex(null);
        setSelectedOption(null);

        return () => {
            clearAdvanceTimeout();
        };
    }, [currentIndex, clearAdvanceTimeout]);

    const handleOptionChoose = useCallback(
        (option: string) => {
            if (isLockedRef.current || !currentQuestion) {
                return;
            }

            isLockedRef.current = true;
            setLockedIndex(currentIndex);
            setSelectedOption(option);
            onSelectAnswer(currentIndex, option);

            clearAdvanceTimeout();
            advanceTimeoutRef.current = window.setTimeout(() => {
                onAdvanceQuestion(currentIndex);
            }, 250);
        },
        [
            clearAdvanceTimeout,
            currentIndex,
            currentQuestion,
            onAdvanceQuestion,
            onSelectAnswer,
        ],
    );

    useEffect(() => {
        if (!currentQuestion || isModalOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (isLockedRef.current) {
                return;
            }

            const key = event.key.toUpperCase();

            if (currentQuestion.type === 'boolean') {
                if (key === 'T' || key === '1') {
                    const trueOption = currentQuestion.options.find(
                        (opt) => opt.toLowerCase() === 'true',
                    );
                    if (trueOption) {
                        handleOptionChoose(trueOption);
                    }
                } else if (key === 'F' || key === '2') {
                    const falseOption = currentQuestion.options.find(
                        (opt) => opt.toLowerCase() === 'false',
                    );
                    if (falseOption) {
                        handleOptionChoose(falseOption);
                    }
                }
                return;
            }

            const keyMap: Record<string, number> = {
                A: 0,
                B: 1,
                C: 2,
                D: 3,
                '1': 0,
                '2': 1,
                '3': 2,
                '4': 3,
            };

            const optionIndex = keyMap[key];

            if (
                optionIndex !== undefined &&
                currentQuestion.options[optionIndex]
            ) {
                handleOptionChoose(currentQuestion.options[optionIndex]);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentQuestion, handleOptionChoose, isModalOpen]);

    if (!currentQuestion) {
        return null;
    }

    const isInteractionLocked = lockedIndex === currentIndex;
    const formattedIndex = String(currentIndex + 1).padStart(2, '0');
    const formattedTotal = String(totalQuestions).padStart(2, '0');
    const shortcutHint =
        currentQuestion.type === 'boolean'
            ? 'Klik opsi atau tekan tombol T / F untuk menjawab dan lanjut otomatis'
            : 'Klik opsi atau tekan tombol A–D untuk menjawab dan lanjut otomatis';

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <Header
                username={username}
                onLogoutClick={onLogoutClick}
                quizInfo={{
                    currentIndex,
                    totalQuestions,
                    answeredCount,
                    remainingSeconds,
                }}
            />

            <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:px-6 sm:py-12">
                <article
                    key={currentQuestion.id}
                    className="quiz-enter rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-8"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]">
                                {currentQuestion.category}
                            </span>
                            <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]">
                                {getDifficultyLabel(currentQuestion.difficulty)}
                            </span>
                        </div>

                        <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                            {formattedIndex} / {formattedTotal}
                        </span>
                    </div>

                    <h1 className="mt-5 text-[19px] leading-[1.5] font-semibold break-words text-[#0F172A] sm:text-[22px]">
                        {currentQuestion.question}
                    </h1>

                    <div className="mt-6 flex flex-col gap-3">
                        {currentQuestion.options.map((option, index) => {
                            const keyLabel = getOptionKeyLabel(
                                option,
                                index,
                                currentQuestion.type,
                            );
                            const isSelected = selectedOption === option;

                            return (
                                <button
                                    key={`${currentQuestion.id}_${option}`}
                                    type="button"
                                    disabled={isInteractionLocked}
                                    onClick={() => handleOptionChoose(option)}
                                    className={`flex min-h-[52px] w-full items-center gap-3.5 rounded-[10px] border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98] disabled:cursor-default ${
                                        isSelected
                                            ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                            : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                    }`}
                                >
                                    <span
                                        className={`flex size-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium ${
                                            isSelected
                                                ? 'border-[#16A34A]/50 bg-[#FFFFFF] text-[#15803D]'
                                                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                                        }`}
                                    >
                                        {keyLabel}
                                    </span>
                                    <span className="min-w-0 flex-1 text-[15px] leading-snug font-medium break-words sm:text-base">
                                        {option}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </article>

                <p className="text-center text-xs text-[#64748B]">
                    {shortcutHint}
                </p>
            </main>
        </div>
    );
}
