const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

// Dataset: belt (running surface) width and length as stated on each model's Amazon listing
// (Creators API item lookup, 7 Dec 2026) or the maker's own product page (7 Dec 2026).
// Every median, mean, count and cm figure on this page is computed below from these rows.
// [category, model, width in, length in, source, ASIN or site, Amazon price on 7 Dec 2026 or null]
const AMZ = 'Amazon listing';
const MAKER = 'Maker site';
const DATA = [
  ['Walking pad', 'UREVO Smart Walking Pad', 15, 39.8, AMZ, 'B097BKS6Z9', '$153.07'],
  ['Walking pad', 'WalkingPad R3', 17.3, 47.2, AMZ, 'B0HCYKG8N1', '$699.00'],
  ['Walking pad', 'WalkingPad G1', 17, 47, AMZ, 'B0H36GW9C3', '$399.00'],
  ['Walking pad', 'WalkingPad Z3', 15.7, 47.2, AMZ, 'B0H6ZXB9C5', '$559.00'],
  ['Walking pad', 'MERACH NovaWalk W50', 16.5, 42.5, AMZ, 'B0HJTT2S6R', null],
  ['Walking pad', 'SereneLife SLFTRD14.5 Walking Pad', 16.53, 39.37, AMZ, 'B0G2PFD1GM', '$165.71'],
  ['Walking pad', 'SereneLife Foldable Treadmill with Handrail', 15.75, 39.37, AMZ, 'B0H2BNL42G', '$297.42'],
  ['Walking pad', 'Jogwell 18-Inch Walking Pad', 18, 43, AMZ, 'B0HPK6SCWJ', '$549.99'],
  ['Walking pad', 'Vitalwalk 18-Inch Walking Pad', 18, 43, AMZ, 'B0FSD5P747', '$539.99'],
  ['Walking pad', 'THERUN Walking Pad with Handle Bar', 16, 40, AMZ, 'B0HB5GS69D', '$123.72'],
  ['Walking pad', 'beachey Under Desk Treadmill', 17, 40, AMZ, 'B0D3WCWLFF', '$69.47'],
  ['Walking pad', 'LONTEK U20F-1 Walking Pad', 15, 37.4, AMZ, 'B0HDSSGJGP', '$129.99'],
  ['Walking pad', 'WELLFIT 12% Incline Walking Pad', 16, 40, AMZ, 'B0H6WZD58J', '$299.99'],
  ['Walking pad', 'TOPUTURE 12% Incline Walking Pad', 16, 40, AMZ, 'B0FSRXHWND', '$249.99'],
  ['Walking pad', 'YPOO 15% Incline Walking Pad', 15, 37.4, AMZ, 'B0DWMYV62K', '$129.99'],
  ['Walking pad', 'Goplus 2-in-1 Folding Treadmill 2.25HP', 16, 40, AMZ, 'B08KDXS59Q', '$129.99'],
  ['Budget folding', 'Goplus 3.75HP Folding Treadmill', 17, 52, AMZ, 'B09D814HYX', '$429.99'],
  ['Budget folding', 'Sunny Health & Fitness SF-T724011', 16, 50, AMZ, 'B0DMTPTP91', '$599.99'],
  ['Budget folding', 'XTERRA TRX1000', 16, 50, AMZ, 'B0FBKNYX52', '$367.99'],
  ['Budget folding', 'MERACH T12', 16.5, 42.5, AMZ, 'B0F1L2BF59', '$359.98'],
  ['Budget folding', 'THERUN 16% Incline Folding Treadmill', 17, 47.2, AMZ, 'B0DNJVTQ2J', '$449.98'],
  ['Budget folding', 'ATEEDGE 20% Auto Incline Treadmill', 18.5, 45.5, AMZ, 'B0DX6PVSSJ', '$399.99'],
  ['Budget folding', 'Merax Auto-Folding Treadmill 3.5HP', 15.35, 41.73, AMZ, 'B0FSCZPFKF', '$180.49'],
  ['Budget folding', 'Merax 3.0HP Auto Folding Treadmill', 15.7, 43.31, AMZ, 'B0H8SXWXYK', '$219.99'],
  ['Budget folding', 'YPOO M4638 Auto-Folding Treadmill', 15, 37, AMZ, 'B0D9VPS7CP', null],
  ['Budget folding', 'BORGUSI 20-Inch Wide Treadmill', 20, 50, AMZ, 'B0HGR5WWZB', '$639.99'],
  ['Budget folding', 'ORASANT 18-Inch Wide Treadmill', 18, 51, AMZ, 'B0HQN9GSS9', '$539.99'],
  ['Budget folding', 'UMAY 20% Manual Incline Treadmill', 16.2, 42.5, AMZ, 'B0H8SBQN88', '$240.99'],
  ['Budget folding', 'Sunny Health & Fitness Manual Walking Treadmill', 13, 42, AMZ, 'B0D324VLZK', '$199.99'],
  ['Mid folding', 'Sunny Health & Fitness SF-T723016', 20, 53, AMZ, 'B0CLHK6N64', '$899.99'],
  ['Mid folding', 'Horizon T101 Connect', 20, 55, AMZ, 'B0F9LQY1P4', '$772.47'],
  ['Mid folding', 'Horizon T202', 20, 60, AMZ, 'B0BHZVT9T6', '$801.82'],
  ['Mid folding', 'Horizon 7.0 AT', 20, 60, AMZ, 'B0DJ3N5SY9', '$1,099.00'],
  ['Mid folding', 'LifeSmart TM3000', 20, 55, AMZ, 'B0FFVYX9F9', '$1,199.00'],
  ['Mid folding', 'Sole F50', 20, 55, AMZ, 'B0HFSNMP16', '$899.99'],
  ['Mid folding', 'Sole F63', 20, 60, AMZ, 'B0HFSXYZY4', '$1,099.99'],
  ['Mid folding', 'Sole F65', 20, 60, AMZ, 'B0HFSZR19W', '$1,199.99'],
  ['Mid folding', 'Schwinn 810', 20, 55, AMZ, 'B07WZXVP3H', '$899.00'],
  ['Mid folding', 'Schwinn 815', 20, 60, AMZ, 'B0DNFMYCTQ', '$1,051.01'],
  ['Mid folding', 'ProForm Pro 2000', 20, 60, AMZ, 'B08N3NL32C', '$1,264.59'],
  ['Mid folding', 'Echelon Stride', 20, 55, AMZ, 'B08BQS61MR', '$1,295.76'],
  ['Premium home', 'ProForm Carbon T7', 20, 55, AMZ, 'B08N2XSLY6', '$1,399.99'],
  ['Premium home', 'Horizon 7.4 AT', 22, 60, AMZ, 'B08JQQHR7R', '$1,799.99'],
  ['Premium home', 'LifeSmart TM5000', 20, 60, AMZ, 'B0GP7L3Z99', '$1,699.00'],
  ['Premium home', 'Sole F83', 22, 60, AMZ, 'B0HFSQP1G6', '$1,699.99'],
  ['Premium home', 'Sole F89', 22, 60, AMZ, 'B0CYR8VFR1', null],
  ['Premium home', 'Sole TT8', 22, 60, AMZ, 'B003Z4G76Y', null],
  ['Premium home', 'PaceMaster Gold Elite 503G63', 20, 60, AMZ, 'B0GGT3DYS5', '$1,653.99'],
  ['Premium home', '3G Cardio Pro Runner X', 20.5, 58, AMZ, 'B00P6VDRXU', '$2,399.00'],
  ['Premium home', 'Bowflex Treadmill 7', 20, 60, AMZ, 'B08FM19JF7', '$2,499.99'],
  ['Premium home', 'BowFlex T16', 22, 60, AMZ, 'B0GSBKBRD8', '$2,150.00'],
  ['Premium home', 'Spirit XT285', 20, 60, AMZ, 'B07DLJ1QMH', '$2,299.00'],
  ['Premium home', 'Spirit XT385', 22, 60, AMZ, 'B006BE8T0W', '$2,399.00'],
  ['Premium home', 'Spirit XT485', 22, 60, AMZ, 'B07KQ8Z8JP', '$2,649.00'],
  ['Premium home', 'Spirit XT685', 22, 60, AMZ, 'B07KQMCPCV', '$2,899.00'],
  ['Premium home', 'Life Fitness T3', 20, 60, MAKER, 'lifefitness.com', null],
  ['Premium home', 'Life Fitness T5', 22, 60, MAKER, 'lifefitness.com', null],
  ['Commercial', 'Life Fitness Integrity Series', 22, 60, MAKER, 'lifefitness.com', null],
  ['Commercial', 'Spirit CT800', 22, 60, MAKER, 'spiritfitness.com', null],
  ['Commercial', 'Spirit CT850', 22, 60, MAKER, 'spiritfitness.com', null],
  ['Commercial', 'Precor TRM 835', 22, 60, AMZ, 'B00XEEAGIU', '$2,599.00'],
  ['Commercial', '3G Cardio Elite Runner X', 22, 62, AMZ, 'B00P6VGSQS', '$4,250.00'],
  ['Commercial', 'STEPR Tread XL', 24.4, 63, AMZ, 'B0HPCTCWH8', '$4,799.00'],
  ['Commercial', 'GYMOST 15.6 MPH Commercial Treadmill', 24, 64, AMZ, 'B0GYVW4QB9', '$2,999.99'],
];

