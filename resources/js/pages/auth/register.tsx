import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { QuizAuthShell } from '@/quiz/components/QuizAuthShell';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const { data, setData, post, processing, errors, clearErrors, reset } =
        useForm({
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
        });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post(store.url(), {
            onSuccess: () => {
                reset('password', 'password_confirmation');
            },
        });
    };

    return (
        <>
            <Head title="Daftar" />

            <QuizAuthShell
                heading="Buat akun QuizDOT"
                description="Daftarkan akun Anda untuk mulai mengerjakan kuis dari Open Trivia DB dengan pewaktu akurat dan simpan otomatis"
            >
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-[#0F172A]">
                        Daftar akun baru
                    </h2>
                    <p className="mt-1 text-sm text-[#475569]">
                        Sudah punya akun?{' '}
                        <Link
                            href={login()}
                            className="font-medium text-[#15803D] transition-colors duration-150 hover:text-[#166534] hover:underline"
                        >
                            Masuk
                        </Link>
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                >
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium text-[#0F172A]"
                        >
                            Nama lengkap
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            autoFocus
                            autoComplete="name"
                            value={data.name}
                            onChange={(event) => {
                                setData('name', event.target.value);
                                if (errors.name) {
                                    clearErrors('name');
                                }
                            }}
                            placeholder="Nama Anda"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                                errors.name ? 'name-error' : undefined
                            }
                            className={`h-11 w-full rounded-[10px] border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                                errors.name
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0]'
                            }`}
                        />
                        {errors.name && (
                            <p
                                id="name-error"
                                role="alert"
                                className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                            >
                                <AlertCircle
                                    aria-hidden="true"
                                    className="size-4 shrink-0"
                                    strokeWidth={1.5}
                                />
                                <span>{errors.name}</span>
                            </p>
                        )}
                    </div>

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
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-[#0F172A]"
                        >
                            Kata sandi
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                autoComplete="new-password"
                                passwordrules={passwordRules}
                                value={data.password}
                                onChange={(event) => {
                                    setData('password', event.target.value);
                                    if (errors.password) {
                                        clearErrors('password');
                                    }
                                }}
                                placeholder="Minimal 8 karakter"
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

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="password_confirmation"
                            className="text-sm font-medium text-[#0F172A]"
                        >
                            Konfirmasi kata sandi
                        </label>
                        <div className="relative">
                            <input
                                id="password_confirmation"
                                name="password_confirmation"
                                type={showConfirmation ? 'text' : 'password'}
                                required
                                autoComplete="new-password"
                                passwordrules={passwordRules}
                                value={data.password_confirmation}
                                onChange={(event) => {
                                    setData(
                                        'password_confirmation',
                                        event.target.value,
                                    );
                                    if (errors.password_confirmation) {
                                        clearErrors('password_confirmation');
                                    }
                                }}
                                placeholder="Ulangi kata sandi"
                                aria-invalid={Boolean(
                                    errors.password_confirmation,
                                )}
                                aria-describedby={
                                    errors.password_confirmation
                                        ? 'password-confirmation-error'
                                        : undefined
                                }
                                className={`h-11 w-full rounded-[10px] border bg-[#FFFFFF] pr-11 pl-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                                    errors.password_confirmation
                                        ? 'border-[#DC2626]'
                                        : 'border-[#E2E8F0]'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmation((prev) => !prev)
                                }
                                aria-label={
                                    showConfirmation
                                        ? 'Sembunyikan konfirmasi kata sandi'
                                        : 'Tampilkan konfirmasi kata sandi'
                                }
                                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#64748B] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                            >
                                {showConfirmation ? (
                                    <EyeOff
                                        className="size-4"
                                        strokeWidth={1.5}
                                    />
                                ) : (
                                    <Eye className="size-4" strokeWidth={1.5} />
                                )}
                            </button>
                        </div>
                        {errors.password_confirmation && (
                            <p
                                id="password-confirmation-error"
                                role="alert"
                                className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
                            >
                                <AlertCircle
                                    aria-hidden="true"
                                    className="size-4 shrink-0"
                                    strokeWidth={1.5}
                                />
                                <span>{errors.password_confirmation}</span>
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        data-test="register-user-button"
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#15803D] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#94A3B8]"
                    >
                        {processing && (
                            <Loader2
                                aria-hidden="true"
                                className="size-4 animate-spin"
                                strokeWidth={1.5}
                            />
                        )}
                        <span>{processing ? 'Mendaftarkan' : 'Buat Akun'}</span>
                    </button>
                </form>
            </QuizAuthShell>
        </>
    );
}
