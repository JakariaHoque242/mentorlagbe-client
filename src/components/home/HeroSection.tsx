"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
} from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/tuitions?search=${encodeURIComponent(q)}` : "/tuitions");
  };

  return (
    <section className="relative overflow-hidden border-b border-stone-200/80 bg-[#fafaf8] dark:border-slate-800/80 dark:bg-[#0a1014]">
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/5"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Admin-Verified Tutors • Online &amp; Home Batches
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-stone-900 dark:text-white sm:text-5xl lg:text-[3.35rem]">
              Find Your Ideal{" "}
              <span className="text-emerald-700 dark:text-emerald-400">
                Tutor or Mentorship
              </span>{" "}
              Batch Today
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 dark:text-slate-300 sm:text-lg">
              Connect directly with vetted educators for HSC, O/A-Level,
              University Admission, IELTS, and Software Engineering mentorship —
              transparent monthly fees, structured schedules, and real student
              reviews.
            </p>

            {/* Quick Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 flex flex-col gap-2.5 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg shadow-stone-900/5 dark:border-slate-700/80 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search subject, class, or batch (e.g., Physics, IELTS, Next.js)..."
                  className="h-11 w-full rounded-xl bg-transparent pl-11 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
              <Button type="submit" variant="primary" size="md" className="shrink-0">
                Search Tuitions
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* Secondary Action & Quick Subject Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              <span className="font-medium text-stone-500 dark:text-slate-400">
                Popular:
              </span>
              {["Mathematics", "Physics", "Programming", "IELTS"].map((tag) => (
                <Link
                  key={tag}
                  href={`/tuitions?subject=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-700 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-stone-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Every listing Admin-reviewed
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Real-time application tracking
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Online &amp; Home tuition modes
              </span>
            </div>
          </motion.div>

          {/* Right Editorial Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-3 shadow-2xl shadow-emerald-950/10 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
                    alt="Students collaborating with an academic mentor"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
                        <Video className="h-3 w-3" /> Live &amp; In-Person
                      </span>
                      <p className="mt-1.5 font-display text-lg font-bold">
                        Structured Weekly Mentorship
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Highlight Cards */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-stone-200/80 bg-stone-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
                    <div className="flex items-center gap-1.5 text-amber-500">
                      <Star className="h-4 w-4 fill-amber-400" />
                      <span className="font-display text-sm font-bold text-stone-900 dark:text-white">
                        4.9 / 5.0
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                      Verified student feedback across batches
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="font-display text-sm font-bold text-stone-900 dark:text-white">
                        100% Vetted
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-600 dark:text-slate-400">
                      Moderated listings before public launch
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Location Pill */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-stone-900 dark:text-white">
                      Teaching across Dhaka &amp; Online Globally
                    </p>
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      Are you an educator? Start posting batches free.
                    </p>
                  </div>
                </div>
                <Link
                  href="/sign-up"
                  className={buttonClasses({ variant: "secondary", size: "sm" })}
                >
                  Join Free
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
