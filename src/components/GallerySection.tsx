"use client";

import React, { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/business";
import { CONTENT, PHOTO_SLOTS, type Lang, type PhotoSlotSpec } from "@/lib/content";
import { CloseIcon } from "./Icons";
import { PhotoFrame } from "./PhotoFrame";
import { Reveal } from "./Reveal";

interface GallerySectionProps {
  lang: Lang;
}

type FilterKey = "all" | PhotoSlotSpec["category"];

const GALLERY_SLOTS: PhotoSlotSpec[] = [
  PHOTO_SLOTS.gallery1,
  PHOTO_SLOTS.gallery2,
  PHOTO_SLOTS.gallery3,
  PHOTO_SLOTS.gallery4,
  PHOTO_SLOTS.gallery5,
  PHOTO_SLOTS.gallery6,
  PHOTO_SLOTS.gallery7,
  PHOTO_SLOTS.gallery8,
  PHOTO_SLOTS.gallery9,
];

export function GallerySection({ lang }: GallerySectionProps) {
  const copy = CONTENT[lang].gallery;
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightboxSlot, setLightboxSlot] = useState<PhotoSlotSpec | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lightboxSlot) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxSlot(null);
        galleryTriggerRef.current?.focus();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        lightboxCloseRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxSlot]);

  const filterKeys: FilterKey[] = [
    "all",
    "horses",
    "grounds",
    "hotel",
    "dining",
    "events",
  ];

  const visibleSlots =
    activeFilter === "all"
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((slot) => slot.category === activeFilter);

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-t border-cream-border/70 bg-cream-warm/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-saddle">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-navy sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.subtitle}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label={copy.title}
            className="flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const selected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(key)}
                  className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 ${
                    selected
                      ? "bg-navy text-cream shadow-sm"
                      : "border border-cream-border bg-cream/80 text-navy/75 hover:-translate-y-0.5 hover:border-saddle hover:bg-white hover:text-saddle"
                  }`}
                >
                  {copy.filters[key]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Grid */}
        <div aria-live="polite" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSlots.map((slot, index) => {
            const caption = lang === "tr" ? slot.labelTr : slot.labelEn;
            return (
              <Reveal key={slot.id} delayMs={index * 45}>
                <button
                  type="button"
                  onClick={(event) => {
                    if (!slot.src) return;
                    galleryTriggerRef.current = event.currentTarget;
                    setLightboxSlot(slot);
                  }}
                  aria-label={caption}
                  className="gallery-item-enter group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saddle"
                >
                  <PhotoFrame
                    slot={{ ...slot, aspect: "aspect-[4/3]" }}
                    lang={lang}
                  />
                </button>
              </Reveal>
            );
          })}
        </div>

        {copy.placeholderNotice ? (
          <p className="mt-8 text-center text-xs text-muted">
            {copy.placeholderNotice}
          </p>
        ) : null}
      </div>

      {/* Lightbox Modal */}
      {lightboxSlot?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
          onClick={() => {
            setLightboxSlot(null);
            galleryTriggerRef.current?.focus();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lightbox-enter relative max-h-[90vh] max-w-5xl"
          >
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => {
                setLightboxSlot(null);
                galleryTriggerRef.current?.focus();
              }}
              aria-label={lang === "tr" ? "Kapat" : "Close"}
              className="absolute -top-12 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-navy/80 text-cream transition-colors hover:border-saddle-light hover:text-saddle-light"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <img
              src={assetPath(lightboxSlot.src)}
              alt={lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
              className="max-h-[82vh] w-auto rounded-sm object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm text-cream/85">
              {lang === "tr" ? lightboxSlot.labelTr : lightboxSlot.labelEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
