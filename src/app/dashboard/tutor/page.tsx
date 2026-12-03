"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Crown,
  PlusCircle,
  Users,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardStatsSkeleton } from "@/components/ui/Skeleton";
import { StatusBadge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { formatDate, formatFee } from "@/lib/utils";
import type { Application, Tuition } from "@/types";

interface TutorStatsResponse {
  stats: {
    totalTuitions: number;
    approvedTuitions: number;
    pendingTuitions: number;
    rejectedTuitions: number;
    totalApplicants: number;
    pendingApplicants: number;
    acceptedApplicants: number;
    postLimit: number | null;
    plan: "free" | "pro";
  };
  recentTuitions: Tuition[];
  recentApplicants: Application[];
}

export default function TutorOverviewPage() {
  const { user } = useAuth();
  const [data, setData] = useState<TutorStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiFetch<TutorStatsResponse & { success: boolean }>(
          "/api/users/tutor-stats"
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
  const recentTuitions = data?.recentTuitions || [];
  const recentApplicants = data?.recentApplicants || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
            Tutor Dashboard
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Manage your mentorship batches, monitor approvals, and review
            student enrollments.
          </p>
        </div>
        <Link
          href="/dashboard/tutor/post-tuition"
          className={buttonClasses({ variant: "primary", size: "sm" })}
        >
          <PlusCircle className="h-4 w-4" />
          Post a Tuition
        </Link>
      </div>

      {/* 4 Required Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Tuitions Posted"
          value={stats?.totalTuitions ?? 0}
          subtext={
            stats?.postLimit
              ? `${stats.totalTuitions} of ${stats.postLimit} Free quota used`
              : "Unlimited Pro Tutor quota"
          }
          icon={BookOpen}
          tone="sky"
        />
        <StatCard
          label="Active / Approved Tuitions"
          value={stats?.approvedTuitions ?? 0}
          subtext={`${stats?.pendingTuitions ?? 0} pending admin review`}
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Total Applicants Received"
          value={stats?.totalApplicants ?? 0}
          subtext={`${stats?.pendingApplicants ?? 0} pending • ${stats?.acceptedApplicants ?? 0} accepted`}
          icon={Users}
          tone="amber"
        />
        <StatCard
          label="Current Plan"
          value={(stats?.plan || user?.plan || "free").toUpperCase()}
          subtext={
            (stats?.plan || user?.plan) === "pro"
              ? "Unlimited posts + Verified badge"
              : "Upgrade to Pro ($15) for unlimited"
          }
          icon={Crown}
          tone={(stats?.plan || user?.plan) === "pro" ? "amber" : "emerald"}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Tuitions */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              Your Recent Tuitions
            </h2>
            <Link
              href="/dashboard/tutor/my-tuitions"
              className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Manage All →
            </Link>
          </div>
          {recentTuitions.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500 dark:text-slate-400">
              No tuition batches created yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentTuitions.map((t) => (
                <div
                  key={t._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-900 dark:text-white">
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                      {t.subject} • {formatFee(t.monthlyFee)}/mo • {t.mode}
                    </p>
                  </div>
                  <StatusBadge status={t.approvalStatus} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Applicants */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              Recent Applicants
            </h2>
            <Link
              href="/dashboard/tutor/applicants"
              className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Review All →
            </Link>
          </div>
          {recentApplicants.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500 dark:text-slate-400">
              No student applications received yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentApplicants.map((app) => (
                <div
                  key={app._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-900 dark:text-white">
                      {app.studentName}
                    </p>
                    <p className="truncate text-xs text-stone-500 dark:text-slate-400">
                      {app.tuitionTitle} • {formatDate(app.appliedAt)}
                    </p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
