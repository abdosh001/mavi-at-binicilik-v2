#!/usr/bin/env node
/**
 * Fetches the latest 6 posts from the official Instagram Graph API
 * using a server-side access token (never exposed to the frontend)
 * and writes public/data/instagram.json for the static Next.js export.
 *
 * Required environment variables:
 *   INSTAGRAM_ACCESS_TOKEN  Long-lived Instagram Graph API token
 *   INSTAGRAM_USER_ID       Instagram Business/Creator account ID (optional; defaults to "me")
 */

import fs from "node:fs/promises";
import path from "node:path";

const token = process.env.INSTAGRAM_ACCESS_TOKEN;
const userId = process.env.INSTAGRAM_USER_ID || "me";

if (!token) {
  console.error(
    "Missing INSTAGRAM_ACCESS_TOKEN. Skipping Instagram sync and keeping existing public/data/instagram.json."
  );
  process.exit(0);
}

const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
const url = `https://graph.instagram.com/${encodeURIComponent(
  userId
)}/media?fields=${fields}&limit=6&access_token=${encodeURIComponent(token)}`;

const response = await fetch(url);
if (!response.ok) {
  const body = await response.text();
  console.error(`Instagram Graph API error (${response.status}): ${body}`);
  process.exit(1);
}

const payload = await response.json();
const posts = (payload.data || []).slice(0, 6).map((item) => ({
  id: item.id,
  permalink: item.permalink,
  media_url:
    item.media_type === "VIDEO" && item.thumbnail_url
      ? item.thumbnail_url
      : item.media_url,
  caption: item.caption || "",
  timestamp: item.timestamp || "",
}));

const outPath = path.resolve(process.cwd(), "public/data/instagram.json");
await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, JSON.stringify(posts, null, 2) + "\n", "utf8");
console.log(`Wrote ${posts.length} posts to ${outPath}`);
