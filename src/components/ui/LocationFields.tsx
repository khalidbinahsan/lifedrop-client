"use client";

import { DISTRICTS, upazilasOf } from "@/lib/geo";

export default function LocationFields({
  district,
  upazila,
  onChange,
  disabled = false,
  required = true,
  labels = { district: "District", upazila: "Upazila" },
  allowAny = false,
}: {
  district: string;
  upazila: string;
  onChange: (value: { district: string; upazila: string }) => void;
  disabled?: boolean;
  required?: boolean;
  labels?: { district: string; upazila: string };
  allowAny?: boolean;
}) {
  const upazilas = upazilasOf(district);
  return (
    <>
      <label className="block">
        <span className="field-label">{labels.district}</span>
        <select
          className="field-select"
          value={district}
          disabled={disabled}
          required={required}
          onChange={(e) => onChange({ district: e.target.value, upazila: "" })}
        >
          <option value="">{allowAny ? "Any district" : "Select district"}</option>
          {DISTRICTS.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="field-label">{labels.upazila}</span>
        <select
          className="field-select"
          value={upazila}
          disabled={disabled || !district}
          required={required}
          onChange={(e) => onChange({ district, upazila: e.target.value })}
        >
          <option value="">{!district ? "Choose a district first" : allowAny ? "Any upazila" : "Select upazila"}</option>
          {upazilas.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

export function BloodGroupSelect({
  value,
  onChange,
  disabled,
  required = true,
  allowAny = false,
  label = "Blood group",
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  allowAny?: boolean;
  label?: string;
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select className="field-select" value={value} disabled={disabled} required={required} onChange={(e) => onChange(e.target.value)}>
        <option value="">{allowAny ? "Any group" : "Select blood group"}</option>
        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    </label>
  );
}
