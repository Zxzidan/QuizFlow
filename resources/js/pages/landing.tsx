import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Clock,
    Database,
    Menu,
    RotateCcw,
    ShieldCheck,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/quiz/components/BrandLogo';
import { ProgressBar } from '@/quiz/components/ProgressBar';
import {
    DUMMY_ACCOUNT,
    FALLBACK_CATEGORIES,
} from '@/quiz/constants/quizDefaults';
import { dashboard, login, register } from '@/routes';

const NAV_LINKS = [
    { href: '#pratinjau', label: 'Pratinjau' },
    { href: '#cara-kerja', label: 'Cara Kerja' },
    { href: '#fitur', label: 'Fitur' },
    { href: '#kategori', label: 'Kategori' },
    { href: '#faq', label: 'FAQ' },
] as const;

const PREVIEW_QUESTION = {
    category: 'Science: Computers',
    difficulty: 'Sedang',
    prompt: 'Which protocol secures HTTP traffic between a browser and a web server',
    correctKey: 'B',
    options: [
        { key: 'A', label: 'FTP' },
        { key: 'B', label: 'HTTPS' },
        { key: 'C', label: 'SMTP' },
        { key: 'D', label: 'DNS' },
    ],
} as const;

const WORKFLOW_STEPS = [
    {
        step: '01',
        title: 'Masuk atau daftar akun',
        description:
            'Gunakan akun terdaftar, buat akun baru dalam hitungan detik, atau coba langsung dengan akun demo yang tersedia',
    },
    {
        step: '02',
        title: 'Atur sesi sesuai kebutuhan',
        description:
            'Tentukan jumlah soal, kategori dari Open Trivia DB, tingkat kesulitan, tipe pertanyaan, dan batas waktu pengerjaan',
    },
    {
        step: '03',
        title: 'Fokus satu soal per layar',
        description:
            'Pilih jawaban lewat klik atau tombol keyboard untuk lanjut otomatis, lalu tinjau ringkasan skor dan pembahasan lengkap',
    },
] as const;

const FEATURE_SPECS = [
    {
        icon: Clock,
        title: 'Pewaktu anti-drift',
        description:
            'Sisa waktu dihitung dari timestamp akhir absolut sehingga tetap akurat saat tab berpindah atau browser ditutup sementara',
    },
    {
        icon: Database,
        title: 'Integrasi OpenTDB yang aman',
        description:
            'Menggunakan encoding url3986 dengan decoding teks murni, pengacakan Fisher-Yates sekali jalan, dan penanganan batas laju 429',
    },
    {
        icon: ShieldCheck,
        title: 'Ringkasan skor dan pembahasan',
        description:
            'Menampilkan akurasi persentase, jumlah benar, salah, tidak dijawab, serta perbandingan jawaban per soal setelah sesi selesai',
    },
] as const;

const QUIZ_FORMATS = [
    { label: 'Jumlah soal', value: '5, 10, 15, atau 20' },
    { label: 'Tipe soal', value: 'Pilihan Ganda, Benar / Salah, Campuran' },
    { label: 'Durasi', value: '2–15 Menit atau 30 Detik / Soal' },
] as const;

