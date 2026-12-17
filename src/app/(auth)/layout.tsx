import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import Logo from "@/components/layout/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-secondary p-12 text-secondary-content lg:flex lg:flex-col">
        <Logo light />
        <div className="my-auto max-w-md">
          <p className="text-5xl font-semibold leading-[1.05] tracking-tight text-white">
            Your blood group is someone&apos;s <span className="text-rose-400">search query.</span>
          </p>
          <p className="mt-6 text-lg text-secondary-content/70">
            Register once. When a patient near you needs your group, they can find you in seconds.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-3 opacity-80">
          {["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"].map((g) => (
            <span key={g} className="rounded-xl border border-white/10 py-3 text-center text-lg font-semibold text-white/80">
              {g}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
      </aside>
      <main className="flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <span className="lg:hidden">
            <Logo />
          </span>
          <Link href="/" className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary">
            <FiArrowLeft /> Back to home
          </Link>
        </div>
        <div className="mx-auto my-auto w-full max-w-xl py-10">{children}</div>
      </main>
    </div>
  );
}
