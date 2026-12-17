"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import RequestCard from "@/components/donations/RequestCard";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import PageIntro from "@/components/ui/PageIntro";
import Pagination from "@/components/ui/Pagination";
import { api, errorMessage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import type { DonationRequest, Paged } from "@/lib/types";

export default function DonationRequestsPage() {
  const [page, setPage] = useState(1);
  const [bloodGroup, setBloodGroup] = useState("");

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["public-requests", page, bloodGroup],
    queryFn: async () =>
      (await api.get<Paged<DonationRequest>>("/donation-requests/public", { params: { page, limit: 9, bloodGroup: bloodGroup || undefined } })).data,
  });

  return (
    <>
      <PageIntro eyebrow="Donation requests" title="Every open request, in one place" lead="These patients still need a donor. Open a request to see the details and confirm that you will donate." />

      <section className="container-x py-12">
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by blood group">
          {["", ...BLOOD_GROUPS].map((g) => (
            <button
              key={g || "all"}
              onClick={() => {
                setBloodGroup(g);
                setPage(1);
              }}
              className={`btn btn-sm rounded-full px-4 ${bloodGroup === g ? "btn-primary" : "border-base-300 bg-base-100 font-medium shadow-none"}`}
            >
              {g || "All groups"}
            </button>
          ))}
          {data && <span className="ml-auto text-sm text-muted">{data.total} open request{data.total === 1 ? "" : "s"}</span>}
        </div>

        {isError && <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isPending && Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-72 rounded-box" />)}
          {data?.items.map((request) => (
            <RequestCard key={request._id} request={request} />
          ))}
        </div>
        {data?.items.length === 0 && <EmptyState title="No open requests" text={bloodGroup ? `No pending requests for ${bloodGroup} right now.` : "Every request has a donor. Check back soon."} />}
        <div className="mt-10">
          <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
        </div>
      </section>
    </>
  );
}
