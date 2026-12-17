"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { FiArrowRight, FiClock, FiMapPin, FiSearch } from "react-icons/fi";

const GROUPS = ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"].map((group) => ({
  group,
  tag: group.endsWith("-") ? "Rare" : "Common",
}));

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent/60 blur-3xl" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1.5 pl-1.5 pr-4 text-sm text-ink">
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">64 districts</span>
            Bangladesh&apos;s volunteer blood network
          </span>
          <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]">
            One donor nearby
            <br />
            can be the <span className="relative whitespace-nowrap text-primary">whole plan.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Lifedrop matches patients with willing donors by blood group, district and upazila, so a request reaches the right people within minutes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="btn-brand btn-lg h-14 gap-2">
              Join as a donor <FiArrowRight />
            </Link>
            <Link href="/search" className="btn-ghost-brand btn btn-lg h-14 gap-2">
              <FiSearch /> Search donors
            </Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 divide-x divide-base-300 border-y border-base-300 py-5">
            {[
              ["450 ml", "per donation"],
              ["10 min", "to give"],
              ["3 lives", "can be helped"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 first:pl-0">
                <dt className="text-xl font-semibold text-ink">{value}</dt>
                <dd className="text-sm text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <div className="rounded-[2rem] bg-secondary p-6 text-secondary-content sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-secondary-content/70">Donors by blood group</p>
              <span className="flex items-center gap-2 text-xs text-secondary-content/70">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                matching live
              </span>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-3">
              {GROUPS.map(({ group, tag }, i) => (
                <motion.div
                  key={group}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.05, duration: 0.4 }}
                  className={`flex aspect-square flex-col justify-between rounded-2xl p-3 ${
                    i < 4 ? "bg-white/[0.06]" : "border border-primary/50 bg-primary/10"
                  }`}
                >
                  <span className="text-2xl font-semibold text-white sm:text-3xl">{group}</span>
                  <span className="text-xs text-secondary-content/60">{tag}</span>
                </motion.div>
              ))}
            </div>
            <p className="mt-5 text-sm text-secondary-content/70">
              Negative groups are rare. Registered donors make them easy to find.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease }}
            className="card-surface relative -mt-10 ml-auto w-[88%] p-5 shadow-xl shadow-ink/10 sm:-mt-12 sm:w-80"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-14 min-w-14 place-items-center rounded-2xl bg-primary text-xl font-bold text-white">O-</span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Urgent request</p>
                <p className="mt-0.5 font-semibold text-ink">2 bags for surgery</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                  <FiMapPin className="shrink-0" /> Dhaka Medical College
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <FiClock className="shrink-0" /> Tomorrow, 10:00 AM
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
