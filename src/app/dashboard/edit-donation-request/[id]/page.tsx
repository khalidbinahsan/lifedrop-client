"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DashHeader from "@/components/dashboard/DashHeader";
import RequestForm from "@/components/donations/RequestForm";
import { ErrorState, Spinner } from "@/components/ui/Feedback";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import type { DonationRequest, DonationRequestInput } from "@/lib/types";

export default function EditDonationRequestPage() {
  const { id } = useParams<{ id: string }>();
  const { me } = useMe();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["donation-request", id],
    queryFn: async () => (await api.get<DonationRequest>(`/donation-requests/${id}`)).data,
  });

  const update = useMutation({
    mutationFn: (input: DonationRequestInput) => api.put<DonationRequest>(`/donation-requests/${id}`, input),
    onSuccess: ({ data: updated }) => {
      toast.success("Donation request updated");
      queryClient.setQueryData(["donation-request", id], updated);
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      router.back();
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  if (isPending || !me) return <Spinner label="Loading request" />;
  if (isError || !data) return <ErrorState message={errorMessage(error, "Request not found")} />;
  if (data.requesterEmail !== me.email && me.role !== "admin") {
    return <ErrorState message="You can only edit your own donation requests." />;
  }

  return (
    <>
      <DashHeader title="Edit donation request" text={`Request for ${data.recipientName}`} />
      <RequestForm
        requester={{ name: data.requesterName, email: data.requesterEmail }}
        initial={data}
        submitLabel="Update donation request"
        submitting={update.isPending}
        onSubmit={(input) => update.mutate(input)}
      />
    </>
  );
}
