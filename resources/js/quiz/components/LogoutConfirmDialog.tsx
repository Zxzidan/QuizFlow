import { useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';

type LogoutConfirmDialogProps = {
    open: boolean;
    onCancel: () => void;
    onConfirm: () => void;
};

export function LogoutConfirmDialog({
    open,
    onCancel,
    onConfirm,
}: LogoutConfirmDialogProps) {
    useEffect(() => {
        if (!open) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onCancel();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onCancel]);

    if (!open) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4"
        >
            <div className="quiz-enter w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC]">
                            <AlertCircle
                                aria-hidden="true"
                                className="size-4 text-[#D97706]"
                                strokeWidth={1.5}
                            />
                        </div>
                        <h2
                            id="logout-dialog-title"
                            className="text-lg font-semibold text-[#0F172A]"
                        >
                            Keluar saat kuis aktif
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        aria-label="Tutup dialog"
                        className="flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                    >
                        <X className="size-4" strokeWidth={1.5} />
                    </button>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#475569]">
                    Progres kuis Anda tetap tersimpan di browser ini, namun
                    waktu hitung mundur akan terus berjalan. Anda dapat
                    melanjutkan sesi saat masuk kembali selama waktu belum
                    habis.
                </p>

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F5F9] active:scale-[0.98]"
                    >
                        Tetap di Kuis
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#DC2626] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#B91C1C] active:scale-[0.98]"
                    >
                        Keluar Sesi
                    </button>
                </div>
            </div>
        </div>
    );
}
