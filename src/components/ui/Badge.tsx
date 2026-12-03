import React from "react";
import { Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  ApplicationStatus,
  ApprovalStatus,
  UserPlan,
  UserRole,
} from "@/types";

export function RoleBadge({ role }: { role: UserRole | string }) {
  const styles: Record<string, string> = {
    admin:
      "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60",
    tutor:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    student:
      "bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
        styles[role] || styles.student
      )}
    >
      {role}
    </span>
  );
}

export function PlanBadge({ plan }: { plan: UserPlan | string }) {
  if (plan === "pro") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-300">
        <Crown className="h-3 w-3" />
        Pro
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
      Free
    </span>
  );
}

export function StatusBadge({
  status,
}: {
  status: ApprovalStatus | ApplicationStatus | "paid" | string;
}) {
  const map: Record<string, string> = {
    approved:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    accepted:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    paid:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    pending:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    rejected:
      "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
        map[status] || map.pending
      )}
    >
      {status}
    </span>
  );
}
