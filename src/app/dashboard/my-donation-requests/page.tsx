"use client";

import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import DashHeader from "@/components/dashboard/DashHeader";
import RequestsBrowser from "@/components/donations/RequestsBrowser";

export default function MyDonationRequestsPage() {
  return (
    <>
      <DashHeader title="My donation requests" text="Every request you have created, newest first.">
        <Link href="/dashboard/create-donation-request" className="btn-brand gap-2">
          <FiPlus /> New request
        </Link>
      </DashHeader>
      <RequestsBrowser endpoint="/donation-requests/mine" mode="owner" />
    </>
  );
}
