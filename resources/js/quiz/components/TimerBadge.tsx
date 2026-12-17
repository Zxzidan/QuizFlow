import { Clock } from 'lucide-react';
import { formatTimeMMSS } from '../utils/quizHelpers';

type TimerBadgeProps = {
    remainingSeconds: number;
};

export function TimerBadge({ remainingSeconds }: TimerBadgeProps) {
    const isCritical = remainingSeconds <= 15;
    const isWarning = !isCritical && remainingSeconds <= 60;

    let containerClasses = 'border-[#E2E8F0] bg-[#F1F5F9] text-[#0F172A]';
    let iconClasses = 'text-[#475569]';

    if (isCritical) {
        containerClasses = 'border-[#DC2626]/40 bg-[#FEE2E2] text-[#B91C1C]';
        iconClasses = 'text-[#B91C1C]';
    } else if (isWarning) {
        containerClasses = 'border-[#F59E0B]/40 bg-[#FEF3C7] text-[#B45309]';
        iconClasses = 'text-[#B45309]';
    }

    return (
        <div
            aria-live={isCritical ? 'polite' : 'off'}
            aria-label={`Sisa waktu ${formatTimeMMSS(remainingSeconds)}`}
            className={`inline-flex h-9 items-center gap-2 rounded-[10px] border px-3 font-mono text-sm font-medium tabular-nums transition-colors duration-150 ${containerClasses}`}
        >
            {isCritical ? (
                <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-[#DC2626]"
                />
            ) : (
                <Clock
                    aria-hidden="true"
                    className={`size-4 shrink-0 ${iconClasses}`}
                    strokeWidth={1.5}
                />
            )}
            <span>{formatTimeMMSS(remainingSeconds)}</span>
        </div>
    );
}
