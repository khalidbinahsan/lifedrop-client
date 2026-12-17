"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import GiveFundModal from "@/components/funding/GiveFundModal";
import Avatar from "@/components/ui/Avatar";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import PageIntro from "@/components/ui/PageIntro";
import Pagination from "@/components/ui/Pagination";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import type { Funding, Paged } from "@/lib/types";

export default function FundingPage() {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["fundings", page],
    queryFn: async () => (await api.get<Paged<Funding> & { totalAmount: number }>("/fundings", { params: { page, limit: 10 } })).data,
  });

  return (
    <>
      <PageIntro eyebrow="Community fund" title="Small gifts, real blood bags" lead="Every fund is listed here. Money goes to screening tests, blood bags and transport for patients in need.">
        <button className="btn-brand btn-lg h-14 shrink-0 gap-2" onClick={() => setOpen(true)}>
          <FiHeart /> Give fund
        </button>
      </PageIntro>

      <section className="container-x py-12">
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-box bg-primary p-6 text-primary-content">
            <p className="text-sm text-white/80">Total raised</p>
            <p className="mt-1 text-4xl font-semibold">{data ? formatMoney(data.totalAmount) : "—"}</p>
          </div>
          <div className="card-surface p-6">
            <p className="text-sm text-muted">Gifts received</p>
            <p className="mt-1 text-4xl font-semibold text-ink">{data?.total ?? "—"}</p>
          </div>
        </div>

        {isError && <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />}
        {isPending && <div className="skeleton h-80 rounded-box" />}
        {data && data.items.length === 0 && <EmptyState title="No funds yet" text="Be the first to support the community fund." />}
        {data && data.items.length > 0 && (
          <div className="card-surface overflow-x-auto">
            <table className="table">
              <thead>
                <tr className="text-muted">
                  <th>#</th>
                  <th>Given by</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((f, i) => (
                  <tr key={f._id} className="hover:bg-base-200/60">
                    <td className="text-muted">{(page - 1) * data.limit + i + 1}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar src={f.userImage} name={f.userName} size="size-9" />
                        <span className="font-medium text-ink">{f.userName}</span>
                      </div>
                    </td>
                    <td className="font-semibold text-ink">{formatMoney(f.amount)}</td>
                    <td className="text-muted">{formatDate(f.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-8">
          <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
        </div>
      </section>

      <GiveFundModal
        open={open}
        onClose={() => setOpen(false)}
        onPaid={() => {
          setOpen(false);
          setPage(1);
          refetch();
        }}
      />
    </>
  );
}
