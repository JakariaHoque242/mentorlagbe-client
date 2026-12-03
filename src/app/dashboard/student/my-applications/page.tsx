"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { StatusBadge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatDate, formatFee } from "@/lib/utils";
import type { Application } from "@/types";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        applications: Application[];
      }>("/api/applications/my");
      setApplications(res.applications || []);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load applications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleCancel = async (appId: string) => {
    if (!window.confirm("Cancel this pending tuition application?")) return;
    setCancellingId(appId);
    try {
      await apiFetch(`/api/applications/${appId}`, { method: "DELETE" });
      setApplications((prev) => prev.filter((a) => a._id !== appId));
      toast.success("Application cancelled.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to cancel application."
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Track status updates from tutors. You can cancel any application
            while it is still Pending.
          </p>
        </div>
        <Link
          href="/tuitions"
          className={buttonClasses({ variant: "primary", size: "sm" })}
        >
          Browse More Tuitions
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            No applications submitted yet
          </p>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-slate-400">
            Explore approved tuition listings and apply to your preferred mentor.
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
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50/80 text-xs uppercase tracking-wider text-stone-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Tuition Title</th>
                  <th className="px-5 py-3.5 font-semibold">Tutor</th>
                  <th className="px-5 py-3.5 font-semibold">Monthly Fee</th>
                  <th className="px-5 py-3.5 font-semibold">Applied Date</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                {applications.map((app) => (
                  <tr
                    key={app._id}
                    className="hover:bg-stone-50/60 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/tuitions/${app.tuitionId}`}
                        className="font-semibold text-stone-900 hover:text-emerald-700 dark:text-white dark:hover:text-emerald-400"
                      >
                        {app.tuitionTitle}
                      </Link>
                      <p className="mt-0.5 text-xs text-stone-500 dark:text-slate-400">
                        {app.subject} • Schedule: {app.preferredSchedule}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-stone-800 dark:text-slate-200">
                        {app.tutorName || "Tutor"}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-slate-400">
                        {app.tutorEmail}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-bold text-emerald-700 dark:text-emerald-400">
                      {formatFee(app.monthlyFee)}
                    </td>
                    <td className="px-5 py-4 text-stone-500 dark:text-slate-400">
                      {formatDate(app.appliedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/tuitions/${app.tuitionId}`}
                          className={buttonClasses({
                            variant: "outline",
                            size: "sm",
                          })}
                        >
                          {app.status === "accepted" ? (
                            <>
                              <Star className="h-3.5 w-3.5 text-amber-500" />
                              Review
                            </>
                          ) : (
                            <>
                              <ExternalLink className="h-3.5 w-3.5" />
                              View
                            </>
                          )}
                        </Link>
                        {app.status === "pending" && (
                          <Button
                            type="button"
                            variant="danger"
                            size="sm"
                            loading={cancellingId === app._id}
                            onClick={() => handleCancel(app._id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Cancel
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
