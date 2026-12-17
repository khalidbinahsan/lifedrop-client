"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import PasswordInput from "@/components/ui/PasswordInput";
import { clearApiToken } from "@/lib/api";
import { signIn } from "@/lib/auth-client";

function safeRedirect() {
  const target = new URLSearchParams(window.location.search).get("redirect");
  return target && target.startsWith("/") && !target.startsWith("//") ? target : "/dashboard";
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Invalid email or password");
      return;
    }
    clearApiToken();
    toast.success("Welcome back!");
    router.replace(safeRedirect());
    router.refresh();
  }

  return (
    <>
      <span className="section-eyebrow">Welcome back</span>
      <h1 className="section-title">Log in to Lifedrop</h1>
      <p className="mt-3 text-muted">Manage your requests, respond to patients and update your profile.</p>

      <form onSubmit={onSubmit} className="mt-10 space-y-5">
        <label className="block">
          <span className="field-label">Email</span>
          <input type="email" className="field-input" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
        <label className="block">
          <span className="field-label">Password</span>
          <PasswordInput value={password} onChange={setPassword} />
        </label>
        <button className="btn-brand btn-lg h-13 w-full" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm" />} Log in
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        New to Lifedrop?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
