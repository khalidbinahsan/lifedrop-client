"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiArrowLeft, FiCalendar, FiClock, FiHome, FiMapPin, FiUser } from "react-icons/fi";
import { BloodBadge, StatusBadge } from "@/components/ui/Badges";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { ErrorState, Spinner } from "@/components/ui/Feedback";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

export default function DonationRequestDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { me } = useMe();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const { data: request, isPending, isError, error, refetch } = useQuery({
    queryKey: ["donation-request", id],
    queryFn: async () => (await api.get<DonationRequest>(`/donation-requests/${id}`)).data,
  });

  const donate = useMutation({
    mutationFn: async () => (await api.patch<DonationRequest>(`/donation-requests/${id}/donate`)).data,
    onSuccess: (updated) => {
      queryClient.setQueryData(["donation-request", id], updated);
      queryClient.invalidateQueries({ queryKey: ["public-requests"] });
      toast.success("Thank you! The requester can now see you are coming.");
      setOpen(false);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  if (isPending) return <Spinner label="Loading request" />;
  if (isError || !request)
    return (
      <div className="container-x py-16">
        <ErrorState message={errorMessage(error, "Request not found")} onRetry={() => refetch()} />
      </div>
    );

  const isOwn = me?.email === request.requesterEmail;
  const canDonate = request.status === "pending" && !isOwn && me?.status !== "blocked";

  const details = [
    { icon: FiUser, label: "Requested by", value: `${request.requesterName} (${request.requesterEmail})` },
    { icon: FiHome, label: "Hospital", value: request.hospitalName },
    { icon: FiMapPin, label: "Address", value: `${request.fullAddress}, ${request.recipientUpazila}, ${request.recipientDistrict}` },
    { icon: FiCalendar, label: "Donation date", value: formatDate(request.donationDate) },
    { icon: FiClock, label: "Donation time", value: formatTime(request.donationTime) },
  ];

  return (
    <div className="container-x py-10 lg:py-14">
      <Link href="/donation-requests" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary">
        <FiArrowLeft /> All requests
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <article className="card-surface p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <StatusBadge status={request.status} />
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{request.recipientName}</h1>
              <p className="mt-2 text-muted">
                needs <strong className="text-ink">{request.bloodGroup}</strong> blood at {request.hospitalName}
              </p>
            </div>
            <BloodBadge group={request.bloodGroup} size="lg" />
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                  <dd className="mt-0.5 break-words font-medium text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 rounded-2xl bg-base-200 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Message from the requester</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-ink">{request.requestMessage}</p>
          </div>
        </article>

        <aside className="h-fit rounded-box bg-secondary p-6 text-secondary-content sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold text-white">Can you donate?</h2>
          {request.status === "pending" ? (
            <p className="mt-2 text-sm text-secondary-content/70">
              Confirm only if you can reach {request.hospitalName} on {formatDate(request.donationDate)} at {formatTime(request.donationTime)}.
            </p>
          ) : (
            <p className="mt-2 text-sm text-secondary-content/70">This request already has a donor or is closed.</p>
          )}
          {request.donor && (
            <div className="mt-5 rounded-2xl bg-white/[0.06] p-4 text-sm">
              <p className="text-secondary-content/60">Donor</p>
              <p className="font-semibold text-white">{request.donor.name}</p>
              <p className="text-secondary-content/70">{request.donor.email}</p>
            </div>
          )}
          <button className="btn btn-primary btn-lg mt-6 w-full rounded-full" disabled={!canDonate} onClick={() => setOpen(true)}>
            Donate
          </button>
          {isOwn && <p className="mt-3 text-center text-xs text-secondary-content/60">This is your own request.</p>}
          {me?.status === "blocked" && <p className="mt-3 text-center text-xs text-rose-300">Your account is blocked.</p>}
        </aside>
      </div>

      <ConfirmModal
        open={open}
        title="Confirm your donation"
        confirmLabel="Confirm donation"
        loading={donate.isPending}
        onClose={() => setOpen(false)}
        onConfirm={() => donate.mutate()}
      >
        <p>The requester will see your name and email, and the request will move to in progress.</p>
        <div className="mt-5 grid gap-4">
          <label className="block">
            <span className="field-label">Donor name</span>
            <input className="field-input" value={me?.name ?? ""} readOnly />
          </label>
          <label className="block">
            <span className="field-label">Donor email</span>
            <input className="field-input" value={me?.email ?? ""} readOnly />
          </label>
        </div>
      </ConfirmModal>
    </div>
  );
}
