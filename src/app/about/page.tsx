import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  ShieldCheck,
  Users,
} from "lucide-react";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How It Works & About",
  description:
    "Learn how MentorLagbe connects students, tutors, and admin moderators in one verified mentorship ecosystem.",
};

const PILLARS = [
  {
    title: "For Students & Parents",
    description:
      "Search verified tutors by subject, class level, monthly budget, and Online or Offline mode. Save favorites, submit applications, track live status, and rate mentors once enrolled.",
    icon: BookOpenCheck,
  },
  {
    title: "For Skilled Tutors",
    description:
      "Create structured tuition batches or 1-on-1 mentorship listings with ImgBB banners, manage student applicants in one inbox, toggle seat availability, and scale with Pro Tutor.",
    icon: Users,
  },
  {
    title: "Admin Quality Moderation",
    description:
      "Every single tuition post enters a moderation queue before appearing publicly. Admins verify listing quality, manage user roles, and monitor transparent Stripe subscription records.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-stone-200 bg-[#fafaf8] py-16 dark:border-slate-800 dark:bg-[#0a1014] lg:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            About MentorLagbe
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-stone-900 dark:text-white sm:text-5xl">
            A Structured Ecosystem for Modern Tuition &amp; Mentorship
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-slate-400 sm:text-lg">
            Students and parents shouldn&apos;t have to gamble on unverified posts,
            and great tutors deserve clean tools to grow their batches.
            MentorLagbe brings both sides together with built-in transparency.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tuitions"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              Browse Approved Tuitions
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-up"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-stone-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <HowItWorksSection />
    </div>
  );
}
