type BrandLogoProps = {
    size?: 'sm' | 'md';
};

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
    const iconSizeClass = size === 'sm' ? 'size-8' : 'size-9';
    const textSizeClass = size === 'sm' ? 'text-[16px]' : 'text-[17px]';

    return (
        <div className="inline-flex items-center gap-2.5 select-none">
            <img
                src="/images/quizdot-logo.jpg"
                alt="Logo QuizDOT"
                className={`${iconSizeClass} shrink-0 rounded-lg object-contain mix-blend-multiply`}
            />
            <span
                className={`${textSizeClass} leading-none font-semibold tracking-tight text-[#0F172A]`}
            >
                QuizDOT
            </span>
        </div>
    );
}
