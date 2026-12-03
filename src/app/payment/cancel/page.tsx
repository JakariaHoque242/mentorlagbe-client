import React from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, XCircle } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
          <XCircle className="h-9 w-9" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold text-stone-900 dark:text-white">
          Checkout Cancelled
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-400">
          No charges were made to your card. You can continue using MentorLagbe
          on your Free Plan or upgrade anytime.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/pricing"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            <CreditCard className="h-4 w-4" />
            Return to Pricing
          </Link>
          <Link
            href="/"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