const CATS = ['Walking pad', 'Budget folding', 'Mid folding', 'Premium home', 'Commercial'];
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const fmt = (n, d = 1) => {
  const r = Number(n.toFixed(d));
  return Number.isInteger(r) ? String(r) : r.toFixed(d);
};
const cm = (inch) => fmt(inch * 2.54, 0);
const W = (rows) => rows.map((r) => r[2]);
const L = (rows) => rows.map((r) => r[3]);
const byCat = (c) => DATA.filter((r) => r[0] === c);
const N = DATA.length;
const count = (f) => DATA.filter(f).length;
const pct = (n) => Math.round((100 * n) / N);

const ALL_W = median(W(DATA));
const ALL_L = median(L(DATA));
const MEAN_W = mean(W(DATA));
const MEAN_L = mean(L(DATA));
const NONPAD = DATA.filter((r) => r[0] !== 'Walking pad');
const STAT = Object.fromEntries(
  CATS.map((c) => {
    const rows = byCat(c);
    return [
      c,
      {
        n: rows.length,
        mw: median(W(rows)),
        ml: median(L(rows)),
        minW: Math.min(...W(rows)),
        maxW: Math.max(...W(rows)),
        minL: Math.min(...L(rows)),
        maxL: Math.max(...L(rows)),
        aw: mean(W(rows)),
        al: mean(L(rows)),
      },
    ];
  }),
);
const S = (c) => STAT[c];
const MIN_W = Math.min(...W(DATA));
const MAX_W = Math.max(...W(DATA));
const MIN_L = Math.min(...L(DATA));
const MAX_L = Math.max(...L(DATA));
const W15 = count((r) => r[2] === 15);
const WLE15 = count((r) => r[2] <= 15);
const WUNDER18 = count((r) => r[2] < 18);
const W20UP = count((r) => r[2] >= 20);
const W20 = count((r) => r[2] === 20);
const W22 = count((r) => r[2] === 22);
const L60UP = count((r) => r[3] >= 60);
const LUNDER45 = count((r) => r[3] < 45);
const L55 = count((r) => r[3] === 55);
const MID55 = byCat('Mid folding').filter((r) => r[3] === 55).length;
const MID60 = byCat('Mid folding').filter((r) => r[3] === 60).length;
const PREM22 = byCat('Premium home').filter((r) => r[2] === 22).length;