const FAQ_ITEMS = [
    {
        question: 'Apakah progres hilang jika browser atau tab tertutup',
        answer: 'Tidak. Seluruh urutan soal teracak, posisi soal terakhir, daftar jawaban, dan timestamp akhir tersimpan di localStorage browser. Saat dibuka kembali sebelum waktu habis, Anda dapat memilih Lanjutkan Kuis. Jika waktu sudah habis, aplikasi langsung menampilkan halaman hasil berstatus Waktu Habis',
    },
    {
        question: 'Dari mana soal dan kategori diambil',
        answer: 'QuizDOT mengambil pertanyaan secara langsung dari API publik Open Trivia DB menggunakan parameter encode=url3986. Saat permintaan melebihi batas 1 request per 5 detik, antarmuka menampilkan pesan tunggu dengan cooldown tombol otomatis',
    },
    {
        question: 'Bagaimana cara mencoba cepat dengan akun demo',
        answer: `Buka halaman Masuk lalu klik tombol Isi Akun Demo untuk mengisi ${DUMMY_ACCOUNT.email} dan ${DUMMY_ACCOUNT.password} secara otomatis, atau daftarkan akun baru melalui halaman Daftar`,
    },
    {
        question: 'Apakah kuis bisa dikerjakan memakai keyboard saja',
        answer: 'Bisa. Pada soal pilihan ganda, gunakan tombol A–D atau angka 1–4 untuk memilih opsi. Pada soal Benar / Salah, gunakan tombol T atau F. Setiap pilihan langsung tersimpan dan berpindah otomatis setelah jeda singkat',
    },
] as const;

