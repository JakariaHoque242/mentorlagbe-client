"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bookmark,
  BookOpen,
  ClipboardList,
  CreditCard,
  Crown,
  FileCheck2,
  Home,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PlanBadge, RoleBadge } from "@/components/ui/Badge";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn, getDashboardPath, getInitials } from "@/lib/utils";
import type { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_NAV: Record<UserRole, NavItem[]> = {
  student: [
    { label: "Overview", href: "/dashboard/student", icon: LayoutDashboard },
    {
      label: "My Applications",
      href: "/dashboard/student/my-applications",
      icon: ClipboardList,
    },
    {
      label: "Saved Tuitions",
      href: "/dashboard/student/saved-tuitions",
      icon: Bookmark,
    },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserCog },
  ],
  tutor: [
    { label: "Overview", href: "/dashboard/tutor", icon: LayoutDashboard },
    {
      label: "Post a Tuition",
      href: "/dashboard/tutor/post-tuition",
      icon: PlusCircle,
    },
    {
      label: "My Tuitions",
      href: "/dashboard/tutor/my-tuitions",
      icon: BookOpen,
    },
    {
      label: "Manage Applicants",
      href: "/dashboard/tutor/applicants",
      icon: Users,
    },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserCog },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    {
      label: "Tuition Moderation",
      href: "/dashboard/admin/tuitions",
      icon: FileCheck2,
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserCog },
  ],
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Protect dashboard routes ONLY AFTER auth loading finishes (prevents reload logout redirect!)
  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace(`/sign-in?next=${encodeURIComponent(pathname)}`);
      return;
    }

    // Enforce role-specific route boundaries (while keeping /dashboard/profile shared)
    if (pathname.startsWith("/dashboard/student") && user.role !== "student") {
      router.replace(getDashboardPath(user.role));
    } else if (pathname.startsWith("/dashboard/tutor") && user.role !== "tutor") {
      router.replace(getDashboardPath(user.role));
    } else if (pathname.startsWith("/dashboard/admin") && user.role !== "admin") {
      router.replace(getDashboardPath(user.role));
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafaf8] dark:bg-[#0a1014]">
        <Loader2 className="h-9 w-9 animate-spin text-emerald-700 dark:text-emerald-400" />
        <p className="mt-4 font-display text-sm font-semibold text-stone-600 dark:text-slate-400">
          Verifying your MentorLagbe session…
        </p>
      </div>
    );
  }

  const navItems = ROLE_NAV[user.role] || ROLE_NAV.student;

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full bg-[#fafaf8] dark:bg-[#0a1014]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-stone-200 bg-white transition-all duration-200 dark:border-slate-800 dark:bg-[#0d141a] lg:flex",
          collapsed ? "w-20" : "w-68"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-stone-200 px-4 dark:border-slate-800">
          {!collapsed ? (
            <BrandLogo />
          ) : (
            <Link
              href="/"
              className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 font-display text-sm font-extrabold text-white dark:bg-emerald-500 dark:text-slate-950"
            >
              ML
            </Link>
          )}
        </div>

        {/* User Profile Card inside Sidebar */}
        {!collapsed && (
          <div className="border-b border-stone-100 p-4 dark:border-slate-800/80">
            <div className="flex items-center gap-3 rounded-2xl bg-stone-50 p-3 dark:bg-slate-900">
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-10 w-10 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                  {getInitials(user.name)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-stone-900 dark:text-white">
                  {user.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <RoleBadge role={user.role} />
                  <PlanBadge plan={user.plan} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 p-3" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-emerald-700 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}

          {user.role !== "admin" && user.plan !== "pro" && !collapsed && (
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Crown className="h-4 w-4" />
                Upgrade to Pro
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-900/80 dark:text-amber-200/80">
                {user.role === "tutor"
                  ? "Post unlimited batches & get a Verified Pro Tutor badge ($15)."
                  : "Save unlimited bookmarks & get priority booking ($10)."}
              </p>
              <Link
                href="/pricing"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-amber-700"
              >
                Upgrade via Stripe
              </Link>
            </div>
          )}
        </nav>

        {/* Bottom Controls */}
        <div className="border-t border-stone-200 p-3 dark:border-slate-800">
          <Link
            href="/"
            title={collapsed ? "Back to Home" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-slate-300 dark:hover:bg-slate-800",
              collapsed && "justify-center px-2"
            )}
          >
            <Home className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Back to Home</span>}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            title={collapsed ? "Sign Out" : undefined}
            className={cn(
              "mt-1 flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer",
              collapsed && "justify-center px-2"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl dark:bg-[#0d141a]">
            <div className="flex h-16 items-center justify-between border-b border-stone-200 px-4 dark:border-slate-800">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="border-b border-stone-100 p-4 dark:border-slate-800">
              <div className="flex items-center gap-3">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-xs font-bold text-white">
                    {getInitials(user.name)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-stone-900 dark:text-white">
                    {user.name}
                  </p>
                  <div className="mt-1 flex items-center gap-1">
                    <RoleBadge role={user.role} />
                    <PlanBadge plan={user.plan} />
                  </div>
                </div>
              </div>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold",
                      active
                        ? "bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950"
                        : "text-stone-700 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-stone-200 p-3 dark:border-slate-800">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-1 flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area (Full Width) */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Dashboard Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-stone-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0d141a]/90 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label="Toggle sidebar collapse"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 lg:flex cursor-pointer"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="flex items-center gap-2">
              <ShieldCheck className="hidden h-4 w-4 text-emerald-700 dark:text-emerald-400 sm:inline" />
              <span className="font-display text-sm font-bold capitalize text-stone-900 dark:text-white sm:text-base">
                {user.role} Workspace
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/tuitions"
              className="hidden rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 sm:inline-flex"
            >
              Browse Tuitions
            </Link>
            <ThemeToggle />
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 py-1 pl-1 pr-2.5 dark:border-slate-700 dark:bg-slate-900"
            >
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-7 w-7 rounded-lg object-cover"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-700 text-[11px] font-bold text-white">
                  {getInitials(user.name)}
                </span>
              )}
              <span className="hidden max-w-[110px] truncate text-xs font-semibold text-stone-800 dark:text-slate-200 sm:inline">
                {user.name}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