const sizeCounts = Object.entries(
  DATA.reduce((acc, r) => {
    const k = `${r[2]} x ${r[3]}`;
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {}),
).sort((a, b) => b[1] - a[1]);
const TOP1 = sizeCounts[0];
const TOP2 = sizeCounts[1];
const TOP3 = sizeCounts[2];

const rng = (a, b) => (a === b ? `${fmt(a)} in (all)` : `${fmt(a)}-${fmt(b)} in`);
const catRows = CATS.map((c) => {
  const s = S(c);
  return `<tr><td class="${td}"><strong>${c}</strong></td><td class="${td}">${s.n}</td><td class="${td}"><strong>${fmt(s.mw)} in</strong> (${cm(s.mw)} cm)</td><td class="${td}"><strong>${fmt(s.ml)} in</strong> (${cm(s.ml)} cm)</td><td class="${td}">${rng(s.minW, s.maxW)}</td><td class="${td}">${rng(s.minL, s.maxL)}</td></tr>`;
}).join('\n              ');

const widthBands = [
  ['15 in or narrower', (w) => w <= 15],
  ['15.1 to 17.9 in', (w) => w > 15 && w < 18],
  ['18 to 19.9 in', (w) => w >= 18 && w < 20],
  ['20 to 21.9 in', (w) => w >= 20 && w < 22],
  ['22 in and wider', (w) => w >= 22],
];
const widthRows = widthBands
  .map(([label, f]) => {
    const rows = DATA.filter((r) => f(r[2]));
    const cats = CATS.filter((c) => rows.some((r) => r[0] === c)).join(', ');
    return `<tr><td class="${td}"><strong>${label}</strong></td><td class="${td}">${rows.length} of ${N} (${pct(rows.length)}%)</td><td class="${td}">${cats}</td></tr>`;
  })
  .join('\n              ');

const lengthBands = [
  ['Under 45 in', (l) => l < 45],
  ['45 to 54.9 in', (l) => l >= 45 && l < 55],
  ['55 to 59.9 in', (l) => l >= 55 && l < 60],
  ['60 in and longer', (l) => l >= 60],
];
const lengthRows = lengthBands
  .map(([label, f]) => {
    const rows = DATA.filter((r) => f(r[3]));
    const cats = CATS.filter((c) => rows.some((r) => r[0] === c)).join(', ');
    return `<tr><td class="${td}"><strong>${label}</strong></td><td class="${td}">${rows.length} of ${N} (${pct(rows.length)}%)</td><td class="${td}">${cats}</td></tr>`;
  })
  .join('\n              ');

const metricSizes = [
  [16, 40, 'Most common walking-pad belt in the dataset'],
  [17, 47, 'Longer walking pads (WalkingPad G1, R3 and Z3 sit here)'],
  [16, 50, 'Budget folding treadmills that allow light jogging'],
  [20, 55, 'Entry mid-range folding treadmills'],
  [20, 60, 'Mid and premium home treadmills'],
  [22, 60, 'Premium home and commercial gym treadmills'],
  [24, 64, 'The largest belts in the dataset'],
];
const metricRows = metricSizes
  .map(
    ([w, l, note]) =>
      `<tr><td class="${td}"><strong>${w} x ${l} in</strong></td><td class="${td}">${cm(w)} x ${cm(l)} cm</td><td class="${td}">${fmt(w * 25.4, 0)} x ${fmt(l * 25.4, 0)} mm</td><td class="${td}">${note}</td></tr>`,
  )
  .join('\n              ');

const dataRows = DATA.map(
  (r) =>
    `<tr><td class="${td}">${r[1]}</td><td class="${td}">${r[0]}</td><td class="${td}">${fmt(r[2], 2)} x ${fmt(r[3], 2)} in</td><td class="${td}">${cm(r[2])} x ${cm(r[3])} cm</td><td class="${td}">${r[4] === AMZ ? `Amazon listing (ASIN ${r[5]})` : `Maker site (${r[5]})`}</td><td class="${td}">${r[6] ? r[6] : r[4] === AMZ ? 'Not shown' : 'Not taken'}</td></tr>`,
).join('\n              ');

const P = S('Walking pad');
const B = S('Budget folding');
const MF = S('Mid folding');
const PR = S('Premium home');
const C = S('Commercial');

export default {
  slug: 'average-treadmill-belt-size',
  title: `Average Treadmill Belt Size: ${fmt(ALL_W)} x ${fmt(ALL_L)} in Median of ${N} Models`,
  description: `The median treadmill belt across ${N} current models is ${fmt(ALL_W)} x ${fmt(ALL_L)} inches (${cm(ALL_W)} x ${cm(ALL_L)} cm). Walking pads median ${fmt(P.mw)} x ${fmt(P.ml)} in; commercial machines ${fmt(C.mw)} x ${fmt(C.ml)} in.`,
  crumbLabel: 'Average Treadmill Belt Size',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Buying Guide',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-07',
  modified: '2026-12-31',
  h1: ['Average Treadmill Belt Size', `The Median of ${N} Current Models`],
  standfirst: `Across ${N} treadmills and walking pads on sale on 7 December 2026, the median belt is ${fmt(ALL_W)} inches wide and ${fmt(ALL_L)} inches long (${cm(ALL_W)} x ${cm(ALL_L)} cm). That single number hides two different markets: walking pads cluster around ${fmt(P.mw)} x ${fmt(P.ml)} inches, while mid-range and better treadmills sit at 20 to 22 by 55 to 60 inches.`,
  ctas: [
    { label: 'Median by Category', href: '#median-by-category' },
    { label: 'All 64 Models', href: '#full-dataset' },
  ],
  tags: ['average treadmill belt size', 'average treadmill belt width', 'standard treadmill belt size', 'treadmill belt size in cm', 'walking pad belt size'],
  stickyCta: { text: 'See Median Belt Size by Category', link: '#median-by-category' },
  lead: `"What size is a normal treadmill belt?" sounds like it should have one answer, and most pages
          give one: 20 by 55 inches, or 22 by 60, or "about 50 inches". None of them show where the
          number comes from. This page does. We collected the stated belt (running surface) size of
          ${N} treadmills and walking pads currently on sale, from each model's Amazon listing or the
          manufacturer's own product page, on 7 December 2026, sorted them into five categories, and
          computed the median width and length for each with a short script. The full list, with the
          source for every model, is at the bottom of the page, so you can check any figure yourself.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>The average treadmill belt today is about ${fmt(ALL_W)} inches wide by ${fmt(ALL_L)}
            inches long (${cm(ALL_W)} x ${cm(ALL_L)} cm): that is the median of ${N} current models.
            But almost no single machine is "average". Belt size depends on what kind of treadmill it
            is.</strong>
          </p>
          <ul>
            <li><strong>Walking pads:</strong> median ${fmt(P.mw)} x ${fmt(P.ml)} in (${cm(P.mw)} x ${cm(P.ml)} cm), range ${fmt(P.minW)} to ${fmt(P.maxW)} in wide.</li>
            <li><strong>Budget folding treadmills (under $700):</strong> median ${fmt(B.mw)} x ${fmt(B.ml)} in (${cm(B.mw)} x ${cm(B.ml)} cm).</li>
            <li><strong>Mid-range folding ($700 to $1,300):</strong> median ${fmt(MF.mw)} x ${fmt(MF.ml)} in, with every model ${fmt(MF.minW)} in wide and lengths split ${MID55} at 55 in and ${MID60} at 60 in.</li>
            <li><strong>Premium home ($1,300 and up):</strong> median ${fmt(PR.mw)} x ${fmt(PR.ml)} in (${cm(PR.mw)} x ${cm(PR.ml)} cm).</li>
            <li><strong>Commercial gym treadmills:</strong> median ${fmt(C.mw)} x ${fmt(C.ml)} in, never narrower than ${fmt(C.minW)} in in our sample.</li>
          </ul>
          <p>
            <strong>Are all treadmill belts 15 inches wide? No.</strong> Only ${W15} of the ${N} models
            have a 15-inch belt, and widths run from ${fmt(MIN_W)} to ${fmt(MAX_W)} inches. Fifteen inches is
            mostly a walking-pad width; ${W20UP} of the ${N} models are 20 inches or wider. To pick the right
            size for your height and pace rather than the average size, use our
            <a href="/treadmill-belt-size-guide/" class="text-[#0F62FE] font-medium">treadmill belt size guide</a>.
          </p>`,
    },
    {
      id: 'median-by-category',
      heading: 'Median Treadmill Belt Size by Category',
      html: `          <p>
            The table below is the core of this page. Each row is the median of the stated belt sizes
            in that category; the median is the middle model when they are lined up from smallest to
            largest, so one unusually large or small machine cannot drag it around the way it would
            an arithmetic mean. Centimetres are the inch figures multiplied by 2.54 and rounded.
           Only a few pads reach a full 20 inches, from the $699.99 Sunny to LifeSpan's $1,799 desk pad (and Bowflex makes none): see our <a href="/best-20-inch-wide-walking-pads/" class="text-[#0F62FE] font-medium">20 inch wide walking pads</a> guide.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Category</th>
                <th class="${th}">Models</th>
                <th class="${th}">Median width</th>
                <th class="${th}">Median length</th>
                <th class="${th}">Width range</th>
                <th class="${th}">Length range</th>
              </tr>
            </thead>
            <tbody>
              ${catRows}
              <tr><td class="${td}"><strong>All ${N} models</strong></td><td class="${td}">${N}</td><td class="${td}"><strong>${fmt(ALL_W)} in</strong> (${cm(ALL_W)} cm)</td><td class="${td}"><strong>${fmt(ALL_L)} in</strong> (${cm(ALL_L)} cm)</td><td class="${td}">${fmt(MIN_W)}-${fmt(MAX_W)} in</td><td class="${td}">${fmt(MIN_L)}-${fmt(MAX_L)} in</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: stated belt or running-surface dimensions on each model's Amazon listing (Amazon,
            7 Dec 2026) or the manufacturer's product page (checked 7 Dec 2026). Categories are ours:
            walking pads are flat under-desk style machines, including ones with a fold-up handlebar;
            budget and mid-range folding treadmills are split by their Amazon price that day; premium
            home covers home treadmills at $1,300 or more, plus a few top-of-range home models whose
            price was not shown; commercial covers machines the maker sells or describes as
            commercial grade.
          </p>
          <p>
            <strong>What jumps out.</strong> The categories barely overlap. No walking pad in the
            sample is wider than ${fmt(P.maxW)} inches, and no mid-range folding treadmill is narrower than
            ${fmt(MF.minW)}. Length behaves the same way: the longest walking pad stops at ${fmt(P.maxL)}
            inches, the shortest mid-range machine starts at ${fmt(MF.minL)}. In other words, there is
            not one treadmill belt market with a spread of sizes, but a small-belt market and a
            full-size market with a thin band of budget folding machines between them.
          </p>
          <p>
            <strong>55 by 20 now shares the middle with 60 by 20.</strong> Fifty-five by 20 inches
            has long been the default home size, and it is still common: in the current mid-range
            sample it is a dead heat, ${MID55} models at 55 inches and ${MID60} at 60, all of them
            20 inches wide. In the premium band, ${PREM22} of
            ${PR.n} models have moved up to 22 inches wide. If you are shopping between $700 and
            $1,300 today, a 60-inch belt is no longer a premium extra.
          </p>`,
    },
    {
      id: 'average-width',
      heading: 'What Is the Average Width of a Treadmill Belt?',
      html: `          <p>
            Across all ${N} models the median width is <strong>${fmt(ALL_W)} inches (${cm(ALL_W)} cm)</strong>
            and the mean is ${fmt(MEAN_W)} inches. The mean is lower because the walking pads and budget
            machines, at 13 to 18 inches, pull it down, while nothing in the sample is wider than
            ${fmt(MAX_W)} inches to pull it back up. Here is how the widths are distributed.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Belt width</th>
                <th class="${th}">Models in the sample</th>
                <th class="${th}">Categories found there</th>
              </tr>
            </thead>
            <tbody>
              ${widthRows}
            </tbody>
          </table></div>
          <p>
            Three widths dominate: 16 inches for walking pads, 20 inches (${W20} models) for mid-range
            treadmills and 22 inches (${W22} models) for premium and commercial ones. Widths in between
            exist (17, 17.3, 18 and 18.5 inches) but mostly on walking pads and budget machines that
            advertise themselves as "wide" relative to their own category.
          </p>
          <p>
            <strong>Is the average width enough?</strong> For walking, a 16-inch belt works for most
            people because feet land in a fairly narrow line at walking pace. For jogging and running,
            and for anyone with broad shoulders or a wide gait, the 20-inch median of the full-size
            market is the comfortable floor, and 22 inches is what gyms use. Our
            <a href="/best-wide-treadmills/" class="text-[#0F62FE] font-medium">best wide treadmills</a>
            guide collects the 22-inch-and-up machines if width is your main concern.
          </p>
          <p>
            <strong>Commercial belt width.</strong> Every commercial machine in the sample is at least
            ${fmt(C.minW)} inches wide; ${byCat('Commercial').filter((r) => r[2] === 22).length} of the
            ${C.n} are exactly 22 inches and two oversized models reach 24 and 24.4 inches. If you are
            asked "what belt width does a commercial treadmill have", 22 inches (56 cm) is the honest
            one-number answer. Our guide to <a href="/commercial-treadmill-belt-size/" class="text-[#0F62FE] font-medium">commercial treadmill belt sizes</a> breaks that down by brand.
          </p>`,
    },
    {
      id: 'average-length',
      heading: 'How Long Is a Treadmill Belt Usually?',
      html: `          <p>
            The median stated belt length across all ${N} models is <strong>${fmt(ALL_L)} inches
            (${cm(ALL_L)} cm)</strong>, and the mean is ${fmt(MEAN_L)} inches. Leave the walking pads
            out and the median of the remaining ${NONPAD.length} treadmills jumps to
            ${fmt(median(L(NONPAD)))} inches, because once you are past the budget tier almost everything is
            55 or 60. The length distribution makes the two-market split obvious.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Belt length</th>
                <th class="${th}">Models in the sample</th>
                <th class="${th}">Categories found there</th>
              </tr>
            </thead>
            <tbody>
              ${lengthRows}
            </tbody>
          </table></div>
          <p>
            ${LUNDER45} models are under 45 inches long and ${L60UP} are 60 inches or longer, with
            comparatively few in the middle. Sixty inches is the single most common length in the
            sample, and only ${L55} models are exactly 55 inches. Lengths above 60 inches belong to
            oversized commercial-style machines: the longest belts in the dataset are 62, 63 and 64
            inches.
          </p>
          <p>
            <strong>Why walking pads are so short.</strong> A walking pad is designed to slide under a
            sofa or bed, so its whole frame is only a few inches longer than its belt. A 40-inch belt
            is enough for an unhurried walking stride for most adults, but it is the reason most
            walking pads cap their speed at a walking or slow-jog pace. The longest walking pads in
            the sample (WalkingPad R3 and Z3 at 47.2 inches, the G1 at 47) are the ones to look at if
            you are tall; our
            <a href="/best-treadmills-for-tall-walkers/" class="text-[#0F62FE] font-medium">best treadmills for tall walkers</a>
            guide covers the full-size options above that.
          </p>`,
    },
    {
      id: 'most-common-sizes',
      heading: 'The Most Common Treadmill Belt Sizes',
      html: `          <p>
            The median tells you the middle; the most common exact sizes tell you what you are likely
            to see on a spec sheet. In this sample the three most frequent sizes are:
          </p>
          <ul>
            <li><strong>${TOP1[0]} inches</strong>: ${TOP1[1]} models. The default for premium home
            treadmills and commercial gym machines.</li>
            <li><strong>${TOP2[0]} inches</strong>: ${TOP2[1]} models. The default for mid-range and
            some premium home treadmills.</li>
            <li><strong>${TOP3[0]} inches</strong>: ${TOP3[1]} models. The entry size for full-size
            folding treadmills.</li>
          </ul>
          <p>
            Walking pads are more scattered, because they are sold by dozens of brands that each round
            their belt to a slightly different figure, but 16 x 40 inches is the most common size among
            them, shared by four models in the sample. Two others list 39.37 inches, which is
            simply 100 cm converted, and two list 37.4 inches, which is 95 cm.
          </p>
          <p>
            That last point is worth knowing when you compare listings. Many walking pads and budget
            treadmills are designed in metric and their inch figures are conversions, so a "15.75 x
            39.37 inch" belt is really a 40 x 100 cm belt. Two listings that look different in inches
            can be the same size.
          </p>`,
    },
    {
      id: 'belt-size-in-cm',
      heading: 'Treadmill Belt Size in Centimetres and Millimetres',
      html: `          <p>
            Outside the US, and on many walking pads sold in the US, belt sizes are given in
            centimetres or millimetres. In metric, the median belt across the sample is
            <strong>${cm(ALL_W)} cm wide by ${cm(ALL_L)} cm long</strong> (${fmt(ALL_W * 25.4, 0)} x
            ${fmt(ALL_L * 25.4, 0)} mm). The table converts the sizes you will meet most often.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Size (inches)</th>
                <th class="${th}">Centimetres</th>
                <th class="${th}">Millimetres</th>
                <th class="${th}">Where it appears</th>
              </tr>
            </thead>
            <tbody>
              ${metricRows}
            </tbody>
          </table></div>
          <p>
            <strong>Reading a metric listing.</strong> A spec line such as "running belt width 400 mm,
            running belt length 1200 mm" describes a belt of about 15.7 x 47.2 inches, the size class of
            the longer walking pads. A "39 cm" belt is about 15.4 inches, at the narrow end of the
            walking-pad range. A 50 cm belt is about 19.7 inches, essentially the 20-inch mid-range
            width, and 56 cm is the 22-inch premium and commercial width.
          </p>
          <p>
            <strong>Best treadmill width in metric terms.</strong> As a rough guide, about 40 cm (16 in)
            is the walking-only width, 45 to 46 cm (18 in) is a roomy walking pad, 51 cm (20 in) is the
            full-size home standard and 56 cm (22 in) is gym width. Which of those suits you depends on
            what you will do on the machine rather than on the average, which the next section
            covers.
          </p>`,
    },
    {
      id: 'average-vs-right-size',
      heading: 'Is the Average Size the Right Size for You?',
      html: `          <p>
            Not necessarily, and this is the most important caveat on the page. The median is a
            description of what is for sale, not a recommendation. A median of ${fmt(ALL_W)} x ${fmt(ALL_L)}
            inches is what you get by mixing walking pads, which are meant for slow walking under a
            desk, with gym treadmills built for sprinting. Neither group's users would be well served
            by the number in the middle.
          </p>
          <p>
            A more useful way to use the data is to find your category first and compare a machine to
            that category's median:
          </p>
          <ul>
            <li><strong>Walking under a desk:</strong> the walking-pad median of ${fmt(P.mw)} x ${fmt(P.ml)}
            inches is fine for many people. Look above the median (17 to 18 inches wide, 43 to 47
            inches long) if you are tall, broad, or want room to look at a screen without drifting
            off the edge. Our <a href="/best-wide-walking-pads/" class="text-[#0F62FE] font-medium">best wide walking pads</a> list covers that group.</li>
            <li><strong>Walking and light jogging at home:</strong> budget folding machines at a median
            of ${fmt(B.mw)} x ${fmt(B.ml)} inches are a step up in length but often no wider than a walking
            pad. If you jog, aim for at least 50 inches of length.</li>
            <li><strong>Regular running:</strong> the mid-range median of ${fmt(MF.mw)} x ${fmt(MF.ml)} inches
            sits right on the 55 versus 60 decision. Runners above roughly 5 foot 10 are usually
            better on 60 inches, as our
            <a href="/treadmill-belt-size-guide/" class="text-[#0F62FE] font-medium">treadmill belt size guide</a>
            explains in detail.</li>
            <li><strong>Tall runners, intervals or shared use:</strong> the premium and commercial median
            of 22 x 60 inches is the target; see our
            <a href="/best-treadmills-with-60-inch-deck/" class="text-[#0F62FE] font-medium">best treadmills with a 60-inch deck</a>.</li>
          </ul>
          <p>
            The general rule: buy at or above the median for the category you need, not the median of
            the whole market. A walking pad that matches the overall average would be an unusually
            large walking pad; a running treadmill that matches it would be on the small side.
          </p>`,
    },
    {
      id: 'belt-vs-deck',
      heading: 'Belt Size, Running Surface, Deck and Footprint: What Listings Mean',
      html: `          <p>
            Listings use several overlapping terms, and part of the confusion around "average belt
            size" comes from comparing different measurements.
          </p>
          <ul>
            <li><strong>Running surface or running area:</strong> the usable belt area between the
            side rails, length by width. This is what nearly every listing in our dataset quotes, and
            it is what this page reports.</li>
            <li><strong>Belt size (stated):</strong> on most listings, the same running-surface figure
            under a different name. Some listings say "running belt", others "deck", for the same
            number.</li>
            <li><strong>Belt loop length:</strong> the full circumference of the belt if you cut it and
            laid it flat, roughly twice the running length plus the wrap around the rollers. This is
            the figure that matters for a <a href="/best-treadmill-replacement-belts/" class="text-[#0F62FE] font-medium" data-autolink>replacement belt</a>, and it is not what product listings quote.
            Our guide on <a href="/how-to-replace-treadmill-belt/" class="text-[#0F62FE] font-medium">how to replace a treadmill belt</a> explains how to measure it.</li>
            <li><strong>Overall dimensions or footprint:</strong> the size of the whole machine. A
            60-inch belt typically sits in a frame roughly 75 to 85 inches long; for example the Spirit
            CT850 lists a 22 x 60 inch running surface and an 85-inch set-up length on the maker's
            site, and the <a href="/horizon-7-4-at-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Horizon 7.4 AT</a> lists 22 x 60 inches and 76 inches assembled length on
            Amazon. For room planning, see
            <a href="/treadmill-dimensions-space-requirements/" class="text-[#0F62FE] font-medium">treadmill dimensions and space requirements</a>.</li>
          </ul>
          <p>
            One listing in the sample illustrates why it pays to read carefully: the <a href="/peloton-tread/" class="text-[#0F62FE] font-medium" data-autolink>Peloton Tread</a>'s
            Amazon listing gives "59 inches of running space" but no width, so it is not in the
            dataset. Another, the Sole F85, shows both "22 x 60" and "20 x 60" in its own title, so we
            left it out rather than guess. When a listing contradicts itself, check the
            manufacturer's spec sheet before you buy.
          </p>`,
    },
    {
      id: 'size-and-price',
      heading: 'How Belt Size Tracks Price',
      html: `          <p>
            Belt size is one of the clearest things you get for more money. In this sample the
            categories line up almost perfectly with price:
          </p>
          <ul>
            <li><strong>Under about $300:</strong> almost entirely walking pads and compact folders,
            13 to 17 inches wide and under 45 inches long.</li>
            <li><strong>About $300 to $700:</strong> budget folding treadmills and premium walking
            pads. Most are 16 to 18 inches wide and 42 to 52 inches long. The BORGUSI (20 x 50 in,
            $639.99) has the widest belt in this band, followed by the ATEEDGE (18.5 x 45.5 in,
            $399.99) (Amazon, 7 Dec 2026).</li>
            <li><strong>About $700 to $1,300:</strong> every mid-range machine in the sample is 20
            inches wide, and half are 60 inches long. The <a href="/horizon-t202-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Horizon T202</a> lists a 60 x 20 inch running
            area at $801.82 (Amazon, 7 Dec 2026), the cheapest 60-inch belt in the dataset.</li>
            <li><strong>Above $1,300:</strong> 22 x 60 inches is the most common size (${PREM22} of ${PR.n} premium models are 22 inches wide); the BowFlex T16
            ($2,150.00) and Sole F83 ($1,699.99) both list it (Amazon, 7 Dec 2026).</li>
          </ul>
          <p>
            The practical takeaway is that the jump from a budget folding treadmill to a mid-range one
            buys about ${fmt(MF.mw - B.mw, 0)} inches of width and about ${fmt(MF.ml - B.ml, 0)} inches of length at the median, which is
            the difference between a machine for walking and a machine you can run on.
          </p>`,
    },
    {
      id: 'full-dataset',
      heading: `All ${N} Models: Belt Size and Source`,
      html: `          <p>
            Every model used in the medians above, with its stated belt or running-surface size and
            where the figure came from. Amazon prices are as shown on 7 December 2026 and will change;
            "Not shown" means the listing returned no price that day. Maker-site figures were read
            from the manufacturer's product page the same day.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[720px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Category</th>
                <th class="${th}">Belt (in)</th>
                <th class="${th}">Belt (cm)</th>
                <th class="${th}">Source</th>
                <th class="${th}">Amazon price, 7 Dec 2026</th>
              </tr>
            </thead>
            <tbody>
              ${dataRows}
            </tbody>
          </table></div>`,
    },
    {
      id: 'method',
      heading: 'How the Data Was Collected, and Its Limits',
      html: `          <p>
            <strong>Method.</strong> On 7 December 2026 we looked up the current Amazon listing of each
            model through Amazon's product data interface and recorded the belt or running-surface
            size stated in the listing's title or feature bullets. For three commercial machines and
            two <a href="/life-fitness/" class="text-[#0F62FE] font-medium" data-autolink>Life Fitness</a> home models we used the specification table on the manufacturer's own
            website instead. Models were included only if the listing stated both width and length.
            Medians, means and counts are computed by a script from the table above, not typed in by
            hand. We did not measure any machine ourselves.
          </p>
          <p>
            <strong>Limits.</strong> This is a sample, not a census. It leans toward models that are
            currently listed and that state their belt size, and the split between categories is ours.
            A different mix of walking pads and treadmills would shift the all-model median, which is
            why the per-category figures are the more reliable ones. Some sizes are metric conversions
            (39.37 in is 100 cm), and makers do not all measure "running surface" the same way, so
            differences of half an inch between listings should not be over-read.
          </p>
          <p>
            <strong>Left out.</strong> Listings that gave only one dimension (for example the Peloton
            Tread, which states 59 inches of running space but no width, and the Sunny SF-T7718, which
            states a 20-inch width but no length), listings with contradictory figures (the <a href="/sole-f85-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Sole F85</a>),
            and unbranded listings with no clear specification.
          </p>`,
    },
    {
      id: 'verdict',
      heading: 'The Verdict',
      html: `          <p>
            <strong>The median treadmill belt in ${N} current models is ${fmt(ALL_W)} x ${fmt(ALL_L)} inches
            (${cm(ALL_W)} x ${cm(ALL_L)} cm), but the useful answer is the median for your category:</strong>
            about ${fmt(P.mw)} x ${fmt(P.ml)} inches for walking pads, ${fmt(B.mw)} x ${fmt(B.ml)} for budget folders,
            ${fmt(MF.mw)} x ${fmt(MF.ml)} for mid-range folding treadmills and 22 x 60 for premium home and
            commercial machines.
          </p>
          <p>
            Treadmill belts are not all 15 inches; that is the narrow end of the walking-pad range.
            Most full-size treadmills are 20 or 22 inches wide, and 60 inches is now the most common
            length outside walking pads. Use the category medians to judge whether a listing is small,
            typical or generous for its type, then use your height and pace to decide which type you
            need.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is the average width of a treadmill belt?',
      a: `The median width across ${N} current treadmills and walking pads is ${fmt(ALL_W)} inches (${cm(ALL_W)} cm). By type, walking pads median ${fmt(P.mw)} inches, budget folding treadmills about ${fmt(B.mw)} inches, mid-range folding treadmills ${fmt(MF.mw)} inches and premium and commercial machines 22 inches (Amazon listings and maker sites, 7 Dec 2026).`,
    },
    {
      q: 'Are all treadmill belts 15 inches wide?',
      a: `No. Only ${W15} of ${N} models in our sample have a 15-inch belt, and widths run from ${fmt(MIN_W)} to ${fmt(MAX_W)} inches. Fifteen inches is a walking-pad width; ${W20UP} of the ${N} models are 20 inches or wider.`,
    },
    {
      q: 'What is the standard treadmill belt size?',
      a: `There is no single standard, but the most common sizes are 22 x 60 inches (premium home and commercial), 20 x 60 and 20 x 55 inches (mid-range home treadmills) and about 16 x 40 inches (walking pads). The median across all ${N} models we checked is ${fmt(ALL_W)} x ${fmt(ALL_L)} inches.`,
    },
    {
      q: 'What is the average size of the belt on a treadmill in cm?',
      a: `The median is ${cm(ALL_W)} cm wide by ${cm(ALL_L)} cm long. Walking pads median about ${cm(P.mw)} x ${cm(P.ml)} cm, mid-range treadmills ${cm(MF.mw)} x ${cm(MF.ml)} cm, and premium and commercial treadmills ${cm(22)} x ${cm(60)} cm.`,
    },
    {
      q: 'How long is the running belt on a treadmill usually?',
      a: `The median stated belt length is ${fmt(ALL_L)} inches (${cm(ALL_L)} cm) across all ${N} models, and ${fmt(median(L(NONPAD)))} inches if walking pads are excluded. Walking pads are usually about 37 to 47 inches long; full-size home treadmills are 55 or 60 inches.`,
    },
    {
      q: 'What belt width does a commercial treadmill have?',
      a: `Usually 22 inches (56 cm). Every commercial model in our sample was at least 22 inches wide and 60 inches long, and a couple of oversized machines reach 24 inches wide and 63 to 64 inches long.`,
    },
    {
      q: 'What is the normal size of a walking pad belt?',
      a: `The median walking-pad belt is ${fmt(P.mw)} x ${fmt(P.ml)} inches (${cm(P.mw)} x ${cm(P.ml)} cm) across ${P.n} models. The range runs from 15 to 18 inches wide and 37.4 to 47.2 inches long.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Comparing Belt Sizes',
  mistakesIntro:
    'Most belt-size confusion comes from comparing numbers that measure different things or belong to different kinds of machine.',
  mistakes: [
    {
      title: 'Using one "average" for every kind of treadmill',
      body: `The all-model median of ${fmt(ALL_W)} x ${fmt(ALL_L)} inches mixes walking pads with gym machines. Compare a walking pad with other walking pads and a running treadmill with other running treadmills; the category medians are the meaningful benchmark.`,
    },
    {
      title: 'Confusing running surface with the replacement belt size',
      body: 'Listings quote the running surface. A replacement belt is sold by its full loop length, which is roughly twice as long. Ordering a "60-inch belt" for a 60-inch running surface will not fit; measure the loop or use the part number.',
    },
    {
      title: 'Assuming a metric-looking size is unusual',
      body: 'A 15.75 x 39.37 inch belt is a 40 x 100 cm belt, and 37.4 inches is 95 cm. Convert before you compare, or two near-identical walking pads will look different on paper.',
    },
    {
      title: 'Buying the average when you are not average',
      body: 'The median describes the market, not your stride. Tall walkers, runners and anyone sharing a machine with a taller partner should buy above their category median, especially on length.',
    },
  ],
  relatedHeading: 'Related Belt Size Guides',
  related: [
    {
      kicker: 'Guide',
      title: 'Treadmill Belt Length for Height: Chart From 5\'0" to 6\'6"',
      blurb: 'Treadmill belt length for height: walkers to 5\'10" need 50-55 in., joggers 55 in., runners 5\'10"-6\'2" 60 x 20 in., and over 6\'2" 60-62 x…',
      url: '/treadmill-belt-length-for-height/',
    },
    {
      kicker: 'Picks',
      title: 'Best 20-Inch Wide Treadmills',
      blurb: 'The Horizon 7.0 AT is the best 20-inch wide treadmill: a 20 x 60 in.',
      url: '/best-20-inch-wide-treadmills/',
    },
    {
      kicker: 'Sizing',
      title: 'Treadmill Belt Size Guide',
      blurb: 'Deck length and width by height and pace, and when 55 inches stops being enough.',
      url: '/treadmill-belt-size-guide/',
    },
    {
      kicker: 'Best Of',
      title: 'Best Wide Treadmills',
      blurb: 'Machines with 22-inch and wider belts for runners and broad-framed users.',
      url: '/best-wide-treadmills/',
    },
    {
      kicker: 'Best Of',
      title: 'Best Treadmills for Tall Walkers',
      blurb: 'Longer decks and higher handrails for walkers over six feet.',
      url: '/best-treadmills-for-tall-walkers/',
    },
    {
      kicker: 'Best Of',
      title: 'Best Treadmills With a 60-Inch Deck',
      blurb: 'Full-length belts for running, intervals and tall users.',
      url: '/best-treadmills-with-60-inch-deck/',
    },
    {
      kicker: 'Space',
      title: 'Treadmill Dimensions and Space Requirements',
      blurb: 'Footprint, ceiling height and safety clearance behind the belt.',
      url: '/treadmill-dimensions-space-requirements/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The average treadmill belt across ${N} current models is ${fmt(ALL_W)} x
            ${fmt(ALL_L)} inches (${cm(ALL_W)} x ${cm(ALL_L)} cm) at the median.</strong> Walking pads sit near
            ${fmt(P.mw)} x ${fmt(P.ml)} inches, mid-range folding treadmills at ${fmt(MF.mw)} x ${fmt(MF.ml)}, and premium
            and commercial machines at 22 x 60. Belts are not all 15 inches; that is the narrow end of
            the walking-pad range.`,
    `Use the category median as a yardstick for any listing, then size for yourself: our
            <a href="/treadmill-belt-size-guide/" class="text-[#5AA9FF] font-bold no-underline">treadmill belt size guide</a>
            matches belt length and width to your height and pace.`,
  ],
};
