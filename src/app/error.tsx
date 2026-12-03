"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("MentorLagbe UI Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="mt-6 font-display text-3xl font-extrabold text-stone-900 dark:text-white">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-stone-600 dark:text-slate-400">
        We encountered an unexpected error while loading this view. Please try
        again or return to the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset} variant="primary" size="md">
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
        <Link href="/" className={buttonClasses({ variant: "outline", size: "md" })}>
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
