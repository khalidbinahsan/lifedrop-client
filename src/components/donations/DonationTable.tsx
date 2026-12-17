"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiCheck, FiEdit2, FiEye, FiTrash2, FiX } from "react-icons/fi";
import { BloodBadge, StatusBadge } from "@/components/ui/Badges";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { api, errorMessage } from "@/lib/api";
import { DONATION_STATUSES, STATUS_LABEL } from "@/lib/constants";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest, DonationStatus } from "@/lib/types";

/**
 * owner     - requester managing own requests (done/cancel while in progress, edit, delete, view)
 * admin     - same as owner, for every request
 * volunteer - may only change the status (and view)
 */
export type TableMode = "owner" | "admin" | "volunteer";

export default function DonationTable({ items, mode }: { items: DonationRequest[]; mode: TableMode }) {
  const queryClient = useQueryClient();
  const [toDelete, setToDelete] = useState<DonationRequest | null>(null);

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["requests"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
  };

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: DonationStatus }) => api.patch(`/donation-requests/${id}/status`, { status }),
    onSuccess: (_res, { status }) => {
      toast.success(`Marked as ${STATUS_LABEL[status].toLowerCase()}`);
      refresh();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/donation-requests/${id}`),
    onSuccess: () => {
      toast.success("Request deleted");
      setToDelete(null);
      refresh();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const busy = statusMutation.isPending ? statusMutation.variables?.id : null;

  return (
    <>
      <div className="card-surface overflow-x-auto">
        <table className="table">
          <thead>
            <tr className="whitespace-nowrap text-muted">
              <th>Recipient</th>
              <th>Location</th>
              <th>Date &amp; time</th>
              <th>Group</th>
              <th>Status</th>
              <th>Donor</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r._id} className="align-middle hover:bg-base-200/50">
                <td>
                  <p className="font-semibold text-ink">{r.recipientName}</p>
                  {mode !== "owner" && <p className="text-xs text-muted">by {r.requesterName}</p>}
                </td>
                <td className="whitespace-nowrap">
                  {r.recipientUpazila}, <span className="text-muted">{r.recipientDistrict}</span>
                </td>
                <td className="whitespace-nowrap">
                  {formatDate(r.donationDate)}
                  <span className="block text-xs text-muted">{formatTime(r.donationTime)}</span>
                </td>
                <td>
                  <BloodBadge group={r.bloodGroup} size="sm" />
                </td>
                <td>
                  {mode === "volunteer" ? (
                    <select
                      className="select select-sm w-36 rounded-lg border-base-300"
                      value={r.status}
                      disabled={busy === r._id}
                      onChange={(e) => statusMutation.mutate({ id: r._id, status: e.target.value as DonationStatus })}
                      aria-label="Change status"
                    >
                      {DONATION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <StatusBadge status={r.status} />
                  )}
                </td>
                <td className="min-w-40">
                  {r.status === "inprogress" && r.donor ? (
                    <>
                      <p className="font-medium text-ink">{r.donor.name}</p>
                      <p className="text-xs text-muted">{r.donor.email}</p>
                    </>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td>
                  <div className="flex items-center justify-end gap-1">
                    {mode !== "volunteer" && r.status === "inprogress" && (
                      <>
                        <button
                          className="btn btn-xs h-8 rounded-full border-emerald-200 bg-emerald-50 px-3 text-emerald-800 hover:bg-emerald-100"
                          disabled={busy === r._id}
                          onClick={() => statusMutation.mutate({ id: r._id, status: "done" })}
                        >
                          <FiCheck /> Done
                        </button>
                        <button
                          className="btn btn-xs h-8 rounded-full border-stone-200 bg-stone-100 px-3 text-stone-700 hover:bg-stone-200"
                          disabled={busy === r._id}
                          onClick={() => statusMutation.mutate({ id: r._id, status: "canceled" })}
                        >
                          <FiX /> Cancel
                        </button>
                      </>
                    )}
                    {mode !== "volunteer" && (
                      <>
                        <Link href={`/dashboard/edit-donation-request/${r._id}`} className="btn btn-ghost btn-sm btn-circle" aria-label="Edit request" title="Edit">
                          <FiEdit2 />
                        </Link>
                        <button className="btn btn-ghost btn-sm btn-circle text-primary" onClick={() => setToDelete(r)} aria-label="Delete request" title="Delete">
                          <FiTrash2 />
                        </button>
                      </>
                    )}
                    <Link href={`/donation-requests/${r._id}`} className="btn btn-ghost btn-sm btn-circle" aria-label="View request" title="View">
                      <FiEye />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={!!toDelete}
        danger
        title="Delete this request?"
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onClose={() => setToDelete(null)}
        onConfirm={() => toDelete && deleteMutation.mutate(toDelete._id)}
      >
        The request for <strong className="text-ink">{toDelete?.recipientName}</strong> will be removed permanently.
      </ConfirmModal>
    </>
  );
}