export default function Landing() {
    const { auth } = usePage().props;
    const isAuthenticated = Boolean(auth.user);
    const [selectedKey, setSelectedKey] = useState<string | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const isAnswered = selectedKey !== null;
    const isCorrect = selectedKey === PREVIEW_QUESTION.correctKey;
    const previewProgress = isAnswered ? 4 : 3;

    return (
        <>
            <Head title="QuizDOT" />

            <div className="min-h-screen bg-[#EEF2F6] font-[var(--font-quiz)] text-[#0F172A] antialiased">
                <header className="sticky top-0 z-30 border-b border-[#CBD5E1]/70 bg-[#FFFFFF]/95 backdrop-blur-sm">
                    <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                        <Link
                            href="/"
                            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                        >
                            <BrandLogo size="md" />
                        </Link>

                        <nav
                            aria-label="Navigasi utama"
                            className="hidden items-center gap-6 md:flex"
                        >
                            {NAV_LINKS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium whitespace-nowrap text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                            {isAuthenticated && auth.user ? (
                                <>
                                    <span className="hidden max-w-[140px] truncate text-sm font-medium text-[#475569] lg:inline">
                                        {auth.user.name}
                                    </span>
                                    <Link
                                        href={dashboard()}
                                        className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                                    >
                                        <span>Buka Kuis</span>
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="hidden h-10 items-center justify-center rounded-[10px] px-3 text-sm font-medium text-[#334155] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:inline-flex"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#15803D] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                                    >
                                        Daftar
                                    </Link>
                                </>
                            )}

                            <button
                                type="button"
                                onClick={() =>
                                    setMobileMenuOpen((prev) => !prev)
                                }
                                aria-expanded={mobileMenuOpen}
                                aria-label={
                                    mobileMenuOpen
                                        ? 'Tutup menu navigasi'
                                        : 'Buka menu navigasi'
                                }
                                className="inline-flex size-10 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] md:hidden"
                            >
                                {mobileMenuOpen ? (
                                    <X
                                        aria-hidden="true"
                                        className="size-4"
                                        strokeWidth={1.5}
                                    />
                                ) : (
                                    <Menu
                                        aria-hidden="true"
                                        className="size-4"
                                        strokeWidth={1.5}
                                    />
                                )}
                            </button>
                        </div>
                    </div>

                    {mobileMenuOpen && (
                        <nav
                            aria-label="Navigasi mobile"
                            className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 md:hidden"
                        >
                            <div className="flex flex-col gap-1">
                                {NAV_LINKS.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex h-10 items-center rounded-[10px] px-3 text-sm font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                                    >
                                        {item.label}
                                    </a>
                                ))}

                                {!isAuthenticated && (
                                    <Link
                                        href={login()}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="mt-1 flex h-10 items-center rounded-[10px] border border-[#CBD5E1] px-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] sm:hidden"
                                    >
                                        Masuk
                                    </Link>
                                )}
                            </div>
                        </nav>
                    )}
                </header>

                <main>
                    <section
                        id="pratinjau"
                        className="scroll-mt-[72px] bg-[#EEF2F6]"
                    >
                        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
                            <div className="quiz-enter flex flex-col gap-6">
                                <div className="flex flex-col gap-4">
                                    <h1 className="max-w-xl text-[36px] leading-[1.08] font-medium tracking-[-0.025em] text-[#0F172A] sm:text-[44px] lg:text-[50px]">
                                        Kuis interaktif satu soal per layar
                                    </h1>
                                    <p className="max-w-[34rem] text-[17px] leading-[1.6] text-[#334155]">
                                        Latih ketepatan menjawab dengan soal
                                        langsung dari Open Trivia DB, pewaktu
                                        anti-drift, dan pemulihan sesi otomatis
                                        di browser
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                    <Link
                                        href={
                                            isAuthenticated
                                                ? dashboard()
                                                : register()
                                        }
                                        className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                                    >
                                        <span>Mulai Kuis</span>
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                    </Link>

                                    {isAuthenticated ? (
                                        <a
                                            href="#fitur"
                                            className="inline-flex h-12 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                                        >
                                            Lihat Fitur
                                        </a>
                                    ) : (
                                        <Link
                                            href={login()}
                                            className="inline-flex h-12 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                                        >
                                            Masuk
                                        </Link>
                                    )}
                                </div>
                            </div>

                            <div className="quiz-enter overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] shadow-[0_12px_32px_rgba(15,23,42,0.1)]">
                                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F172A] px-5 py-4 text-[#F8FAFC] sm:px-6">
                                    <div className="flex items-center gap-3 font-mono text-xs font-medium tabular-nums">
                                        <span>Soal 04 / 10</span>
                                        <span className="rounded-md border border-[#334155] bg-[#1E293B] px-2 py-0.5 text-[#CBD5E1]">
                                            Terjawab: {previewProgress} / 10
                                        </span>
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-1 font-mono text-xs font-medium text-[#F8FAFC] tabular-nums">
                                        <Clock
                                            aria-hidden="true"
                                            className="size-4 text-[#4ADE80]"
                                            strokeWidth={1.5}
                                        />
                                        <span>04:42</span>
                                    </div>
                                </div>

                                <ProgressBar
                                    current={previewProgress}
                                    total={10}
                                />

                                <div className="p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1 text-xs font-medium text-[#15803D]">
                                            {PREVIEW_QUESTION.category}
                                        </span>
                                        <span className="rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-1 text-xs font-medium text-[#334155]">
                                            {PREVIEW_QUESTION.difficulty}
                                        </span>
                                    </div>

                                    <p className="mt-4 text-[18px] leading-[1.5] font-semibold text-[#0F172A]">
                                        {PREVIEW_QUESTION.prompt}
                                    </p>

                                    <div className="mt-5 flex flex-col gap-2.5">
                                        {PREVIEW_QUESTION.options.map(
                                            (option) => {
                                                const isPicked =
                                                    selectedKey === option.key;
                                                const isOptionCorrect =
                                                    option.key ===
                                                    PREVIEW_QUESTION.correctKey;

                                                let optionClass =
                                                    'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#F1F5F9]';
                                                let keycapClass =
                                                    'border-[#CBD5E1] bg-[#FFFFFF] text-[#334155]';

                                                if (
                                                    isPicked &&
                                                    isOptionCorrect
                                                ) {
                                                    optionClass =
                                                        'border-[#16A34A] bg-[#DCFCE7] text-[#166534]';
                                                    keycapClass =
                                                        'border-[#16A34A]/50 bg-[#FFFFFF] text-[#15803D]';
                                                } else if (
                                                    isPicked &&
                                                    !isOptionCorrect
                                                ) {
                                                    optionClass =
                                                        'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C]';
                                                    keycapClass =
                                                        'border-[#DC2626]/40 bg-[#FFFFFF] text-[#DC2626]';
                                                } else if (
                                                    isAnswered &&
                                                    isOptionCorrect
                                                ) {
                                                    optionClass =
                                                        'border-[#16A34A]/50 bg-[#DCFCE7]/60 text-[#166534]';
                                                    keycapClass =
                                                        'border-[#16A34A]/40 bg-[#FFFFFF] text-[#15803D]';
                                                }

                                                return (
                                                    <button
                                                        key={option.key}
                                                        type="button"
                                                        onClick={() =>
                                                            setSelectedKey(
                                                                option.key,
                                                            )
                                                        }
                                                        className={`flex min-h-[48px] w-full items-center gap-3 rounded-[10px] border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98] ${optionClass}`}
                                                    >
                                                        <span
                                                            className={`flex size-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium ${keycapClass}`}
                                                        >
                                                            {option.key}
                                                        </span>
                                                        <span className="text-sm font-medium">
                                                            {option.label}
                                                        </span>
                                                    </button>
                                                );
                                            },
                                        )}
                                    </div>

                                    <div className="mt-4 flex min-h-[24px] items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3">
                                        {isAnswered ? (
                                            <>
                                                <span
                                                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                                                        isCorrect
                                                            ? 'text-[#059669]'
                                                            : 'text-[#B91C1C]'
                                                    }`}
                                                >
                                                    <CheckCircle2
                                                        aria-hidden="true"
                                                        className="size-4 shrink-0"
                                                        strokeWidth={1.5}
                                                    />
                                                    <span>
                                                        {isCorrect
                                                            ? 'Jawaban tepat'
                                                            : 'Jawaban tepat: HTTPS'}
                                                    </span>
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedKey(null)
                                                    }
                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
                                                >
                                                    <RotateCcw
                                                        aria-hidden="true"
                                                        className="size-4 text-[#64748B]"
                                                        strokeWidth={1.5}
                                                    />
                                                    <span>Reset contoh</span>
                                                </button>
                                            </>
                                        ) : (
                                            <span className="text-xs text-[#64748B]">
                                                Klik salah satu opsi untuk
                                                mencoba contoh interaksi
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="cara-kerja"
                        className="scroll-mt-[72px] border-t border-[#CBD5E1]/70 bg-[#FFFFFF]"
                    >
                        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
                            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                                <div className="flex flex-col gap-8">
                                    <div>
                                        <h2 className="text-[28px] leading-[1.2] font-medium text-[#0F172A] sm:text-[32px]">
                                            Alur pengerjaan tanpa gangguan
                                        </h2>
                                        <p className="mt-3 max-w-lg text-[15px] leading-6 text-[#475569]">
                                            Tiga langkah ringkas dari masuk akun
                                            hingga evaluasi hasil akhir
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-4">
                                        {WORKFLOW_STEPS.map((item) => (
                                            <article
                                                key={item.step}
                                                className="flex gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                                            >
                                                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#DCFCE7] font-mono text-sm font-medium text-[#15803D] tabular-nums">
                                                    {item.step}
                                                </span>
                                                <div className="flex flex-col gap-1">
                                                    <h3 className="text-base font-semibold text-[#0F172A]">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-sm leading-6 text-[#475569]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                </div>

                                <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EEF2F6] shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                                    <img
                                        src="/images/landing-focus-desk.jpg"
                                        alt="Ruang fokus pengerjaan kuis dengan keypad mekanis dan stopwatch"
                                        className="aspect-[4/3] w-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="fitur"
                        className="scroll-mt-[72px] bg-[#0F172A] text-[#F8FAFC]"
                    >
                        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-20">
                            <div className="flex flex-col gap-5">
                                <div className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0F172A]">
                                    <img
                                        src="/images/landing-timer-precision.jpg"
                                        alt="Ilustrasi pewaktu presisi berwarna hijau zamrud di atas permukaan navy"
                                        className="aspect-[16/10] w-full object-cover"
                                    />
                                </div>

                                <div className="rounded-2xl border border-[#334155] bg-[#1E293B] p-6">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <span className="rounded-md border border-[#16A34A]/40 bg-[#16A34A]/15 px-2.5 py-1 text-xs font-medium text-[#4ADE80]">
                                            Sesi kuis tersimpan
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-medium text-[#F8FAFC] tabular-nums">
                                            <Clock
                                                aria-hidden="true"
                                                className="size-4 text-[#4ADE80]"
                                                strokeWidth={1.5}
                                            />
                                            <span>02:18</span>
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                                        <div>
                                            <div className="text-xs font-medium text-[#94A3B8]">
                                                Posisi terakhir
                                            </div>
                                            <div className="mt-1 font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums">
                                                Soal 06 dari 10
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-xs font-medium text-[#94A3B8]">
                                                Dikerjakan
                                            </div>
                                            <div className="mt-1 font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums">
                                                5 / 10
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center gap-3">
                                        <span className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#16A34A] px-4 text-sm font-medium text-[#FFFFFF]">
                                            <span>Lanjutkan Kuis</span>
                                            <ArrowRight
                                                aria-hidden="true"
                                                className="size-4"
                                                strokeWidth={1.5}
                                            />
                                        </span>
                                        <span className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[#334155] bg-[#0F172A] px-4 text-sm font-medium text-[#CBD5E1]">
                                            Mulai Baru
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div>
                                    <h2 className="text-[28px] leading-[1.2] font-medium text-[#F8FAFC] sm:text-[32px]">
                                        Dirancang agar progres tetap aman
                                    </h2>
                                    <p className="mt-3 text-[15px] leading-6 text-[#CBD5E1]">
                                        Setiap sesi berjalan stabil terhadap
                                        refresh, tab di latar belakang, maupun
                                        batas laju permintaan API
                                    </p>
                                </div>

                                <div className="flex flex-col border-t border-[#1E293B]">
                                    {FEATURE_SPECS.map((spec) => {
                                        const Icon = spec.icon;
                                        return (
                                            <div
                                                key={spec.title}
                                                className="flex gap-4 border-b border-[#1E293B] py-5"
                                            >
                                                <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#16A34A]/30 bg-[#16A34A]/15">
                                                    <Icon
                                                        aria-hidden="true"
                                                        className="size-4 text-[#4ADE80]"
                                                        strokeWidth={1.5}
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <h3 className="text-base font-semibold text-[#F8FAFC]">
                                                        {spec.title}
                                                    </h3>
                                                    <p className="text-sm leading-6 text-[#CBD5E1]">
                                                        {spec.description}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="kategori"
                        className="scroll-mt-[72px] border-t border-[#A7F3D0]/70 bg-[#ECFDF5]"
                    >
                        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-20">
                            <div className="overflow-hidden rounded-2xl border border-[#A7F3D0]/80 bg-[#FFFFFF] shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                                <img
                                    src="/images/landing-categories-knowledge.jpg"
                                    alt="Koleksi folder kategori soal dan buku referensi dengan pita hijau"
                                    className="aspect-[4/3] w-full object-cover"
                                />
                            </div>

                            <div className="flex flex-col gap-6">
                                <div>
                                    <h2 className="text-[28px] leading-[1.2] font-medium text-[#0F172A] sm:text-[32px]">
                                        Kategori dan format soal
                                    </h2>
                                    <p className="mt-3 text-[15px] leading-6 text-[#334155]">
                                        Pilih topik langsung dari daftar Open
                                        Trivia DB atau gabungkan seluruh
                                        kategori dalam satu sesi
                                    </p>
                                </div>

                                <dl className="flex flex-col rounded-2xl border border-[#A7F3D0] bg-[#FFFFFF] px-5">
                                    {QUIZ_FORMATS.map((item, index) => (
                                        <div
                                            key={item.label}
                                            className={`flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                                                index > 0
                                                    ? 'border-t border-[#E2E8F0]'
                                                    : ''
                                            }`}
                                        >
                                            <dt className="text-sm text-[#475569]">
                                                {item.label}
                                            </dt>
                                            <dd className="font-mono text-xs font-medium text-[#0F172A] tabular-nums sm:text-right">
                                                {item.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>

                                <div className="flex flex-wrap gap-2">
                                    {FALLBACK_CATEGORIES.map((category) => (
                                        <span
                                            key={category.id}
                                            className="rounded-[10px] border border-[#A7F3D0] bg-[#FFFFFF] px-3 py-1.5 text-sm font-medium text-[#065F46]"
                                        >
                                            {category.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        id="faq"
                        className="scroll-mt-[72px] border-t border-[#CBD5E1]/70 bg-[#F1F5F9]"
                    >
                        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
                            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                                <div>
                                    <h2 className="text-[28px] leading-[1.2] font-medium text-[#0F172A] sm:text-[32px]">
                                        Pertanyaan umum
                                    </h2>
                                    <p className="mt-3 text-[15px] leading-6 text-[#475569]">
                                        Ringkasan teknis mengenai penyimpanan
                                        progres, sumber data, dan pintasan
                                        keyboard
                                    </p>
                                </div>

                                <div className="flex flex-col divide-y divide-[#E2E8F0] rounded-2xl border border-[#CBD5E1]/80 bg-[#FFFFFF] shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                                    {FAQ_ITEMS.map((item, index) => {
                                        const isOpen = openFaqIndex === index;
                                        return (
                                            <div key={item.question}>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOpenFaqIndex(
                                                            isOpen
                                                                ? null
                                                                : index,
                                                        )
                                                    }
                                                    aria-expanded={isOpen}
                                                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] sm:px-6 sm:py-5"
                                                >
                                                    <span>{item.question}</span>
                                                    <ChevronDown
                                                        aria-hidden="true"
                                                        className={`size-4 shrink-0 text-[#64748B] transition-transform duration-150 ${
                                                            isOpen
                                                                ? 'rotate-180'
                                                                : ''
                                                        }`}
                                                        strokeWidth={1.5}
                                                    />
                                                </button>
                                                {isOpen && (
                                                    <div className="px-5 pb-5 text-sm leading-6 text-[#475569] sm:px-6">
                                                        {item.answer}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-[#0F172A]">
                        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#16A34A]/40 bg-[#14532D] p-6 text-[#F8FAFC] sm:flex-row sm:items-center sm:p-8">
                                <div className="max-w-lg">
                                    <h2 className="text-2xl font-medium text-[#F8FAFC]">
                                        Mulai sesi kuis pertama Anda
                                    </h2>
                                    <p className="mt-2 text-sm leading-6 text-[#DCFCE7]">
                                        Buat akun baru secara gratis atau masuk
                                        dengan akun demo{' '}
                                        <span className="font-mono font-medium text-[#FFFFFF]">
                                            {DUMMY_ACCOUNT.email}
                                        </span>{' '}
                                        untuk langsung mencoba seluruh fitur
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                    <Link
                                        href={
                                            isAuthenticated
                                                ? dashboard()
                                                : register()
                                        }
                                        className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#FFFFFF] px-5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] active:scale-[0.98]"
                                    >
                                        <span>
                                            {isAuthenticated
                                                ? 'Buka Kuis'
                                                : 'Buat Akun'}
                                        </span>
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                    </Link>
                                    {!isAuthenticated && (
                                        <Link
                                            href={login()}
                                            className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#86EFAC]/40 bg-transparent px-5 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:bg-[#166534] active:scale-[0.98]"
                                        >
                                            Masuk
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#1E293B] bg-[#0F172A]">
                    <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                        <BrandLogo size="sm" variant="dark" />
                        <span className="text-xs text-[#94A3B8]">
                            QuizDOT · DOT Malang 2026 Batch 3
                        </span>
                    </div>
                </footer>
            </div>
        </>
    );
}
