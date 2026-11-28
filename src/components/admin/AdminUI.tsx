import { AlertTriangle, CheckCircle2, X } from "lucide-react";

export function ToastBanner({
  toast,
  onClose,
}: {
  toast: { type: "success" | "error"; message: string } | null;
  onClose: () => void;
}) {
  if (!toast) return null;

  const isError = toast.type === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl max-w-md ${
        isError
          ? "border-red-400 bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100"
          : "border-[#4F7C82] bg-[#0B2E33] text-[#B8E3E9]"
      }`}
    >
      {isError ? (
        <AlertTriangle size={18} className="shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
      )}
      <span className="flex-1">{toast.message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="p-1 rounded-md hover:bg-white/10 transition-colors"
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  loading = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041214]/70 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-xl border theme-border theme-surface p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 id="confirm-dialog-title" className="text-lg font-bold theme-text">
              {title}
            </h2>
            <p className="mt-1.5 text-sm theme-text-muted leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-lg border theme-border px-4 py-2 text-sm font-semibold theme-text hover:border-[#4F7C82] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 transition-colors"
          >
            {loading ? "Working..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
