"use client";

import DashHeader from "@/components/dashboard/DashHeader";
import RoleGuard from "@/components/dashboard/RoleGuard";
import RequestsBrowser from "@/components/donations/RequestsBrowser";
import { useMe } from "@/hooks/useMe";

export default function AllBloodDonationRequestsPage() {
  const { me } = useMe();
  const isAdmin = me?.role === "admin";
  return (
    <RoleGuard roles={["admin", "volunteer"]}>
      <DashHeader
        title="All blood donation requests"
        text={isAdmin ? "Manage requests from every user." : "As a volunteer you can update the status of any request."}
      />
      <RequestsBrowser endpoint="/donation-requests" mode={isAdmin ? "admin" : "volunteer"} />
    </RoleGuard>
  );
}
