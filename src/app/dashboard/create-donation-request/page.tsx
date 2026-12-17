"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiAlertTriangle } from "react-icons/fi";
import DashHeader from "@/components/dashboard/DashHeader";
import RequestForm from "@/components/donations/RequestForm";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import type { DonationRequestInput } from "@/lib/types";

export default function CreateDonationRequestPage() {
  const { me } = useMe();
  const router = useRouter();
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: (data: DonationRequestInput) => api.post("/donation-requests", data),
    onSuccess: () => {
      toast.success("Request created. Donors can see it now.");
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      router.push("/dashboard/my-donation-requests");
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  if (!me) return null;
  const blocked = me.status === "blocked";

  return (
    <>
      <DashHeader title="Create donation request" text="Fill in the details. The request starts as pending until a donor responds." />
      {blocked && (
        <div className="mb-6 flex items-center gap-3 rounded-box border border-rose-200 bg-rose-50 p-4 text-rose-800">
          <FiAlertTriangle className="shrink-0" /> Blocked accounts cannot create donation requests.
        </div>
      )}
      <RequestForm
        requester={{ name: me.name, email: me.email }}
        submitLabel="Request"
        submitting={create.isPending}
        disabled={blocked}
        onSubmit={(data) => create.mutate(data)}
      />
    </>
  );
}
