import { initials } from "@/lib/format";

export default function Avatar({ src, name, size = "size-10" }: { src?: string; name?: string; size?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name || "Avatar"} className={`${size} shrink-0 rounded-full object-cover ring-2 ring-base-100`} />;
  }
  return (
    <span className={`${size} grid shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-content`}>
      {initials(name) || "?"}
    </span>
  );
}
