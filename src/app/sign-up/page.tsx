"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn, getDashboardPath } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpPage() {
  const router = useRouter();
  const { signUp } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "tutor">("student");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      toast.error("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setSubmitting(true);
    try {
      const createdUser = await signUp({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });
      toast.success(`Welcome to MentorLagbe, ${createdUser.name}!`);
      router.push(getDashboardPath(createdUser.role));
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create account."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl shadow-stone-900/5 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-center">
          <div className="flex justify-center">
            <BrandLogo href="/" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Create Your Account
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-slate-400">
            Start on the Free Plan as a Student or Tutor.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {/* Role Selection */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
              I am joining as *
            </span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-2xl border-2 p-3.5 text-center transition-all cursor-pointer",
                  role === "student"
                    ? "border-emerald-600 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200"
                    : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                )}
              >
                <BookOpen className="h-5 w-5" />
                <span className="font-display text-sm font-bold">Student</span>
                <span className="text-[11px] opacity-80">Find &amp; apply</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("tutor")}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-2xl border-2 p-3.5 text-center transition-all cursor-pointer",
                  role === "tutor"
                    ? "border-emerald-600 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200"
                    : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                )}
              >
                <GraduationCap className="h-5 w-5" />
                <span className="font-display text-sm font-bold">Tutor</span>
                <span className="text-[11px] opacity-80">Post batches</span>
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Full Name *
            </label>
            <div className="relative mt-1.5">
              <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Tanvir Ahmed"
                className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-3 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Email Address *
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-3 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Password *
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-10 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={submitting}
            className="mt-2 w-full"
          >
            Create {role === "tutor" ? "Tutor" : "Student"} Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
