"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiGrid, FiLogOut, FiUser } from "react-icons/fi";
import Avatar from "@/components/ui/Avatar";
import { clearApiToken } from "@/lib/api";
import { signOut } from "@/lib/auth-client";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return async () => {
    await signOut();
    clearApiToken();
    queryClient.clear();
    toast.success("You are logged out");
    router.push("/");
    router.refresh();
  };
}

export default function UserMenu({ name, email, image }: { name: string; email: string; image?: string | null }) {
  const logout = useLogout();
  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="rounded-full ring-offset-2 transition hover:ring-2 hover:ring-primary/40" aria-label="Account menu">
        <Avatar src={image || undefined} name={name} />
      </button>
      <div tabIndex={0} className="dropdown-content z-50 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl shadow-ink/5">
        <div className="border-b border-base-300 px-3 pb-3 pt-2">
          <p className="truncate font-semibold text-ink">{name}</p>
          <p className="truncate text-sm text-muted">{email}</p>
        </div>
        <ul className="menu w-full p-0 pt-2">
          <li>
            <Link href="/dashboard">
              <FiGrid /> Dashboard
            </Link>
          </li>
          <li>
            <Link href="/dashboard/profile">
              <FiUser /> Profile
            </Link>
          </li>
          <li>
            <button onClick={logout} className="text-primary">
              <FiLogOut /> Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
