"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { STATUS_LABEL } from "@/lib/constants";
import type { DashboardStats } from "@/lib/types";

const RANGES = [
  { key: "daily", label: "Daily" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" },
] as const;

const STATUS_COLORS: Record<string, string> = {
  pending: "#d4920f",
  inprogress: "#2563a8",
  done: "#0f7a62",
  canceled: "#a8a29e",
};

function label(period: string, range: (typeof RANGES)[number]["key"]) {
  const d = new Date(`${period}T00:00:00Z`);
  if (range === "monthly") return d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

const tooltipStyle = { borderRadius: 12, border: "1px solid #ecdfd9", boxShadow: "0 8px 24px rgba(36,22,26,.08)", fontSize: 13 };

export default function StatsCharts({ stats }: { stats: DashboardStats }) {
  const [range, setRange] = useState<(typeof RANGES)[number]["key"]>("daily");
  const series = stats.requestsOverTime[range].map((p) => ({ name: label(p.period, range), requests: p.count }));
  const statusData = Object.entries(STATUS_LABEL)
    .map(([key, name]) => ({ key, name, value: stats.byStatus[key as keyof typeof stats.byStatus] ?? 0 }))
    .filter((s) => s.value > 0);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
      <section className="card-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">Donation requests</h2>
            <p className="text-sm text-muted">New requests per {range === "daily" ? "day (last 14 days)" : range === "weekly" ? "week (last 8 weeks)" : "month (last 6 months)"}</p>
          </div>
          <div className="flex rounded-full bg-base-200 p-1">
            {RANGES.map((r) => (
              <button
                key={r.key}
                onClick={() => setRange(r.key)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${range === r.key ? "bg-base-100 text-ink shadow-sm" : "text-muted hover:text-ink"}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ left: -20, right: 8 }}>
              <CartesianGrid vertical={false} stroke="#ecdfd9" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#6f5d62", fontSize: 12 }} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: "#6f5d62", fontSize: 12 }} />
              <Tooltip cursor={{ fill: "#fbeef0" }} contentStyle={tooltipStyle} />
              <Bar dataKey="requests" name="Requests" fill="#b3123a" radius={[8, 8, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card-surface p-6">
        <h2 className="text-lg font-semibold text-ink">Requests by status</h2>
        <p className="text-sm text-muted">All time</p>
        {statusData.length === 0 ? (
          <p className="grid h-60 place-items-center text-sm text-muted">No requests yet</p>
        ) : (
          <>
            <div className="mt-2 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86} paddingAngle={2} stroke="none">
                    {statusData.map((s) => (
                      <Cell key={s.key} fill={STATUS_COLORS[s.key]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {statusData.map((s) => (
                <li key={s.key} className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full" style={{ background: STATUS_COLORS[s.key] }} />
                  <span className="text-muted">{s.name}</span>
                  <span className="ml-auto font-semibold text-ink">{s.value}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
