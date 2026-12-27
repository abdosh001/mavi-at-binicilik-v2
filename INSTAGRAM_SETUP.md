# Instagram Integration Guide (`@maviatbinicilikmerkezi`)

This site never scrapes Instagram and never places Instagram access tokens in frontend code.

## Current State (No Account Access Yet)
The **Instagram'da Biz / Follow our life on the farm** section renders a clean **Follow Card** linking directly to `https://www.instagram.com/maviatbinicilikmerkezi/`.

## Option A — Quick Interim Setup (6 Official Lazy-Loaded Embeds)
If you want to display 6 specific posts before connecting the API:
1. Open `src/lib/business.ts`.
2. Add up to 6 public post URLs to `INSTAGRAM_EMBED_URLS`, e.g.:
   ```ts
   export const INSTAGRAM_EMBED_URLS: string[] = [
     "https://www.instagram.com/p/POST_ID_1/",
     // ...up to 6
   ];
   ```
3. Rebuild (`npm run build`). Embeds are automatically lazy-loaded with `IntersectionObserver`.

## Option B — Official Live Feed via Scheduled Static Rebuild (Recommended)
1. Authorise `@maviatbinicilikmerkezi` via Meta / Instagram Graph API to obtain a long-lived access token.
2. Store `INSTAGRAM_ACCESS_TOKEN` (and optionally `INSTAGRAM_USER_ID`) in your CI/hosting **repository secrets** (never in `NEXT_PUBLIC_*`).
3. The included workflow `.github/workflows/refresh-instagram.yml` runs `scripts/fetch-instagram.mjs` every 6 hours, updates `public/data/instagram.json` with the latest 6 posts, and rebuilds the static `out/` bundle.

## Option C — Small Serverless Proxy Function
Alternatively, deploy a lightweight Cloudflare Worker or Vercel Function that holds `INSTAGRAM_ACCESS_TOKEN` as a server secret, caches the 6-post JSON for 1 hour, and point `InstagramSection.tsx` at that endpoint.
