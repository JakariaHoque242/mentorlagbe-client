"use client";

import React, { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { RoleBadge, StatusBadge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { formatDate, formatUSD } from "@/lib/utils";
import type { Payment } from "@/types";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Payment[]>([]);
  const [summary, setSummary] = useState({ totalRevenue: 0, totalCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await apiFetch<{
          success: boolean;
          transactions: Payment[];
          summary: { totalRevenue: number; totalCount: number };
        }>("/api/admin/transactions");
        if (!active) return;
        setTransactions(res.transactions || []);
        if (res.summary) setSummary(res.summary);
      } catch (err) {
        toast.error(
          err instanceof Error
            ? err.message
            : "Failed to load Stripe transactions."
        );
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Stripe Transactions
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Complete ledger of Pro Tutor ($15) and Pro Student ($10)
            subscription payments.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-3 dark:border-emerald-900/60 dark:bg-emerald-950/40">
          <CreditCard className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Total Revenue ({summary.totalCount} payments)
            </p>
            <p className="font-display text-xl font-extrabold text-emerald-900 dark:text-white">
              {formatUSD(summary.totalRevenue)}
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            No Stripe transactions recorded yet
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50/80 text-xs uppercase tracking-wider text-stone-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">User</th>
                  <th className="px-5 py-3.5 font-semibold">Role</th>
                  <th className="px-5 py-3.5 font-semibold">Plan</th>
                  <th className="px-5 py-3.5 font-semibold">Amount</th>
                  <th className="px-5 py-3.5 font-semibold">Transaction ID</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Payment Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                {transactions.map((tx) => (
                  <tr
                    key={tx._id}
                    className="hover:bg-stone-50/60 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-stone-900 dark:text-white">
                        {tx.userName}
                      </p>
                      <p className="text-xs text-stone-500 dark:text-slate-400">
                        {tx.userEmail}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <RoleBadge role={tx.userRole} />
                    </td>
                    <td className="px-5 py-3.5 font-medium text-stone-800 dark:text-slate-200">
                      {tx.planName}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-emerald-700 dark:text-emerald-400">
                      {formatUSD(tx.amount)} {tx.currency}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-stone-600 dark:text-slate-400">
                      {tx.transactionId}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={tx.paymentStatus} />
                    </td>
                    <td className="px-5 py-3.5 text-stone-500 dark:text-slate-400">
                      {formatDate(tx.paidAt)}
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
