import React from "react";
import { DashboardStatsSkeleton } from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-56 animate-pulse rounded-xl bg-stone-200 dark:bg-slate-800" />
      <DashboardStatsSkeleton />
      <div className="h-72 w-full animate-pulse rounded-2xl bg-stone-200/80 dark:bg-slate-800/80" />
    </div>
  );
}
