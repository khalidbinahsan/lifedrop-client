"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiMoreVertical, FiShield, FiSlash, FiUnlock, FiUserCheck } from "react-icons/fi";
import DashHeader from "@/components/dashboard/DashHeader";
import RoleGuard from "@/components/dashboard/RoleGuard";
import Avatar from "@/components/ui/Avatar";
import { RoleBadge, StatusBadge } from "@/components/ui/Badges";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import Pagination from "@/components/ui/Pagination";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import type { AppUser, Paged } from "@/lib/types";

type Action = { kind: "status"; value: "active" | "blocked" } | { kind: "role"; value: "volunteer" | "admin" | "donor" };

export default function AllUsersPage() {
  const { me } = useMe();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["users", page, status],
    queryFn: async () => (await api.get<Paged<AppUser>>("/users", { params: { page, limit: 10, status: status || undefined } })).data,
    placeholderData: keepPreviousData,
  });

  const act = useMutation({
    mutationFn: ({ id, action }: { id: string; action: Action }) => api.patch(`/users/${id}/${action.kind}`, { [action.kind]: action.value }),
    onSuccess: (_r, { action }) => {
      toast.success(action.kind === "status" ? (action.value === "blocked" ? "User blocked" : "User unblocked") : `Role changed to ${action.value}`);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  const run = (id: string, action: Action) => {
    (document.activeElement as HTMLElement | null)?.blur(); // closes the dropdown
    act.mutate({ id, action });
  };

  return (
    <RoleGuard roles={["admin"]}>
      <DashHeader title="All users" text="Block or unblock accounts and assign volunteer or admin roles." />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {[
          ["", "All"],
          ["active", "Active"],
          ["blocked", "Blocked"],
        ].map(([value, label]) => (
          <button
            key={label}
            onClick={() => {
              setStatus(value);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${status === value ? "bg-secondary text-white" : "bg-base-100 text-ink ring-1 ring-base-300 hover:ring-ink/30"}`}
          >
            {label}
          </button>
        ))}
        {data && <span className="ml-auto text-sm text-muted">{data.total} users</span>}
      </div>

      {isError && <ErrorState message={errorMessage(error)} onRetry={() => refetch()} />}
      {isPending && <div className="skeleton h-96 rounded-box" />}
      {data?.items.length === 0 && <EmptyState title="No users found" />}
      {data && data.items.length > 0 && (
        <div className="card-surface overflow-x-auto pb-28 sm:pb-0">
          <table className="table">
            <thead>
              <tr className="text-muted">
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => {
                const self = u._id === me?._id;
                const busy = act.isPending && act.variables?.id === u._id;
                return (
                  <tr key={u._id} className="hover:bg-base-200/50">
                    <td>
                      <div className="flex items-center gap-3">
                        <Avatar src={u.image} name={u.name} />
                        <span className="font-semibold text-ink">
                          {u.name} {self && <span className="text-xs font-normal text-muted">(you)</span>}
                        </span>
                      </div>
                    </td>
                    <td className="text-muted">{u.email}</td>
                    <td>
                      <RoleBadge role={u.role} />
                    </td>
                    <td>
                      <StatusBadge status={u.status} />
                    </td>
                    <td className="text-right">
                      {self ? (
                        <span className="text-xs text-muted">—</span>
                      ) : busy ? (
                        <span className="loading loading-spinner loading-sm text-primary" />
                      ) : (
                        <div className="dropdown dropdown-end">
                          <button tabIndex={0} className="btn btn-ghost btn-sm btn-circle" aria-label={`Actions for ${u.name}`}>
                            <FiMoreVertical />
                          </button>
                          <ul tabIndex={0} className="menu dropdown-content z-20 mt-1 w-52 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl shadow-ink/5">
                            {u.status === "active" ? (
                              <li>
                                <button className="text-primary" onClick={() => run(u._id, { kind: "status", value: "blocked" })}>
                                  <FiSlash /> Block user
                                </button>
                              </li>
                            ) : (
                              <li>
                                <button onClick={() => run(u._id, { kind: "status", value: "active" })}>
                                  <FiUnlock /> Unblock user
                                </button>
                              </li>
                            )}
                            {u.role !== "volunteer" && (
                              <li>
                                <button onClick={() => run(u._id, { kind: "role", value: "volunteer" })}>
                                  <FiUserCheck /> Make volunteer
                                </button>
                              </li>
                            )}
                            {u.role !== "admin" && (
                              <li>
                                <button onClick={() => run(u._id, { kind: "role", value: "admin" })}>
                                  <FiShield /> Make admin
                                </button>
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <div className="mt-6">
        <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
      </div>
    </RoleGuard>
  );
}
