import { AlertCircle, FolderOpen, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

export function LoadingState({ label = "Loading Sofotonic..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[45vh] flex flex-col items-center justify-center gap-4 px-6 py-16 text-center"
    >
      <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0B2E33] border border-[#4F7C82]/40">
        <img src="/logo.png" alt="Sofotonic logo" className="w-9 h-9 object-contain" />
        <Loader2
          size={20}
          className="animate-spin text-[#B8E3E9] absolute -bottom-2 -right-2 bg-[#0B2E33] rounded-full p-0.5"
        />
      </div>
      <p className="text-sm font-medium theme-text-muted">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  onReset,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onReset?: () => void;
}) {
  return (
    <div className="rounded-xl border theme-border theme-surface p-10 text-center max-w-lg mx-auto">
      <div className="w-12 h-12 rounded-xl bg-[#B8E3E9]/35 text-[#0B2E33] dark:text-[#B8E3E9] flex items-center justify-center mx-auto mb-4">
        <FolderOpen size={22} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold theme-text">{title}</h3>
      <p className="mt-2 text-sm theme-text-muted leading-relaxed">{description}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 inline-flex items-center justify-center rounded-lg theme-btn-primary px-4 py-2 text-sm font-semibold transition-colors"
        >
          {actionLabel || "Reset filters"}
        </button>
      )}
      {actionTo && actionLabel && !onReset && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex items-center justify-center rounded-lg theme-btn-primary px-4 py-2 text-sm font-semibold transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "We could not load this section right now. Please try again or reach out directly.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border theme-border theme-surface p-8 text-center max-w-lg mx-auto"
    >
      <div className="w-12 h-12 rounded-xl bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center mx-auto mb-4">
        <AlertCircle size={22} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold theme-text">{title}</h3>
      <p className="mt-2 text-sm theme-text-muted leading-relaxed">{description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-[#4F7C82] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B2E33] transition-colors"
          >
            Try Again
          </button>
        )}
        <Link
          to="/contact"
          className="rounded-lg border theme-border px-4 py-2 text-sm font-semibold theme-text hover:bg-[#B8E3E9]/20 transition-colors"
        >
          Contact Tanveer
        </Link>
      </div>
    </div>
  );
}
