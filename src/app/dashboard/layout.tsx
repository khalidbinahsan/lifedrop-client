"use client";

import { useState } from "react";
import { FiAlertTriangle, FiMenu } from "react-icons/fi";
import Sidebar from "@/components/dashboard/Sidebar";
import Chatbot from "@/components/layout/Chatbot";
import Logo from "@/components/layout/Logo";
import { ErrorState, Spinner } from "@/components/ui/Feedback";
import { useMe } from "@/hooks/useMe";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { me, isLoading, session } = useMe();
  const [open, setOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Spinner label="Loading your dashboard" />
      </div>
    );
  }

  if (!session || !me) {
    return (
      <div className="grid min-h-dvh place-items-center p-6">
        <ErrorState message="We could not load your account. Please refresh the page or log in again." onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className={`drawer min-h-dvh lg:drawer-open ${open ? "drawer-open" : ""}`}>
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" checked={open} onChange={(e) => setOpen(e.target.checked)} />
      <div className="drawer-content flex min-w-0 flex-col bg-base-200/60">
        {/* Mobile and tablet only: opens the sidebar */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-base-300 bg-base-100 px-4 py-3 lg:hidden">
          <Logo />
          <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-circle" aria-label="Open menu">
            <FiMenu className="size-5" />
          </label>
        </div>
        {me.status === "blocked" && (
          <div className="flex items-center gap-3 border-b border-rose-200 bg-rose-50 px-6 py-3 text-sm text-rose-800">
            <FiAlertTriangle className="shrink-0" /> Your account is blocked. You cannot create requests or donate until an admin unblocks you.
          </div>
        )}
        <main className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
      </div>
      <div className="drawer-side z-40">
        <label htmlFor="dashboard-drawer" aria-label="Close menu" className="drawer-overlay" />
        <Sidebar me={me} onNavigate={() => setOpen(false)} />
      </div>
      <Chatbot />
    </div>
  );
}
