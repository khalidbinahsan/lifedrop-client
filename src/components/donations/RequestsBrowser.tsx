"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import Pagination from "@/components/ui/Pagination";
import { api, errorMessage } from "@/lib/api";
import { DONATION_STATUSES, STATUS_LABEL } from "@/lib/constants";
import type { DonationRequest, Paged } from "@/lib/types";
import DonationTable, { type TableMode } from "./DonationTable";

export default function RequestsBrowser({ endpoint, mode }: { endpoint: string; mode: TableMode }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");

  const { data, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["requests", endpoint, page, status],
    queryFn: async () => (await api.get<Paged<DonationRequest>>(endpoint, { params: { page, limit: 8, status: status || undefined } })).data,
    placeholderData: keepPreviousData,
  });

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by status">
        {["", ...DONATION_STATUSES].map((s) => (
          <button
            key={s || "all"}
            role="tab"
            aria-selected={status === s}
            onClick={() => {
              setStatus(s);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${status === s ? "bg-secondary text-white" : "bg-base-100 text-ink ring-1 ring-base-300 hover:ring-ink/30"}`}
          >
            {s ? STATUS_LABEL[s] : "All"}
          </button>
        ))}
        {isFetching && !isPending && <span className="loading loading-spinner loading-xs ml-2 text-primary" />}
        {data && <span className="ml-auto text-sm text-muted">{data.total} total</span>}
      </div>

      {isError && <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />}
      {isPending && <div className="skeleton h-96 rounded-box" />}
      {data && data.items.length === 0 && (
        <EmptyState
          title={status ? `No ${STATUS_LABEL[status].toLowerCase()} requests` : "No donation requests yet"}
          action={
            mode === "owner" && !status ? (
              <Link href="/dashboard/create-donation-request" className="btn-brand gap-2">
                <FiPlus /> Create a request
              </Link>
            ) : undefined
          }
        />
      )}
      {data && data.items.length > 0 && <DonationTable items={data.items} mode={mode} />}
      <div className="mt-6">
        <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
      </div>
    </div>
  );
}
