import { Link } from '@inertiajs/react';
import { ArrowLeft, Clock, Keyboard, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { home } from '@/routes';
import { BrandLogo } from './BrandLogo';

type QuizAuthShellProps = {
    heading: string;
    description: string;
    children: ReactNode;
};

const HIGHLIGHTS = [
    {
        icon: Keyboard,
        label: 'Pintasan tombol A–D atau T/F untuk lanjut otomatis antar soal',
    },
    {
        icon: Clock,
        label: 'Pewaktu hitung mundur berbasis timestamp yang tahan throttle tab',
    },
    {
        icon: ShieldCheck,
        label: 'Progres sesi tersimpan otomatis di browser dan siap dilanjutkan',
    },
] as const;

export function QuizAuthShell({
    heading,
    description,
    children,
}: QuizAuthShellProps) {
    return (
        <div className="flex min-h-screen flex-col bg-[#EEF2F6] font-[var(--font-quiz)] text-[#0F172A] antialiased">
            <header className="sticky top-0 z-30 border-b border-[#CBD5E1]/70 bg-[#FFFFFF]/95 backdrop-blur-sm">
                <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                    <Link
                        href={home()}
                        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                    >
                        <BrandLogo size="md" />
                    </Link>

                    <Link
                        href={home()}
                        className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#334155] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                    >
                        <ArrowLeft
                            aria-hidden="true"
                            className="size-4 text-[#64748B]"
                            strokeWidth={1.5}
                        />
                        <span>Kembali ke beranda</span>
                    </Link>
                </div>
            </header>

            <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
                <div className="quiz-enter grid w-full max-w-5xl items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
                    <section className="flex flex-col justify-between gap-6 rounded-2xl border border-[#1E293B] bg-[#0F172A] p-6 text-[#F8FAFC] shadow-[0_8px_24px_rgba(15,23,42,0.12)] sm:p-8">
                        <div className="flex flex-col gap-5">
                            <div>
                                <h1 className="text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[#F8FAFC] sm:text-[32px]">
                                    {heading}
                                </h1>
                                <p className="mt-3 max-w-md text-[15px] leading-6 text-[#CBD5E1]">
                                    {description}
                                </p>
                            </div>

                            <div className="hidden overflow-hidden rounded-xl border border-[#1E293B] sm:block">
                                <img
                                    src="/images/landing-focus-desk.jpg"
                                    alt="Meja kerja fokus dengan keypad mekanis dan stopwatch"
                                    className="aspect-[16/10] w-full object-cover"
                                />
                            </div>
                        </div>

                        <ul className="hidden flex-col border-t border-[#1E293B] lg:flex">
                            {HIGHLIGHTS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li
                                        key={item.label}
                                        className="flex items-center gap-3 border-b border-[#1E293B] py-3.5 text-sm text-[#CBD5E1] last:border-b-0 last:pb-0"
                                    >
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#16A34A]/30 bg-[#16A34A]/15 text-[#4ADE80]">
                                            <Icon
                                                aria-hidden="true"
                                                className="size-4"
                                                strokeWidth={1.5}
                                            />
                                        </span>
                                        <span>{item.label}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>

                    <section className="flex flex-col justify-center rounded-2xl border border-[#CBD5E1]/80 bg-[#FFFFFF] p-6 shadow-[0_4px_16px_rgba(15,23,42,0.06)] sm:p-8">
                        {children}
                    </section>
                </div>
            </main>
        </div>
    );
}
