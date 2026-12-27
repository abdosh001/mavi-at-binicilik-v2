"use client";

import React from "react";
import { BUSINESS } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { ArrowUpRightIcon, InstagramIcon } from "./Icons";

interface InstagramSectionProps { lang: Lang }

export function InstagramSection({ lang }: InstagramSectionProps) {
  const copy = CONTENT[lang].instagram;

  return (
    <section id="instagram" className="border-t border-cream-border/70 bg-cream py-10 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-saddle"><InstagramIcon className="h-3.5 w-3.5" />{copy.eyebrow}</p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-navy sm:text-3xl">{copy.title}</h2>
          <p className="mt-1 text-sm text-muted">{copy.subtitle}</p>
        </div>
        <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-cream transition hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle">
          <InstagramIcon className="h-4 w-4 text-saddle-light" />{copy.followButton}<ArrowUpRightIcon className="h-4 w-4 text-cream/70" />
        </a>
      </div>
    </section>
  );
}
