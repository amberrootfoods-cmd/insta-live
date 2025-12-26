/**
 * Fetch latest Instagram media via Instagram Graph API and save into /data/instagram.json
 *
 * Requirements:
 * - IG_ACCESS_TOKEN (long-lived)
 * - IG_USER_ID
 *
 * Works well with GitHub Actions cron to keep GitHub Pages "real-time" (near real-time).
 */
import fs from "node:fs";
import path from "node:path";

const token = process.env.IG_ACCESS_TOKEN;
const userId = process.env.IG_USER_ID;

if (!token || !userId) {
  console.error("Missing IG_ACCESS_TOKEN or IG_USER_ID.");
  process.exit(1);
}

const fields = [
  "id",
  "caption",
  "media_type",
  "media_url",
  "thumbnail_url",
  "permalink",
  "timestamp"
].join(",");

const url = `https://graph.facebook.com/v20.0/${userId}/media?fields=${encodeURIComponent(fields)}&access_token=${encodeURIComponent(token)}`;

const resp = await fetch(url, { headers: { "accept": "application/json" } });
if (!resp.ok) {
  const txt = await resp.text();
  console.error("Instagram API error:", resp.status, txt);
  process.exit(1);
}

const json = await resp.json();
const items = (json.data || []).map(m => ({
  id: m.id,
  media_type: m.media_type,
  media_url: m.media_url,
  thumbnail: m.thumbnail_url || m.media_url,
  permalink: m.permalink,
  timestamp: m.timestamp
}));

const out = { items };
const outPath = path.join(process.cwd(), "data", "instagram.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf-8");
console.log(`Wrote ${items.length} items to ${outPath}`);
