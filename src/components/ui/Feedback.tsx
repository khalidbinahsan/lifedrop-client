import type { ReactNode } from "react";

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-muted" role="status">
      <span className="loading loading-ring loading-lg text-primary" />
      <span className="text-sm">{label}…</span>
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-box border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
      <div className="mb-4 grid size-12 place-items-center rounded-full bg-accent text-primary">
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
          <path d="M12 2c4.2 5.2 7.5 9.3 7.5 13.1a7.5 7.5 0 0 1-15 0C4.5 11.3 7.8 7.2 12 2Z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-box border border-rose-200 bg-rose-50 p-6 text-center text-rose-800">
      <p className="font-medium">{message}</p>
      {onRetry && (
        <button className="btn btn-sm mt-3 rounded-full" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
