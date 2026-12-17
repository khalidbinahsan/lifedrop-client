import Link from "next/link";

export function DropMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 2.5c5.6 7 10 12.4 10 17.6A10 10 0 0 1 6 20.1C6 14.9 10.4 9.5 16 2.5Z" fill="currentColor" />
      <path d="M11.5 20.5a4.5 4.5 0 0 0 4.5 4.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".9" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="Lifedrop home">
      <span className="text-primary">
        <DropMark className="size-8" />
      </span>
      <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Life<span className="text-primary">drop</span>
      </span>
    </Link>
  );
}
