"use client";

import React from "react";
import Link from "next/link";
import {
  Atom,
  BookMarked,
  Calculator,
  Code2,
  FlaskConical,
  Globe2,
  LineChart,
  Microscope,
  Quote,
  Star,
} from "lucide-react";
import type { PlatformStatsData } from "./FeaturedTuitionsSection";

const TOP_SUBJECTS = [
  { name: "Mathematics", tag: "SSC, HSC & Calculus", icon: Calculator },
  { name: "Physics", tag: "Admission & A-Level", icon: Atom },
  { name: "Programming", tag: "Next.js, Python & DSA", icon: Code2 },
  { name: "IELTS", tag: "Academic Band 8.0+", icon: Globe2 },
  { name: "Chemistry", tag: "Organic & Physical", icon: FlaskConical },
  { name: "Biology", tag: "Medical & HSC Prep", icon: Microscope },
  { name: "English", tag: "O-Level & Spoken", icon: BookMarked },
  { name: "Data Science", tag: "Python & ML Labs", icon: LineChart },
];

const TESTIMONIALS = [
  {
    name: "Ariful Haque",
    role: "HSC Science Student, Dhaka",
    quote:
      "Finding an engineering admission physics mentor used to rely on word of mouth. On MentorLagbe I compared schedules, applied in two minutes, and tracked approval straight from my dashboard.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Dr. Tanvir Ahmed",
    role: "Pro Tutor • BUET Alumnus",
    quote:
      "Upgrading to Pro Tutor let me publish separate HSC, SSC, and A-Level batches with zero hassle. Managing incoming applications and accepting students in one clean dashboard saves hours every week.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Mehjabin Chowdhury",
    role: "Pro Student • IELTS Band 8.0",
    quote:
      "Bookmarking my top IELTS and Calculus batches made comparing tutors effortless. Knowing every listing is admin-moderated gave my parents complete peace of mind.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
];

export function SubjectsAndTestimonialsSection({
  stats,
}: {
  stats?: PlatformStatsData;
}) {
  const statItems = [
    {
      label: "Approved Tuition Batches",
      value: stats?.totalTuitions ? `${stats.totalTuitions}+` : "12+",
    },
    {
      label: "Verified Academic Mentors",
      value: stats?.totalTutors ? `${stats.totalTutors}+` : "50+",
    },
    {
      label: "Active Learners Enrolled",
      value: stats?.totalStudents ? `${stats.totalStudents}+` : "240+",
    },
    {
      label: "Average Student Rating",
      value: "4.9 / 5",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Top Subjects */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          Explore Categories
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
          Top Subjects &amp; Specialties
        </h2>
        <p className="mt-3 text-base text-stone-600 dark:text-slate-400">
          Jump straight into verified mentorship batches tailored to your exact
          academic goal.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOP_SUBJECTS.map((subj) => {
          const Icon = subj.icon;
          const liveCount = stats?.subjectCounts?.find(
            (s) => s.subject.toLowerCase() === subj.name.toLowerCase()
          )?.count;
          return (
            <Link
              key={subj.name}
              href={`/tuitions?subject=${encodeURIComponent(subj.name)}`}
              className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/80"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-700 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                  {subj.name}
                </h3>
                <p className="truncate text-xs text-stone-500 dark:text-slate-400">
                  {liveCount ? `${liveCount} active batches • ` : ""}
                  {subj.tag}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Platform Stats Strip */}
      <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-emerald-200/80 bg-emerald-900 p-8 text-white shadow-lg dark:border-emerald-800/60 dark:bg-emerald-950/80 lg:grid-cols-4">
        {statItems.map((item) => (
          <div key={item.label} className="text-center">
            <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-xs font-medium text-emerald-100/90 sm:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <div className="mt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Community Voices
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
            Trusted by Students &amp; Educators
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-emerald-600/30 dark:text-emerald-400/30" />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold text-stone-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
