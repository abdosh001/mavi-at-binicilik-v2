export const BUSINESS = {
  name: "Mavi At Binicilik",
  hotelName: "Mavi At Hotel",
  phoneDisplay: "+90 531 717 27 71",
  phoneHref: "tel:+905317172771",
  whatsappNumber: "905317172771",
  instagramHandle: "@maviatbinicilikmerkezi",
  instagramUrl: "https://www.instagram.com/maviatbinicilikmerkezi/",
  googleMapsUrl: "https://maps.google.com/maps?cid=6468246735687498836",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=41.245184,28.9836293+(Mavi+At+Binicilik)&hl=tr&z=15&output=embed",
  address: {
    street: "Gümüşdere",
    postalCode: "34450",
    district: "Sarıyer",
    city: "İstanbul",
    country: "TR",
    full: "Gümüşdere, 34450 Sarıyer / İstanbul",
    plusCode: "6XWM+3F Sarıyer, İstanbul",
  },
  coordinates: {
    lat: 41.245184,
    lng: 28.9836293,
  },
  hours: {
    daysTr: "Salı – Pazar",
    daysEn: "Tuesday – Sunday",
    time: "09:00 – 19:00",
    closedTr: "Pazartesi kapalı",
    closedEn: "Closed Mondays",
  },
} as const;

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Optional: Paste up to 6 official Instagram post URLs here
 * (e.g. "https://www.instagram.com/p/XXXXXXXXXXX/") to display
 * lazy-loaded official Instagram embeds until the Graph API feed is connected.
 * Keep empty to display the clean Follow Card.
 */
export const INSTAGRAM_EMBED_URLS: string[] = [];
