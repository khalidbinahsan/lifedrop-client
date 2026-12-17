"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiArrowRight, FiDollarSign, FiDroplet, FiPlus, FiUsers } from "react-icons/fi";
import StatsCharts from "@/components/dashboard/StatsCharts";
import DonationTable from "@/components/donations/DonationTable";
import { ErrorState } from "@/components/ui/Feedback";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import type { AppUser, DashboardStats, DonationRequest, Paged } from "@/lib/types";

function Welcome({ me }: { me: AppUser }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return (
    <section className="relative overflow-hidden rounded-box bg-secondary p-7 text-secondary-content sm:p-10">
      <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
      <p className="relative text-sm font-medium text-rose-300">{greeting}</p>
      <h1 className="relative mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Welcome back, {me.name.split(" ")[0]}!</h1>
      <p className="relative mt-3 max-w-xl text-secondary-content/70">
        {me.role === "donor"
          ? "Thank you for being ready to give. Here are your latest requests."
          : "Here is how the Lifedrop community is doing today."}
      </p>
      <div className="relative mt-6 flex flex-wrap gap-3">
        <Link href="/dashboard/create-donation-request" className="btn btn-primary gap-2 rounded-full px-5">
          <FiPlus /> New request
        </Link>
        <Link href="/donation-requests" className="btn gap-2 rounded-full border-white/20 bg-white/10 px-5 text-white hover:bg-white/20">
          Browse open requests
        </Link>
      </div>
    </section>
  );
}

function RecentRequests() {
  const { data, isPending } = useQuery({
    queryKey: ["requests", "/donation-requests/mine", "recent"],
    queryFn: async () => (await api.get<Paged<DonationRequest>>("/donation-requests/mine", { params: { limit: 3 } })).data,
  });
  if (isPending) return <div className="skeleton h-56 rounded-box" />;
  // Hidden when the user has not created any request yet.
  if (!data || data.items.length === 0) return null;
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-ink">My recent donation requests</h2>
          <p className="text-sm text-muted">Your three latest requests</p>
        </div>
      </div>
      <DonationTable items={data.items} mode="owner" />
      <div className="mt-5 flex justify-center">
        <Link href="/dashboard/my-donation-requests" className="btn-brand gap-2">
          View my all request <FiArrowRight />
        </Link>
      </div>
    </section>
  );
}

function StaffStats() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => (await api.get<DashboardStats>("/stats/dashboard")).data,
  });
  if (isError) return <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />;

  const cards = [
    { label: "Total donors", value: data?.totalDonors.toLocaleString(), icon: FiUsers, tone: "bg-accent text-primary" },
    { label: "Total funding", value: data ? formatMoney(data.totalFunding) : undefined, icon: FiDollarSign, tone: "bg-emerald-50 text-emerald-700" },
    { label: "Blood donation requests", value: data?.totalRequests.toLocaleString(), icon: FiDroplet, tone: "bg-sky-50 text-sky-700" },
  ];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="card-surface flex h-full items-center gap-5 p-6">
            <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${tone}`}>
              <Icon className="size-6" />
            </span>
            <div>
              <p className="text-3xl font-semibold tracking-tight text-ink">{isPending ? <span className="skeleton inline-block h-8 w-16 align-middle" /> : value}</p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>
      {isPending ? <div className="skeleton h-96 rounded-box" /> : data && <StatsCharts stats={data} />}
    </>
  );
}

export default function DashboardHome() {
  const { me } = useMe();
  if (!me) return null;
  const staff = me.role === "admin" || me.role === "volunteer";

  return (
    <div className="space-y-8">
      <Welcome me={me} />
      {staff ? <StaffStats /> : <RecentRequests />}
    </div>
  );
}
