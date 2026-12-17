"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import { api, errorMessage } from "@/lib/api";
import { CONTACT } from "@/lib/constants";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await api.post("/contact", form);
      toast.success("Thanks! We will reply within a day.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <span className="section-eyebrow">Contact us</span>
          <h2 className="section-title">Need help with a request?</h2>
          <p className="section-lead">Our volunteers answer every message. For an urgent case, call the hotline any time.</p>

          <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className="mt-10 flex items-center gap-4 rounded-box bg-primary p-6 text-primary-content transition hover:bg-wine">
            <span className="grid size-12 place-items-center rounded-full bg-white/15">
              <FiPhoneCall className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-white/80">24/7 donor hotline</span>
              <span className="text-2xl font-semibold">{CONTACT.phone}</span>
            </span>
          </a>
          <ul className="mt-6 space-y-3 text-muted">
            <li className="flex items-center gap-3">
              <FiMail className="text-primary" /> {CONTACT.email}
            </li>
            <li className="flex items-center gap-3">
              <FiMapPin className="text-primary" /> {CONTACT.address}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card-surface grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <label className="block">
              <span className="field-label">Your name</span>
              <input className="field-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
            </label>
            <label className="block">
              <span className="field-label">Email</span>
              <input className="field-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </label>
            <label className="block sm:col-span-2">
              <span className="field-label">Message</span>
              <textarea
                className="textarea min-h-36 w-full border-base-300 bg-base-100 focus:border-primary"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help?"
              />
            </label>
            <div className="sm:col-span-2">
              <button className="btn-brand w-full sm:w-auto" disabled={sending}>
                {sending && <span className="loading loading-spinner loading-sm" />} Send message
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
