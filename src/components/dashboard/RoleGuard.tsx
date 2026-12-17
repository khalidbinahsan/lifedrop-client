"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui/Feedback";
import { useMe } from "@/hooks/useMe";
import type { Role } from "@/lib/types";

export default function RoleGuard({ roles, children }: { roles: Role[]; children: React.ReactNode }) {
  const { me } = useMe();
  if (!me) return null;
  if (!roles.includes(me.role)) {
    return (
      <EmptyState
        title="You do not have access to this page"
        text="This page is for staff members only."
        action={
          <Link href="/dashboard" className="btn-brand">
            Go to dashboard
          </Link>
        }
      />
    );
  }
  return <>{children}</>;
}
