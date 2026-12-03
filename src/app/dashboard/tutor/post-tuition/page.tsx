"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Crown, PlusCircle } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { Button, buttonClasses } from "@/components/ui/Button";

const SUBJECT_SUGGESTIONS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Programming",
  "IELTS",
  "English",
  "Data Science",
  "Economics",
  "Accounting",
];

const CLASS_LEVEL_SUGGESTIONS = [
  "SSC (Class 9-10)",
  "HSC (Class 11-12)",
  "O-Level / IGCSE",
  "A-Level",
  "University Admission",
  "University / Skill Dev",
  "Adult / Test Prep",
];

export default function PostTuitionPage() {
  const router = useRouter();

  const [quota, setQuota] = useState<{
    used: number;
    limit: number | null;
    plan: string;
  } | null>(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [classLevel, setClassLevel] = useState("HSC (Class 11-12)");
  const [mode, setMode] = useState<"Online" | "Offline">("Online");
  const [location, setLocation] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("3500");
  const [daysPerWeek, setDaysPerWeek] = useState("3");
  const [bannerImage, setBannerImage] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch<{
          success: boolean;
          quota: { used: number; limit: number | null; plan: string };
        }>("/api/tuitions/my");
        if (res.quota) setQuota(res.quota);
      } catch {
        // Ignore non-fatal quota pre-check error
      }
    })();
  }, []);

  const limitReached = Boolean(
    quota && quota.limit !== null && quota.used >= quota.limit
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) {
      toast.error("Title must be at least 5 characters.");
      return;
    }
    if (location.trim().length < 2) {
      toast.error("Please provide location or online platform details.");
      return;
    }
    if (Number(monthlyFee) < 100) {
      toast.error("Monthly fee must be at least 100.");
      return;
    }
    if (description.trim().length < 20) {
      toast.error("Description must be at least 20 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch("/api/tuitions", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          subject: subject.trim(),
          classLevel: classLevel.trim(),
          mode,
          location: location.trim(),
          monthlyFee: Number(monthlyFee),
          daysPerWeek: Number(daysPerWeek),
          bannerImage: bannerImage.trim(),
          description: description.trim(),
        }),
      });

      toast.success("Tuition posted! It is now pending Admin approval.");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to publish tuition."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Post a New Tuition Batch
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            New posts are reviewed by an Admin before appearing on Browse
            Tuitions.
          </p>
        </div>
        {quota && (
          <span className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            Posts Used: <strong>{quota.used}</strong> /{" "}
            {quota.limit === null ? "Unlimited (Pro)" : quota.limit}
          </span>
        )}
      </div>

      {limitReached && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800/70 dark:bg-amber-950/40 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 font-display text-base font-bold text-amber-900 dark:text-amber-200">
              <Crown className="h-5 w-5 text-amber-600" />
              Free Tutor Post Limit Reached (2 / 2)
            </div>
            <p className="mt-1 text-sm text-amber-900/80 dark:text-amber-200/80">
              Upgrade to Pro Tutor ($15 via Stripe) to publish unlimited tuition
              batches and receive a Verified Pro badge.
            </p>
          </div>
          <Link
            href="/pricing"
            className={buttonClasses({
              variant: "primary",
              size: "sm",
              className: "shrink-0",
            })}
          >
            Upgrade to Pro ($15)
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="title"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Tuition Title *
            </label>
            <input
              id="title"
              type="text"
              required
              disabled={limitReached}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., HSC Physics 1st & 2nd Paper Conceptual Mastery Batch"
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Subject *
            </label>
            <select
              id="subject"
              disabled={limitReached}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {SUBJECT_SUGGESTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="classLevel"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Class Level *
            </label>
            <select
              id="classLevel"
              disabled={limitReached}
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {CLASS_LEVEL_SUGGESTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="mode"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Teaching Mode *
            </label>
            <select
              id="mode"
              disabled={limitReached}
              value={mode}
              onChange={(e) => setMode(e.target.value as "Online" | "Offline")}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="location"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Location / Online Platform *
            </label>
            <input
              id="location"
              type="text"
              required
              disabled={limitReached}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={
                mode === "Online"
                  ? "e.g., Live Zoom + Google Classroom"
                  : "e.g., Dhanmondi 27, Dhaka"
              }
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="monthlyFee"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Monthly Fee (BDT ৳) *
            </label>
            <input
              id="monthlyFee"
              type="number"
              min={100}
              max={500000}
              required
              disabled={limitReached}
              value={monthlyFee}
              onChange={(e) => setMonthlyFee(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="daysPerWeek"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Days Per Week *
            </label>
            <input
              id="daysPerWeek"
              type="number"
              min={1}
              max={7}
              required
              disabled={limitReached}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>

        {/* ImgBB Direct Banner Upload */}
        <ImageUploader
          label="Tuition Banner Image (ImgBB Upload)"
          value={bannerImage}
          onChange={setBannerImage}
          aspect="banner"
        />

        <div>
          <label
            htmlFor="description"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
          >
            Course Syllabus &amp; Description *
          </label>
          <textarea
            id="description"
            rows={5}
            required
            disabled={limitReached}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain your curriculum, mock test cadence, batch size, and student expectations..."
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-stone-100 pt-5 dark:border-slate-800">
          <Link
            href="/dashboard/tutor/my-tuitions"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            Cancel
          </Link>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={limitReached}
            loading={submitting}
          >
            <PlusCircle className="h-4 w-4" />
            Submit Tuition for Approval
          </Button>
        </div>
      </form>
    </div>
  );
}
