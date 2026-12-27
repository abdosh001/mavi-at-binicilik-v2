"use client";

import React from "react";
import { assetPath, BUSINESS } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { InstagramIcon, PhoneIcon } from "./Icons";

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const copy = CONTENT[lang];

  const navLinks = [
    { href: "#about", label: copy.nav.about },
    { href: "#experiences", label: copy.nav.lessons },
    { href: "#gallery", label: copy.nav.gallery },
    { href: "#contact", label: copy.nav.contact },
  ];

  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3.5">
              <img
                src={assetPath("/images/logo-mark-cream.webp")}
                alt="Mavi At Binicilik Merkezi logosu"
                width={80}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold tracking-[0.12em] text-cream">
                  MAVİ AT
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-saddle-light">
                  Binicilik Merkezi
                </span>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              {copy.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BUSINESS.instagramHandle}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-saddle-light hover:text-saddle-light"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                aria-label={BUSINESS.phoneDisplay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-saddle-light hover:text-saddle-light"
              >
                <PhoneIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-saddle-light">
              {copy.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-saddle-light">
              {copy.footer.visitTitle}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-cream/75">
              <p>{BUSINESS.address.full}</p>
              <p>
                {lang === "tr"
                  ? `${BUSINESS.hours.daysTr}, ${BUSINESS.hours.time}`
                  : `${BUSINESS.hours.daysEn}, ${BUSINESS.hours.time}`}
              </p>
              <p className="text-xs text-cream/55">
                {lang === "tr"
                  ? BUSINESS.hours.closedTr
                  : BUSINESS.hours.closedEn}
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-cream transition-colors hover:text-saddle-light"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. {copy.footer.rights}
          </p>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cream"
          >
            {BUSINESS.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
