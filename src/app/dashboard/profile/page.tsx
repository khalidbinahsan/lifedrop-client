"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiCamera, FiEdit2, FiSave, FiX } from "react-icons/fi";
import DashHeader from "@/components/dashboard/DashHeader";
import Avatar from "@/components/ui/Avatar";
import { RoleBadge, StatusBadge } from "@/components/ui/Badges";
import LocationFields, { BloodGroupSelect } from "@/components/ui/LocationFields";
import { useMe } from "@/hooks/useMe";
import { api, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import type { AppUser } from "@/lib/types";

type ProfileForm = Pick<AppUser, "name" | "image" | "bloodGroup" | "district" | "upazila">;

const pick = (me: AppUser): ProfileForm => ({
  name: me.name,
  image: me.image,
  bloodGroup: me.bloodGroup,
  district: me.district,
  upazila: me.upazila,
});

export default function ProfilePage() {
  const { me } = useMe();
  const queryClient = useQueryClient();
  const { refetch: refetchSession } = useSession();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<ProfileForm | null>(null);
  const [uploading, setUploading] = useState(false);

  const save = useMutation({
    mutationFn: async (data: ProfileForm) => (await api.patch<AppUser>("/users/me", data)).data,
    onSuccess: async (updated) => {
      queryClient.setQueryData(["me", updated.email], updated);
      // Refresh the session so the navbar shows the new name and avatar.
      await refetchSession();
      toast.success("Profile updated");
      setEditing(false);
      setForm(null);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });

  if (!me) return null;
  const values = form ?? pick(me);
  const set = (patch: Partial<ProfileForm>) => setForm({ ...values, ...patch });

  async function onAvatar(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      set({ image: await uploadImage(file) });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <DashHeader title="My profile" text="Keep your details current so patients nearby can find you." />

      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <aside className="card-surface h-fit p-6 text-center">
          <div className="relative mx-auto w-fit">
            <Avatar src={values.image} name={values.name} size="size-28" />
            {editing && (
              <label className="absolute bottom-0 right-0 grid size-9 cursor-pointer place-items-center rounded-full bg-primary text-white ring-4 ring-base-100" title="Change avatar">
                {uploading ? <span className="loading loading-spinner loading-xs" /> : <FiCamera className="size-4" />}
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => onAvatar(e.target.files?.[0])} />
              </label>
            )}
          </div>
          <h2 className="mt-4 text-xl font-semibold text-ink">{me.name}</h2>
          <p className="text-sm text-muted">{me.email}</p>
          <div className="mt-4 flex justify-center gap-2">
            <RoleBadge role={me.role} />
            <StatusBadge status={me.status} />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-base-300 pt-6 text-left">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Blood group</p>
              <p className="mt-1 text-2xl font-semibold text-primary">{me.bloodGroup || "—"}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">District</p>
              <p className="mt-1 font-semibold text-ink">{me.district || "—"}</p>
            </div>
          </div>
        </aside>

        <form
          className="card-surface p-6 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate(values);
          }}
        >
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-base-300 pb-5">
            <h3 className="text-lg font-semibold text-ink">Profile information</h3>
            {editing ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-ghost-brand btn btn-sm h-10 gap-2"
                  onClick={() => {
                    setEditing(false);
                    setForm(null);
                  }}
                  disabled={save.isPending}
                >
                  <FiX /> Cancel
                </button>
                <button type="submit" className="btn-brand btn-sm h-10 gap-2" disabled={save.isPending || uploading}>
                  {save.isPending ? <span className="loading loading-spinner loading-xs" /> : <FiSave />} Save
                </button>
              </div>
            ) : (
              <button type="button" className="btn-brand btn-sm h-10 gap-2" onClick={() => setEditing(true)}>
                <FiEdit2 /> Edit
              </button>
            )}
          </div>

          <fieldset disabled={!editing || save.isPending} className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="field-label">Name</span>
              <input className="field-input" required value={values.name} onChange={(e) => set({ name: e.target.value })} />
            </label>
            <label className="block">
              <span className="field-label">Email (cannot be changed)</span>
              <input className="field-input bg-base-200" value={me.email} readOnly disabled />
            </label>
            <div className="md:col-span-2">
              <BloodGroupSelect value={values.bloodGroup} onChange={(bloodGroup) => set({ bloodGroup })} />
            </div>
            <LocationFields district={values.district} upazila={values.upazila} onChange={(loc) => set(loc)} disabled={!editing} />
          </fieldset>
        </form>
      </div>
    </>
  );
}
