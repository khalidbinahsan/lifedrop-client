"use client";

import { useState } from "react";
import LocationFields, { BloodGroupSelect } from "@/components/ui/LocationFields";
import type { DonationRequestInput } from "@/lib/types";

const EMPTY: DonationRequestInput = {
  recipientName: "",
  recipientDistrict: "",
  recipientUpazila: "",
  hospitalName: "",
  fullAddress: "",
  bloodGroup: "",
  donationDate: "",
  donationTime: "",
  requestMessage: "",
};

function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

export default function RequestForm({
  requester,
  initial,
  submitLabel,
  submitting,
  disabled,
  onSubmit,
}: {
  requester: { name: string; email: string };
  initial?: Partial<DonationRequestInput>;
  submitLabel: string;
  submitting: boolean;
  disabled?: boolean;
  onSubmit: (data: DonationRequestInput) => void;
}) {
  const [form, setForm] = useState<DonationRequestInput>({ ...EMPTY, ...initial });
  const set = (patch: Partial<DonationRequestInput>) => setForm((f) => ({ ...f, ...patch }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="card-surface p-6 sm:p-8"
    >
      <fieldset disabled={disabled || submitting} className="grid gap-x-6 gap-y-5 md:grid-cols-2">
        <legend className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted md:col-span-2">Requester</legend>
        <label className="block">
          <span className="field-label">Requester name</span>
          <input className="field-input bg-base-200" value={requester.name} readOnly />
        </label>
        <label className="block">
          <span className="field-label">Requester email</span>
          <input className="field-input bg-base-200" value={requester.email} readOnly />
        </label>

        <div className="divider my-2 md:col-span-2" />
        <p className="text-sm font-semibold uppercase tracking-wider text-muted md:col-span-2">Recipient &amp; place</p>
        <label className="block">
          <span className="field-label">Recipient name</span>
          <input className="field-input" required value={form.recipientName} onChange={(e) => set({ recipientName: e.target.value })} placeholder="Patient's full name" />
        </label>
        <BloodGroupSelect value={form.bloodGroup} onChange={(bloodGroup) => set({ bloodGroup })} />
        <LocationFields
          district={form.recipientDistrict}
          upazila={form.recipientUpazila}
          labels={{ district: "Recipient district", upazila: "Recipient upazila" }}
          onChange={({ district, upazila }) => set({ recipientDistrict: district, recipientUpazila: upazila })}
        />
        <label className="block">
          <span className="field-label">Hospital name</span>
          <input className="field-input" required value={form.hospitalName} onChange={(e) => set({ hospitalName: e.target.value })} placeholder="e.g. Dhaka Medical College Hospital" />
        </label>
        <label className="block">
          <span className="field-label">Full address</span>
          <input className="field-input" required value={form.fullAddress} onChange={(e) => set({ fullAddress: e.target.value })} placeholder="e.g. Zahir Raihan Rd, Dhaka" />
        </label>

        <div className="divider my-2 md:col-span-2" />
        <p className="text-sm font-semibold uppercase tracking-wider text-muted md:col-span-2">When</p>
        <label className="block">
          <span className="field-label">Donation date</span>
          <input type="date" className="field-input" required min={initial?.donationDate ? undefined : today()} value={form.donationDate} onChange={(e) => set({ donationDate: e.target.value })} />
        </label>
        <label className="block">
          <span className="field-label">Donation time</span>
          <input type="time" className="field-input" required value={form.donationTime} onChange={(e) => set({ donationTime: e.target.value })} />
        </label>
        <label className="block md:col-span-2">
          <span className="field-label">Request message</span>
          <textarea
            className="textarea min-h-32 w-full border-base-300 bg-base-100 focus:border-primary"
            required
            value={form.requestMessage}
            onChange={(e) => set({ requestMessage: e.target.value })}
            placeholder="Explain why blood is needed, e.g. surgery, thalassemia, accident…"
          />
        </label>
        <div className="md:col-span-2">
          <button className="btn-brand btn-lg h-13 w-full sm:w-auto">
            {submitting && <span className="loading loading-spinner loading-sm" />} {submitLabel}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
