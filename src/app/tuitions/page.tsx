"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { TuitionCard } from "@/components/tuitions/TuitionCard";
import { TuitionCardSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import type { Pagination, Tuition } from "@/types";

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Programming",
  "IELTS",
  "English",
  "Data Science",
  "Economics",
];

const DEFAULT_LEVELS = [
  "SSC (Class 9-10)",
  "HSC (Class 11-12)",
  "O-Level / IGCSE",
  "A-Level",
  "University Admission",
  "University / Skill Dev",
  "Adult / Test Prep",
];

function BrowseTuitionsContent() {
  const searchParams = useSearchParams();

  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") || ""
  );
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [subject, setSubject] = useState(searchParams.get("subject") || "all");
  const [classLevel, setClassLevel] = useState(
    searchParams.get("classLevel") || "all"
  );
  const [mode, setMode] = useState(searchParams.get("mode") || "all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  });
  const [subjects, setSubjects] = useState<string[]>(DEFAULT_SUBJECTS);
  const [classLevels, setClassLevels] = useState<string[]>(DEFAULT_LEVELS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTuitions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (subject && subject !== "all") params.set("subject", subject);
      if (classLevel && classLevel !== "all") params.set("classLevel", classLevel);
      if (mode && mode !== "all") params.set("mode", mode);
      if (sort) params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", "6");

      const data = await apiFetch<{
        success: boolean;
        tuitions: Tuition[];
        pagination: Pagination;
        filterOptions?: { subjects: string[]; classLevels: string[] };
      }>(`/api/tuitions?${params.toString()}`, { auth: false });

      setTuitions(data.tuitions || []);
      if (data.pagination) setPagination(data.pagination);
      if (data.filterOptions?.subjects?.length) {
        setSubjects(
          Array.from(new Set([...data.filterOptions.subjects, ...DEFAULT_SUBJECTS])).sort()
        );
      }
      if (data.filterOptions?.classLevels?.length) {
        setClassLevels(
          Array.from(
            new Set([...data.filterOptions.classLevels, ...DEFAULT_LEVELS])
          ).sort()
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load tuition listings."
      );
    } finally {
      setLoading(false);
    }
  }, [search, subject, classLevel, mode, sort, page]);

  useEffect(() => {
    fetchTuitions();
  }, [fetchTuitions]);

  // Debounce live typing search cleanly
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setSearch(searchInput);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleReset = () => {
    setSearchInput("");
    setSearch("");
    setSubject("all");
    setClassLevel("all");
    setMode("all");
    setSort("newest");
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(search.trim()) ||
    subject !== "all" ||
    classLevel !== "all" ||
    mode !== "all" ||
    sort !== "newest";

  return (
    <div className="min-h-screen pb-20">
      {/* Page Header */}
      <section className="border-b border-stone-200 bg-white py-12 dark:border-slate-800 dark:bg-[#0d141a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Verified Directory
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-stone-900 dark:text-white sm:text-4xl">
            Browse Approved Tuitions
          </h1>
          <p className="mt-2 max-w-2xl text-base text-stone-600 dark:text-slate-400">
            Filter Admin-approved online cohorts and local home tuition batches
            by subject, class level, mode, and monthly budget.
          </p>

          {/* Search & Filter Toolbar */}
          <div className="mt-8 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              {/* Search */}
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search by title, subject, tutor, location..."
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* Subject Filter */}
              <div className="md:col-span-2">
                <select
                  aria-label="Filter by Subject"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setPage(1);
                  }}
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">All Subjects</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Class Level Filter */}
              <div className="md:col-span-2">
                <select
                  aria-label="Filter by Class Level"
                  value={classLevel}
                  onChange={(e) => {
                    setClassLevel(e.target.value);
                    setPage(1);
                  }}
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">All Class Levels</option>
                  {classLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mode Filter */}
              <div className="md:col-span-2">
                <select
                  aria-label="Filter by Mode"
                  value={mode}
                  onChange={(e) => {
                    setMode(e.target.value);
                    setPage(1);
                  }}
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">All Modes</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              {/* Sort */}
              <div className="md:col-span-2">
                <select
                  aria-label="Sort Tuitions"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-800 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="newest">Newest First</option>
                  <option value="fee_asc">Fee: Low to High</option>
                  <option value="fee_desc">Fee: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
              <div className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>
                  Showing <strong>{tuitions.length}</strong> of{" "}
                  <strong>{pagination.total}</strong> approved tuition
                  {pagination.total === 1 ? "" : "s"}
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <TuitionCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-10 text-center dark:border-rose-900/60 dark:bg-rose-950/20">
            <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
              Failed to load tuitions
            </p>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">
              {error}
            </p>
            <Button onClick={fetchTuitions} variant="primary" size="sm" className="mt-5">
              Retry
            </Button>
          </div>
        ) : tuitions.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
            <Filter className="mx-auto h-10 w-10 text-stone-400" />
            <h2 className="mt-4 font-display text-xl font-bold text-stone-900 dark:text-white">
              No matching tuitions found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-stone-500 dark:text-slate-400">
              Try adjusting your search keywords, class level, or mode filter to
              discover more verified batches.
            </p>
            <Button onClick={handleReset} variant="primary" size="sm" className="mt-6">
              Clear All Filters
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tuitions.map((tuition) => (
                <TuitionCard key={tuition._id} tuition={tuition} />
              ))}
            </div>

            {/* Server-Side Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasPrev}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>

                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={
                        num === pagination.page
                          ? "flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950 cursor-pointer"
                          : "flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-sm font-semibold text-stone-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                      }
                    >
                      {num}
                    </button>
                  )
                )}

                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasNext}
                  onClick={() => {
                    setPage((p) => Math.min(pagination.totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default function BrowseTuitionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <TuitionCardSkeleton key={i} />
            ))}
          </div>
        </div>
      }
    >
      <BrowseTuitionsContent />
    </Suspense>
  );
}
