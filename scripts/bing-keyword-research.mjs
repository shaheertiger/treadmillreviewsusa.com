#!/usr/bin/env node
/**
 * Bing Keyword Research pull (Webmaster API GetRelatedKeywords): market-wide Bing impressions for keywords
 * around the site's winning pages, so double-down topics come from Bing demand, not guesses.
 *
 *   node scripts/bing-keyword-research.mjs                 # default seeds (winning page topics)
 *   node scripts/bing-keyword-research.mjs "seed one" "seed two"
 *
 * Needs BING_WEBMASTER_API_KEY or apikey (same as bing-fetch.mjs). Read-only (Get* only).
 *
 * Writes research/daily-publishing/data/bing-keyword-research/<date>.csv:
 *   Seed,Keyword,Impressions,BroadImpressions,CoveredBy
 * "CoveredBy" is the existing page whose slug/title best matches the keyword (blank = gap worth a page).
 * Impressions are Bing-wide US impressions over the last 30 days (not our site's).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join } from 'path';

const KEY = process.env.BING_WEBMASTER_API_KEY ?? process.env.apikey;
if (!KEY) { console.error('Set BING_WEBMASTER_API_KEY or apikey.'); process.exit(2); }
const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'research', 'daily-publishing', 'data', 'bing-keyword-research');
const f = (d) => d.toISOString().slice(0, 10);
const end = new Date(Date.now() - 864e5), start = new Date(end - 30 * 864e5);

// Head terms of the pages that win (Bing clicks + Vercel search visitors, 30 Nov 2026).
const DEFAULT_SEEDS = [
  'how much does a treadmill cost', 'treadmill price', 'walking pad with incline', 'walking pad',
  'treadmill troubleshooting', 'treadmill not working', 'treadmill noise', 'treadmill water damage',
  'incline treadmill', 'treadmill without subscription', 'treadmill deals', 'walking pad deals',
  'lifesmart treadmill', 'yesoul treadmill', 'vision fitness treadmill', 'east urban home treadmill',
  'treadmill for dogs', 'dog treadmill', 'treadmill incline', 'treadmill horsepower', 'treadmill belt',
  'nordictrack treadmill', 'proform treadmill', 'sole treadmill', 'horizon treadmill', 'folding treadmill',
  'walking treadmill', 'treadmill speed', 'livestrong treadmill',
  'under desk treadmill', 'treadmill repair', 'treadmill cost', 'walking pad not working', 'treadmill belt slipping',
  'best treadmill for home', 'treadmill reviews', 'treadmill error code', 'kingsmith walking pad', 'urevo walking pad',
  'treadmill motor', 'used treadmill', 'treadmill sale', 'cyber monday treadmill', 'treadmill for seniors',
  'deer run walking pad', 'sperax walking pad', 'goplus treadmill', 'merach treadmill', 'peloton tread',
  'bowflex treadmill', 'xterra treadmill', 'incline trainer', 'treadmill mat', 'treadmill desk',
];
const seeds = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_SEEDS;

async function related(q) {
  const u = `https://ssl.bing.com/webmaster/api.svc/json/GetRelatedKeywords?q=${encodeURIComponent(q)}&country=us&language=en-US&startDate=${f(start)}&endDate=${f(end)}&apikey=${encodeURIComponent(KEY)}`;
  const r = await fetch(u, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${q}: HTTP ${r.status}`);
  return (await r.json()).d ?? [];
}

// Existing pages: slug + <title>-ish text from the generated .astro sources.
const pagesDir = join(ROOT, 'src', 'pages');
const pages = readdirSync(pagesDir).filter((x) => x.endsWith('.astro')).map((x) => {
  const slug = x.replace(/\.astro$/, '');
  const src = readFileSync(join(pagesDir, x), 'utf8');
  const title = (src.match(/title[=:]\s*["'`]([^"'`]{10,120})/) || [])[1] || '';
  return { slug, text: (slug.replace(/-/g, ' ') + ' ' + title).toLowerCase() };
});
const STOP = new Set(['a', 'an', 'the', 'for', 'of', 'to', 'on', 'in', 'and', 'with', 'is', 'my', 'how', 'what', 'does', 'do', 'best', 'vs', 'near', 'me', '2026', '2025']);
const toks = (s) => s.toLowerCase().replace(/[^a-z0-9. ]/g, ' ').split(/\s+/).filter((t) => t && !STOP.has(t));
function coveredBy(kw) {
  const k = toks(kw); if (!k.length) return '';
  let best = null, score = 0;
  for (const p of pages) {
    const hit = k.filter((t) => p.text.includes(t)).length / k.length;
    if (hit > score || (hit === score && best && p.slug.length < best.slug.length)) { score = hit; best = p; }
  }
  return score >= 0.99 ? best.slug : '';
}

const rows = new Map();
for (const s of seeds) {
  try {
    for (const k of await related(s)) {
      const key = k.Query.toLowerCase();
      if (!rows.has(key) || rows.get(key).imp < k.Impressions) rows.set(key, { seed: s, kw: k.Query, imp: k.Impressions, broad: k.BroadImpressions });
    }
  } catch (e) { console.error(String(e.message)); }
  await new Promise((r) => setTimeout(r, 300));
}
// Related keywords drift off-niche (Nordstrom for NordicTrack, banks for Horizon): keep treadmill intent only.
const NICHE = /treadmill|walking ?pad|walkingpad|under ?desk|incline trainer|kingsmith|urevo|sperax|nordictrack|proform|bowflex|peloton tread|sole f\d|sole tt|lifesmart|yesoul|livestrong|xterra|horizon (t\d|7\.|fitness)|vision fitness|east urban|goplus|merach|superun|deer ?run|egofit|walking machine/i;
const list0 = [...rows.values()].filter((r) => NICHE.test(r.kw));
const list = list0.sort((a, b) => b.imp - a.imp).map((r) => ({ ...r, cov: coveredBy(r.kw) }));
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
mkdirSync(OUT, { recursive: true });
const file = join(OUT, `${f(new Date())}.csv`);
writeFileSync(file, 'Seed,Keyword,Impressions,BroadImpressions,CoveredBy\n' + list.map((r) => [q(r.seed), q(r.kw), r.imp, r.broad, r.cov].join(',')).join('\n') + '\n');
const gaps = list.filter((r) => !r.cov);
console.log(`${list.length} keywords from ${seeds.length} seeds -> ${file}`);
console.log(`Gaps (no page matches every word), top 40:`);
for (const r of gaps.slice(0, 40)) console.log(`  ${String(r.imp).padStart(6)}  ${r.kw}   [seed: ${r.seed}]`);
