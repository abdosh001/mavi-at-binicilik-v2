"use client";

import React from "react";
import { buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import { WhatsAppIcon } from "./Icons";

interface StickyWhatsAppProps {
  lang: Lang;
}

export function StickyWhatsApp({ lang }: StickyWhatsAppProps) {
  const copy = CONTENT[lang].stickyWhatsapp;
  const href = buildWhatsAppUrl(copy.message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.ariaLabel}
      className="fixed right-4 bottom-5 z-30 inline-flex items-center gap-2.5 rounded-full border border-saddle-light/30 bg-navy px-4 py-3 text-sm font-medium text-cream shadow-lg transition-all hover:scale-[1.03] hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle sm:right-6 sm:bottom-6 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 text-saddle-light" />
      <span>{copy.label}</span>
    </a>
  );
}
