"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Link2, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { uploadImageToImgBB } from "@/lib/imgbb";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  aspect?: "square" | "banner";
  helperText?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  aspect = "banner",
  helperText = "Upload directly to ImgBB (JPG, PNG, WebP up to 5 MB) or paste an image URL.",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const uploadedUrl = await uploadImageToImgBB(file);
      onChange(uploadedUrl);
      toast.success("Image uploaded via ImgBB!");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "ImgBB upload failed. You can also paste an image URL below."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-slate-400">
        {label}
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Preview */}
        <div
          className={
            aspect === "square"
              ? "relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 dark:border-slate-700 dark:bg-slate-800"
              : "relative aspect-[16/10] w-full max-w-[240px] shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 dark:border-slate-700 dark:bg-slate-800"
          }
        >
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-stone-400 dark:text-slate-500">
              <ImagePlus className="h-7 w-7" />
              <span className="mt-1 text-[11px] font-medium">No image</span>
            </div>
          )}
        </div>

        {/* Upload trigger + URL fallback */}
        <div className="flex-1 space-y-2.5">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-dashed border-emerald-500 bg-emerald-50/70 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100/80 disabled:opacity-60 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/40 cursor-pointer"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading to ImgBB…
              </>
            ) : (
              <>
                <UploadCloud className="h-4 w-4" />
                Upload Image via ImgBB
              </>
            )}
          </button>

          <div className="relative">
            <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="url"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Or paste an image URL (https://...)"
              className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 text-xs text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <p className="text-[11px] text-stone-500 dark:text-slate-400">
            {helperText}
          </p>
        </div>
      </div>
    </div>
  );
}
