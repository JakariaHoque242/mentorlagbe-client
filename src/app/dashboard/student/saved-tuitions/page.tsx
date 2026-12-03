"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Crown } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { TuitionCard } from "@/components/tuitions/TuitionCard";
import { TuitionCardSkeleton } from "@/components/ui/Skeleton";
import { buttonClasses } from "@/components/ui/Button";
import type { Tuition } from "@/types";

export default function SavedTuitionsPage() {
  const [bookmarks, setBookmarks] = useState<Tuition[]>([]);
  const [quota, setQuota] = useState<{
    used: number;
    limit: number | null;
    plan: string;
  }>({ used: 0, limit: 5, plan: "free" });
  const [loading, setLoading] = useState(true);

  const loadBookmarks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        bookmarks: Tuition[];
        quota: { used: number; limit: number | null; plan: string };
      }>("/api/users/bookmarks");
      setBookmarks(res.bookmarks || []);
      if (res.quota) setQuota(res.quota);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load saved tuitions."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Saved Tuitions
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Shortlist your favorite mentorship batches before applying.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            Bookmarks Used: <strong>{quota.used}</strong> /{" "}
            {quota.limit === null ? "Unlimited (Pro)" : quota.limit}
          </span>
          {quota.plan !== "pro" && (
            <Link
              href="/pricing"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              <Crown className="h-4 w-4" />
              Upgrade for Unlimited
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <TuitionCardSkeleton key={i} />
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
          <Bookmark className="mx-auto h-10 w-10 text-stone-400" />
          <h2 className="mt-4 font-display text-lg font-bold text-stone-900 dark:text-white">
            No saved tuitions yet
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Click the bookmark icon on any tuition card to save it here for
            quick comparison.
          </p>
          <Link
            href="/tuitions"
            className={buttonClasses({
              variant: "primary",
              size: "sm",
              className: "mt-5",
            })}
          >
            Browse Tuitions
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {bookmarks.map((tuition) => (
            <TuitionCard key={tuition._id} tuition={tuition} />
          ))}
        </div>
      )}
    </div>
  );
}
