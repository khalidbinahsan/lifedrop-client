"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export default function ImpactStats() {
  const { data } = useQuery({
    queryKey: ["public-stats"],
    queryFn: async () => (await api.get<{ donors: number; pending: number; completed: number; districts: number }>("/stats/public")).data,
  });

  const items = [
    { value: data?.donors, label: "Registered donors" },
    { value: data?.completed, label: "Donations completed" },
    { value: data?.pending, label: "Requests open now" },
    { value: data?.districts, label: "Districts covered" },
  ];

  return (
    <section className="border-y border-base-300">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div key={item.label} className={`px-2 py-10 sm:px-6 ${i % 2 ? "border-l border-base-300" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-base-300 lg:border-t-0" : ""}`}>
            <p className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {item.value === undefined ? <span className="skeleton inline-block h-10 w-20 align-middle" /> : item.value.toLocaleString()}
            </p>
            <p className="mt-2 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
