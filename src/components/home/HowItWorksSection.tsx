import React from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Search,
  UserPlus,
} from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Choose Your Role & Sign Up",
    description:
      "Create your MentorLagbe account in seconds as a Student searching for academic mentorship or a Tutor ready to teach.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Post or Discover Verified Batches",
    description:
      "Tutors submit subject batches with schedules and banners. Every post is reviewed by our Admin team before appearing publicly.",
    icon: Search,
  },
  {
    step: "03",
    title: "Apply & Track Status Live",
    description:
      "Students filter by subject, class level, or Online/Offline mode, submit a learning note, and monitor Pending or Accepted status in real time.",
    icon: ClipboardCheck,
  },
  {
    step: "04",
    title: "Start Learning & Rate Your Mentor",
    description:
      "Once accepted by the tutor, begin classes on schedule and leave verified 1–5 star feedback to guide future learners.",
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-stone-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0d141a]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Simple Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
            How MentorLagbe Works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-slate-400">
            Built for clarity and trust — whether you are booking a home physics
            mentor or launching an online coding cohort.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex h-full flex-col rounded-2xl border border-stone-200 bg-[#fafaf8] p-6 transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700/70"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-stone-200 dark:text-slate-700">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-stone-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
