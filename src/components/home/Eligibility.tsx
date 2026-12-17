import { FiCheck } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";

const checks = [
  "Aged 18 to 60 years",
  "Weigh at least 50 kg",
  "Feeling healthy on the day",
  "Last whole-blood donation over 4 months ago",
  "No tattoo or piercing in the last 6 months",
  "Ate a proper meal and drank water",
];

// Which donor groups each recipient group can receive red cells from.
const compatibility: [string, string[]][] = [
  ["O-", ["O-"]],
  ["O+", ["O-", "O+"]],
  ["A-", ["O-", "A-"]],
  ["A+", ["O-", "O+", "A-", "A+"]],
  ["B-", ["O-", "B-"]],
  ["B+", ["O-", "O+", "B-", "B+"]],
  ["AB-", ["O-", "A-", "B-", "AB-"]],
  ["AB+", ["All groups"]],
];

export default function Eligibility() {
  return (
    <section id="eligibility" className="bg-secondary py-20 text-secondary-content lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="section-eyebrow text-rose-300">Before you donate</span>
          <h2 className="section-title text-white">Can I give blood today?</h2>
          <p className="section-lead text-secondary-content/70">
            Most healthy adults can. The blood centre does a quick check on the day. These are the usual guidelines.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {checks.map((item) => (
              <li key={item} className="flex h-full items-start gap-3 rounded-2xl bg-white/[0.06] p-4 text-sm">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <FiCheck className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-[1.75rem] bg-base-100 p-6 text-ink sm:p-8">
            <h3 className="text-xl font-semibold">Red cell compatibility</h3>
            <p className="mt-1 text-sm text-muted">Patient group on the left, groups they can receive from on the right.</p>
            <div className="mt-6 divide-y divide-base-300">
              {compatibility.map(([recipient, donors]) => (
                <div key={recipient} className="flex items-center gap-4 py-3">
                  <span className="grid h-9 w-12 shrink-0 place-items-center rounded-lg bg-primary text-sm font-bold text-white">{recipient}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {donors.map((d) => (
                      <span key={d} className="rounded-md bg-base-200 px-2 py-1 text-xs font-semibold">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
