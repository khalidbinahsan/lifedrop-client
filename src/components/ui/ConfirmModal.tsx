"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ConfirmModal({
  open,
  title,
  children,
  confirmLabel = "Confirm",
  danger = false,
  loading = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  children?: ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="modal modal-bottom sm:modal-middle" onClose={onClose}>
      <div className="modal-box rounded-box p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-ink">{title}</h3>
        <div className="mt-3 text-muted">{children}</div>
        <div className="modal-action mt-7">
          <button className="btn-ghost-brand btn" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className={`btn rounded-full px-6 ${danger ? "btn-error" : "btn-primary"}`} onClick={onConfirm} disabled={loading}>
            {loading && <span className="loading loading-spinner loading-sm" />}
            {confirmLabel}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
}
