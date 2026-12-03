"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  LayoutDashboard,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { buttonClasses } from "@/components/ui/Button";
import { formatDate, formatUSD, getDashboardPath } from "@/lib/utils";
import type { Payment } from "@/types";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { user, loading: authLoading, refreshUser } = useAuth();

  const [verifying, setVerifying] = useState(true);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    if (!sessionId) {
      setVerifying(false);
      setError("Missing Stripe checkout session ID.");
      return;
    }

    if (!user) {
      setVerifying(false);
      setError("Please sign in to finalize and view your Pro Plan receipt.");
      return;
    }

    let active = true;
    (async () => {
      try {
        const res = await apiFetch<{
          success: boolean;
          payment: Payment;
        }>("/api/payments/verify-session", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        });

        if (!active) return;
        setPayment(res.payment);
        await refreshUser();
        toast.success("Congratulations! Your Pro Plan is now active.");
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Could not verify payment session."
        );
      } finally {
        if (active) setVerifying(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [authLoading, sessionId, user, refreshUser]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {verifying ? (
          <div className="py-8">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-emerald-600 dark:text-emerald-400" />
            <h1 className="mt-5 font-display text-2xl font-extrabold text-stone-900 dark:text-white">
              Confirming Your Pro Upgrade…
            </h1>
            <p className="mt-2 text-sm text-stone-500 dark:text-slate-400">
              Verifying Stripe checkout session and syncing your account.
            </p>
          </div>
        ) : error ? (
          <div className="py-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
              <AlertCircle className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-extrabold text-stone-900 dark:text-white">
              Verification Issue
            </h1>
            <p className="mt-2 text-sm text-stone-600 dark:text-slate-400">
              {error}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/pricing"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Back to Pricing
              </Link>
              <Link
                href="/"
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                Go Home
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <Crown className="h-3.5 w-3.5" /> Pro Plan Activated
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-stone-900 dark:text-white">
              Payment Successful!
            </h1>
            <p className="mt-2 text-sm text-stone-600 dark:text-slate-400">
              Thank you for upgrading. Your Pro benefits are unlocked immediately.
            </p>

            {payment && (
              <div className="mt-6 space-y-2.5 rounded-2xl border border-stone-200 bg-stone-50 p-5 text-left text-sm dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex justify-between gap-2">
                  <span className="text-stone-500 dark:text-slate-400">Plan</span>
                  <span className="font-semibold text-stone-900 dark:text-white">
                    {payment.planName}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-stone-500 dark:text-slate-400">Amount Paid</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {formatUSD(payment.amount)} {payment.currency}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-stone-500 dark:text-slate-400">Transaction ID</span>
                  <span className="truncate font-mono text-xs text-stone-800 dark:text-slate-200">
                    {payment.transactionId}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-stone-500 dark:text-slate-400">Date</span>
                  <span className="text-stone-800 dark:text-slate-200">
                    {formatDate(payment.paidAt)}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href={getDashboardPath(user?.role)}
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                <LayoutDashboard className="h-4 w-4" />
                Go to Dashboard
              </Link>
              <Link
                href="/tuitions"
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                Browse Tuitions
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[65vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
