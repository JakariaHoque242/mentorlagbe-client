"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, MapPin, Search, Star } from "lucide-react";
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
    <section className="border-b border-stone-200 bg-[#fafaf8] dark:border-slate-800 dark:bg-[#0a1014]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-stone-900 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Find the right tutor or tuition batch for your studies.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 dark:text-slate-300 sm:text-lg">
              Browse reviewed home and online tuition batches for HSC, SSC,
              O/A-Level, University Admission, IELTS, and Programming. Compare
              monthly fees, weekly schedules, and apply directly.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 flex flex-col gap-2.5 rounded-2xl border border-stone-300/80 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try Physics, HSC Math, IELTS, or Dhaka..."
                  className="h-11 w-full rounded-xl bg-transparent pl-11 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
              <Button type="submit" variant="primary" size="md" className="shrink-0">
                Find Tuitions
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* Quick Subject Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-stone-500 dark:text-slate-400">
                Common searches:
              </span>
              {["Mathematics", "Physics", "Programming", "IELTS"].map((tag) => (
                <Link
                  key={tag}
                  href={`/tuitions?subject=${encodeURIComponent(tag)}`}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-6 text-sm text-stone-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Listings reviewed before publishing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Clear monthly fees
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Online &amp; home tuition
              </span>
            </div>
          </div>

          {/* Right Clean Editorial Photo Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:max-w-none">
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
                  alt="Students studying together with a tutor"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold text-stone-900 dark:text-white">
                      1-on-1 &amp; Small Group Batches
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      Dhanmondi, Uttara, Mirpur, Banani &amp; Online
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-800 dark:bg-slate-800 dark:text-slate-200">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    4.9
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-slate-800">
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Want to teach students on MentorLagbe?
                  </p>
                  <Link
                    href="/sign-up"
                    className={buttonClasses({ variant: "outline", size: "sm" })}
                  >
                    Become a Tutor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
