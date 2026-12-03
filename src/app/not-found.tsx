import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
        <Compass className="h-8 w-8" />
      </div>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
        404 Error
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-stone-600 dark:text-slate-400">
        The tuition listing or page you are looking for doesn&apos;t exist or may
        have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className={buttonClasses({ variant: "primary", size: "md" })}>
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/tuitions"
          className={buttonClasses({ variant: "outline", size: "md" })}
        >
          Browse Tuitions
        </Link>
      </div>
    </div>
  );
}
