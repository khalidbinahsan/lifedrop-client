"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiDownload, FiMail, FiMapPin, FiSearch } from "react-icons/fi";
import Avatar from "@/components/ui/Avatar";
import { BloodBadge } from "@/components/ui/Badges";
import { EmptyState } from "@/components/ui/Feedback";
import LocationFields, { BloodGroupSelect } from "@/components/ui/LocationFields";
import PageIntro from "@/components/ui/PageIntro";
import { api, errorMessage } from "@/lib/api";
import type { Donor } from "@/lib/types";

export default function SearchPage() {
  const [form, setForm] = useState({ bloodGroup: "", district: "", upazila: "" });
  const [donors, setDonors] = useState<Donor[] | null>(null);
  const [searched, setSearched] = useState(form);
  const [loading, setLoading] = useState(false);

  async function onSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.get<Donor[]>("/donors/search", { params: form });
      setDonors(data);
      setSearched(form);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function downloadPdf() {
    if (!donors?.length) return;
    const [{ jsPDF }, { default: autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(179, 18, 58);
    doc.text("Lifedrop: donor search results", 14, 20);
    doc.setFontSize(10);
    doc.setTextColor(90, 80, 84);
    const filters = [searched.bloodGroup || "Any group", searched.district || "Any district", searched.upazila || "Any upazila"].join("  ·  ");
    doc.text(`${filters}  ·  ${donors.length} donor(s)  ·  ${new Date().toLocaleString()}`, 14, 28);
    autoTable(doc, {
      startY: 34,
      head: [["#", "Name", "Blood group", "District", "Upazila", "Email"]],
      body: donors.map((d, i) => [i + 1, d.name, d.bloodGroup, d.district, d.upazila, d.email]),
      headStyles: { fillColor: [42, 26, 32] },
      alternateRowStyles: { fillColor: [248, 241, 237] },
      styles: { fontSize: 9 },
    });
    doc.save(`lifedrop-donors-${Date.now()}.pdf`);
  }

  return (
    <>
      <PageIntro eyebrow="Find donors" title="Search donors near the patient" lead="Choose a blood group and location. Only active donors appear in the results." />

      <section className="container-x py-12">
        <form onSubmit={onSearch} className="card-surface grid items-end gap-5 p-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:p-8">
          <BloodGroupSelect value={form.bloodGroup} onChange={(bloodGroup) => setForm({ ...form, bloodGroup })} />
          <LocationFields district={form.district} upazila={form.upazila} onChange={(loc) => setForm({ ...form, ...loc })} required={false} allowAny />
          <button className="btn-brand h-12 gap-2" disabled={loading}>
            {loading ? <span className="loading loading-spinner loading-sm" /> : <FiSearch />} Search
          </button>
        </form>

        <div className="mt-10">
          {donors === null ? (
            <div className="rounded-box border border-dashed border-base-300 px-6 py-16 text-center text-muted">
              <FiSearch className="mx-auto size-8 text-base-300" />
              <p className="mt-3">Fill in the form and press Search to see matching donors.</p>
            </div>
          ) : donors.length === 0 ? (
            <EmptyState title="No donors found" text="Try a nearby upazila, or search the whole district." />
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-muted">
                  <strong className="text-ink">{donors.length}</strong> donor{donors.length === 1 ? "" : "s"} found
                </p>
                <button onClick={downloadPdf} className="btn-ghost-brand btn btn-sm h-10 gap-2">
                  <FiDownload /> Download PDF
                </button>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((d) => (
                  <article key={d._id} className="card-surface flex h-full items-center gap-4 p-5">
                    <Avatar src={d.image} name={d.name} size="size-14" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-ink">{d.name}</h3>
                      <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted">
                        <FiMapPin className="shrink-0" /> {d.upazila}, {d.district}
                      </p>
                      <a href={`mailto:${d.email}`} className="mt-0.5 flex items-center gap-1.5 truncate text-sm text-primary hover:underline">
                        <FiMail className="shrink-0" /> {d.email}
                      </a>
                    </div>
                    <BloodBadge group={d.bloodGroup} />
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
