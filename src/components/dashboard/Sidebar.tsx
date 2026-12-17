"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import { FiDollarSign, FiDroplet, FiFilePlus, FiGlobe, FiHome, FiList, FiLogOut, FiUser, FiUsers } from "react-icons/fi";
import { useLogout } from "@/components/layout/UserMenu";
import Logo from "@/components/layout/Logo";
import Avatar from "@/components/ui/Avatar";
import { RoleBadge } from "@/components/ui/Badges";
import type { AppUser } from "@/lib/types";

type NavItem = { href: string; label: string; icon: IconType };

function navFor(role: AppUser["role"]): { title: string; items: NavItem[] }[] {
  const groups = [
    {
      title: "Overview",
      items: [
        { href: "/dashboard", label: "Dashboard", icon: FiHome },
        { href: "/dashboard/profile", label: "Profile", icon: FiUser },
      ],
    },
    {
      title: "My requests",
      items: [
        { href: "/dashboard/my-donation-requests", label: "My donation requests", icon: FiList },
        { href: "/dashboard/create-donation-request", label: "Create request", icon: FiFilePlus },
      ],
    },
  ];
  const manage: NavItem[] = [];
  if (role === "admin") manage.push({ href: "/dashboard/all-users", label: "All users", icon: FiUsers });
  if (role === "admin" || role === "volunteer") {
    manage.push({ href: "/dashboard/all-blood-donation-request", label: "All blood requests", icon: FiDroplet });
  }
  if (manage.length) groups.push({ title: "Manage", items: manage });
  groups.push({
    title: "Community",
    items: [
      { href: "/funding", label: "Funding", icon: FiDollarSign },
      { href: "/", label: "Back to website", icon: FiGlobe },
    ],
  });
  return groups;
}

export default function Sidebar({ me, onNavigate }: { me: AppUser; onNavigate?: () => void }) {
  const pathname = usePathname();
  const logout = useLogout();

  return (
    <aside className="flex min-h-full w-72 flex-col bg-secondary px-4 py-6 text-secondary-content">
      <div className="px-2">
        <Logo light />
      </div>

      <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
        <Avatar src={me.image} name={me.name} size="size-11" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-white">{me.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <RoleBadge role={me.role} />
            {me.status === "blocked" && <span className="text-xs font-medium text-rose-300">Blocked</span>}
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-6">
        {navFor(me.role).map((group) => (
          <div key={group.title}>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary-content/45">{group.title}</p>
            <ul className="mt-2 space-y-1">
              {group.items.map(({ href, label, icon: Icon }) => {
                const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href) && href !== "/";
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active ? "bg-primary text-white" : "text-secondary-content/75 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <Icon className="size-4.5 shrink-0" /> {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button onClick={logout} className="mt-6 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-secondary-content/75 transition hover:bg-white/[0.06] hover:text-white">
        <FiLogOut className="size-4.5" /> Logout
      </button>
    </aside>
  );
}
