"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Crown,
  GraduationCap,
  Info,
  MapPin,
  Send,
  Star,
  Wifi,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Button, buttonClasses } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatDate, formatFee, getInitials } from "@/lib/utils";
import type { Tuition } from "@/types";

interface TutorSummary {
  name: string;
  email: string;
  image: string;
  bio: string;
  plan: string;
  totalBatches: number;
}

interface StudentContext {
  hasApplied: boolean;
  applicationStatus: string | null;
  canReview: boolean;
  hasReviewed: boolean;
  isBookmarked: boolean;
}

export default function TuitionDetailsPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const { user, toggleBookmark } = useAuth();

  const [tuition, setTuition] = useState<Tuition | null>(null);
  const [tutor, setTutor] = useState<TutorSummary | null>(null);
  const [studentCtx, setStudentCtx] = useState<StudentContext>({
    hasApplied: false,
    applicationStatus: null,
    canReview: false,
    hasReviewed: false,
    isBookmarked: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Application form state
  const [studentPhone, setStudentPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");
  const [submittingApp, setSubmittingApp] = useState(false);

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<{
        success: boolean;
        tuition: Tuition;
        tutor: TutorSummary;
        studentContext: StudentContext;
      }>(`/api/tuitions/${id}`);

      setTuition(data.tuition);
      setTutor(data.tutor);
      setStudentCtx(data.studentContext);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load tuition details."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  useEffect(() => {
    if (user?.phone && !studentPhone) {
      setStudentPhone(user.phone);
    }
  }, [user, studentPhone]);

  const isBookmarked = Boolean(
    user?.bookmarkedTuitions?.includes(id) || studentCtx.isBookmarked
  );

  const handleBookmark = async () => {
    try {
      const saved = await toggleBookmark(id);
      setStudentCtx((prev) => ({ ...prev, isBookmarked: saved }));
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not update bookmark."
      );
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentPhone.trim() || studentPhone.trim().length < 7) {
      toast.error("Please enter a valid contact phone number.");
      return;
    }
    if (!preferredSchedule.trim() || preferredSchedule.trim().length < 3) {
      toast.error("Please enter your preferred weekly schedule.");
      return;
    }
    if (!studentNote.trim() || studentNote.trim().length < 10) {
      toast.error("Please share a learning note of at least 10 characters.");
      return;
    }

    setSubmittingApp(true);
    try {
      await apiFetch("/api/applications", {
        method: "POST",
        body: JSON.stringify({
          tuitionId: id,
          studentPhone: studentPhone.trim(),
          preferredSchedule: preferredSchedule.trim(),
          studentNote: studentNote.trim(),
        }),
      });
      toast.success("Application submitted! Track status in your dashboard.");
      setStudentCtx((prev) => ({
        ...prev,
        hasApplied: true,
        applicationStatus: "pending",
      }));
      setPreferredSchedule("");
      setStudentNote("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Application submission failed."
      );
    } finally {
      setSubmittingApp(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim().length < 10) {
      toast.error("Please write at least 10 characters for your review.");
      return;
    }

    setSubmittingReview(true);
    try {
      await apiFetch(`/api/tuitions/${id}/reviews`, {
        method: "POST",
        body: JSON.stringify({ rating, comment: comment.trim() }),
      });
      toast.success("Your review has been published!");
      setComment("");
      await fetchDetails();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to submit review."
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-36" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <Skeleton className="aspect-[16/9] w-full rounded-3xl" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-32 w-full" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !tuition) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
          Tuition Listing Not Available
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
          {error || "We could not find this tuition listing."}
        </p>
        <div className="mt-6">
          <Link
            href="/tuitions"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Browse Tuitions
          </Link>
        </div>
      </div>
    );
  }

  const reviews = tuition.reviews || [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/tuitions"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 transition-colors hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Tuitions
        </Link>

        {user?.role === "student" && (
          <Button
            type="button"
            variant={isBookmarked ? "secondary" : "outline"}
            size="sm"
            onClick={handleBookmark}
          >
            <Bookmark
              className={cn("h-4 w-4", isBookmarked && "fill-current")}
            />
            {isBookmarked ? "Saved to Bookmarks" : "Save Tuition"}
          </Button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Content Column */}
        <div className="space-y-8 lg:col-span-8">
          {/* Banner */}
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 dark:bg-slate-800">
              <img
                src={tuition.bannerImage}
                alt={tuition.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-emerald-900 shadow-sm dark:bg-slate-900/90 dark:text-emerald-300">
                  {tuition.subject}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700/95 px-3 py-1 text-xs font-semibold text-white">
                  {tuition.mode === "Online" ? (
                    <Wifi className="h-3.5 w-3.5" />
                  ) : (
                    <MapPin className="h-3.5 w-3.5" />
                  )}
                  {tuition.mode}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                  Posted {formatDate(tuition.createdAt)}
                </span>
                {Number(tuition.averageRating || 0) > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {Number(tuition.averageRating).toFixed(1)} ({reviews.length}{" "}
                    review{reviews.length === 1 ? "" : "s"})
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-stone-900 dark:text-white sm:text-3xl">
                {tuition.title}
              </h1>

              {/* Key Facts Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                    <GraduationCap className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    Class Level
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-stone-900 dark:text-white">
                    {tuition.classLevel}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                    <CalendarDays className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    Weekly Schedule
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-stone-900 dark:text-white">
                    {tuition.daysPerWeek} Days / Week
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    Location / Platform
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-stone-900 dark:text-white">
                    {tuition.location}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mt-8 border-t border-stone-100 pt-6 dark:border-slate-800">
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  About This Tuition Batch
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-stone-600 dark:text-slate-300 sm:text-base">
                  {tuition.description}
                </p>
              </div>
            </div>
          </div>

          {/* Tutor Profile Summary */}
          {tutor && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                Meet Your Tutor
              </h2>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                {tutor.image ? (
                  <img
                    src={tutor.image}
                    alt={tutor.name}
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                  />
                ) : (
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-700 text-lg font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                    {getInitials(tutor.name)}
                  </span>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                      {tutor.name}
                    </h3>
                    {tutor.plan === "pro" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        <Crown className="h-3 w-3" /> Verified Pro Tutor
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                    {tutor.email} • {tutor.totalBatches} approved batch
                    {tutor.totalBatches === 1 ? "" : "es"}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                    {tutor.bio}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Student Reviews & Rating System */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                Verified Student Reviews ({reviews.length})
              </h2>
              {Number(tuition.averageRating || 0) > 0 && (
                <div className="flex items-center gap-1 text-sm font-bold text-amber-600 dark:text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {Number(tuition.averageRating).toFixed(1)} / 5.0
                </div>
              )}
            </div>

            {studentCtx.canReview && (
              <form
                onSubmit={handleReviewSubmit}
                className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/25"
              >
                <p className="font-display text-sm font-bold text-emerald-900 dark:text-emerald-300">
                  You are enrolled! Share your feedback on this tuition:
                </p>
                <div className="mt-3 flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className={cn(
                          "h-6 w-6 transition-colors",
                          star <= rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-stone-300 dark:text-slate-600"
                        )}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-semibold text-stone-600 dark:text-slate-300">
                    {rating} / 5 Stars
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe the teaching quality, pacing, and outcomes..."
                  className="mt-3 w-full rounded-xl border border-stone-200 bg-white p-3 text-sm text-stone-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <div className="mt-3 flex justify-end">
                  <Button
                    type="submit"
                    size="sm"
                    variant="primary"
                    loading={submittingReview}
                  >
                    Submit Review
                  </Button>
                </div>
              </form>
            )}

            {reviews.length === 0 ? (
              <p className="mt-5 text-sm text-stone-500 dark:text-slate-400">
                No student reviews yet. Accepted students can submit a 1–5 star
                review once enrolled.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-stone-100 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {rev.studentImage ? (
                          <img
                            src={rev.studentImage}
                            alt={rev.studentName}
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                            {getInitials(rev.studentName)}
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-bold text-stone-900 dark:text-white">
                            {rev.studentName}
                          </p>
                          <p className="text-[11px] text-stone-500 dark:text-slate-400">
                            {formatDate(rev.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-amber-400"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Application Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-stone-200 bg-white p-6 shadow-lg shadow-stone-900/5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-baseline justify-between border-b border-stone-100 pb-5 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                  Monthly Tuition Fee
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-emerald-800 dark:text-emerald-400">
                  {formatFee(tuition.monthlyFee)}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                {tuition.daysPerWeek}d / wk
              </span>
            </div>

            <div className="mt-6">
              {!user ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                    Sign in with a <strong>Student account</strong> to apply for
                    this tuition batch and track your approval status.
                  </div>
                  <Link
                    href={`/sign-in?next=${encodeURIComponent(`/tuitions/${id}`)}`}
                    className={buttonClasses({
                      variant: "primary",
                      size: "lg",
                      className: "w-full",
                    })}
                  >
                    Sign In to Apply
                  </Link>
                  <Link
                    href="/sign-up"
                    className={buttonClasses({
                      variant: "outline",
                      size: "md",
                      className: "w-full",
                    })}
                  >
                    Create Student Account
                  </Link>
                </div>
              ) : user.role !== "student" ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                    <Info className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>
                      Only users with a <strong>Student</strong> role can apply
                      for tuitions. You are signed in as a{" "}
                      <span className="capitalize font-semibold">{user.role}</span>.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    disabled
                    className="w-full"
                  >
                    Apply Now (Students Only)
                  </Button>
                </div>
              ) : studentCtx.hasApplied ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="font-display text-base font-bold">
                        Already Applied
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-stone-700 dark:text-slate-300">
                      Your enrollment application for this batch is already on
                      file.
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-stone-600 dark:text-slate-400">
                      Current Status:{" "}
                      <StatusBadge
                        status={studentCtx.applicationStatus || "pending"}
                      />
                    </div>
                  </div>
                  <Link
                    href="/dashboard/student/my-applications"
                    className={buttonClasses({
                      variant: "primary",
                      size: "md",
                      className: "w-full",
                    })}
                  >
                    View My Applications
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    Apply for This Tuition
                  </h2>

                  <div>
                    <label
                      htmlFor="studentPhone"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
                    >
                      Contact Phone *
                    </label>
                    <input
                      id="studentPhone"
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredSchedule"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
                    >
                      Preferred Schedule *
                    </label>
                    <input
                      id="preferredSchedule"
                      type="text"
                      required
                      value={preferredSchedule}
                      onChange={(e) => setPreferredSchedule(e.target.value)}
                      placeholder="e.g., Sun, Tue, Thu — 7:00 PM"
                      className="mt-1.5 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studentNote"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
                    >
                      Learning Goal / Note *
                    </label>
                    <textarea
                      id="studentNote"
                      rows={4}
                      required
                      value={studentNote}
                      onChange={(e) => setStudentNote(e.target.value)}
                      placeholder="Share your class, exam target, and topics you need help with..."
                      className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={submittingApp}
                    className="w-full"
                  >
                    <Send className="h-4 w-4" />
                    Submit Application
                  </Button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
