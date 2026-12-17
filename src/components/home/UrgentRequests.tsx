"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import RequestCard from "@/components/donations/RequestCard";
import { EmptyState } from "@/components/ui/Feedback";
import Reveal from "@/components/ui/Reveal";
import { api } from "@/lib/api";
import type { DonationRequest, Paged } from "@/lib/types";

export default function UrgentRequests() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["public-requests", "home"],
    queryFn: async () => (await api.get<Paged<DonationRequest>>("/donation-requests/public", { params: { limit: 3 } })).data,
  });

  return (
    <section className="bg-base-200/70 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="section-eyebrow">Open requests</span>
            <h2 className="section-title">Patients waiting for a donor</h2>
            <p className="section-lead">The nearest dates come first. Open one to see the hospital and confirm that you will donate.</p>
          </Reveal>
          <Link href="/donation-requests" className="btn-ghost-brand btn shrink-0 gap-2">
            See all requests <FiArrowRight />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isPending &&
            Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-72 rounded-box" />)}
          {data?.items.map((request, i) => (
            <Reveal key={request._id} delay={i * 0.08} className="h-full">
              <RequestCard request={request} />
            </Reveal>
          ))}
        </div>
        {(isError || data?.items.length === 0) && (
          <EmptyState
            title={isError ? "Requests could not be loaded" : "No open requests right now"}
            text="Thanks to our donors, every request has been answered. Check back soon."
          />
        )}
      </div>
    </section>
  );
}
