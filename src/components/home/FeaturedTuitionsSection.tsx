"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { TuitionCard } from "@/components/tuitions/TuitionCard";
import { TuitionCardSkeleton } from "@/components/ui/Skeleton";
import { buttonClasses } from "@/components/ui/Button";
import type { Tuition } from "@/types";

export interface PlatformStatsData {
  totalTuitions: number;
  totalTutors: number;
  totalStudents: number;
  subjectCounts: { subject: string; count: number }[];
}

interface FeaturedTuitionsSectionProps {
  onStatsLoaded?: (stats: PlatformStatsData) => void;
}

export function FeaturedTuitionsSection({
  onStatsLoaded,
}: FeaturedTuitionsSectionProps) {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await apiFetch<{
          success: boolean;
          tuitions: Tuition[];
          platformStats?: PlatformStatsData;
        }>("/api/tuitions/featured", { auth: false });
        if (!active) return;
        setTuitions(data.tuitions || []);
        if (data.platformStats && onStatsLoaded) {
          onStatsLoaded(data.platformStats);
        }
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Could not load featured tuitions."
        );
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [onStatsLoaded]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Featured Batches
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
            Latest Approved Tuitions
          </h2>
          <p className="mt-2 max-w-2xl text-base text-stone-600 dark:text-slate-400">
            Hand-moderated online and home mentorship batches published by
            verified tutors across Bangladesh.
          </p>
        </div>
        <Link
          href="/tuitions"
          className={buttonClasses({ variant: "outline", size: "md" })}
        >
          View All Tuitions
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <TuitionCardSkeleton key={n} />
          ))}
        </div>
      ) : error ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            Unable to load live listings right now
          </p>
          <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
            {error}
          </p>
          <div className="mt-5">
            <Link
              href="/tuitions"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              Explore Browse Page
            </Link>
          </div>
        </div>
      ) : tuitions.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookOpen className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <h3 className="mt-4 font-display text-lg font-bold text-stone-900 dark:text-white">
            No approved tuitions published yet
          </h3>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Register as a tutor to create the first mentorship batch on MentorLagbe.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tuitions.slice(0, 6).map((tuition) => (
            <TuitionCard key={tuition._id} tuition={tuition} />
          ))}
        </div>
      )}
    </section>
  );
}
