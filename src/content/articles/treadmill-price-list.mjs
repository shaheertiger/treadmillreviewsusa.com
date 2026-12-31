const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const A = (href, text) => `<a href="${href}" class="text-[#0F62FE] font-medium">${text}</a>`;

export default {
  slug: 'treadmill-price-list',
  title: 'Treadmill Price List 2026: 84 Models From $133 to $7,829',
  description: `Treadmill prices on 15 Dec 2026: 84 models from $132.99 to $7,829. Median walking pad $299.99, median full-size treadmill $1,299. Tables by type and brand.`,
  crumbLabel: 'Treadmill Price List 2026',
  breadcrumb: { name: 'By Price', url: '/price/' },
  kicker: 'Price Guide',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-15',
  modified: '2026-12-31',
  h1: ['Treadmill Price List', '2026'],
  standfirst: `On 15 December 2026, 84 current treadmills from 17 brands cost between $132.99 and $7,829. The median walking pad was $299.99, the median full-size motorized treadmill $1,299, and the middle of the market (budget folding to mid-range) ran from about $800 to $1,465. Every price below is dated and sourced to Amazon or the maker's own store.`,
  ctas: [
    { label: 'Price Summary', href: '#summary' },
    { label: 'Full Price Tables', href: '#walking-pads' },
    { label: 'Prices by Brand', href: '#by-brand' },
  ],
  tags: [
    'treadmill price list 2026',
    'treadmill prices',
    'average treadmill cost',
    'how much does a new treadmill cost',
    'treadmill price comparison',
    'treadmill cost',
  ],
  stickyCta: { text: 'See the Price Summary', link: '#summary' },
  lead: `This is a dated list, not a range guide. On 15 December 2026 we pulled the current price of
          84 treadmills, walking pads and curved trainers from Amazon and from the makers' own stores,
          grouped them by type, and worked out the range and the median for each group from the rows
          listed. If a model is on this page, you can see exactly where its price came from.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>On 15 December 2026, a new treadmill cost $132.99 to $7,829 across the 84 models
            on this list, and the median full-size motorized treadmill was $1,299.</strong> By type,
            the prices we found fell like this:
          </p>
          <ul>
            <li><strong>Walking pads:</strong> $132.99 to $499.99 across 15 models, median $299.99.</li>
            <li><strong>Budget full-size folding treadmills (under $1,000):</strong> $359.98 to $999.99 across 24 models, median about $800.</li>
            <li><strong>Mid-range home treadmills ($1,000 to $1,999):</strong> $1,099.99 to $1,999.99 across 22 models, median about $1,465.</li>
            <li><strong>Premium home treadmills ($2,000 to $3,999):</strong> $2,195 to $3,495 across 9 models, median $2,499.99.</li>
            <li><strong>Commercial-style treadmills:</strong> from $3,629 (Life Fitness T3 and F3) to $7,829 (<a href="/life-fitness-club-series-plus-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Life Fitness Club Series</a>+); curved non-motorized trainers $1,499.99 to $3,490.</li>
          </ul>
          <p>
            Those are prices on one day, in the middle of the holiday sales, so several brands were
            below their own list prices: BowFlex had $400 off its whole range until 17 December,
            and Horizon, SOLE, WalkingPad and UREVO all showed sale prices under a higher
            compare-at figure. If you want to know what each tier buys rather than what each model
            costs today, our main guide to
            ${A('/how-much-does-a-treadmill-cost/', 'how much does a treadmill cost')}
            explains the tiers, the hidden costs and what used machines go for. This page is the
            row-by-row list behind those numbers.
          </p>`,
    },
    {
      id: 'summary',
      heading: 'Treadmill Prices at a Glance (15 Dec 2026)',
      html: `          <p>
            The table sums up every row on this page. "Models" counts the machines we listed in
            each group; the range and median are worked out only from models that were in stock
            somewhere on the day, using the lowest in-stock price we saw for each model.
           Technogym is the priciest club brand we track: our guide to <a href="/how-much-does-a-technogym-treadmill-cost/" class="text-[#0F62FE] font-medium">how much a Technogym treadmill costs</a> prices all seven US models, from the $5,390 MyRun to the $25,490 Artis Run.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Category</th>
                <th class="${th}">Models listed</th>
                <th class="${th}">Price range</th>
                <th class="${th}">Median</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Walking pads</td><td class="${td}">15</td><td class="${td}">$132.99 – $499.99</td><td class="${td}">$299.99</td></tr>
              <tr><td class="${td}">Office-grade under-desk treadmills</td><td class="${td}">3</td><td class="${td}">$1,199 – $1,699</td><td class="${td}">$1,299</td></tr>
              <tr><td class="${td}">Budget full-size folding (under $1,000)</td><td class="${td}">24</td><td class="${td}">$359.98 – $999.99</td><td class="${td}">$799.50</td></tr>
              <tr><td class="${td}">Mid-range ($1,000 – $1,999)</td><td class="${td}">22</td><td class="${td}">$1,099.99 – $1,999.99</td><td class="${td}">$1,464.49</td></tr>
              <tr><td class="${td}">Premium ($2,000 – $3,999)</td><td class="${td}">9</td><td class="${td}">$2,195 – $3,495</td><td class="${td}">$2,499.99</td></tr>
              <tr><td class="${td}">Commercial-style motorized</td><td class="${td}">6 (4 in stock)</td><td class="${td}">$3,629 – $7,829</td><td class="${td}">$5,162</td></tr>
              <tr><td class="${td}">Curved non-motorized</td><td class="${td}">5</td><td class="${td}">$1,499.99 – $3,490</td><td class="${td}">$2,199.99</td></tr>
              <tr><td class="${td}"><strong>All full-size motorized</strong> (budget to commercial)</td><td class="${td}">61 (59 in stock)</td><td class="${td}">$359.98 – $7,829</td><td class="${td}"><strong>$1,299</strong></td></tr>
              <tr><td class="${td}"><strong>Everything on this page</strong></td><td class="${td}">84 (82 in stock)</td><td class="${td}">$132.99 – $7,829</td><td class="${td}">$1,149.49</td></tr>
            </tbody>
          </table></div>
          <p>
            Two numbers answer most versions of "how much does a new treadmill cost". If you mean a
            proper <a href="/best-treadmills-with-handrails/" class="text-[#0F62FE] font-medium" data-autolink>treadmill with handrails</a> and a console, the middle of the list is $1,299, and
            half the full-size machines we found sold for less than that. If you mean anything you
            can walk on, including walking pads, the middle drops to about $1,150, because the cheap
            end of the market is crowded with pads under $400.
          </p>
          <p>
            The median is more useful than the average here. A handful of machines at $3,500 to
            $7,800 pull an average upward, while the median simply tells you the price in the
            middle of the pile. It also moves less when one brand runs a big sale. The ranges are
            honest about the extremes; the medians are the better guide to what a typical buyer
            pays in each group.
          </p>
          <p>
            A small caution on the commercial row: only four commercial-style machines were in stock
            on the day, so its median of $5,162 is the midpoint between the Life Fitness T3 at
            $3,629 and the Peloton Tread+ Vision at $6,695. Treat it as a rough marker, not a
            market figure. Our guide to
            ${A('/how-much-does-a-commercial-treadmill-cost/', 'commercial treadmill prices')}
            covers gym-grade machines in much more depth.
          </p>`,
    },
    {
      id: 'method',
      heading: 'How This Price List Was Built',
      html: `          <p>
            Every price on this page was read on 15 December 2026 from one of two kinds of source,
            and each row says which:
          </p>
          <ul>
            <li><strong>Amazon US</strong>, through Amazon's product search and item lookups, which
            return the current offer price for each listing. Where Amazon was the only source, the
            row says "(Amazon)".</li>
            <li><strong>The maker's own US store</strong>: SOLE, Horizon, BowFlex, Peloton, Life
            Fitness, XTERRA, Sunny Health &amp; Fitness, UREVO and WalkingPad. These rows show the
            maker's name in brackets, and where the store showed a crossed-out compare-at or list
            price we have noted it as "was" or "list".</li>
          </ul>
          <p>
            NordicTrack's and ProForm's own websites did not load for us, so their rows use Amazon
            prices only. They may be different on the makers' sites or at other retailers on the
            same day.
          </p>
          <p>
            A few rules kept the list consistent. Each model appears once, under the price we would
            point a buyer to first: the lowest in-stock price we saw. Where a second source showed
            a different price, it is in the same cell so you can compare. Models that were sold out
            on their maker's store (the <a href="/sole-tt8-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>SOLE TT8</a> and the Life Fitness Run CX) stay on the list for
            reference but are left out of the ranges and medians. Accessories, replacement parts,
            refurbished units and unbranded listings with no clear model name were skipped. For
            Peloton and Life Fitness, whose stores show "from" prices, we used the starting price
            for the base package or console.
          </p>
          <p>
            We sorted models into categories by what they are and by the price we found. Walking
            pads are compact under-desk machines without a full console, mostly without handrails or
            with a small fold-up bar. Full-size treadmills are sorted by today's lowest price into
            budget (under $1,000), mid-range ($1,000 to $1,999) and premium ($2,000 to $3,999).
            Commercial-style covers machines sold as commercial or light-commercial grade, and the
            curved group is self-powered trainers with no motor. A model on sale can drop a tier: the
            <a href="/bowflex-t16-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>BowFlex T16</a>, listed at $2,299, sits in mid-range at its $1,899 sale price.
          </p>
          <p>
            We did not test these machines. This is a price list, not a ranking, and a model's
            presence here is not a recommendation. For our picks at each budget, see the product
            cards further down and the guides linked from each section.
          </p>`,
    },
    {
      id: 'walking-pads',
      heading: 'Walking Pad Prices: $132.99 to $499.99',
      html: `          <p>
            Walking pads were the cheapest way onto a moving belt on 15 December: 15 models from
            five brands, from $132.99 to $499.99, with a median of $299.99. They are built mainly
            for walking, often under a standing desk. The listings for the WalkingPad Z1R (1 to 5
            mph) and the UREVO Strol 2E Pro (up to 6.2 mph in its running mode) show how far the
            handled models stretch toward a light jog.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">UREVO</td><td class="${td}">Smart Walking Pad</td><td class="${td}">$132.99 (Amazon)</td></tr>
              <tr><td class="${td}">UREVO</td><td class="${td}">SpaceWalk Air</td><td class="${td}">$149.99 (UREVO; was $169.99)</td></tr>
              <tr><td class="${td}">Goplus</td><td class="${td}">2-in-1 Folding Treadmill, 2.25HP under-desk</td><td class="${td}">$199.99 (Amazon)</td></tr>
              <tr><td class="${td}">MERACH</td><td class="${td}">W50 Lite walking pad, 10% incline</td><td class="${td}">$209.99 (Amazon)</td></tr>
              <tr><td class="${td}">UREVO</td><td class="${td}">Strol 2E Pro, 12% incline</td><td class="${td}">$219.99 (Amazon and UREVO)</td></tr>
              <tr><td class="${td}">UREVO</td><td class="${td}">SpaceWalk 5L</td><td class="${td}">$269.99 (UREVO; was $399.99)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">Z1</td><td class="${td}">$299 (WalkingPad); $329 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Wi-Fi Treadpad</td><td class="${td}">$299.99 (Amazon)</td></tr>
              <tr><td class="${td}">MERACH</td><td class="${td}">UltraWalk W60, 12% auto incline</td><td class="${td}">$314.99 (Amazon)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">P1</td><td class="${td}">$349 (WalkingPad; was $399)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">Z1R (with handle bar)</td><td class="${td}">$359 (Amazon); $399 (WalkingPad)</td></tr>
              <tr><td class="${td}">UREVO</td><td class="${td}">CyberPad, 14% auto incline</td><td class="${td}">$379.99 (Amazon and UREVO)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">C2</td><td class="${td}">$379.05 (Amazon); $399 (WalkingPad)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">A1 Pro</td><td class="${td}">$499 (WalkingPad; was $699)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Pacer Auto Incline TreadPad</td><td class="${td}">$499.99 (Sunny)</td></tr>
            </tbody>
          </table></div>
          <p>
            The spread inside this group is mostly about incline, a handle and the fold. Incline
            reaches surprisingly far down: the MERACH W50 Lite's title promises 10% auto incline at
            $209.99, and the UREVO Strol 2E Pro has a 12% manual incline at $219.99. Higher up, the
            MERACH W60 ($314.99) and UREVO CyberPad ($379.99) offer 12% and 14% auto incline, and
            WalkingPad's fold-in-half frames (Z1, Z1R, C2) run $299 to $399. Unbranded pads on
            Amazon started under $100 on the day; we left them out because their listings give no
            clear model name to compare or to get parts for.
          </p>
          <p>
            One more group belongs here because it serves the same desk, at a very different price.
            LifeSpan's under-desk treadmills are built for long daily use beneath a standing desk,
            and they cost three to five times what a consumer pad does:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">LifeSpan</td><td class="${td}">TR1200B Pro under-desk treadmill</td><td class="${td}">$1,199 (Amazon)</td></tr>
              <tr><td class="${td}">LifeSpan</td><td class="${td}">TX6 under-desk treadmill</td><td class="${td}">$1,299 (Amazon)</td></tr>
              <tr><td class="${td}">LifeSpan</td><td class="${td}">TR5000B Pro+ under-desk treadmill</td><td class="${td}">$1,699 (Amazon)</td></tr>
            </tbody>
          </table></div>
          <p>
            The LifeSpan TR1200B Pro listing says it is rated for up to 6 hours of daily use, the
            kind of figure consumer pads rarely publish. If you will walk most of a working day, that
            difference is what the extra money is for. Our guides to
            ${A('/how-much-does-a-walking-pad-cost/', 'walking pad prices')} and
            ${A('/how-much-does-a-treadmill-desk-cost/', 'treadmill desk costs')} go further on
            both groups.
          </p>`,
    },
    {
      id: 'budget-folding',
      heading: 'Budget Folding Treadmill Prices: Under $1,000',
      html: `          <p>
            This is the most crowded part of the market. We listed 24 full-size treadmills under
            $1,000, from $359.98 to $999.99, and the median was $799.50 (the midpoint between the
            NordicTrack T Series 6.5 S at $799 and the Horizon T202 at $799.99 on Amazon).
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">MERACH</td><td class="${td}">T12 folding treadmill</td><td class="${td}">$359.98 (Amazon)</td></tr>
              <tr><td class="${td}">Goplus</td><td class="${td}">4.75HP folding treadmill, 15% auto incline</td><td class="${td}">$399.99 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Foldable 12% Auto Incline Wi-Fi treadmill (1-9 mph)</td><td class="${td}">$539.99 (Amazon)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TRX1400 compact treadmill</td><td class="${td}">$542.99 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">One-Click Folding Wi-Fi treadmill, 18 in. belt</td><td class="${td}">$549.99 (Sunny)</td></tr>
              <tr><td class="${td}">MERACH</td><td class="${td}">15/18% auto incline treadmill, 3.5HP</td><td class="${td}">$552.30 (Amazon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">T Series 5</td><td class="${td}">$599 (Amazon)</td></tr>
              <tr><td class="${td}">ProForm</td><td class="${td}">Carbon TL</td><td class="${td}">$599 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Smart Wi-Fi treadmill, 12% auto incline (10 mph)</td><td class="${td}">$599.99 (Amazon)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR260</td><td class="${td}">$660.30 (Amazon)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">T101 Connect</td><td class="${td}">$768.85 (Amazon); $699 at Horizon but out of stock</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">T Series 6.5 S</td><td class="${td}">$799 (Amazon)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">T202</td><td class="${td}">$799.99 (Amazon); $899 (Horizon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Auto Incline treadmill with Flex Shock (12 mph, 3HP)</td><td class="${td}">$799.99 (Amazon)</td></tr>
              <tr><td class="${td}">ProForm</td><td class="${td}">Carbon TLX</td><td class="${td}">$888.99 (Amazon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">T Series 8</td><td class="${td}">$891.44 (Amazon)</td></tr>
              <tr><td class="${td}">BowFlex</td><td class="${td}">T6</td><td class="${td}">$899 (BowFlex; list $1,299)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F50</td><td class="${td}">$899.99 (SOLE and Amazon)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR65</td><td class="${td}">$932.58 (Amazon)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">7.0 AT</td><td class="${td}">$934.99 (Amazon); $1,099 (Horizon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">T Series 10</td><td class="${td}">$999 (Amazon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Commercial LE</td><td class="${td}">$999.99 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Auto incline/decline treadmill with Flex Shock (12 mph, 4HP)</td><td class="${td}">$999.99 (Amazon)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR75</td><td class="${td}">$999.99 (Amazon); $1,299.99 (XTERRA)</td></tr>
            </tbody>
          </table></div>
          <p>
            The list splits roughly in two. Up to about $600 are mostly online-first brands
            (MERACH, Goplus, Sunny and XTERRA's compact TRX models), plus the entry NordicTrack T
            Series 5 and ProForm Carbon TL at $599 each on Amazon. From $750 to $1,000 are the entry machines from
            the mainstream home brands: Horizon's T101 and T202, NordicTrack's T Series 6.5 S to 10,
            the BowFlex T6, the SOLE F50 and the Horizon 7.0 AT on Amazon.
          </p>
          <p>
            That upper half is where holiday pricing mattered most. The BowFlex T6 was $899 against a
            $1,299 list price, Horizon's T202 was $799.99 on Amazon and $899 on Horizon's own store,
            and the Horizon 7.0 AT, a 20 by 60-inch running machine that Horizon itself listed at
            $1,099, was $934.99 on Amazon. A running-length deck under $1,000 was easy to find on 15
            December; it is not always.
          </p>
          <p>
            Prices this close together make it worth comparing machines on deck size, motor and
            warranty rather than on price. Our picks for specific budgets are in
            ${A('/best-treadmills-under-500/', 'the best treadmills under $500')} and
            ${A('/best-treadmill-under-1000-reviews/', 'the best treadmills under $1,000')}.
          </p>`,
    },
    {
      id: 'mid-range',
      heading: 'Mid-Range Treadmill Prices: $1,000 to $1,999',
      html: `          <p>
            Twenty-two models sold between $1,099.99 and $1,999.99, with a median of $1,464.49
            (between the NordicTrack Commercial 1250 at $1,429 and the Horizon 7.4 AT at $1,499.99).
            This is the band where most of the well-known running treadmills sit: every SOLE from
            the F63 to the F85, Horizon's 7.4 AT and 7.8 AT, the <a href="/bowflex-t9-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>BowFlex T9</a> and T16, and
            NordicTrack's Commercial 1250 and 1750.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">SOLE</td><td class="${td}">F63</td><td class="${td}">$1,099.99 (SOLE; was $1,199.99)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Wi-Fi treadmill with 10 in. touchscreen and 12% auto incline</td><td class="${td}">$1,099.99 (Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Astra Elite auto incline treadmill</td><td class="${td}">$1,199.99 (Sunny)</td></tr>
              <tr><td class="${td}">Echelon</td><td class="${td}">Stride</td><td class="${td}">$1,294.20 (Amazon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">T Series 16</td><td class="${td}">$1,299 (Amazon)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">X218</td><td class="${td}">$1,299 (Amazon and WalkingPad)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">X25+</td><td class="${td}">$1,299 (WalkingPad; was $1,499)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F65</td><td class="${td}">$1,299.99 (Amazon and SOLE)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR75H Hiker</td><td class="${td}">$1,299.99 (Amazon)</td></tr>
              <tr><td class="${td}">BowFlex</td><td class="${td}">T9</td><td class="${td}">$1,399 (BowFlex; list $1,799)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Commercial 1250</td><td class="${td}">$1,429 (Amazon)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">7.4 AT</td><td class="${td}">$1,499.99 (Amazon); $1,799 (Horizon)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F80</td><td class="${td}">$1,499.99 (SOLE; was $1,599.99)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR85</td><td class="${td}">$1,599.99 (XTERRA)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TRX4500</td><td class="${td}">$1,599.99 (Amazon)</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">G5i</td><td class="${td}">$1,699 (WalkingPad; was $1,899)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F83</td><td class="${td}">$1,699.99 (SOLE and Amazon)</td></tr>
              <tr><td class="${td}">BowFlex</td><td class="${td}">T16</td><td class="${td}">$1,899 (BowFlex; list $2,299); $2,150 (Amazon)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Commercial 1750</td><td class="${td}">$1,974.55 (Amazon)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">7.8 AT</td><td class="${td}">$1,999 (Horizon; was $2,699)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F85</td><td class="${td}">$1,999.99 (SOLE and Amazon)</td></tr>
              <tr><td class="${td}">Echelon</td><td class="${td}">Stride 50-RCX</td><td class="${td}">$1,999.99 (Amazon)</td></tr>
            </tbody>
          </table></div>
          <p>
            Inside this band, a few hundred dollars usually buys a wider deck, a bigger motor or a
            screen. SOLE's range is a clean example because the maker publishes every price on one
            page: $1,099.99 for the F63, $1,299.99 for the F65, $1,499.99 for the F80, $1,699.99 for
            the F83 and $1,999.99 for the F85, each about $100 below SOLE's own compare-at price on
            the day.
          </p>
          <p>
            Brands that sell both on their own site and on Amazon did not always agree. The Horizon
            7.4 AT was $1,499.99 on Amazon and $1,799 on Horizon's store, while the BowFlex T16 went
            the other way, $1,899 at BowFlex against $2,150 on Amazon. We cover those gaps in a
            section below. For a closer look at the top of this band, our guide to the
            ${A('/best-treadmills-under-2000/', 'best treadmills under $2,000')} compares the
            strongest machines here.
          </p>`,
    },
    {
      id: 'premium',
      heading: 'Premium Treadmill Prices: $2,000 to $3,999',
      html: `          <p>
            Nine home treadmills sold between $2,195 and $3,495, with a median of $2,499.99. Many
            premium machines are bought for their screens and classes as much as their frames, and
            in that case the price on this list is only the start of what you pay.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Peloton</td><td class="${td}">Tread Flex</td><td class="${td}">From $2,195 (Peloton)</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">TR95H Hiker</td><td class="${td}">$2,199.99 (XTERRA)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Premium Ultimate incline/decline treadmill</td><td class="${td}">$2,199.99 (Sunny)</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Commercial 2450</td><td class="${td}">$2,299 (Amazon)</td></tr>
              <tr><td class="${td}">Echelon</td><td class="${td}">Stride 8S</td><td class="${td}">$2,499.99 (Amazon)</td></tr>
              <tr><td class="${td}">Peloton</td><td class="${td}">Cross Training Tread</td><td class="${td}">$2,635 (Amazon)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">F89</td><td class="${td}">$2,799.99 (SOLE and Amazon)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Commercial Level Ultimate incline/decline treadmill</td><td class="${td}">$2,999.99 (Sunny)</td></tr>
              <tr><td class="${td}">Peloton</td><td class="${td}">Tread Vision</td><td class="${td}">From $3,495 (Peloton)</td></tr>
            </tbody>
          </table></div>
          <p>
            Peloton's store showed the Tread Flex from $2,195 and the Tread Vision from $3,495, with
            holiday offers of up to $700 off Tread Vision packages running to 29 December. Peloton's
            own pages say an All-Access Membership is sold separately and is required to access all
            Peloton content, and the Amazon listing for the Peloton Cross Training Tread gives that
            membership as $49.99 a month. Over three years that is $1,799.64 on top of the machine.
          </p>
          <p>
            The SOLE F89 ($2,799.99) shows the other side of this band: its Amazon listing
            describes a 3.75 HP motor, a 22 by 60-inch deck, -3% to 15% incline and a 24-inch
            touchscreen, so here the price is mostly hardware. For every Peloton package and membership cost, see our guide to
            ${A('/how-much-does-a-peloton-tread-cost/', 'how much a Peloton Tread costs')}.
          </p>`,
    },
    {
      id: 'commercial',
      heading: 'Commercial-Style and Curved Treadmill Prices',
      html: `          <p>
            Commercial-style machines are built for heavier daily use, and the few sold direct to
            home buyers on the stores we checked started at $3,629 on 15 December. Full gym units
            are often sold through dealers, so the list below is only the home-buyer end of this
            market.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">SOLE</td><td class="${td}">TT8</td><td class="${td}">$2,899.99 (SOLE, sold out)</td></tr>
              <tr><td class="${td}">Life Fitness</td><td class="${td}">F3 folding treadmill</td><td class="${td}">From $3,629 (Life Fitness)</td></tr>
              <tr><td class="${td}">Life Fitness</td><td class="${td}">T3</td><td class="${td}">From $3,629 (Life Fitness)</td></tr>
              <tr><td class="${td}">Life Fitness</td><td class="${td}">Run CX</td><td class="${td}">$4,899 (Life Fitness, sold out)</td></tr>
              <tr><td class="${td}">Peloton</td><td class="${td}">Tread+ Vision</td><td class="${td}">From $6,695 (Peloton)</td></tr>
              <tr><td class="${td}">Life Fitness</td><td class="${td}">Club Series+</td><td class="${td}">From $7,829 (Life Fitness)</td></tr>
            </tbody>
          </table></div>
          <p>
            Life Fitness priced its F3 Folding Treadmill and its T3 at the same starting figure,
            $3,629, and its Club Series+ from $7,829. Peloton's slat-belt Tread+ Vision started at
            $6,695, and Peloton's offer terms add a required $299 assembly fee to every Tread+ Vision
            purchase. For console options and the full Life Fitness range, see our
            ${A('/how-much-does-a-life-fitness-treadmill-cost/', 'Life Fitness treadmill cost')} guide.
          </p>
          <p>
            Curved, self-powered treadmills have no motor at all; you drive the slatted belt with
            your own stride. They are cheaper than you might expect from gym prices:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Model</th>
                <th class="${th}">Price on 15 Dec 2026 (source)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Curved Manual Treadmill with Magnetic Resistance</td><td class="${td}">$1,499.99 (Sunny)</td></tr>
              <tr><td class="${td}">RUNOW</td><td class="${td}">Curved Treadmill, 4 resistance levels</td><td class="${td}">$2,099.99 (Amazon)</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">C80 curved manual treadmill</td><td class="${td}">$2,199.99 (SOLE and Amazon; was $2,399.99)</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Smart Curved Manual Treadmill, 8-level magnetic</td><td class="${td}">$2,499.99 (Amazon)</td></tr>
              <tr><td class="${td}">IN10CT</td><td class="${td}">Health Runner curved manual treadmill</td><td class="${td}">$3,490 (Amazon)</td></tr>
            </tbody>
          </table></div>
          <p>
            Five curved models ranged from $1,499.99 to $3,490, with a median of $2,199.99, which
            is the SOLE C80's price. Curved trainers from gym brands, which are often sold through
            dealers, are not on this list. Our
            ${A('/how-much-does-a-curved-treadmill-cost/', 'curved treadmill cost')} guide covers
            them.
          </p>`,
    },
    {
      id: 'by-brand',
      heading: 'Treadmill Prices by Brand',
      html: `          <p>
            The same 84 rows, regrouped by brand. "Lowest" and "highest" are the cheapest and
            dearest in-stock models we listed for that brand on 15 December, so they describe this
            list, not every model the brand has ever sold.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Models listed</th>
                <th class="${th}">Lowest</th>
                <th class="${th}">Highest</th>
                <th class="${th}">Median</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">UREVO</td><td class="${td}">5</td><td class="${td}">$132.99 (Smart Walking Pad)</td><td class="${td}">$379.99 (CyberPad, 14% auto incline)</td><td class="${td}">$219.99</td></tr>
              <tr><td class="${td}">Goplus</td><td class="${td}">2</td><td class="${td}">$199.99 (2-in-1 Folding Treadmill, 2.25HP under-desk)</td><td class="${td}">$399.99 (4.75HP folding treadmill, 15% auto incline)</td><td class="${td}">$299.99</td></tr>
              <tr><td class="${td}">MERACH</td><td class="${td}">4</td><td class="${td}">$209.99 (W50 Lite walking pad, 10% incline)</td><td class="${td}">$552.30 (15/18% auto incline treadmill, 3.5HP)</td><td class="${td}">$337.49</td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">8</td><td class="${td}">$299 (Z1)</td><td class="${td}">$1,699 (G5i)</td><td class="${td}">$439.02</td></tr>
              <tr><td class="${td}">ProForm</td><td class="${td}">2</td><td class="${td}">$599 (Carbon TL)</td><td class="${td}">$888.99 (Carbon TLX)</td><td class="${td}">$744.00</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">5</td><td class="${td}">$768.85 (T101 Connect)</td><td class="${td}">$1,999 (7.8 AT)</td><td class="${td}">$934.99</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">9</td><td class="${td}">$599 (T Series 5)</td><td class="${td}">$2,299 (Commercial 2450)</td><td class="${td}">$999.99</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">13</td><td class="${td}">$299.99 (Wi-Fi Treadpad)</td><td class="${td}">$2,999.99 (Commercial Level Ultimate incline/decline treadmill)</td><td class="${td}">$999.99</td></tr>
              <tr><td class="${td}">XTERRA</td><td class="${td}">8</td><td class="${td}">$542.99 (TRX1400 compact treadmill)</td><td class="${td}">$2,199.99 (TR95H Hiker)</td><td class="${td}">$1,149.99</td></tr>
              <tr><td class="${td}">LifeSpan</td><td class="${td}">3</td><td class="${td}">$1,199 (TR1200B Pro under-desk treadmill)</td><td class="${td}">$1,699 (TR5000B Pro+ under-desk treadmill)</td><td class="${td}">$1,299</td></tr>
              <tr><td class="${td}">BowFlex</td><td class="${td}">3</td><td class="${td}">$899 (T6)</td><td class="${td}">$1,899 (T16)</td><td class="${td}">$1,399</td></tr>
              <tr><td class="${td}">SOLE</td><td class="${td}">9 (8 in stock)</td><td class="${td}">$899.99 (F50)</td><td class="${td}">$2,799.99 (F89)</td><td class="${td}">$1,599.99</td></tr>
              <tr><td class="${td}">Echelon</td><td class="${td}">3</td><td class="${td}">$1,294.20 (Stride)</td><td class="${td}">$2,499.99 (Stride 8S)</td><td class="${td}">$1,999.99</td></tr>
              <tr><td class="${td}">RUNOW</td><td class="${td}">1</td><td class="${td}">$2,099.99 (Curved Treadmill, 4 resistance levels)</td><td class="${td}">–</td><td class="${td}">$2,099.99</td></tr>
              <tr><td class="${td}">Peloton</td><td class="${td}">4</td><td class="${td}">$2,195 (Tread Flex)</td><td class="${td}">$6,695 (Tread+ Vision)</td><td class="${td}">$3,065</td></tr>
              <tr><td class="${td}">IN10CT</td><td class="${td}">1</td><td class="${td}">$3,490 (Health Runner curved manual treadmill)</td><td class="${td}">–</td><td class="${td}">$3,490</td></tr>
              <tr><td class="${td}">Life Fitness</td><td class="${td}">4 (3 in stock)</td><td class="${td}">$3,629 (F3 folding treadmill)</td><td class="${td}">$7,829 (Club Series+)</td><td class="${td}">$3,629</td></tr>
            </tbody>
          </table></div>
          <p>
            Read this table as a map of where each brand sells, not a quality ranking. UREVO,
            Goplus, MERACH and WalkingPad live mostly under $500; ProForm stayed under $900 on
            Amazon; Horizon, NordicTrack, Sunny and XTERRA stretch from under $1,000 into the
            mid-range and beyond; SOLE, BowFlex and
            Echelon sit higher; Peloton and Life Fitness start where most others stop. Sunny Health
            &amp; Fitness had the widest spread of any brand, from a $299.99 walking pad to a
            $2,999.99 commercial-level incline and decline treadmill.
          </p>
          <p>
            For a brand's full line-up, including models not on this page, our brand price guides
            go deeper:
            ${A('/how-much-does-a-sole-treadmill-cost/', 'SOLE treadmill prices')},
            ${A('/how-much-does-a-horizon-treadmill-cost/', 'Horizon treadmill prices')},
            ${A('/how-much-does-a-bowflex-treadmill-cost/', 'BowFlex treadmill prices')},
            ${A('/how-much-does-an-xterra-treadmill-cost/', 'XTERRA treadmill prices')} and
            ${A('/how-much-does-a-lifespan-treadmill-cost/', 'LifeSpan treadmill prices')}.
          </p>`,
    },
    {
      id: 'on-sale',
      heading: 'What Was on Sale This Week, and by How Much',
      html: `          <p>
            Mid-December is a sale period, and several makers showed a current price under a
            higher list or compare-at price. The table shows the biggest gaps we saw on the makers'
            own stores. The "list" figure is the maker's own; we have not checked how often each
            machine actually sells at it.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Maker's list / compare-at</th>
                <th class="${th}">Price on 15 Dec 2026</th>
                <th class="${th}">Off</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Horizon 7.0 AT</td><td class="${td}">$2,100</td><td class="${td}">$1,099 (Horizon)</td><td class="${td}">$1,001 (48%)</td></tr>
              <tr><td class="${td}">Horizon 7.8 AT</td><td class="${td}">$2,699</td><td class="${td}">$1,999 (Horizon)</td><td class="${td}">$700 (26%)</td></tr>
              <tr><td class="${td}">Horizon 7.4 AT</td><td class="${td}">$2,399</td><td class="${td}">$1,799 (Horizon)</td><td class="${td}">$600 (25%)</td></tr>
              <tr><td class="${td}">BowFlex T6</td><td class="${td}">$1,299</td><td class="${td}">$899 (BowFlex)</td><td class="${td}">$400 (31%)</td></tr>
              <tr><td class="${td}">BowFlex T9</td><td class="${td}">$1,799</td><td class="${td}">$1,399 (BowFlex)</td><td class="${td}">$400 (22%)</td></tr>
              <tr><td class="${td}">BowFlex T16</td><td class="${td}">$2,299</td><td class="${td}">$1,899 (BowFlex)</td><td class="${td}">$400 (17%)</td></tr>
              <tr><td class="${td}">Horizon T202</td><td class="${td}">$1,299</td><td class="${td}">$899 (Horizon)</td><td class="${td}">$400 (31%)</td></tr>
              <tr><td class="${td}">WalkingPad A1 Pro</td><td class="${td}">$699</td><td class="${td}">$499 (WalkingPad)</td><td class="${td}">$200 (29%)</td></tr>
              <tr><td class="${td}">SOLE C80</td><td class="${td}">$2,399.99</td><td class="${td}">$2,199.99 (SOLE)</td><td class="${td}">$200 (8%)</td></tr>
              <tr><td class="${td}">UREVO SpaceWalk 5L</td><td class="${td}">$399.99</td><td class="${td}">$269.99 (UREVO)</td><td class="${td}">$130 (33%)</td></tr>
              <tr><td class="${td}">SOLE F63, F65, F80, F83</td><td class="${td}">$100 above sale price</td><td class="${td}">$1,099.99 – $1,699.99 (SOLE)</td><td class="${td}">$100 each</td></tr>
            </tbody>
          </table></div>
          <p>
            BowFlex's banner said its $400 off ended on 17 December, and Peloton's Tread Vision
            offer on 29 December; the others gave no end date. A compare-at price is the maker's
            own reference figure, and some brands show one almost all year, so the dollar amount
            "off" is less useful than the price itself. The fair test is whether today's price is
            lower than what the same machine has cost on other days, which is why this list is
            dated and why we keep sibling guides like
            ${A('/new-year-treadmill-deals/', 'New Year treadmill deals')} with their own dated
            prices.
          </p>`,
    },
    {
      id: 'amazon-vs-maker',
      heading: 'Amazon vs the Maker: Same Treadmill, Different Price',
      html: `          <p>
            For eight models we saw both an Amazon price and a maker's store price on the same day.
            They were different every time, and Amazon was not always cheaper.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Amazon</th>
                <th class="${th}">Maker's store</th>
                <th class="${th}">Cheaper at</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Horizon 7.4 AT</td><td class="${td}">$1,499.99</td><td class="${td}">$1,799</td><td class="${td}">Amazon, by $299.01</td></tr>
              <tr><td class="${td}">XTERRA TR75</td><td class="${td}">$999.99</td><td class="${td}">$1,299.99</td><td class="${td}">Amazon, by $300</td></tr>
              <tr><td class="${td}">Horizon 7.0 AT</td><td class="${td}">$934.99</td><td class="${td}">$1,099</td><td class="${td}">Amazon, by $164.01</td></tr>
              <tr><td class="${td}">Horizon T202</td><td class="${td}">$799.99</td><td class="${td}">$899</td><td class="${td}">Amazon, by $99.01</td></tr>
              <tr><td class="${td}">WalkingPad C2</td><td class="${td}">$379.05</td><td class="${td}">$399</td><td class="${td}">Amazon, by $19.95</td></tr>
              <tr><td class="${td}">BowFlex T16</td><td class="${td}">$2,150</td><td class="${td}">$1,899</td><td class="${td}">BowFlex, by $251</td></tr>
              <tr><td class="${td}">WalkingPad Z1R</td><td class="${td}">$359</td><td class="${td}">$399</td><td class="${td}">Amazon, by $40</td></tr>
              <tr><td class="${td}">WalkingPad Z1</td><td class="${td}">$329</td><td class="${td}">$299</td><td class="${td}">WalkingPad, by $30</td></tr>
            </tbody>
          </table></div>
          <p>
            Several other models (the SOLE F50, F65, F83, F85, <a href="/sole-f89-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F89</a> and C80, the WalkingPad X218,
            and the UREVO Strol 2E Pro and CyberPad) were the same price in both places.
          </p>
          <p>
            Price is only part of the comparison. SOLE's Amazon listings say those machines ship by
            freight with curbside delivery only, and that assembly services sold with them are not
            affiliated with SOLE. Makers' own stores sometimes add their own delivery options,
            satisfaction guarantees or financing, and those can be worth more than a small price
            gap. Before you buy, compare the delivered price of the machine set up in your room, not
            the number on the listing. If you are paying over time, our guide to
            ${A('/treadmill-financing/', 'treadmill financing')} explains what to check.
          </p>`,
    },
    {
      id: 'beyond-the-price',
      heading: 'What the Price on This List Leaves Out',
      html: `          <p>
            A price list compares sticker prices. What you actually spend can be quite a lot more,
            and the extra is not the same for every machine:
          </p>
          <ul>
            <li><strong>Memberships.</strong> Peloton's own pages say an All-Access Membership is
            required to access all Peloton content, and the Amazon listing puts it at $49.99 a
            month. Most of the machines on this list work without a subscription; BowFlex, for
            example, advertised "no subscription required" on its T6, T9 and T16 on 15 December.</li>
            <li><strong>Delivery and assembly.</strong> Curbside freight is common for heavy
            machines. Room-of-choice delivery and assembly cost extra unless the seller includes
            them, and Peloton charges a required $299 assembly fee on the Tread+ Vision.</li>
            <li><strong>Mats, lubricant and wear parts.</strong> Small at first, but they add up
            over years. Horizon's own store, for instance, sold a Lube-N-Walk kit at $19.99 on the
            day. Our ${A('/treadmill-maintenance-cost/', 'treadmill maintenance cost')} guide puts
            numbers on the yearly upkeep.</li>
            <li><strong>Electricity.</strong> A few dollars a month for typical home use, covered
            in the main cost guide.</li>
          </ul>
          <p>
            A cheaper machine that needs a paid subscription for its main features can cost more
            over three years than a dearer one that does not. If you are comparing two rows on this
            list that are a few hundred dollars apart, these costs often decide which is really
            cheaper.
          </p>`,
    },
    {
      id: 'how-to-use',
      heading: 'How to Use This Treadmill Price List',
      html: `          <p>
            A list of 84 prices is only useful if it helps you narrow down. This is the order we
            would use it in:
          </p>
          <ol>
            <li><strong>Pick the type first.</strong> Walking only, at a desk? Start in the walking
            pad table. Walking and jogging in a small room? Budget folding. Running several times a
            week? Mid-range. The type sets your price band more than the brand does.</li>
            <li><strong>Find the median for that type.</strong> If a machine costs far less than
            its group's median, check what it gives up: deck length, motor, capacity or warranty.
            If it costs far more, check what it adds.</li>
            <li><strong>Check two sources.</strong> Eight models on this page had different Amazon
            and maker prices on the same day, with gaps of up to $300.</li>
            <li><strong>Add the extras.</strong> Delivery, assembly, any subscription and a mat,
            for the number you will actually pay.</li>
            <li><strong>Re-check the date.</strong> These prices are from 15 December 2026, in a
            sale week. Prices change, sometimes daily, so confirm the current figure before you
            order.</li>
          </ol>
          <p>
            If you are still working out how much to spend in the first place, rather than which
            model at a given price, start with our
            ${A('/how-much-should-you-spend-on-a-treadmill/', 'treadmill budget guide')}; if the
            new prices here are more than you want to pay, our
            ${A('/how-much-does-a-used-treadmill-cost/', 'used treadmill price')} guide shows what
            second-hand machines go for.
          </p>`,
    },
  ],
  method: 'Prices read from Amazon and the makers’ own US stores on 15 December 2026; picks chosen from listings and maker specifications. Not tested hands-on.',
  products: [
    {
      id: 'urevo-strol-2e-pro',
      name: 'UREVO Strol 2E Pro',
      category: 'Walking Pad · Under $250',
      badge: 'Best Walking Pad Under $250',
      priceRange: 'About $219.99 (Amazon and UREVO, 15 Dec 2026)',
      specs: '12% manual incline · 0.6–4 mph walking mode, 0.4–6.2 mph running mode · safety handle · 44 lb · folds (per the Amazon listing)',
      pros: [
        'Below the $299.99 walking-pad median on this list, with incline and a handle',
        'Two speed modes, up to 6.2 mph in running mode per the listing',
        'At 44 lb, light enough to fold and wheel under a bed or sofa',
        'The same price on Amazon and on UREVO’s own store on the day',
      ],
      cons: [
        'The incline is manual, not motorized',
        'The listing we read does not state a maximum user weight',
        'A pad, not a full treadmill: no long deck or full console',
      ],
      bottomLine: `The cheapest named-brand pad on this list with both incline and a handle; check the weight limit with UREVO before you buy.`,
      description: `UREVO’s Strol 2E Pro sat at $219.99 on both Amazon and UREVO’s store on 15 December 2026, $80 under the median walking pad on this list. The Amazon listing describes a 12% manual incline, a safety handle, a walking mode of 0.6 to 4 mph and a running mode of 0.4 to 6.2 mph, app control and a fold-up frame weighing 44 lb with wheels for moving it. The listing we read does not give a maximum user weight, so confirm that with UREVO if it matters to you.`,
    },
    {
      id: 'walkingpad-z1r',
      name: 'WalkingPad Z1R',
      category: 'Walking Pad · About $359',
      badge: 'Best Fold-in-Half Pad',
      reviewUrl: '/walkingpad-z1-review/',
      priceRange: 'About $359 (Amazon, 15 Dec 2026); $399 at WalkingPad',
      specs: '1–5 mph brushless motor · removable handle bar · 180° fold · deck about 1.69 in. thick · 242 lb capacity (per the Amazon listing)',
      pros: [
        'Folds in half, so it stores in a much smaller space than a flat pad',
        'A handle bar that installs or comes off, per the listing',
        'Remote, app and LED display included',
        '$40 cheaper on Amazon than on WalkingPad’s own store on the day',
      ],
      cons: [
        '242 lb capacity is low for a walking pad',
        'No incline',
        'Top speed of 5 mph limits it to walking and light jogging',
      ],
      bottomLine: `A good pick if storage space matters more than incline; buy it where it is cheaper on the day.`,
      description: `The Z1R is WalkingPad’s fold-in-half pad with a handle. Amazon had it at $359 on 15 December 2026 and WalkingPad’s store at $399, one of the clearest Amazon-versus-maker gaps on this list. The Amazon listing gives a brushless motor with a 1 to 5 mph speed range, a handle bar you can fit or remove, an eight-layer belt, a 180-degree fold, a deck about 1.69 inches thick and a 242 lb user limit. The flat Z1, without the handle, was $299 on WalkingPad’s store. If you want incline, the UREVO CyberPad at $379.99 is the comparison on this list.`,
    },
    {
      id: 'sunny-smart-wifi-12-incline',
      name: 'Sunny Health & Fitness Smart Wi-Fi Treadmill with 12% Auto Incline',
      category: 'Budget Folding · About $600',
      badge: 'Best Auto Incline Around $600',
      priceRange: 'About $599.99 (Amazon, 15 Dec 2026)',
      specs: 'Up to 10 mph · 12 levels of auto incline to 12% · 18 in. wide belt · brushless motor · 300 lb capacity · 12 programs (per the Amazon listing)',
      pros: [
        'Auto incline to 12% at a price $200 under the budget-tier median',
        'A quiet brushless motor and an 18-inch belt, per the listing',
        'Free SunnyFit app with Wi-Fi TV connection, per the listing',
        'A 300 lb capacity',
      ],
      cons: [
        'Top speed of 10 mph, below the 12 mph of most mid-range machines',
        'The listing does not give the deck length',
        'Warranty terms are not on the listing; check them with Sunny',
      ],
      bottomLine: `A sensible budget treadmill for walkers who want motorized incline, if the deck length suits your stride.`,
      description: `Sunny’s Smart Wi-Fi treadmill was $599.99 on Amazon on 15 December 2026, below the $799.50 median for budget folding treadmills on this list. The listing describes speeds up to 10 mph, 12 levels of automatic incline reaching 12%, an 18-inch-wide belt, a brushless motor, a 300 lb capacity, 12 preset programs and Wi-Fi connection to a smart TV for SunnyFit workouts. It does not state the deck length, which is the figure to check if you are tall or plan to jog. For walking with incline at this price, it is one of the clearer listings on the page.`,
    },
    {
      id: 'horizon-t202',
      name: 'Horizon T202',
      category: 'Budget Folding · Under $800',
      badge: 'Best Full-Size Deck Under $800',
      reviewUrl: '/horizon-t202-treadmill/',
      priceRange: 'About $799.99 (Amazon, 15 Dec 2026); $899 at Horizon',
      specs: '20 x 60 in. deck · up to 12 mph · 12% incline · 325 lb capacity · hydraulic fold (Amazon listing and Horizon)',
      pros: [
        'A full 60-inch deck at the budget-tier median price',
        '12 mph top speed and 12% incline, per the listing',
        'EasyDial speed and incline controls and Bluetooth speakers',
        '$99.01 cheaper on Amazon than on Horizon’s own store on the day',
      ],
      cons: [
        'Small 5-inch LCD with LED windows, per Horizon',
        'Incline stops at 12%',
        'Horizon’s store price was higher than Amazon’s on the day',
      ],
      bottomLine: `A 60-inch deck at the budget-tier median price from a mainstream brand; buy it on Amazon if the gap holds.`,
      description: `The T202 sits right at the median of the budget tier: $799.99 on Amazon on 15 December 2026, against $899 on Horizon’s own store and a Horizon compare-at price of $1,299. Both Horizon and the Amazon listing give a 20 by 60-inch running area and a 325 lb maximum user weight, and the listing adds a 12 mph top speed, 12% incline, Bluetooth speakers, EasyDial controls and a one-step hydraulic fold. A 60-inch deck is the length most runners need. Our full review has the details.`,
    },
    {
      id: 'horizon-7-0-at',
      name: 'Horizon 7.0 AT',
      category: 'Budget Folding · Under $1,000',
      badge: 'Best Running Treadmill Under $1,000',
      reviewUrl: '/horizon-7-0-at-treadmill/',
      priceRange: 'About $934.99 (Amazon, 15 Dec 2026); $1,099 at Horizon',
      specs: '20 x 60 in. 3-zone cushioned deck · 0.5–12 mph · QuickDial speed and incline · 7.25 in. LCD · 325 lb max user weight (Amazon listing and Horizon)',
      pros: [
        'A step-up running machine priced under $1,000 on Amazon',
        'QuickDial controls and RapidSync motor for fast interval changes',
        'Works with apps including Peloton, Strava and Zwift, per the listing',
        'Connects to Apple Watch and Samsung Galaxy Watch, per Horizon',
      ],
      cons: [
        'Horizon’s own store was $164.01 dearer on the day',
        'Neither source we read states the maximum incline',
        'An LCD console rather than a touchscreen',
      ],
      bottomLine: `On 15 December the best-value way to a mid-range running treadmill for under $1,000.`,
      description: `Horizon priced the 7.0 AT at $1,099 on its own store on 15 December 2026, against a compare-at price of $2,100, and Amazon had it lower still at $934.99, which puts a mid-range running treadmill into the budget tier on this list. Horizon’s page lists a 20 by 60-inch three-zone cushioned deck, QuickDial speed and incline controls, a RapidSync motor, a 7.25-inch LCD, eight programs and a 325 lb maximum user weight; the Amazon listing gives 0.5 to 12 mph and compatibility with apps including Peloton, Strava and Zwift. See our full review for warranty and incline details.`,
    },
    {
      id: 'sole-f65',
      name: 'SOLE F65',
      category: 'Mid-Range · About $1,300',
      badge: 'Best Mid-Range Value',
      reviewUrl: '/sole-f65-treadmill/',
      priceRange: 'About $1,299.99 (Amazon and SOLE, 15 Dec 2026)',
      specs: '3.25 HP brushless motor · 0.5–12 mph · 0–15% incline · 20 x 60 in. cushioned deck · 350 lb capacity · kick-release fold (SOLE and Amazon listing)',
      pros: [
        'Below the mid-range median, with 15% incline and a 350 lb capacity',
        'SOLE+ app with no subscription, per SOLE',
        'The same price on Amazon and SOLE’s store, so no hunting needed',
        'Bluetooth speakers, fan and USB-C charging',
      ],
      cons: [
        'Amazon delivery is curbside freight only, per the listing',
        'An LED display, not a touchscreen',
        'A 20-inch deck; the 22-inch F83 was $400 more',
      ],
      bottomLine: `A no-subscription running treadmill priced under the middle of its tier, with the same price at both stores.`,
      description: `SOLE listed the 2026 F65 at $1,299.99 on its own store on 15 December 2026, $100 under its compare-at price, and Amazon matched it. That is below the $1,464.49 mid-range median on this list. SOLE’s page describes a brushless 3.25 HP motor, 0.5 to 12 mph, 0 to 15% incline, a 20 by 60-inch cushioned deck, a white LED display with quick-dial rollers, Bluetooth, dual speakers, a fan, USB-C, the SOLE+ app with no subscription, kick-release folding and a 350 lb capacity. The Amazon listing says it ships by freight with curbside service only, so plan how to move it indoors.`,
    },
    {
      id: 'horizon-7-4-at',
      name: 'Horizon 7.4 AT',
      category: 'Mid-Range · About $1,500',
      badge: 'Best 22-Inch Deck Under $1,500',
      reviewUrl: '/horizon-7-4-at-treadmill/',
      priceRange: 'About $1,499.99 (Amazon, 15 Dec 2026); $1,799 at Horizon',
      specs: '3.5 CHP motor · 22 x 60 in. deck · 0.5–12 mph · 0–15% incline · 350 lb capacity · hydraulic fold (per the Amazon listing)',
      pros: [
        'A 22-inch-wide deck at the mid-range median price',
        '3.5 CHP continuous-duty motor and 15% incline, per the listing',
        'No subscription required, per the listing',
        'Amazon was $299.01 below Horizon’s own store on the day',
      ],
      cons: [
        'Horizon’s store price was much higher than Amazon’s on the day',
        'No touchscreen',
        'A big machine: 76 x 37 x 63 in. assembled, per the listing',
      ],
      bottomLine: `The widest deck at the middle of the mid-range on 15 December, if you buy it at the Amazon price.`,
      description: `The 7.4 AT had the largest Amazon-versus-maker gap on this list: $1,499.99 on Amazon on 15 December 2026 against $1,799 on Horizon’s store (compare-at $2,399). The Amazon listing gives a 22 by 60-inch running surface with three-zone cushioning, a 3.5 CHP continuous-duty motor, 0.5 to 12 mph, 0 to 15% incline, a 350 lb maximum user weight, a hydraulic fold and assembled dimensions of 76 by 37 by 63 inches, and says no subscription is required. A 22-inch deck gives more room side to side than a 20-inch one, which matters most for taller runners.`,
    },
    {
      id: 'bowflex-t16',
      name: 'BowFlex T16',
      category: 'Mid-Range · Under $1,900 on Sale',
      badge: 'Best Touchscreen Under $2,000',
      reviewUrl: '/bowflex-t16-treadmill/',
      priceRange: 'About $1,899 (BowFlex, 15 Dec 2026, sale ends 17 Dec); $2,150 on Amazon',
      specs: '16 in. HD touchscreen · 3.5 HP motor · 22 x 60 in. deck · 0.5–12 mph · up to 15% incline · folds (Amazon listing)',
      pros: [
        'A 16-inch touchscreen and a 22-inch deck under $1,900 while the sale lasts',
        'Streams Netflix, Prime Video and Spotify from the console, per the listing',
        'Works with JRNY, Peloton and Zwift apps, per the listing',
        'BowFlex advertised no subscription required',
      ],
      cons: [
        'The $1,899 price is a sale ending 17 December; list is $2,299',
        'Amazon was $251 dearer than BowFlex on the day',
        'BowFlex’s and Amazon’s capacity figures did not clearly agree, so we have left it off',
      ],
      bottomLine: `Worth buying direct from BowFlex this week; at its $2,299 list price it is a premium machine.`,
      description: `BowFlex’s store had the T16 at $1,899 on 15 December 2026, $400 off its $2,299 list price in an offer that ended on 17 December, while Amazon had it at $2,150. The Amazon listing describes a 16-inch HD touchscreen for JRNY workouts and streaming apps, a 3.5 HP motor, 0.5 to 12 mph, up to 15% incline, a 22 by 60-inch deck with cushioning, a folding frame, Bluetooth speakers and dual fans, and a lifetime frame and motor warranty. BowFlex advertised the T16 as needing no subscription. We could not match the maximum user weight cleanly between BowFlex’s page and the listing, so check it before you buy.`,
    },
    {
      id: 'sole-f89',
      name: 'SOLE F89',
      category: 'Premium · About $2,800',
      badge: 'Best Premium Incline and Decline',
      reviewUrl: '/sole-f89-treadmill/',
      priceRange: 'About $2,799.99 (Amazon and SOLE, 15 Dec 2026)',
      specs: '3.75 HP motor · 0.5–12 mph · -3% to 15% incline · 22 x 60 in. deck · 2.75 in. rollers · 375 lb capacity · 24 in. swivel touchscreen · folds (per the Amazon listing)',
      pros: [
        'Decline to -3% as well as incline to 15%, per the listing',
        'SOLE’s largest touchscreen, 24 inches, which swivels and tilts',
        'Heavy-duty figures: 3.75 HP, 2.75-inch rollers, 375 lb capacity',
        'Lifetime frame warranty, per the listing',
      ],
      cons: [
        'Above the $2,499.99 premium-tier median',
        'Amazon delivery is curbside freight only, per the listing',
        'Only $100 under SOLE’s own compare-at price on the day',
      ],
      bottomLine: `The premium pick for runners who want decline and a big screen on a machine that still folds.`,
      description: `The F89 is SOLE’s top folding treadmill and was $2,799.99 on both SOLE’s store and Amazon on 15 December 2026, $100 under SOLE’s compare-at price. The Amazon listing describes a -3% to 15% incline range, a 24-inch swivelling touchscreen with Wi-Fi, Bluetooth and screen mirroring, a 3.75 HP motor driving 0.5 to 12 mph, a cushioned 22 by 60-inch running surface with 2.75-inch rollers, a 375 lb capacity, more than 20 programs, a hydraulic-assisted fold and a lifetime frame warranty. Like SOLE’s other Amazon listings, it ships curbside by freight.`,
    },
  ],
  faqs: [
    {
      q: 'What is the average treadmill cost in 2026?',
      a: `On 15 December 2026, the median price of the 59 in-stock full-size motorized treadmills on our list was $1,299, and the average was higher because a few machines cost $3,500 to $7,800. Including walking pads, the median of all 82 in-stock models was $1,149.49.`,
    },
    {
      q: 'How much does a new treadmill cost?',
      a: `A new full-size treadmill cost $359.98 to $7,829 across our list on 15 December 2026, with half selling for $1,299 or less. Budget folding machines had a median of about $800, mid-range running treadmills about $1,465, and premium connected machines $2,499.99.`,
    },
    {
      q: 'How much does a cheap treadmill cost?',
      a: `The cheapest walking pads we found were $132.99 (UREVO Smart Walking Pad) to about $220, and the cheapest full-size folding treadmill was the MERACH T12 at $359.98 on Amazon. A cheap treadmill from a mainstream home brand, such as the NordicTrack T Series 5 or ProForm Carbon TL, was $599 on Amazon.`,
    },
    {
      q: 'How much are small walking treadmills?',
      a: `The 15 walking pads on our list cost $132.99 to $499.99 on 15 December 2026, with a median of $299.99. Office-grade under-desk treadmills from LifeSpan, built for long daily use, cost far more at $1,199 to $1,699 on Amazon.`,
    },
    {
      q: 'How much do really good treadmills cost?',
      a: `Most well-known home running treadmills sat between $1,099.99 and $1,999.99 on our list, including every SOLE from the F63 to the F85 and Horizon's 7.4 AT and 7.8 AT. Premium connected machines ran $2,195 to $3,495, and commercial-style home machines started at $3,629.`,
    },
    {
      q: 'Is a treadmill cheaper on Amazon or from the maker?',
      a: `It depends on the model. Of eight treadmills we priced in both places on 15 December 2026, six were cheaper on Amazon (the Horizon 7.4 AT by $299.01) and two were cheaper on the maker's store (the BowFlex T16 by $251). Compare delivery and assembly terms as well as the price.`,
    },
    {
      q: 'How often do treadmill prices change?',
      a: `Often, especially around holiday sales. On 15 December 2026, BowFlex had $400 off its treadmills until 17 December and Peloton had Tread Vision offers until 29 December. Treat every price on this list as true on the date shown and confirm it before you buy.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Reading a Treadmill Price List',
  mistakesIntro: `A long list of prices makes it easy to compare the wrong things. These are the four mistakes that cost buyers most.`,
  mistakes: [
    {
      title: 'Treating the "was" price as the real saving',
      body: `A compare-at price is the maker's own reference, and some brands show one most of the year. Judge a deal by the price itself against other days and other sellers, not by the size of the discount banner.`,
    },
    {
      title: 'Comparing a walking pad with a treadmill',
      body: `A $300 pad and an $800 folding treadmill are different machines, not a cheap and a dear version of the same one. Compare prices within one type, using that type's median as your guide.`,
    },
    {
      title: 'Checking only one store',
      body: `On 15 December the same model differed by up to $300 between Amazon and the maker's own store, in both directions. Two minutes of checking a second source is often the cheapest saving available.`,
    },
    {
      title: 'Forgetting what comes after checkout',
      body: `A machine that needs a $49.99-a-month membership, room-of-choice delivery or a paid assembly can overtake a dearer one within a year or two. Add those costs before you compare two rows.`,
    },
  ],
  relatedHeading: 'Related Price Guides',
  related: [
    {
      kicker: 'Price',
      title: 'How Much Does a Treadmill Cost?',
      blurb: 'What each price tier buys, and the costs after checkout.',
      url: '/how-much-does-a-treadmill-cost/',
    },
    {
      kicker: 'Price',
      title: 'How Much Does a Walking Pad Cost?',
      blurb: 'Walking pad prices by brand and feature.',
      url: '/how-much-does-a-walking-pad-cost/',
    },
    {
      kicker: 'Framework',
      title: 'How Much Should You Spend on a Treadmill?',
      blurb: 'Set your own budget from how you will use it.',
      url: '/how-much-should-you-spend-on-a-treadmill/',
    },
    {
      kicker: 'Price',
      title: 'How Much Does a Used Treadmill Cost?',
      blurb: 'Dated used and refurbished prices against new.',
      url: '/how-much-does-a-used-treadmill-cost/',
    },
    {
      kicker: 'Price',
      title: 'How Much Does a Commercial Treadmill Cost?',
      blurb: 'Gym-grade machines and what they cost.',
      url: '/how-much-does-a-commercial-treadmill-cost/',
    },
    {
      kicker: 'Deals',
      title: 'New Year Treadmill Deals',
      blurb: 'The prices January sales must beat.',
      url: '/new-year-treadmill-deals/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">On 15 December 2026, 84 treadmills cost $132.99 to $7,829.</strong>
            The median walking pad was $299.99, the median budget folding treadmill about $800, the
            median mid-range running treadmill about $1,465 and the median premium machine $2,499.99.
            Across all full-size motorized treadmills, the middle price was $1,299.`,
    `Use the median for your type as a yardstick, check at least two stores, and add delivery,
            assembly and any subscription before you compare. For what each tier actually buys, read
            our guide to
            <a href="/how-much-does-a-treadmill-cost/" class="text-[#5AA9FF] font-bold no-underline">how much a treadmill costs</a>.`,
  ],
};
