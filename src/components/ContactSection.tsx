"use client";

import React from "react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import {
  ArrowUpRightIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const copy = CONTENT[lang].contact;
  const whatsappHref = buildWhatsAppUrl(copy.whatsappMessage);

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-cream-border/70 bg-cream-warm/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-navy sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.subtitle}
            </p>

            <dl className="mt-9 space-y-6 border-t border-cream-border pt-7">
              <div className="flex items-start gap-3.5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-saddle" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {copy.addressLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    <a href={BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-saddle hover:underline">
                      {BUSINESS.address.full}
                    </a>
                  </dd>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-saddle underline-offset-4 hover:underline"
                  >
                    <span>{copy.directionsCta}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-saddle" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {copy.hoursLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    {lang === "tr"
                      ? `${BUSINESS.hours.daysTr}, ${BUSINESS.hours.time}`
                      : `${BUSINESS.hours.daysEn}, ${BUSINESS.hours.time}`}
                  </dd>
                  <dd className="mt-0.5 text-xs text-muted">
                    {lang === "tr"
                      ? BUSINESS.hours.closedTr
                      : BUSINESS.hours.closedEn}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-saddle" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {copy.phoneLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-sm font-medium text-navy transition-colors hover:text-saddle"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-saddle" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                    {copy.socialLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-navy transition-colors hover:text-saddle"
                    >
                      <span>{BUSINESS.instagramHandle}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-saddle" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Primary Booking Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle"
              >
                <WhatsAppIcon className="h-4 w-4 text-saddle-light" />
                <span>{copy.whatsappCta}</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 px-6 py-3.5 text-sm font-medium text-navy transition-colors hover:border-saddle hover:text-saddle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle"
              >
                <PhoneIcon className="h-4 w-4 text-saddle" />
                <span>{copy.callCta}</span>
              </a>
            </div>
          </Reveal>

          {/* Embedded Google Map */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="h-full min-h-[360px] overflow-hidden rounded-sm border border-cream-border bg-cream-warm shadow-xs lg:min-h-[480px]">
              <iframe
                title={copy.mapTitle}
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0 lg:min-h-[480px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
