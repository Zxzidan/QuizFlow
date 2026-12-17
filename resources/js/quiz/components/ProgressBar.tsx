type ProgressBarProps = {
    current: number;
    total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
    const safeTotal = Math.max(1, total);
    const clampedCurrent = Math.min(Math.max(0, current), safeTotal);
    const ratio = clampedCurrent / safeTotal;

    return (
        <div
            role="progressbar"
            aria-label="Progres pengerjaan kuis"
            aria-valuemin={0}
            aria-valuemax={safeTotal}
            aria-valuenow={clampedCurrent}
            className="h-1 w-full overflow-hidden bg-[#E2E8F0]"
        >
            <div
                className="h-full w-full origin-left bg-[#16A34A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `scaleX(${ratio})` }}
            />
        </div>
    );
}
