import { FiBell, FiCheckCircle, FiEdit3, FiUserPlus } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";

const steps = [
  { icon: FiUserPlus, title: "Register once", text: "Add your blood group, district and upazila so people nearby can find you." },
  { icon: FiEdit3, title: "Post a request", text: "Families add the hospital, date and time. The request goes live straight away." },
  { icon: FiBell, title: "A donor responds", text: "A matching donor opens the request and confirms. The status moves to in progress." },
  { icon: FiCheckCircle, title: "Blood is given", text: "After the donation, the requester marks it done. The case is closed." },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="section-eyebrow">How it works</span>
          <h2 className="section-title">From request to donation in four steps</h2>
          <p className="section-lead">No phone chains and no group posts. Each request has one clear status that everyone can follow.</p>
        </Reveal>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <li className="card-surface flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="text-5xl font-semibold text-base-300">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
