#!/usr/bin/env node
/**
 * Supporting-article targets (owner, 7 Dec 2026): "focus on supporting articles for all blogs that exist,
 * especially the ones that get clicks and impressions".
 *
 * Ranks the site's existing pages by what they already earn, then lists, for each parent page, the real Bing
 * queries it is shown for. Queries that the parent only half-answers and that no other page owns are the
 * supporting-article ideas: each new page answers one of them in full and links up to its parent.
 *
 *   Bing parents:       latest data/bing-pages CSV (28-day impressions + clicks), plus Vercel bing visitors
 *   DuckDuckGo parents: latest data/vercel-top-pages *_duckduckgo_* CSV (7-day visitors)
 *   Per-parent queries: Bing Webmaster API GetPageQueryStats (needs the `apikey` env var; skipped without it)
 *
 * Writes research/daily-publishing/SUPPORT.md and saves per-page query CSVs under data/bing-page-queries/<date>/.
 * Usage: node scripts/support-targets.mjs [--parents 12] [--no-fetch]
 * The key is never printed.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DP = join(ROOT, 'research', 'daily-publishing');
const DATA = join(DP, 'data');
const today = new Date().toISOString().slice(0, 10);
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const N = Number(arg('--parents', 12));
const FETCH = !process.argv.includes('--no-fetch');
const KEY = process.env.BING_WEBMASTER_API_KEY ?? process.env.apikey;
const SITE = process.env.BING_SITE_URL ?? 'https://www.treadmillreviewsusa.com/';
const API = 'https://ssl.bing.com/webmaster/api.svc/json';

const frozen = new Set(JSON.parse(readFileSync(join(DP, 'frozen-pages.json'), 'utf8')).frozen);
const pages = new Set(readdirSync(join(ROOT, 'src', 'pages')).filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, '')));
const slugOf = (u) => String(u).replace(/^https?:\/\/[^/]+/, '').replace(/^\/|\/$/g, '').split(/[?#]/)[0];
const skip = (s) => !s || !pages.has(s) || /^(best|price|problems|guides|brands|reviews|compare|deals|about|contact|privacy|terms|index)$/.test(s);

function latest(dir, filter = () => true) {
  const d = join(DATA, dir);
  if (!existsSync(d)) return null;
  const f = readdirSync(d).filter((x) => x.endsWith('.csv') && filter(x)).sort().pop();
  return f ? join(d, f) : null;
}
function csv(file) {
  if (!file) return [];
  const [head, ...rows] = readFileSync(file, 'utf8').trim().split('\n');
  const cols = head.split(',');
  return rows.map((r) => {
    const v = [...r.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, '').replace(/""/g, '"'));
    return Object.fromEntries(cols.map((c, i) => [c, v[i]]));
  });
}

// ---- parents per engine ----
const bingPages = csv(latest('bing-pages')).map((r) => ({ slug: slugOf(r.Page), imp: +r.Impressions || 0, clk: +r.Clicks || 0, pos: +r['Avg. Position'] || 0 })).filter((r) => !skip(r.slug));
const bingVisits = new Map(csv(latest('vercel-top-pages', (f) => f.includes('_bing_'))).map((r) => [slugOf(r.Page), +r.Visitors || 0]));
const ddg = csv(latest('vercel-top-pages', (f) => f.includes('_duckduckgo_'))).map((r) => ({ slug: slugOf(r.Page), vis: +r.Visitors || 0 })).filter((r) => !skip(r.slug));

// Bing score: clicks count most, then impressions on page one (where a supporting page can lift the parent).
const bingParents = bingPages
  .map((r) => ({ ...r, vis: bingVisits.get(r.slug) ?? 0, score: r.clk * 40 + (bingVisits.get(r.slug) ?? 0) * 20 + r.imp * (r.pos <= 10 ? 1 : 0.3) }))
  .sort((a, b) => b.score - a.score).slice(0, N);
const ddgParents = ddg.sort((a, b) => b.vis - a.vis).slice(0, N);

// ---- per-parent Bing queries ----
const ms = (d) => Number(String(d).match(/\/Date\((\d+)/)?.[1] ?? Date.parse(d));
const since = Date.now() - 28 * 864e5;
async function pageQueries(slug) {
  const url = `${API}/GetPageQueryStats?siteUrl=${encodeURIComponent(SITE)}&page=${encodeURIComponent(SITE + slug + '/')}&apikey=${encodeURIComponent(KEY)}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`GetPageQueryStats ${slug}: HTTP ${res.status}`);
  const j = await res.json();
  const m = new Map();
  for (const r of j.d ?? j) {
    if (ms(r.Date) < since) continue;
    const a = m.get(r.Query) ?? { q: r.Query, imp: 0, clk: 0, posW: 0 };
    a.imp += r.Impressions || 0; a.clk += r.Clicks || 0; a.posW += (r.AvgImpressionPosition || 0) * (r.Impressions || 0);
    m.set(r.Query, a);
  }
  return [...m.values()].map((a) => ({ ...a, pos: a.imp ? a.posW / a.imp : 0 })).sort((a, b) => b.imp - a.imp);
}

// A query "is owned" by another page when every meaningful word of that page's slug appears in the query.
const STOP = new Set('a an and the for to of in on with is are do does how what best vs or my your can i it treadmill treadmills 2026'.split(' '));
const words = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));
const slugWords = [...pages].map((s) => ({ s, w: words(s.replace(/-/g, ' ')) })).filter((x) => x.w.length >= 2);
const ownerOf = (q, parent) => {
  const qw = new Set(words(q));
  const hits = slugWords.filter((x) => x.s !== parent && x.w.every((w) => qw.has(w) || qw.has(w.replace(/s$/, ''))));
  return hits.sort((a, b) => b.w.length - a.w.length)[0]?.s ?? null;
};

// Words the query adds beyond the parent's own topic (slug words, plus generic price/deal/fix synonyms).
const GENERIC = new Set('much cost costs price prices priced expensive deal deals sale sales good guide troubleshooting problems problem fix fixing reviews review tredmill treadmil threadmill thread mill buy cheap'.split(' '));
const extraWords = (q, parent) => {
  const pw = new Set(words(parent.replace(/-/g, ' ')).flatMap((w) => [w, w.replace(/s$/, '')]));
  return [...new Set(words(q))].filter((w) => !pw.has(w) && !pw.has(w.replace(/s$/, '')) && !GENERIC.has(w) && !/^\d{4}$/.test(w) && w.length > 1);
};

const qDir = join(DATA, 'bing-page-queries', today);
const all = new Map();
const parentsToFetch = [...new Set([...bingParents, ...ddgParents].map((p) => p.slug))];
let fetched = 0, fetchNote = '';
if (FETCH && KEY) {
  mkdirSync(qDir, { recursive: true });
  for (const slug of parentsToFetch) {
    try {
      const rows = await pageQueries(slug);
      all.set(slug, rows);
      writeFileSync(join(qDir, `${slug}.csv`), 'Query,Impressions,Clicks,Avg. Position\n' + rows.map((r) => `"${r.q.replace(/"/g, '""')}",${r.imp},${r.clk},${r.pos.toFixed(2)}`).join('\n') + '\n');
      fetched++;
    } catch (e) { fetchNote = String(e.message); }
  }
} else if (existsSync(join(DATA, 'bing-page-queries'))) {
  const last = readdirSync(join(DATA, 'bing-page-queries')).sort().pop();
  for (const f of readdirSync(join(DATA, 'bing-page-queries', last))) {
    all.set(f.replace(/\.csv$/, ''), csv(join(DATA, 'bing-page-queries', last, f)).map((r) => ({ q: r.Query, imp: +r.Impressions, clk: +r.Clicks, pos: +r['Avg. Position'] })));
  }
  fetchNote = KEY ? `--no-fetch: reused ${last}` : `no apikey: reused ${last}`;
}

// ---- write SUPPORT.md ----
const L = [];
const P = (s = '') => L.push(s);
P(`# Supporting-article targets (${today})`);
P('');
P('Generated by `node scripts/support-targets.mjs`. Owner rule (7 Dec 2026): new pages are **supporting articles** for the pages that already earn clicks and impressions. See PLAYBOOK.md §0-SUPPORT.');
P('');
P(`Per-page Bing queries: ${fetched ? `fetched for ${fetched} parents` : 'not fetched'}${fetchNote ? ` (${fetchNote})` : ''}.`);
P('');
const block = (label, list, line) => {
  P(`## ${label}`);
  P('');
  for (const p of list) {
    P(`### /${p.slug}/ ${frozen.has(p.slug) ? '(FROZEN: link up to it; never edit it)' : ''}`);
    P(line(p));
    const qs = (all.get(p.slug) ?? []).slice(0, 15);
    if (!qs.length) { P('- (no per-page Bing queries on file)'); P(''); continue; }
    for (const q of qs) {
      const own = ownerOf(q.q, p.slug);
      const extra = extraWords(q.q, p.slug);
      const tag = own ? ` → owned by /${own}/` : extra.length < 1 ? ' → parent\'s own query' : ` → **open: supporting-article candidate** (+${extra.join(' ')})`;
      P(`- "${q.q}" ${q.imp} imp / ${q.clk} clk / pos ${q.pos.toFixed(1)}${tag}`);
    }
    P('');
  }
};
block('Bing parents (28-day impressions + clicks, Vercel Bing visitors)', bingParents, (p) => `${p.imp} imp, ${p.clk} clicks, pos ${p.pos.toFixed(1)}, ${p.vis} Bing visitors (7 days)`);
block('DuckDuckGo parents (7-day visitors)', ddgParents, (p) => `${p.vis} DuckDuckGo visitors (7 days)`);
writeFileSync(join(DP, 'SUPPORT.md'), L.join('\n') + '\n');
console.log(`SUPPORT.md: ${bingParents.length} Bing parents, ${ddgParents.length} DuckDuckGo parents, queries fetched for ${fetched}${fetchNote ? ` (${fetchNote})` : ''}`);
