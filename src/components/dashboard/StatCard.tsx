import React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  tone?: "emerald" | "amber" | "sky" | "rose";
}

export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = "emerald",
}: StatCardProps) {
  const toneStyles = {
    emerald:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400",
    amber:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400",
    sky: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-400",
    rose: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400",
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400">
          {label}
        </p>
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            toneStyles[tone]
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4">
        <p className="font-display text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
          {value}
        </p>
        {subtext && (
          <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
