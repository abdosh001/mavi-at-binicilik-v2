import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/lib/business";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#173a32",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://abdosh001.github.io/mavi-at-binicilik-v2/"),
  title: "Mavi At Binicilik | Binicilik Kulübü, Otel & Restoran — Gümüşdere, Sarıyer",
  description:
    "Gümüşdere, Sarıyer’de binicilik dersleri, kahvaltı ve restoran, Mavi At Hotel konaklaması ve özel etkinlikler. Salı–Pazar 09:00–19:00. WhatsApp veya telefonla rezervasyon.",
  keywords: [
    "Mavi At Binicilik",
    "Mavi At Hotel",
    "Gümüşdere binicilik",
    "Sarıyer binicilik kulübü",
    "İstanbul at binme",
    "Sarıyer kahvaltı",
    "Gümüşdere otel",
  ],
  openGraph: {
    title: "Mavi At Binicilik | Gümüşdere, Sarıyer, İstanbul",
    description:
      "Binicilik dersleri, kır kahvaltısı, restoran, Mavi At Hotel ve özel etkinlikler. Salı–Pazar 09:00–19:00.",
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    siteName: "Mavi At Binicilik",
    images: [
      {
        url: "/images/hero.webp",
        width: 1920,
        height: 1280,
        alt: "Mavi At Binicilik — Gümüşdere, Sarıyer, İstanbul",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "SportsActivityLocation"],
  name: BUSINESS.name,
  logo: "/images/logo-mark-navy.webp",
  image: "/images/hero.webp",
  description:
    "Gümüşdere, Sarıyer, İstanbul’da binicilik kulübü, binicilik dersleri, kahvaltı ve restoran, Mavi At Hotel konaklaması, toplantı ve etkinlik alanı.",
  telephone: BUSINESS.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.district,
    addressRegion: BUSINESS.address.city,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.coordinates.lat,
    longitude: BUSINESS.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [BUSINESS.instagramUrl, BUSINESS.googleMapsUrl],
  hasMap: BUSINESS.googleMapsUrl,
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible entrance",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible parking",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair accessible restroom",
      value: true,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
