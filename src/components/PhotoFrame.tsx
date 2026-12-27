"use client";

import React from "react";
import { assetPath } from "@/lib/business";
import type { Lang, PhotoSlotSpec } from "@/lib/content";
import { CONTENT } from "@/lib/content";
import { CameraIcon } from "./Icons";

interface PhotoFrameProps {
  slot: PhotoSlotSpec;
  lang: Lang;
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

export function PhotoFrame({
  slot,
  lang,
  variant = "light",
  className = "",
  priority = false,
}: PhotoFrameProps) {
  const label = lang === "tr" ? slot.labelTr : slot.labelEn;
  const note = lang === "tr" ? slot.noteTr : slot.noteEn;
  const placeholderTag = CONTENT[lang].placeholderTag;

  if (slot.src) {
    return (
      <figure
        className={`group relative overflow-hidden rounded-xl bg-cream-warm shadow-[0_16px_50px_-34px_rgba(18,35,56,0.55)] ring-1 ring-navy/5 ${slot.aspect} ${className}`}
      >
        {/* Local optimised WebP image */}
        <img
          src={assetPath(slot.src)}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </figure>
    );
  }

  const isDark = variant === "dark";

  return (
    <figure
      className={`relative overflow-hidden rounded-sm border ${
        isDark
          ? "photo-placeholder-surface-dark border-cream/20 bg-navy-light/50 text-cream"
          : "photo-placeholder-surface border-cream-border bg-cream-warm text-navy"
      } ${slot.aspect} ${className}`}
      aria-label={`${placeholderTag}: ${label}`}
    >
      {/* Inner hairline frame */}
      <div
        className={`pointer-events-none absolute inset-3 rounded-[2px] border sm:inset-4 ${
          isDark ? "border-cream/15" : "border-saddle/20"
        }`}
      />

      {/* Corner registration accents */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t sm:left-4 sm:top-4 ${
          isDark ? "border-saddle-light/70" : "border-saddle/60"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t sm:right-4 sm:top-4 ${
          isDark ? "border-saddle-light/70" : "border-saddle/60"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l sm:bottom-4 sm:left-4 ${
          isDark ? "border-saddle-light/70" : "border-saddle/60"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r sm:bottom-4 sm:right-4 ${
          isDark ? "border-saddle-light/70" : "border-saddle/60"
        }`}
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center">
        <span
          className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] ${
            isDark
              ? "border-saddle-light/40 bg-navy/60 text-saddle-light"
              : "border-saddle/30 bg-cream/85 text-saddle-dark"
          }`}
        >
          <CameraIcon className="h-3.5 w-3.5" />
          {placeholderTag}
        </span>

        <p
          className={`font-serif text-xl font-medium tracking-tight sm:text-2xl ${
            isDark ? "text-cream" : "text-navy"
          }`}
        >
          {label}
        </p>

        <p
          className={`mt-2 max-w-xs text-xs leading-relaxed sm:text-sm ${
            isDark ? "text-cream/70" : "text-muted"
          }`}
        >
          {note}
        </p>

        <code
          className={`mt-4 rounded px-2 py-0.5 text-[11px] tracking-wide ${
            isDark
              ? "bg-navy/70 text-cream/55"
              : "bg-cream/80 text-muted/80"
          }`}
        >
          {slot.fileHint}
        </code>
      </div>
    </figure>
  );
}
