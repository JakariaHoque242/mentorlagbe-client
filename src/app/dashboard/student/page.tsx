"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  Clock,
  Crown,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardStatsSkeleton } from "@/components/ui/Skeleton";
import { StatusBadge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { formatDate, formatFee } from "@/lib/utils";
import type { Application } from "@/types";

interface StudentStatsResponse {
  stats: {
    totalApplied: number;
    acceptedCount: number;
    pendingCount: number;
    rejectedCount: number;
    bookmarkCount: number;
    bookmarkLimit: number | null;
    plan: "free" | "pro";
  };
  recentApplications: Application[];
}

export default function StudentOverviewPage() {
  const { user } = useAuth();
  const [data, setData] = useState<StudentStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiFetch<StudentStatsResponse & { success: boolean }>(
          "/api/users/student-stats"
        );
        if (active) setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-xl bg-stone-200 dark:bg-slate-800" />
        <DashboardStatsSkeleton />
      </div>
    );
  }

  const stats = data?.stats;
  const recent = data?.recentApplications || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Track your tuition applications, saved bookmarks, and learning plan.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/tuitions"
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            Browse Tuitions
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/student/saved-tuitions"
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            <Bookmark className="h-4 w-4" />
            Saved ({stats?.bookmarkCount ?? 0}
            {stats?.bookmarkLimit ? `/${stats.bookmarkLimit}` : ""})
          </Link>
        </div>
      </div>

      {/* 4 Required Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Applied Tuitions"
          value={stats?.totalApplied ?? 0}
          subtext="All enrollment requests submitted"
          icon={ClipboardList}
          tone="sky"
        />
        <StatCard
          label="Accepted Applications"
          value={stats?.acceptedCount ?? 0}
          subtext="Approved by your tutors"
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Pending Applications"
          value={stats?.pendingCount ?? 0}
          subtext="Awaiting tutor response"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Current Plan"
          value={(stats?.plan || user?.plan || "free").toUpperCase()}
          subtext={
            (stats?.plan || user?.plan) === "pro"
              ? "Unlimited bookmarks & priority badge"
              : "Up to 5 tuition bookmarks"
          }
          icon={Crown}
          tone={(stats?.plan || user?.plan) === "pro" ? "amber" : "emerald"}
        />
      </div>

      {/* Recent Applications */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
            Recent Applications
          </h2>
          <Link
            href="/dashboard/student/my-applications"
            className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            View All →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-stone-500 dark:text-slate-400">
              You haven&apos;t applied to any tuitions yet.
            </p>
            <Link
              href="/tuitions"
              className={buttonClasses({
                variant: "primary",
                size: "sm",
                className: "mt-4",
              })}
            >
              Find Your First Tutor
            </Link>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="pb-3 font-semibold">Tuition</th>
                  <th className="pb-3 font-semibold">Tutor</th>
                  <th className="pb-3 font-semibold">Monthly Fee</th>
                  <th className="pb-3 font-semibold">Applied</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800/80">
                {recent.map((app) => (
                  <tr key={app._id}>
                    <td className="py-3.5 pr-4 font-semibold text-stone-900 dark:text-white">
                      <Link
                        href={`/tuitions/${app.tuitionId}`}
                        className="hover:text-emerald-700 dark:hover:text-emerald-400"
                      >
                        {app.tuitionTitle}
                      </Link>
                    </td>
                    <td className="py-3.5 pr-4 text-stone-600 dark:text-slate-300">
                      {app.tutorName || app.tutorEmail}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-emerald-700 dark:text-emerald-400">
                      {formatFee(app.monthlyFee)}
                    </td>
                    <td className="py-3.5 pr-4 text-stone-500 dark:text-slate-400">
                      {formatDate(app.appliedAt)}
                    </td>
                    <td className="py-3.5">
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
