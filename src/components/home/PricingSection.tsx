"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CreditCard, Crown, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/Button";

const PLANS = [
  {
    id: "free",
    roleTarget: "both" as const,
    name: "Starter Free",
    price: "$0",
    cadence: "forever",
    badge: "Default Plan",
    description:
      "Everything you need to start learning or publishing your first tuition batches.",
    features: [
      "Students: Browse & apply to all approved tuitions",
      "Students: Save up to 5 favorite tuition bookmarks",
      "Tutors: Publish up to 2 tuition listings",
      "Real-time application status tracking",
      "Standard profile & ImgBB avatar upload",
    ],
    featured: false,
  },
  {
    id: "pro_student",
    roleTarget: "student" as const,
    name: "Pro Student",
    price: "$10",
    cadence: "one-time upgrade",
    badge: "For Learners",
    description:
      "Designed for focused students comparing multiple batches and seeking priority visibility.",
    features: [
      "Unlimited saved tuition bookmarks",
      "Priority Student badge on all applications",
      "Faster mentor response visibility",
      "Verified Pro badge on student profile",
      "Instant activation via Stripe Checkout",
    ],
    featured: false,
  },
  {
    id: "pro_tutor",
    roleTarget: "tutor" as const,
    name: "Pro Tutor",
    price: "$15",
    cadence: "one-time upgrade",
    badge: "Most Popular",
    description:
      "Built for dedicated educators running multiple subjects, batches, and 1-on-1 mentorships.",
    features: [
      "Publish unlimited tuition & batch listings",
      "Verified Pro Tutor badge on every tuition card",
      "Priority discovery across Browse Tuitions",
      "Full applicant management & analytics",
      "Instant activation via Stripe Checkout",
    ],
    featured: true,
  },
];

export function PricingSection() {
  const router = useRouter();
  const { user } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planId: string, roleTarget: "student" | "tutor") => {
    if (!user) {
      toast.info("Please sign in to upgrade your account with Stripe.");
      router.push("/sign-in?next=/pricing");
      return;
    }

    if (user.role === "admin") {
      toast.info("Admin accounts already include full platform privileges.");
      return;
    }

    if (user.plan === "pro") {
      toast.success("Your account is already on the Pro Plan!");
      return;
    }

    if (user.role !== roleTarget) {
      toast.info(
        `You are signed in as a ${user.role}. Please select the Pro ${
          user.role === "tutor" ? "Tutor ($15)" : "Student ($10)"
        } plan.`
      );
      return;
    }

    setLoadingPlan(planId);
    try {
      const res = await apiFetch<{
        success: boolean;
        url: string;
        sessionId: string;
      }>("/api/payments/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({ plan: planId }),
      });

      if (res.url) {
        window.location.href = res.url;
      } else {
        throw new Error("Stripe Checkout URL was not returned.");
      }
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Unable to start Stripe Checkout.";
      toast.error(msg);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section
      id="pricing"
      className="border-t border-stone-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0d141a]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Transparent Pricing
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
            Simple Free &amp; Pro Plans
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-slate-400">
            Start completely free. Upgrade anytime with secure Stripe Checkout
            to unlock unlimited postings or unlimited bookmarks.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isCurrentPro =
              user?.plan === "pro" &&
              ((plan.roleTarget === "tutor" && user.role === "tutor") ||
                (plan.roleTarget === "student" && user.role === "student"));

            return (
              <div
                key={plan.id}
                className={
                  plan.featured
                    ? "relative flex h-full flex-col rounded-3xl border-2 border-emerald-600 bg-white p-8 shadow-xl shadow-emerald-950/10 dark:border-emerald-500 dark:bg-slate-900"
                    : "relative flex h-full flex-col rounded-3xl border border-stone-200 bg-[#fafaf8] p-8 dark:border-slate-800 dark:bg-slate-900/80"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    {plan.featured ? (
                      <Crown className="h-3.5 w-3.5 text-amber-500" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    {plan.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold text-stone-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 min-h-[2.75rem] text-sm text-stone-600 dark:text-slate-400">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold text-stone-900 dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm text-stone-500 dark:text-slate-400">
                    / {plan.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 border-t border-stone-200/80 pt-6 text-sm text-stone-700 dark:border-slate-800 dark:text-slate-300">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {plan.roleTarget === "both" ? (
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full"
                      onClick={() =>
                        router.push(user ? "/tuitions" : "/sign-up")
                      }
                    >
                      {user ? "Explore Tuitions" : "Get Started Free"}
                    </Button>
                  ) : isCurrentPro ? (
                    <Button
                      variant="secondary"
                      size="lg"
                      disabled
                      className="w-full"
                    >
                      <Crown className="h-4 w-4 text-amber-500" />
                      Active Pro Plan
                    </Button>
                  ) : (
                    <Button
                      variant={plan.featured ? "primary" : "outline"}
                      size="lg"
                      loading={loadingPlan === plan.id}
                      onClick={() =>
                        handleSubscribe(plan.id, plan.roleTarget)
                      }
                      className="w-full"
                    >
                      <CreditCard className="h-4 w-4" />
                      Subscribe with Stripe
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
