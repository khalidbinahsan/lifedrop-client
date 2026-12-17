"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { CONTACT } from "@/lib/constants";
import Logo from "./Logo";

const columns = [
  {
    title: "Platform",
    links: [
      { href: "/donation-requests", label: "Donation requests" },
      { href: "/search", label: "Find donors" },
      { href: "/funding", label: "Community fund" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { href: "/register", label: "Become a donor" },
      { href: "/dashboard/create-donation-request", label: "Request blood" },
      { href: "/#eligibility", label: "Who can donate" },
      { href: "/#contact", label: "Contact us" },
    ],
  },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebookF },
  { href: "https://x.com", label: "X", icon: FaXTwitter },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-secondary text-secondary-content">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-content/70">
            A volunteer-run network that connects blood donors with patients in every district of Bangladesh.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-secondary-content/80 transition hover:border-primary hover:bg-primary hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-secondary-content/70 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Reach us</h3>
          <ul className="mt-4 space-y-3 text-sm text-secondary-content/70">
            <li className="flex gap-3">
              <FiPhone className="mt-0.5 shrink-0 text-primary" /> {CONTACT.phone}
            </li>
            <li className="flex gap-3">
              <FiMail className="mt-0.5 shrink-0 text-primary" /> {CONTACT.email}
            </li>
            <li className="flex gap-3">
              <FiMapPin className="mt-0.5 shrink-0 text-primary" /> {CONTACT.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-secondary-content/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Lifedrop. Every donation counts.</p>
          <p>Emergency? Call 999 or go to the nearest hospital.</p>
        </div>
      </div>
    </footer>
  );
}
