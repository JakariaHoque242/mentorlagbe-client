"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CreditCard, Crown, Save } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { PlanBadge, RoleBadge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import type { User } from "@/types";

export default function UpdateProfilePage() {
  const { user, updateLocalUser } = useAuth();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setBio(user.bio || "");
      setImage(user.image || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      toast.error("Name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        message: string;
        user: User;
      }>("/api/users/profile", {
        method: "PATCH",
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          bio: bio.trim(),
          image: image.trim(),
        }),
      });

      updateLocalUser(res.user);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
          Update Profile
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
          Keep your personal details, bio, and profile photo up to date.
        </p>
      </div>

      {/* Membership Summary Card */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
            Account Status
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-bold text-stone-900 dark:text-white">
              {user.email}
            </span>
            <RoleBadge role={user.role} />
            <PlanBadge plan={user.plan} />
          </div>
        </div>

        {user.role !== "admin" && user.plan !== "pro" && (
          <Link
            href="/pricing"
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            <CreditCard className="h-4 w-4" />
            Upgrade to Pro ({user.role === "tutor" ? "$15" : "$10"})
          </Link>
        )}

        {user.plan === "pro" && (
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
            <Crown className="h-4 w-4 text-amber-500" />
            Pro Benefits Unlocked
          </span>
        )}
      </div>

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <ImageUploader
          label="Profile Picture (ImgBB Upload)"
          value={image}
          onChange={setImage}
          aspect="square"
          helperText="Upload a crisp avatar directly to ImgBB or paste an image URL."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profileName"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Full Name *
            </label>
            <input
              id="profileName"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="profilePhone"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Phone Number
            </label>
            <input
              id="profilePhone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 17XX-XXXXXX"
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="profileBio"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
          >
            Short Bio / Academic Background
          </label>
          <textarea
            id="profileBio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell students or tutors about your academic background, teaching experience, or learning goals..."
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="flex justify-end border-t border-stone-100 pt-5 dark:border-slate-800">
          <Button type="submit" variant="primary" size="md" loading={saving}>
            <Save className="h-4 w-4" />
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
