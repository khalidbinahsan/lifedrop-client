"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  // The menu remembers the page it was opened on, so it closes itself after navigation.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/donation-requests", label: "Donation requests" },
    { href: "/search", label: "Find donors" },
    ...(session ? [{ href: "/funding", label: "Funding" }] : []),
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled ? "border-b border-base-300 bg-base-100/90 backdrop-blur" : "bg-base-100"}`}>
      <nav className="container-x flex h-18 items-center justify-between gap-4">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive(link.href) ? "bg-accent text-accent-content" : "text-ink/80 hover:bg-base-200 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {isPending ? (
            <span className="skeleton size-10 rounded-full" />
          ) : session ? (
            <UserMenu name={session.user.name} email={session.user.email} image={session.user.image} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className="btn btn-ghost rounded-full px-5 font-semibold">
                Login
              </Link>
              <Link href="/register" className="btn-brand btn-sm h-10">
                Join as donor
              </Link>
            </div>
          )}
          <button className="btn btn-ghost btn-circle md:hidden" onClick={() => setMenuPath(open ? null : pathname)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-base-300 bg-base-100 md:hidden">
          <ul className="container-x flex flex-col gap-1 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`block rounded-xl px-4 py-3 font-medium ${isActive(link.href) ? "bg-accent text-accent-content" : "hover:bg-base-200"}`}>
                  {link.label}
                </Link>
              </li>
            ))}
            {!session && !isPending && (
              <li className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="btn-ghost-brand btn">
                  Login
                </Link>
                <Link href="/register" className="btn-brand">
                  Join as donor
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
