"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Star,
  Wifi,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { buttonClasses } from "@/components/ui/Button";
import { cn, formatFee, getInitials } from "@/lib/utils";
import type { Tuition } from "@/types";
import { toast } from "sonner";

interface TuitionCardProps {
  tuition: Tuition;
}

export function TuitionCard({ tuition }: TuitionCardProps) {
  const { user, toggleBookmark } = useAuth();
  const [savingBookmark, setSavingBookmark] = useState(false);

  const isBookmarked = Boolean(
    user?.bookmarkedTuitions?.includes(String(tuition._id))
  );

  const handleBookmarkClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (savingBookmark) return;
    setSavingBookmark(true);
    try {
      await toggleBookmark(String(tuition._id));
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Could not update bookmark.";
      toast.error(msg);
    } finally {
      setSavingBookmark(false);
    }
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700/80">
      {/* Uniform Aspect-Ratio Banner Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-slate-800">
        <img
          src={
            tuition.bannerImage ||
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
          }
          alt={tuition.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {/* Top Left Subject Pill */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-emerald-900 shadow-sm backdrop-blur-sm dark:bg-slate-900/90 dark:text-emerald-300">
            {tuition.subject}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm",
              tuition.mode === "Online"
                ? "bg-emerald-600/95 text-white"
                : "bg-stone-900/90 text-white"
            )}
          >
            {tuition.mode === "Online" ? (
              <Wifi className="h-3 w-3" />
            ) : (
              <MapPin className="h-3 w-3" />
            )}
            {tuition.mode}
          </span>
        </div>

        {/* Bookmark Button (Visible to Students or Visitors) */}
        {(!user || user.role === "student") && (
          <button
            type="button"
            onClick={handleBookmarkClick}
            disabled={savingBookmark}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark tuition"}
            title={isBookmarked ? "Saved to Bookmarks" : "Save Tuition"}
            className={cn(
              "absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-colors cursor-pointer",
              isBookmarked
                ? "bg-amber-500 text-white"
                : "bg-white/90 text-stone-700 hover:bg-white hover:text-emerald-700 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:text-emerald-400"
            )}
          >
            <Bookmark
              className={cn("h-4 w-4", isBookmarked && "fill-current")}
            />
          </button>
        )}

        {/* Rating Badge Bottom Left */}
        {Number(tuition.averageRating || 0) > 0 && (
          <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {Number(tuition.averageRating).toFixed(1)}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3rem] font-display text-lg font-bold leading-snug text-stone-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
          {tuition.title}
        </h3>

        <div className="mt-3 space-y-2 text-sm text-stone-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <span className="truncate">{tuition.classLevel}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <span className="truncate">
              {tuition.daysPerWeek} days/week • {tuition.location}
            </span>
          </div>
        </div>

        {/* Tutor Row */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-stone-50 px-3 py-2 dark:bg-slate-800/60">
          {tuition.tutorImage ? (
            <img
              src={tuition.tutorImage}
              alt={tuition.tutorName}
              className="h-7 w-7 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
              {getInitials(tuition.tutorName)}
            </span>
          )}
          <span className="truncate text-sm font-medium text-stone-800 dark:text-slate-200">
            {tuition.tutorName}
          </span>
          {tuition.tutorPlan === "pro" && (
            <span
              title="Verified Pro Tutor"
              className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
            >
              <CheckCircle2 className="h-3 w-3" /> Pro
            </span>
          )}
        </div>

        {/* Pinned Bottom Row for Uniform Card Height */}
        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500 dark:text-slate-400">
              Monthly Fee
            </p>
            <p className="font-display text-lg font-extrabold text-emerald-800 dark:text-emerald-400">
              {formatFee(tuition.monthlyFee)}
            </p>
          </div>
          <Link
            href={`/tuitions/${tuition._id}`}
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            View Details
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
