import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

export const DISTRICTS: { id: string; name: string }[] = districts;

/** Upazila names for a district name, sorted A–Z. */
export function upazilasOf(districtName: string): string[] {
  const district = DISTRICTS.find((d) => d.name === districtName);
  if (!district) return [];
  return upazilas
    .filter((u) => u.districtId === district.id)
    .map((u) => u.name)
    .sort((a, b) => a.localeCompare(b));
}
