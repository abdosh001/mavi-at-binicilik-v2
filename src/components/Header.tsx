"use client";

import React, { useEffect, useRef, useState } from "react";
import { assetPath, BUSINESS, buildWhatsAppUrl } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";
import {
  CloseIcon,
  InstagramIcon,
  MenuIcon,
  WhatsAppIcon,
} from "./Icons";

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const copy = CONTENT[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const focusable = menuPanelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: "#about", label: copy.nav.about },
    { href: "#experiences", label: copy.nav.lessons },
    { href: "#gallery", label: copy.nav.gallery },
    { href: "#contact", label: copy.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(copy.hero.whatsappMessage);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-cream-border/80 bg-cream/95 py-3 shadow-xs backdrop-blur-md"
            : "bg-cream/90 py-4 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2 text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saddle sm:gap-3"
          >
            <img
              src={assetPath("/images/logo-mark-navy.webp")}
              alt="Mavi At Binicilik Merkezi logosu"
              width={64}
              height={32}
              className="h-7 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-9"
            />
            <div className="flex flex-col leading-none">
              <span className="whitespace-nowrap font-serif text-lg leading-none font-semibold tracking-[0.1em] text-navy sm:text-2xl sm:tracking-[0.12em]">
                MAVİ AT
              </span>
              <span className="mt-1 whitespace-nowrap text-[8.5px] leading-none font-medium uppercase tracking-[0.14em] text-saddle sm:text-[10px] sm:tracking-[0.22em]">
                Binicilik Merkezi
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={lang === "tr" ? "Ana menü" : "Primary navigation"}
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-wide text-navy/80 transition-colors hover:text-saddle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saddle"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3.5">
            {/* TR / EN Toggle */}
            <div
              role="group"
              aria-label={lang === "tr" ? "Dil seçimi" : "Language switch"}
              className="inline-flex items-center rounded-full border border-cream-border bg-cream-warm/80 p-0.5 text-[11px] font-medium sm:text-xs"
            >
              <button
                type="button"
                onClick={() => onToggleLang("tr")}
                aria-pressed={lang === "tr"}
                className={`rounded-full px-2 py-1 transition-colors sm:px-2.5 ${
                  lang === "tr"
                    ? "bg-navy text-cream"
                    : "text-navy/70 hover:text-navy"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-2 py-1 transition-colors sm:px-2.5 ${
                  lang === "en"
                    ? "bg-navy text-cream"
                    : "text-navy/70 hover:text-navy"
                }`}
              >
                EN
              </button>
            </div>

            {/* Instagram Icon Link */}
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BUSINESS.instagramHandle}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream-border text-navy transition-colors hover:border-saddle hover:text-saddle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle sm:h-9 sm:w-9"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            {/* Desktop WhatsApp CTA */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-medium tracking-wide text-cream transition-colors hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saddle sm:inline-flex"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-saddle-light" />
              <span>{copy.nav.bookNow}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() =>
                setMenuOpen((prev) => {
                  if (prev) menuButtonRef.current?.focus();
                  return !prev;
                })
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream-border text-navy sm:h-9 sm:w-9 lg:hidden"
            >
              {menuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
          className="menu-enter fixed inset-0 z-50 flex flex-col bg-navy text-cream lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <img
                src={assetPath("/images/logo-mark-cream.webp")}
                alt="Mavi At Binicilik Merkezi logosu"
                width={64}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span
                  id="mobile-menu-title"
                  className="font-serif text-xl font-semibold tracking-[0.12em] text-cream"
                >
                  MAVİ AT
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-saddle-light">
                  Binicilik Merkezi
                </span>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label={copy.nav.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-saddle-light hover:text-saddle-light"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label={lang === "tr" ? "Mobil menü" : "Mobile navigation"}
            className="flex flex-1 flex-col justify-center gap-5 px-8 py-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between font-serif text-3xl font-normal tracking-wide text-cream transition-colors hover:text-saddle-light"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="text-sm text-saddle-light opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                >
                  ↗
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-cream/10 px-6 py-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-saddle px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-saddle-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{copy.hero.primaryCta}</span>
            </a>
            <div className="flex items-center justify-between pt-2 text-xs text-cream/70">
              <span>{BUSINESS.phoneDisplay}</span>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cream hover:text-saddle-light"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
