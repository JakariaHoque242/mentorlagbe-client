"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, KeyRound, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getDashboardPath } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEMO_ACCOUNTS = [
  { label: "Student", email: "student@mentorlagbe.com", pass: "Student@1234" },
  { label: "Tutor", email: "tutor@mentorlagbe.com", pass: "Tutor@1234" },
  { label: "Admin", email: "admin@mentorlagbe.com", pass: "Admin@1234" },
];

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next");
  const { signIn, signInWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!password) {
      toast.error("Please enter your password.");
      return;
    }

    setSubmitting(true);
    try {
      const signedInUser = await signIn(email.trim(), password);
      toast.success(`Welcome back, ${signedInUser.name}!`);
      router.push(nextUrl || getDashboardPath(signedInUser.role));
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Invalid email or password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Google login is currently unavailable."
      );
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
            Sign In to MentorLagbe
          </h1>
          <p className="mt-1.5 text-sm text-stone-500 dark:text-slate-400">
            Access your role-based dashboard, tuitions, and applications.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Email Address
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

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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
            className="w-full"
          >
            Sign In
          </Button>
        </form>

        {/* Demo Credential Quick-Fill for Evaluators */}
        <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-slate-300">
            <KeyRound className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            Quick Fill Demo Accounts
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.label}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword(acc.pass);
                  toast.info(`Filled ${acc.label} demo credentials.`);
                }}
                className="rounded-xl border border-stone-200 bg-white py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Google Social Login (shown only when Google OAuth is configured) */}
        {process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true" && (
          <div className="mt-5">
            <div className="relative flex items-center justify-center text-xs text-stone-400">
              <span className="w-full border-t border-stone-200 dark:border-slate-800" />
              <span className="shrink-0 bg-white px-3 dark:bg-slate-900">or</span>
              <span className="w-full border-t border-stone-200 dark:border-slate-800" />
            </div>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleGoogleLogin}
              className="mt-4 w-full"
            >
              Continue with Google
            </Button>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-stone-600 dark:text-slate-400">
          New to MentorLagbe?{" "}
          <Link
            href="/sign-up"
            className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
        </div>
      }
    >
      <SignInContent />
    </Suspense>
  );
}
