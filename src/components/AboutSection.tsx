"use client";

import React from "react";
import { BUSINESS } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang } from "@/lib/content";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface AboutSectionProps { lang: Lang }

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = CONTENT[lang].about;

  return (
    <section id="about" className="scroll-mt-24 bg-cream-warm/45 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <PhotoFrame slot={{ ...PHOTO_SLOTS.about, aspect: "aspect-[4/3] sm:aspect-[16/10]" }} lang={lang} />
        </Reveal>
        <Reveal delayMs={100}>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">{copy.eyebrow}</p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl leading-[1.1] font-medium text-navy sm:text-5xl">{copy.title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{copy.paragraphs[0]}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {copy.highlights.slice(0, 2).map((item, index) => (
              <div key={item.label} className="rounded-xl border border-cream-border bg-cream/80 px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-saddle">{item.label}</p>
                <p className="mt-1 text-xs font-medium text-navy sm:text-sm">
                  {index === 0 ? (
                    <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-saddle hover:underline">{item.value}</a>
                  ) : item.value}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-muted">{copy.accessibilityNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
