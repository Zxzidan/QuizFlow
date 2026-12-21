import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { QuizAuthShell } from '@/quiz/components/QuizAuthShell';
import { DUMMY_ACCOUNT } from '@/quiz/constants/quizDefaults';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, clearErrors, reset } =
        useForm({
            email: '',
            password: '',
            remember: false,
        });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post(store.url(), {
            onSuccess: () => {
                reset('password');
            },
        });
    };

    const fillDemoAccount = () => {
        setData({
            email: DUMMY_ACCOUNT.email,
            password: DUMMY_ACCOUNT.password,
            remember: data.remember,
        });
        clearErrors();
    };

    return (
        <>
            <Head title="Masuk" />

            <QuizAuthShell
                heading="Masuk ke QuizDOT"
                description="Gunakan email dan kata sandi akun Anda untuk mengakses kuis interaktif dan melanjutkan sesi tersimpan"
            >
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                        Masuk akun
                    </h2>
                    <p className="mt-1 text-sm text-[#475569]">
                        Belum punya akun?{' '}
                        <Link
                            href={register()}
                            className="font-medium text-[#15803D] transition-colors duration-150 hover:text-[#166534] hover:underline"
                        >
                            Daftar sekarang
                        </Link>
                    </p>
                </div>

                {status && (
                    <div
                        role="status"
                        className="mb-5 rounded-[10px] border border-[#16A34A]/30 bg-[#DCFCE7] px-3.5 py-2.5 text-sm font-medium text-[#166534]"
                    >
                        {status}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                >
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-[#0F172A]"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoFocus
                            autoComplete="email"
                            value={data.email}
                            onChange={(event) => {
                                setData('email', event.target.value);
                                if (errors.email) {
                                    clearErrors('email');
                                }
                            }}
                            placeholder="nama@email.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                                errors.email ? 'email-error' : undefined
                            }
                            className={`h-11 w-full rounded-[10px] border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                                errors.email
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0]'
                            }`}
                        />
                        {errors.email && (
                            <p
                                id="email-error"
                                role="alert"
                                className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                            >
                                <AlertCircle
                                    aria-hidden="true"
                                    className="size-4 shrink-0"
                                    strokeWidth={1.5}
                                />
                                <span>{errors.email}</span>
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-3">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium text-[#0F172A]"
                            >
                                Kata sandi
                            </label>
                            {canResetPassword && (
                                <Link
                                    href={request()}
                                    className="text-xs font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
                                >
                                    Lupa kata sandi
                                </Link>
                            )}
                        </div>

                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                autoComplete="current-password"
                                value={data.password}
                                onChange={(event) => {
                                    setData('password', event.target.value);
                                    if (errors.password) {
                                        clearErrors('password');
                                    }
                                }}
                                placeholder="Masukkan kata sandi"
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
                                onClick={() => setShowPassword((prev) => !prev)}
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
                                    <Eye className="size-4" strokeWidth={1.5} />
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

                    <label
                        htmlFor="remember"
                        className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#475569] select-none"
                    >
                        <input
                            id="remember"
                            name="remember"
                            type="checkbox"
                            checked={data.remember}
                            onChange={(event) =>
                                setData('remember', event.target.checked)
                            }
                            className="size-4 rounded border-[#CBD5E1] accent-[#15803D]"
                        />
                        <span>Ingat saya</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        data-test="login-button"
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
                    >
                        {processing && (
                            <Loader2
                                aria-hidden="true"
                                className="size-4 animate-spin"
                                strokeWidth={1.5}
                            />
                        )}
                        <span>{processing ? 'Memproses' : 'Masuk'}</span>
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
                            onClick={fillDemoAccount}
                            className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] active:scale-[0.98]"
                        >
                            Isi Akun Demo
                        </button>
                    </div>
                </div>
            </QuizAuthShell>
        </>
    );
}
