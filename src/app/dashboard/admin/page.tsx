"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  FileCheck2,
  GraduationCap,
  Users,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardStatsSkeleton } from "@/components/ui/Skeleton";
import { RoleBadge, StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatFee, formatUSD } from "@/lib/utils";
import type { Payment, Tuition } from "@/types";

interface AdminStatsResponse {
  stats: {
    totalUsers: number;
    totalStudents: number;
    totalTutors: number;
    totalAdmins: number;
    proUsers: number;
    totalTuitions: number;
    pendingTuitions: number;
    approvedTuitions: number;
    rejectedTuitions: number;
    totalApplications: number;
    totalRevenue: number;
    totalTransactions: number;
  };
  recentPayments: Payment[];
  recentPendingTuitions: Tuition[];
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiFetch<AdminStatsResponse & { success: boolean }>(
          "/api/admin/stats"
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

  const s = data?.stats;
  const recentPending = data?.recentPendingTuitions || [];
  const recentPayments = data?.recentPayments || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
          Admin Control Center
        </h1>
        <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
          Platform-wide analytics, tuition moderation queue, user roles, and
          Stripe subscription revenue.
        </p>
      </div>

      {/* 4 Required Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value={s?.totalUsers ?? 0}
          subtext={`${s?.totalStudents ?? 0} students • ${s?.proUsers ?? 0} Pro members`}
          icon={Users}
          tone="sky"
        />
        <StatCard
          label="Total Tutors"
          value={s?.totalTutors ?? 0}
          subtext={`${s?.totalApplications ?? 0} total enrollments`}
          icon={GraduationCap}
          tone="emerald"
        />
        <StatCard
          label="Pending / Approved Tuitions"
          value={`${s?.pendingTuitions ?? 0} / ${s?.approvedTuitions ?? 0}`}
          subtext={`${s?.rejectedTuitions ?? 0} rejected • ${s?.totalTuitions ?? 0} total`}
          icon={FileCheck2}
          tone="amber"
        />
        <StatCard
          label="Total Stripe Revenue"
          value={formatUSD(s?.totalRevenue ?? 0)}
          subtext={`${s?.totalTransactions ?? 0} paid Pro subscriptions`}
          icon={DollarSign}
          tone="emerald"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Pending Moderation Queue */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              Pending Tuition Approvals
            </h2>
            <Link
              href="/dashboard/admin/tuitions"
              className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Moderate All →
            </Link>
          </div>
          {recentPending.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500 dark:text-slate-400">
              All tutor submissions have been moderated!
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentPending.map((t) => (
                <div
                  key={t._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-900 dark:text-white">
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                      by {t.tutorName} • {t.subject} • {formatFee(t.monthlyFee)}
                    </p>
                  </div>
                  <StatusBadge status={t.approvalStatus} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Stripe Payments */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
              Recent Stripe Subscriptions
            </h2>
            <Link
              href="/dashboard/admin/transactions"
              className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              All Transactions →
            </Link>
          </div>
          {recentPayments.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500 dark:text-slate-400">
              No payment records yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentPayments.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-semibold text-stone-900 dark:text-white">
                        {p.userName}
                      </p>
                      <RoleBadge role={p.userRole} />
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                      {p.planName} • {formatDate(p.paidAt)}
                    </p>
                  </div>
                  <span className="font-display text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                    {formatUSD(p.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
