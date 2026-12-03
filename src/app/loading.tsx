import React from "react";
import { GraduationCap } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-emerald-400/20" />
        <GraduationCap className="h-8 w-8 animate-pulse" />
      </div>
      <p className="mt-5 font-display text-base font-bold text-stone-900 dark:text-white">
        Loading MentorLagbe…
      </p>
      <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
        Fetching verified tuitions and academic mentors
      </p>
    </div>
  );
}
