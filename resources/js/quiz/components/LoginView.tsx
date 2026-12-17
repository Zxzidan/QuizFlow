import { useState } from 'react';
import { AlertCircle, Clock, Eye, EyeOff } from 'lucide-react';
import { DUMMY_ACCOUNT } from '../constants/quizDefaults';
import { BrandLogo } from './BrandLogo';

type LoginViewProps = {
    onLogin: (username: string) => void;
};

type FormErrors = {
    username?: string;
    password?: string;
};

const PREVIEW_OPTIONS = [
    { key: 'A', text: 'HyperText Markup Language', selected: false },
    { key: 'B', text: 'Central Processing Unit', selected: true },
    { key: 'C', text: 'Random Access Memory', selected: false },
    { key: 'D', text: 'Solid State Drive', selected: false },
] as const;

export function LoginView({ onLogin }: LoginViewProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = (
        nextUsername: string,
        nextPassword: string,
    ): FormErrors => {
        const nextErrors: FormErrors = {};
        const trimmedUsername = nextUsername.trim();

        if (!trimmedUsername) {
            nextErrors.username = 'Nama pengguna atau email wajib diisi';
        } else if (trimmedUsername.length < 3) {
            nextErrors.username = 'Minimal 3 karakter';
        }

        if (!nextPassword) {
            nextErrors.password = 'Kata sandi wajib diisi';
        } else if (nextPassword.length < 4) {
            nextErrors.password = 'Minimal 4 karakter';
        }

        return nextErrors;
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const validationErrors = validate(username, password);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        onLogin(username.trim());
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-10 sm:px-6">
            <div className="quiz-enter grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <section className="flex flex-col gap-6">
                    <div>
                        <BrandLogo size="md" />
                        <h1 className="mt-5 text-[28px] leading-[1.2] font-semibold tracking-tight text-[#0F172A] sm:text-[34px]">
                            Kuis interaktif satu soal per layar
                        </h1>
                        <p className="mt-3 max-w-lg text-[15px] leading-6 text-[#475569]">
                            Soal diambil langsung dari Open Trivia DB dengan
                            pewaktu akurat dan simpan otomatis di browser
                        </p>
                    </div>

                    <div
                        aria-hidden="true"
                        className="hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:block"
                    >
                        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                            <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#475569] tabular-nums">
                                <span>Soal 04 / 10</span>
                                <span className="text-[#CBD5E1]">|</span>
                                <span>Science: Computers</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-1 font-mono text-xs font-medium text-[#0F172A] tabular-nums">
                                <Clock
                                    className="size-3.5 text-[#475569]"
                                    strokeWidth={1.5}
                                />
                                <span>04:42</span>
                            </div>
                        </div>

                        <p className="mt-4 text-base font-semibold text-[#0F172A]">
                            What does CPU stand for in computing hardware
                        </p>

                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {PREVIEW_OPTIONS.map((item) => (
                                <div
                                    key={item.key}
                                    className={`flex items-center gap-2.5 rounded-[10px] border px-3 py-2.5 text-sm font-medium ${
                                        item.selected
                                            ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534]'
                                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                                    }`}
                                >
                                    <span
                                        className={`flex size-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium ${
                                            item.selected
                                                ? 'border-[#16A34A]/40 bg-[#FFFFFF] text-[#15803D]'
                                                : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569]'
                                        }`}
                                    >
                                        {item.key}
                                    </span>
                                    <span className="truncate">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-8">
                    <div>
                        <h2 className="text-xl font-semibold text-[#0F172A]">
                            Masuk ke QuizDOT
                        </h2>
                        <p className="mt-1 text-sm text-[#475569]">
                            Masukkan identitas peserta untuk memulai sesi kuis
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-6 flex flex-col gap-5"
                    >
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="quizdot-username"
                                className="text-sm font-medium text-[#0F172A]"
                            >
                                Nama pengguna atau email
                            </label>
                            <input
                                id="quizdot-username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                value={username}
                                onChange={(event) => {
                                    const value = event.target.value;
                                    setUsername(value);
                                    if (errors.username) {
                                        setErrors((prev) => ({
                                            ...prev,
                                            username: validate(value, password)
                                                .username,
                                        }));
                                    }
                                }}
                                placeholder="Contoh: dandi.pratama"
                                aria-invalid={Boolean(errors.username)}
                                aria-describedby={
                                    errors.username
                                        ? 'username-error'
                                        : undefined
                                }
                                className={`h-11 w-full rounded-[10px] border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                                    errors.username
                                        ? 'border-[#DC2626]'
                                        : 'border-[#E2E8F0]'
                                }`}
                            />
                            {errors.username && (
                                <p
                                    id="username-error"
                                    role="alert"
                                    className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                                >
                                    <AlertCircle
                                        aria-hidden="true"
                                        className="size-4 shrink-0"
                                        strokeWidth={1.5}
                                    />
                                    <span>{errors.username}</span>
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="quizdot-password"
                                className="text-sm font-medium text-[#0F172A]"
                            >
                                Kata sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="quizdot-password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        setPassword(value);
                                        if (errors.password) {
                                            setErrors((prev) => ({
                                                ...prev,
                                                password: validate(
                                                    username,
                                                    value,
                                                ).password,
                                            }));
                                        }
                                    }}
                                    placeholder="Minimal 4 karakter"
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={
                                        errors.password
                                            ? 'password-error'
                                            : undefined
                                    }
                                    className={`h-11 w-full rounded-[10px] border bg-[#FFFFFF] pr-11 pl-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                                        errors.password
                                            ? 'border-[#DC2626]'
                                            : 'border-[#E2E8F0]'
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? 'Sembunyikan kata sandi'
                                            : 'Tampilkan kata sandi'
                                    }
                                    className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#64748B] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                                >
                                    {showPassword ? (
                                        <EyeOff
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                    ) : (
                                        <Eye
                                            className="size-4"
                                            strokeWidth={1.5}
                                        />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p
                                    id="password-error"
                                    role="alert"
                                    className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                                >
                                    <AlertCircle
                                        aria-hidden="true"
                                        className="size-4 shrink-0"
                                        strokeWidth={1.5}
                                    />
                                    <span>{errors.password}</span>
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                        >
                            Masuk
                        </button>
                    </form>

                    <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                        <div className="flex flex-col gap-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-[#64748B]">
                                    Akun demo
                                </span>
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-[#0F172A]">
                                    <span>{DUMMY_ACCOUNT.email}</span>
                                    <span className="text-[#CBD5E1]">/</span>
                                    <span>{DUMMY_ACCOUNT.password}</span>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setUsername(DUMMY_ACCOUNT.email);
                                    setPassword(DUMMY_ACCOUNT.password);
                                    setErrors({});
                                }}
                                className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] active:scale-[0.98]"
                            >
                                Isi Akun Demo
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
