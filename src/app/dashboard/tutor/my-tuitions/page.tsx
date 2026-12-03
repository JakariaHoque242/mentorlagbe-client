"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Edit3,
  PlusCircle,
  Power,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { StatusBadge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { formatFee } from "@/lib/utils";
import type { Tuition } from "@/types";

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Edit Modal State
  const [editing, setEditing] = useState<Tuition | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editLevel, setEditLevel] = useState("");
  const [editMode, setEditMode] = useState<"Online" | "Offline">("Online");
  const [editLocation, setEditLocation] = useState("");
  const [editFee, setEditFee] = useState("");
  const [editDays, setEditDays] = useState("");
  const [editBanner, setEditBanner] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const loadTuitions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{ success: boolean; tuitions: Tuition[] }>(
        "/api/tuitions/my"
      );
      setTuitions(res.tuitions || []);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load your tuitions."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTuitions();
  }, [loadTuitions]);

  const openEditModal = (t: Tuition) => {
    setEditing(t);
    setEditTitle(t.title);
    setEditSubject(t.subject);
    setEditLevel(t.classLevel);
    setEditMode(t.mode);
    setEditLocation(t.location);
    setEditFee(String(t.monthlyFee));
    setEditDays(String(t.daysPerWeek));
    setEditBanner(t.bannerImage || "");
    setEditDesc(t.description);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    try {
      const res = await apiFetch<{ success: boolean; tuition: Tuition }>(
        `/api/tuitions/${editing._id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            title: editTitle.trim(),
            subject: editSubject.trim(),
            classLevel: editLevel.trim(),
            mode: editMode,
            location: editLocation.trim(),
            monthlyFee: Number(editFee),
            daysPerWeek: Number(editDays),
            bannerImage: editBanner.trim(),
            description: editDesc.trim(),
          }),
        }
      );

      setTuitions((prev) =>
        prev.map((item) => (item._id === editing._id ? res.tuition : item))
      );
      toast.success("Tuition details updated!");
      setEditing(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update tuition."
      );
    } finally {
      setSavingEdit(false);
    }
  };

  const handleToggleActive = async (t: Tuition) => {
    setBusyId(t._id);
    try {
      const res = await apiFetch<{
        success: boolean;
        isActive: boolean;
        message: string;
      }>(`/api/tuitions/${t._id}/toggle`, { method: "PATCH" });
      setTuitions((prev) =>
        prev.map((item) =>
          item._id === t._id ? { ...item, isActive: res.isActive } : item
        )
      );
      toast.success(res.message);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to toggle status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (t: Tuition) => {
    if (!window.confirm(`Permanently delete "${t.title}"?`)) return;
    setBusyId(t._id);
    try {
      await apiFetch(`/api/tuitions/${t._id}`, { method: "DELETE" });
      setTuitions((prev) => prev.filter((item) => item._id !== t._id));
      toast.success("Tuition deleted.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete tuition."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            My Created Tuitions
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Edit details, toggle Active/Closed enrollment, or delete listings.
          </p>
        </div>
        <Link
          href="/dashboard/tutor/post-tuition"
          className={buttonClasses({ variant: "primary", size: "sm" })}
        >
          <PlusCircle className="h-4 w-4" />
          Post New Tuition
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      ) : tuitions.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-stone-900 dark:text-white">
            You haven&apos;t posted any tuitions yet
          </p>
          <p className="mt-1 text-sm text-stone-500 dark:text-slate-400">
            Create your first mentorship batch to start attracting students.
          </p>
          <Link
            href="/dashboard/tutor/post-tuition"
            className={buttonClasses({
              variant: "primary",
              size: "sm",
              className: "mt-5",
            })}
          >
            Post a Tuition
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {tuitions.map((t) => (
            <div
              key={t._id}
              className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center"
            >
              <img
                src={t.bannerImage}
                alt={t.title}
                className="aspect-[16/10] w-full rounded-xl object-cover md:w-44 shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={t.approvalStatus} />
                  <span
                    className={
                      t.isActive
                        ? "rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-semibold text-stone-700 dark:bg-slate-800 dark:text-slate-300"
                    }
                  >
                    {t.isActive ? "Active" : "Closed"}
                  </span>
                  <span className="text-xs font-medium text-stone-500 dark:text-slate-400">
                    {t.subject} • {t.classLevel} • {t.mode}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                  {t.title}
                </h2>
                <p className="text-xs text-stone-500 dark:text-slate-400">
                  {formatFee(t.monthlyFee)} / month • {t.daysPerWeek} days/week •{" "}
                  {t.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-stretch">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => openEditModal(t)}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  loading={busyId === t._id}
                  onClick={() => handleToggleActive(t)}
                >
                  <Power className="h-3.5 w-3.5" />
                  {t.isActive ? "Close" : "Activate"}
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  loading={busyId === t._id}
                  onClick={() => handleDelete(t)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Tuition Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                Edit Tuition Listing
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Class Level
                  </label>
                  <input
                    type="text"
                    required
                    value={editLevel}
                    onChange={(e) => setEditLevel(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Mode
                  </label>
                  <select
                    value={editMode}
                    onChange={(e) =>
                      setEditMode(e.target.value as "Online" | "Offline")
                    }
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Monthly Fee (BDT)
                  </label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={editFee}
                    onChange={(e) => setEditFee(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                    Days / Week
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={7}
                    value={editDays}
                    onChange={(e) => setEditDays(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <ImageUploader
                label="Banner Image"
                value={editBanner}
                onChange={setEditBanner}
                aspect="banner"
              />

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
                  Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" loading={savingEdit}>
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
