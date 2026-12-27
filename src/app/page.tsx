"use client";

import React, { useEffect, useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/InstagramSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";
import { CONTENT, type Lang } from "@/lib/content";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("tr");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-cream"
      >
        {CONTENT[lang].skipToContent}
      </a>

      <Header lang={lang} onToggleLang={setLang} />

      <main id="main-content">
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <ServicesSection lang={lang} />
        <GallerySection lang={lang} />
        <InstagramSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
      <StickyWhatsApp lang={lang} />
    </>
  );
}
