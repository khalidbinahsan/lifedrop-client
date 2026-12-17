"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import LocationFields, { BloodGroupSelect } from "@/components/ui/LocationFields";
import PasswordInput from "@/components/ui/PasswordInput";
import { clearApiToken } from "@/lib/api";
import { signUp } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", bloodGroup: "", district: "", upazila: "", password: "", confirmPassword: "" });
  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  function onAvatar(file: File | undefined) {
    if (!file) return;
    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error("Passwords do not match");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");
    if (!avatar) return toast.error("Please choose an avatar image");

    setLoading(true);
    try {
      const image = await uploadImage(avatar);
      const { error } = await signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image,
        bloodGroup: form.bloodGroup,
        district: form.district,
        upazila: form.upazila,
      });
      if (error) throw new Error(error.message || "Registration failed");
      clearApiToken();
      toast.success("Welcome to Lifedrop!");
      router.replace("/dashboard");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <span className="section-eyebrow">Become a donor</span>
      <h1 className="section-title">Create your account</h1>
      <p className="mt-3 text-muted">It takes a minute. Your blood group and location help patients find you.</p>

      <form onSubmit={onSubmit} className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="flex items-center gap-4 sm:col-span-2">
          <label className="group relative grid size-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border-2 border-dashed border-base-300 bg-base-200 transition hover:border-primary">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Avatar preview" className="size-full object-cover" />
            ) : (
              <FiUploadCloud className="size-6 text-muted group-hover:text-primary" />
            )}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => onAvatar(e.target.files?.[0])} />
          </label>
          <div>
            <p className="font-medium text-ink">Avatar</p>
            <p className="text-sm text-muted">JPG or PNG, up to 4 MB.</p>
          </div>
        </div>

        <label className="block">
          <span className="field-label">Full name</span>
          <input className="field-input" required value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Your name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input type="email" className="field-input" required value={form.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@example.com" autoComplete="email" />
        </label>
        <div className="sm:col-span-2">
          <BloodGroupSelect value={form.bloodGroup} onChange={(bloodGroup) => set({ bloodGroup })} />
        </div>
        <LocationFields district={form.district} upazila={form.upazila} onChange={(loc) => set(loc)} />
        <label className="block">
          <span className="field-label">Password</span>
          <PasswordInput value={form.password} onChange={(password) => set({ password })} autoComplete="new-password" />
        </label>
        <label className="block">
          <span className="field-label">Confirm password</span>
          <PasswordInput value={form.confirmPassword} onChange={(confirmPassword) => set({ confirmPassword })} autoComplete="new-password" />
        </label>

        <button className="btn-brand btn-lg h-13 w-full sm:col-span-2" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm" />} Create account
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
