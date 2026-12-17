import type { ReactNode } from "react";

export default function DashHeader({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h1>
        {text && <p className="mt-1.5 text-muted">{text}</p>}
      </div>
      {children}
    </div>
  );
}
