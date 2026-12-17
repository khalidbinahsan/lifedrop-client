import Link from "next/link";
import { DropMark } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-primary">
          <DropMark className="size-8" />
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The link may be broken or the page may have been removed.</p>
        <Link href="/" className="btn-brand mt-8">
          Back to home
        </Link>
      </div>
    </main>
  );
}
