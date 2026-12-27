"use client";

import React from "react";
import { assetPath, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

interface HeroProps { lang: Lang }

export function Hero({ lang }: HeroProps) {
  const copy = CONTENT[lang].hero;
  const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);

  return (
    <section id="top" className="relative px-2 pt-[5.25rem] sm:px-3 sm:pt-24">
      <div className="hero-photo relative flex overflow-hidden rounded-[1.6rem] bg-navy sm:rounded-[2rem]">
        <img src={assetPath("/images/hero.webp")} alt="" aria-hidden="true" className="hero-photo-image absolute inset-0 h-full w-full object-cover" />
        <div className="hero-photo-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center px-6 py-28 sm:px-10 sm:py-32 lg:px-12">
          <div className="hero-copy hero-enter max-w-3xl text-cream">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.28em] text-[#e3b98d] sm:text-xs">
              <span className="h-px w-8 bg-[#e3b98d]" />{copy.eyebrow}
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-[clamp(3.2rem,8vw,6.6rem)] leading-[.91] font-medium tracking-[-.035em] text-white">
              {copy.title}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {copy.subtitle}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#e1b98e] px-7 py-4 text-sm font-semibold text-[#173a32] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-[#f0cfaa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <WhatsAppIcon className="h-4 w-4" />{copy.primaryCta}
              </a>
              <a href="#about" className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/45 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {lang === "tr" ? "Mavi At’ı keşfedin" : "Discover Mavi At"}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
              <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white hover:underline hover:underline-offset-4"><MapPinIcon className="h-4 w-4 text-[#e3b98d]" />{copy.locationBadge}</a>
              <span className="hidden h-1 w-1 rounded-full bg-[#e3b98d] sm:block" />
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 transition hover:text-white"><PhoneIcon className="h-4 w-4 text-[#e3b98d]" />{BUSINESS.phoneDisplay}</a>
            </div>
          </div>
        </div>
        <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label={lang === "tr" ? "Google Haritalar’da Mavi At Binicilik konumunu aç" : "Open Mavi At Binicilik in Google Maps"} className="absolute bottom-5 right-5 z-10 hidden items-center gap-3 rounded-2xl border border-white/20 bg-[#173a32]/70 px-4 py-3 text-white backdrop-blur-md transition hover:bg-[#173a32]/90 sm:flex lg:bottom-8 lg:right-8">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e1b98e]/15 font-serif text-xl text-[#e1b98e]">M</span>
          <span className="pr-1"><span className="block font-serif text-lg leading-none">Mavi At</span><span className="mt-1 block text-[9px] uppercase tracking-[.2em] text-white/65">{lang === "tr" ? "Gümüşdere · Sarıyer" : "Gümüşdere · Sarıyer"}</span></span>
        </a>
      </div>
    </section>
  );
}
