"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, X } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { StatusBadge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatDate, formatFee } from "@/lib/utils";
import type { ApprovalStatus, Tuition } from "@/types";

const TABS = ["all", "pending", "approved", "rejected"] as const;

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [filter, setFilter] = useState<(typeof TABS)[number]>("all");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadTuitions = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === "all" ? "" : `?status=${filter}`;
      const res = await apiFetch<{ success: boolean; tuitions: Tuition[] }>(
        `/api/admin/tuitions${qs}`
      );
      setTuitions(res.tuitions || []);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load tuition posts."
      );
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTuitions();
  }, [loadTuitions]);

  const handleModerate = async (
    id: string,
    approvalStatus: Exclude<ApprovalStatus, "pending">
  ) => {
    setBusyId(id);
    try {
      await apiFetch(`/api/admin/tuitions/${id}/approval`, {
        method: "PATCH",
        body: JSON.stringify({ approvalStatus }),
      });
      setTuitions((prev) =>
        prev.map((t) => (t._id === id ? { ...t, approvalStatus } : t))
      );
      toast.success(`Tuition post ${approvalStatus}.`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Moderation update failed."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Admin Tuition Moderation
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Approve or reject tutor submissions. Only Approved &amp; Active
            tuitions appear publicly.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer",
                filter === tab
                  ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950"
                  : "text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : tuitions.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            No {filter === "all" ? "" : filter} tuition posts found
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tuitions.map((t) => (
            <div
              key={t._id}
              className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center"
            >
              <img
                src={t.bannerImage}
                alt={t.title}
                className="aspect-[16/10] w-full shrink-0 rounded-xl object-cover lg:w-44"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={t.approvalStatus} />
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700 dark:bg-slate-800 dark:text-slate-300">
                    {t.subject}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-slate-400">
                    {t.classLevel} • {t.mode}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t.title}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  Tutor: <strong>{t.tutorName}</strong> ({t.tutorEmail}) • Fee:{" "}
                  <strong className="text-emerald-700 dark:text-emerald-400">
                    {formatFee(t.monthlyFee)}/mo
                  </strong>{" "}
                  • Submitted {formatDate(t.createdAt)}
                </p>
                <p className="line-clamp-2 text-xs text-stone-600 dark:text-slate-300">
                  {t.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-stretch">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={t.approvalStatus === "approved"}
                  loading={busyId === t._id}
                  onClick={() => handleModerate(t._id, "approved")}
                >
                  <Check className="h-4 w-4" />
                  Approve
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  disabled={t.approvalStatus === "rejected"}
                  loading={busyId === t._id}
                  onClick={() => handleModerate(t._id, "rejected")}
                >
                  <X className="h-4 w-4" />
                  Reject
                </Button>
                <Link
                  href={`/tuitions/${t._id}`}
                  className={buttonClasses({ variant: "outline", size: "sm" })}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Preview
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
