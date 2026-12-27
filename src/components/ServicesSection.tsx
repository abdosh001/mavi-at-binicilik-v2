"use client";

import React, { useState } from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface ServicesSectionProps { lang: Lang }

interface OfferingBlock {
  key: "lessons" | "hotel" | "dining" | "events";
  slot: PhotoSlotSpec;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const copy = CONTENT[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const offerings: OfferingBlock[] = [
    { key: "lessons", slot: PHOTO_SLOTS.lessons, ...copy.lessons },
    { key: "hotel", slot: PHOTO_SLOTS.hotel, ...copy.hotel },
    { key: "dining", slot: PHOTO_SLOTS.dining, ...copy.dining },
    { key: "events", slot: PHOTO_SLOTS.events, ...copy.events },
  ];
  const labels = lang === "tr"
    ? ["Binicilik", "Konaklama", "Kahvaltı & restoran", "Etkinlikler"]
    : ["Riding", "Stay", "Dining", "Gatherings"];
  const item = offerings[activeIndex];

  return (
    <section id="experiences" className="scroll-mt-24 border-t border-cream-border/70 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">{copy.servicesIntro.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.1] font-medium text-navy sm:text-5xl">{copy.servicesIntro.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{copy.servicesIntro.subtitle}</p>
          </div>
        </Reveal>

        <div role="group" aria-label={copy.servicesIntro.eyebrow} className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {offerings.map((offering, index) => (
            <button
              key={offering.key}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`min-h-14 rounded-xl border px-3 py-3 text-left text-sm font-medium transition-all sm:px-4 ${activeIndex === index ? "border-navy bg-navy text-cream shadow-md shadow-navy/10" : "border-cream-border bg-white/60 text-navy hover:border-saddle/50 hover:bg-white"}`}
            >
              <span className={`mr-2 text-[10px] tracking-wider ${activeIndex === index ? "text-saddle-light" : "text-saddle"}`}>0{index + 1}</span>
              {labels[index]}
            </button>
          ))}
        </div>

        <div key={item.key} className="mt-5 grid items-center gap-7 rounded-2xl border border-cream-border/70 bg-white/65 p-3 shadow-sm sm:gap-10 sm:p-5 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-xl">
            <PhotoFrame slot={{ ...item.slot, aspect: "aspect-[4/3] sm:aspect-[16/10]" }} lang={lang} />
          </div>
          <div className="px-2 pb-3 sm:px-3 sm:py-4 lg:pr-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saddle">{item.eyebrow}</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight font-medium text-navy sm:text-4xl">{item.title}</h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{item.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.details.slice(0, 2).map((detail) => (
                <li key={detail} className="rounded-full bg-cream-warm px-3 py-2 text-xs leading-snug text-navy/80">{detail}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={buildWhatsAppUrl(item.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-cream transition hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle">
                <WhatsAppIcon className="h-4 w-4 text-saddle-light" />{item.ctaLabel}
              </a>
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-navy hover:text-saddle">
                <PhoneIcon className="h-4 w-4" />{BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
