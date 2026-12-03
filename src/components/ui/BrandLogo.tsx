import React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

export function BrandLogo({ href = "/", className }: BrandLogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5 group", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-emerald-500 dark:text-slate-950">
        <GraduationCap className="h-5 w-5 stroke-[2.2]" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-stone-900 dark:text-white">
        Mentor<span className="text-emerald-700 dark:text-emerald-400">Lagbe</span>
      </span>
    </span>
  );

  if (!href) return content;
  return <Link href={href}>{content}</Link>;
}
