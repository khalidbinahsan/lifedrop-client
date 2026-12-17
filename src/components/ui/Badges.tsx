import { STATUS_LABEL } from "@/lib/constants";

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  inprogress: "bg-sky-50 text-sky-800 ring-sky-200",
  done: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  canceled: "bg-stone-100 text-stone-600 ring-stone-200",
  active: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  blocked: "bg-rose-50 text-rose-700 ring-rose-200",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLE[status] || STATUS_STYLE.canceled}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status] || status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export function BloodBadge({ group, size = "md" }: { group: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-7 min-w-9 text-xs", md: "h-9 min-w-11 text-sm", lg: "h-14 min-w-16 text-xl" };
  return (
    <span className={`inline-grid place-items-center rounded-xl bg-primary px-2 font-bold text-primary-content ${sizes[size]}`}>
      {group}
    </span>
  );
}

export function RoleBadge({ role }: { role: string }) {
  const style =
    role === "admin" ? "bg-secondary text-secondary-content" : role === "volunteer" ? "bg-accent text-accent-content" : "bg-base-200 text-ink";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${style}`}>{role}</span>;
}
