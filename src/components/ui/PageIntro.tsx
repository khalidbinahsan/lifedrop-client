import type { ReactNode } from "react";

export default function PageIntro({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-base-300 bg-base-200/60">
      <div className="container-x flex flex-col justify-between gap-6 py-14 md:flex-row md:items-end lg:py-16">
        <div>
          <span className="section-eyebrow">{eyebrow}</span>
          <h1 className="section-title">{title}</h1>
          {lead && <p className="section-lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
