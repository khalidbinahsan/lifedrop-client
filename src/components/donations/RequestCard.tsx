import Link from "next/link";
import { FiArrowUpRight, FiCalendar, FiClock, FiMapPin } from "react-icons/fi";
import { BloodBadge } from "@/components/ui/Badges";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

export default function RequestCard({ request }: { request: Pick<DonationRequest, "_id" | "recipientName" | "recipientDistrict" | "recipientUpazila" | "hospitalName" | "bloodGroup" | "donationDate" | "donationTime"> }) {
  return (
    <article className="card-surface group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-ink/5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Recipient</p>
          <h3 className="mt-1 truncate text-lg font-semibold text-ink">{request.recipientName}</h3>
        </div>
        <BloodBadge group={request.bloodGroup} />
      </div>

      <ul className="mt-5 space-y-2.5 text-sm text-muted">
        <li className="flex items-start gap-2.5">
          <FiMapPin className="mt-0.5 shrink-0 text-primary" />
          <span>
            {request.recipientUpazila}, {request.recipientDistrict}
            {request.hospitalName && <span className="block text-xs">{request.hospitalName}</span>}
          </span>
        </li>
        <li className="flex items-center gap-2.5">
          <FiCalendar className="shrink-0 text-primary" /> {formatDate(request.donationDate)}
        </li>
        <li className="flex items-center gap-2.5">
          <FiClock className="shrink-0 text-primary" /> {formatTime(request.donationTime)}
        </li>
      </ul>

      <div className="mt-auto pt-6">
        <Link href={`/donation-requests/${request._id}`} className="btn-ghost-brand btn w-full justify-between group-hover:border-primary group-hover:text-primary">
          View details <FiArrowUpRight />
        </Link>
      </div>
    </article>
  );
}
