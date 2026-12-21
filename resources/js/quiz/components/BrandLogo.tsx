type BrandLogoProps = {
    size?: 'sm' | 'md' | 'lg';
    variant?: 'light' | 'dark';
};

export function BrandLogo({ size = 'md', variant = 'light' }: BrandLogoProps) {
    let iconSizeClass = 'size-12';
    let textSizeClass = 'text-[20px]';

    if (size === 'sm') {
        iconSizeClass = 'size-10';
        textSizeClass = 'text-[18px]';
    } else if (size === 'lg') {
        iconSizeClass = 'size-14';
        textSizeClass = 'text-[22px]';
    }

    const wordmarkColor =
        variant === 'dark' ? 'text-[#F8FAFC]' : 'text-[#0F172A]';

    return (
        <div className="inline-flex items-center gap-3 select-none">
            {variant === 'dark' ? (
                <div
                    className={`${iconSizeClass} flex shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] p-1`}
                >
                    <img
                        src="/images/quizdot-logo.jpg"
                        alt="Logo QuizDOT"
                        className="size-full object-contain"
                    />
                </div>
            ) : (
                <img
                    src="/images/quizdot-logo.jpg"
                    alt="Logo QuizDOT"
                    className={`${iconSizeClass} shrink-0 rounded-xl object-contain mix-blend-multiply`}
                />
            )}
            <span
                className={`${textSizeClass} leading-none font-semibold tracking-tight ${wordmarkColor}`}
            >
                QuizDOT
            </span>
        </div>
    );
}
