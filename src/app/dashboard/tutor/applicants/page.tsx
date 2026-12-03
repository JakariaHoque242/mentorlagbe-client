"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Calendar,
  Check,
  Crown,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatDate } from "@/lib/utils";
import type { Application } from "@/types";

const STATUS_TABS = ["all", "pending", "accepted", "rejected"] as const;

export default function ManageApplicantsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filter, setFilter] = useState<(typeof STATUS_TABS)[number]>("all");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadApplicants = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === "all" ? "" : `?status=${filter}`;
      const res = await apiFetch<{
        success: boolean;
        applications: Application[];
      }>(`/api/applications/tutor${qs}`);
      setApplications(res.applications || []);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load applicants."
      );
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadApplicants();
  }, [loadApplicants]);

  const handleUpdateStatus = async (
    id: string,
    status: "accepted" | "rejected"
  ) => {
    setUpdatingId(id);
    try {
      await apiFetch(`/api/applications/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? { ...app, status } : app))
      );
      toast.success(`Application ${status}!`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Manage Applicants
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Review student inquiries and accept or reject enrollment requests.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {STATUS_TABS.map((tab) => (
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
            <Skeleton key={i} className="h-36 w-full rounded-2xl" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            No {filter === "all" ? "" : filter} applications found
          </p>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Incoming student applications for your approved tuitions will appear
            here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                      {app.studentName}
                    </h2>
                    <StatusBadge status={app.status} />
                    {app.studentPlan === "pro" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        <Crown className="h-3 w-3" /> Priority Pro Student
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Batch: {app.tuitionTitle}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-stone-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {app.studentEmail}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      {app.studentPhone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Preferred: {app.preferredSchedule}
                    </span>
                  </div>

                  <div className="rounded-xl bg-stone-50 p-3.5 text-sm text-stone-700 dark:bg-slate-800/50 dark:text-slate-300">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                      Student Note:
                    </span>
                    <p className="mt-1">{app.studentNote}</p>
                  </div>

                  <p className="text-[11px] text-stone-400">
                    Applied on {formatDate(app.appliedAt)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={app.status === "accepted"}
                    loading={updatingId === app._id}
                    onClick={() => handleUpdateStatus(app._id, "accepted")}
                  >
                    <Check className="h-4 w-4" />
                    Accept
                  </Button>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    disabled={app.status === "rejected"}
                    loading={updatingId === app._id}
                    onClick={() => handleUpdateStatus(app._id, "rejected")}
                  >
                    <X className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
