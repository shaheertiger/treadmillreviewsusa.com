import { join } from 'path';
import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { walkPages, routeFor, draftRoutes } from './lib/pages.mjs';
import { SECTIONS } from '../src/data/sections.ts';

const SITE = 'https://www.treadmillreviewsusa.com';
const KEY = 'c475feb28de6490ca15029d78eabc8b4';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const PAGES_DIR = join(import.meta.dirname, '..', 'src', 'pages');

// Hubs that render `noindex` are excluded from the sitemap in astro.config.mjs
// and must be excluded here too — submitting a noindex URL to IndexNow asks a
// search engine to crawl a page that tells it not to index.
const excluded = new Set([
  ...SECTIONS.filter((section) => section.noindex).map((section) => `/${section.slug}/`),
  // Editorial drafts awaiting verified data are noindex; never submit them.
  ...draftRoutes(PAGES_DIR),
]);

const allUrls = walkPages(PAGES_DIR)
  .map(routeFor)
  .filter((path) => !excluded.has(path))
  .map((path) => `${SITE}${path}`);

// Submit only what changed. Bing Webmaster Tools warned (21 Nov 2026) against IndexNow "batch mode":
// re-submitting every URL on every push. The workflow passes the pushed range in INDEXNOW_BEFORE and
// INDEXNOW_AFTER; only pages whose source changed in a commit of that range are submitted. Commits
// whose message contains [skip indexnow] (bulk date syncs, sitewide template edits) are ignored.
// Run with --all to submit every page, e.g. after a key rotation.
//
// Dead links (Dec 3, 2026): Bing Webmaster asked to "Notify IndexNow of dead links". URLs removed in
// the pushed range (new redirect sources in vercel.json, deleted pages and article specs) now 301/308,
// are never in the sitemap, and Bing kept recrawling them. They are collected into `removed` and
// submitted alongside the changed pages. `--urls-file <f>` submits only the paths/URLs listed in f
// (one per line), e.g. docs/indexnow-removed-2026-12-03.txt.
const removed = new Set();
function changedUrls() {
  const before = process.env.INDEXNOW_BEFORE, after = process.env.INDEXNOW_AFTER;
  if (process.argv.includes('--all') || !before || !after || /^0+$/.test(before)) return null;
  const sh = (cmd) => execSync(cmd, { cwd: join(import.meta.dirname, '..'), encoding: 'utf8', maxBuffer: 64 << 20 }).trim();
  const routes = new Set();
  for (const commit of sh(`git rev-list --no-merges ${before}..${after}`).split('\n').filter(Boolean)) {
    if (sh(`git log -1 --format=%B ${commit}`).includes('[skip indexnow]')) continue;
    // Removed in this commit: new concrete redirect sources, deleted pages, deleted article specs.
    for (const line of sh(`git diff ${commit}^ ${commit} -- vercel.json`).split('\n')) {
      const m = line.startsWith('+') && !line.startsWith('+++') && line.match(/^\+\s*"source"\s*:\s*"(\/[^"]*)"/);
      if (m && !/[:*()?]/.test(m[1])) removed.add(m[1]);
    }
    for (const line of sh(`git diff-tree --no-commit-id --no-renames --name-status -r ${commit} -- src/pages src/content/articles`).split('\n')) {
      const [status, file] = line.split('\t');
      if (status !== 'D' || !file) continue;
      if (file.startsWith('src/pages/') && file.endsWith('.astro') && !file.includes('[')) removed.add(routeFor(file.replace(/^src\/pages\//, '')));
      else if (file.startsWith('src/content/articles/') && file.endsWith('.mjs')) {
        try { const slug = sh(`git show ${commit}^:${file}`).match(/slug:\s*'([^']+)'/)?.[1]; if (slug) removed.add(`/${slug}/`); } catch { /* unreadable spec */ }
      }
    }
    for (const file of sh(`git diff-tree --no-commit-id --name-only -r ${commit} -- src/pages src/content/articles`).split('\n').filter(Boolean)) {
      if (file.startsWith('src/pages/') && file.endsWith('.astro')) routes.add(routeFor(file.replace(/^src\/pages\//, '')));
      else if (file.startsWith('src/content/articles/') && file.endsWith('.mjs')) {
        try { const slug = readFileSync(join(import.meta.dirname, '..', file), 'utf8').match(/slug:\s*'([^']+)'/)?.[1]; if (slug) routes.add(`/${slug}/`); } catch { /* deleted spec */ }
      }
    }
  }
  return new Set([...routes].map((r) => `${SITE}${r}`));
}
const fileIdx = process.argv.indexOf('--urls-file');
const URLS_FILE = fileIdx > -1 ? process.argv[fileIdx + 1] : null;
let urlList, removedUrls;
if (URLS_FILE) {
  // One-off list (e.g. every removed URL). These are not in the sitemap, so the deploy check is skipped.
  urlList = [];
  removedUrls = [...new Set(readFileSync(URLS_FILE, 'utf8').split('\n').map((l) => l.trim().replace(SITE, '')).filter((p) => p.startsWith('/')).map((p) => `${SITE}${p}`))];
  console.log(`${removedUrls.length} URLs from ${URLS_FILE}`);
} else {
  const changed = changedUrls();
  urlList = changed ? allUrls.filter((u) => changed.has(u)) : allUrls;
  const live = new Set(allUrls);
  removedUrls = [...removed].map((p) => `${SITE}${p}`).filter((u) => !live.has(u));
  if (changed && urlList.length === 0 && removedUrls.length === 0) {
    console.log('No page changed in this push (or only [skip indexnow] commits did); nothing to submit.');
    process.exit(0);
  }
  console.log(changed ? `Changed pages in this push: ${urlList.length}, removed URLs: ${removedUrls.length}` : `Submitting every page (${urlList.length}).`);
}

if (process.argv.includes('--dry-run')) {
  console.log([...urlList, ...removedUrls].join('\n'));
  console.log(`\n${urlList.length} URLs + ${removedUrls.length} removed URL(s) would be submitted (${excluded.size} excluded as noindex or draft).`);
  process.exit(0);
}

// The workflow fires on push to main, but the Vercel deploy takes a minute or
// two — so without this the submission races the deploy and reports URLs that
// are still 404. The live sitemap is generated at build time and shipped with
// the site, so it is a precise signal for "the new build is serving": once it
// lists everything we are about to submit, the deploy has landed.
const SITEMAP = `${SITE}/sitemap-0.xml`;
const LIVENESS_TIMEOUT_MS = 6 * 60 * 1000;
const POLL_INTERVAL_MS = 15 * 1000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function deployedUrls() {
  try {
    const res = await fetch(SITEMAP, { headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) return null;
    const xml = await res.text();
    return new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
  } catch {
    return null;
  }
}

async function waitForDeploy() {
  const deadline = Date.now() + LIVENESS_TIMEOUT_MS;
  let missing = urlList;

  while (Date.now() < deadline) {
    const live = await deployedUrls();
    if (live) {
      missing = urlList.filter((url) => !live.has(url));
      if (missing.length === 0) return { ok: true };
      console.log('  waiting for deploy — %d of %d URLs not yet in the live sitemap', missing.length, urlList.length);
    } else {
      console.log('  waiting for deploy — could not read the live sitemap');
    }
    await sleep(POLL_INTERVAL_MS);
  }

  return { ok: false, missing };
}

/**
 * IndexNow verifies ownership by fetching the key file and checking it contains
 * the key. A rotated key is useless until that file is deployed, so confirm it
 * is actually being served before submitting — this is the single most common
 * cause of a 403 and the cheapest thing to rule out.
 */
async function fetchKeyFile() {
  try {
    const res = await fetch(KEY_LOCATION, { headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) return { ok: false, reason: `HTTP ${res.status}` };
    const body = (await res.text()).trim();
    if (body !== KEY) return { ok: false, reason: `serves "${body.slice(0, 40)}", expected the key` };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
}

/**
 * Polls, because the sitemap check above only detects newly *added pages* — a
 * commit that rotates the key without adding any leaves the previous sitemap
 * already complete, so it passes instantly against the old deploy while the
 * new key file is still 404.
 */
async function keyFileIsLive() {
  const deadline = Date.now() + LIVENESS_TIMEOUT_MS;
  let last = await fetchKeyFile();

  while (!last.ok && Date.now() < deadline) {
    console.log('  waiting for the key file to deploy — %s', last.reason);
    await sleep(POLL_INTERVAL_MS);
    last = await fetchKeyFile();
  }

  return last;
}

if (!process.argv.includes('--skip-liveness')) {
  console.log('Checking the deploy has landed before submitting...');
  const deploy = urlList.length ? await waitForDeploy() : { ok: true };
  if (!deploy.ok) {
    console.error(
      [
        '',
        `Gave up after ${LIVENESS_TIMEOUT_MS / 60000} minutes: ${deploy.missing.length} URL(s) are still absent`,
        'from the live sitemap, so the deploy has not finished (or has failed).',
        '',
        'Submitting now would report URLs that return 404, which is worse than not',
        'submitting at all. Re-run this job once the deploy is green, or run with',
        '--skip-liveness to submit anyway.',
        '',
        'Examples still missing:',
        ...deploy.missing.slice(0, 5).map((u) => `  ${u}`),
      ].join('\n')
    );
    process.exit(1);
  }
  console.log('Deploy confirmed — every URL is in the live sitemap.');

  const keyFile = await keyFileIsLive();
  if (!keyFile.ok) {
    console.error(
      [
        '',
        `The key file at ${KEY_LOCATION} is not serving the key (${keyFile.reason}).`,
        '',
        'IndexNow verifies ownership by fetching that file, so every submission will',
        'be rejected until it is deployed. Check public/<key>.txt exists, contains',
        'exactly the key, and has shipped in the current build.',
      ].join('\n')
    );
    process.exit(1);
  }
  console.log('Key file confirmed at %s\n', KEY_LOCATION);
}

// The shared endpoint forwards to every participating engine, so it is tried
// first. When it rejects the host — as Bing currently does for this site, see
// the note below — the engines are tried individually so a working one still
// receives the submission instead of the whole push being lost.
const SHARED = { name: 'IndexNow (shared)', url: 'https://api.indexnow.org/indexnow' };
const FALLBACKS = [
  { name: 'Bing', url: 'https://www.bing.com/indexnow' },
  { name: 'Yandex', url: 'https://yandex.com/indexnow' },
];

const body = JSON.stringify({
  host: new URL(SITE).host,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: [...urlList, ...removedUrls].slice(0, 10000),
});

async function submit({ name, url }) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body,
    });
    const text = res.ok ? '' : await res.text().catch(() => '');
    return { name, status: res.status, ok: res.ok, text };
  } catch (error) {
    return { name, status: 0, ok: false, text: error.message };
  }
}

console.log('Submitting %d URLs + %d removed URL(s) (%d excluded as noindex or draft)\n', urlList.length, removedUrls.length, excluded.size);

const results = [await submit(SHARED)];
if (!results[0].ok) {
  results.push(...(await Promise.all(FALLBACKS.map(submit))));
}

for (const r of results) {
  console.log('  %s %s — HTTP %d', r.ok ? 'OK  ' : 'FAIL', r.name.padEnd(18), r.status);
  if (!r.ok && r.text) console.log('       %s', r.text.slice(0, 200));
}

const accepted = results.filter((r) => r.ok);

if (results.some((r) => r.status === 403)) {
  console.log(
    [
      '',
      'A 403 UserForbiddedToAccessSite means the engine will not accept submissions',
      'for this host with this key.',
      '',
      'The key file has already been verified as live above, so the likely cause is',
      'the key rather than the file: a key that is stale, or was never associated',
      "with this host in the engine's system, is rejected even when it is served",
      'correctly. This site hit exactly that — two key files were being served at',
      '200, bingbot could fetch them, and Yandex accepted the identical payload, yet',
      'Bing refused. Rotating to a freshly generated key fixed it immediately.',
      '',
      'Fix: generate a new key in Bing Webmaster Tools (bing.com/webmasters), save it',
      'as public/<key>.txt containing exactly the key, update KEY at the top of this',
      'script, and deploy before re-running.',
    ].join('\n')
  );
}

if (accepted.length === 0) {
  console.error('\nNo endpoint accepted the submission.');
  process.exit(1);
}

console.log('\n%d of %d endpoint(s) accepted the submission.', accepted.length, results.length);
