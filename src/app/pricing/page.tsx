import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PricingSection } from "@/components/home/PricingSection";

export const metadata: Metadata = {
  title: "Pricing & Pro Plans",
  description:
    "Compare Free vs. Pro plans for Tutors ($15) and Students ($10) on MentorLagbe with instant Stripe Checkout.",
};

const FAQS = [
  {
    q: "How quickly does my Pro Plan activate after paying?",
    a: "Instantly! Upon Stripe Checkout completion, our webhook and session verification sync your payment into MongoDB and immediately upgrade your account to Pro.",
  },
  {
    q: "What is the posting limit on the Free Tutor plan?",
    a: "Free Tutors can publish up to 2 tuition listings. Upgrading to Pro Tutor ($15) removes the limit completely and adds a Verified Pro badge to all of your listings.",
  },
  {
    q: "What do Pro Students receive for $10?",
    a: "Free Students can save up to 5 tuition bookmarks. Pro Students unlock unlimited saved tuitions plus a Priority Student badge shown to tutors during application review.",
  },
  {
    q: "Is payment information stored on MentorLagbe?",
    a: "Never. All card processing happens securely on Stripe's PCI-compliant Checkout page. We only store your transaction ID, plan name, and receipt timestamp.",
  },
];

export default function PricingPage() {
  return (
    <div>
      <section className="border-b border-stone-200 bg-[#fafaf8] py-14 dark:border-slate-800 dark:bg-[#0a1014]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Secured by Stripe Checkout
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-stone-900 dark:text-white sm:text-5xl">
            Unlock Full Potential with MentorLagbe Pro
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-slate-400">
            Whether you are growing your teaching cohorts or shortlisting the
            right mentors, our plans scale smoothly with your goals.
          </p>
        </div>
      </section>

      <PricingSection />

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                {item.q}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-400">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
