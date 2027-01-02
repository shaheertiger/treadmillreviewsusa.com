const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';
const A = (href, text) => `<a href="${href}" class="${a}">${text}</a>`;
const row = (cells) => `<tr>${cells.map((c) => `<td class="${td}">${c}</td>`).join('')}</tr>`;
const head = (cells) => `<tr>${cells.map((c) => `<th class="${th}">${c}</th>`).join('')}</tr>`;
const table = (min, cols, rows) => `<div class="not-prose overflow-x-auto my-8"><table class="min-w-[${min}px] w-full text-sm border-collapse">
            <thead>
              ${head(cols)}
            </thead>
            <tbody>
              ${rows.map(row).join('\n              ')}
            </tbody>
          </table></div>`;

export default {
  slug: 'how-much-does-a-walkingpad-cost',
  title: 'How Much Does a WalkingPad Cost? (2026): Z1, C2 and Every Model',
  description:
    'A WalkingPad costs $129 to $1,699 on WalkingPad.com on 28 Dec 2026. The Z1 is $299 and the C2 $399, the same as on Amazon; the A1 Pro is $499.',
  crumbLabel: 'How Much Does a WalkingPad Cost?',
  breadcrumb: { name: 'By Price', url: '/price/' },
  kicker: 'Price Guide',
  updated: 'December 2026',
  updatedLong: 'December 29, 2026',
  published: '2026-12-28',
  modified: '2026-12-29',
  h1: ['How Much Does a', 'WalkingPad Cost?'],
  standfirst:
    'On 28 December 2026 a WalkingPad cost $129 to $1,699 on WalkingPad’s own US store, and $299 to $1,299 on Amazon. The two best-known models were the same price in both places: the WalkingPad Z1 at $299 and the WalkingPad C2 at $399. The 300 lb A1 Pro was $499, the R3 Hybrid+ $799 and the X-series running treadmills $799 to $1,299. Here is every current model, the “compare at” price beside it, what Amazon charged the same day, how that compares with Cyber Monday, and what shipping, returns, warranty and spare parts add.',
  ctas: [
    { label: 'Prices by Model', href: '#price-table' },
    { label: 'Z1 and C2 Price', href: '#z1-c2-price' },
    { label: 'Extras and Policies', href: '#extras' },
  ],
  tags: [
    'how much does a walkingpad cost',
    'walkingpad price',
    'walkingpad z1 price',
    'walkingpad c2 price',
    'walkingpad a1 pro price',
    'walkingpad r3 hybrid+ price',
    'walkingpad x21 price',
    'kingsmith walkingpad price',
  ],
  stickyCta: { text: 'See WalkingPad Prices by Model', link: '#price-table' },
  lead: `WalkingPad, the fold-in-half walking pad made by KingSmith, sells in two main places in the US: its own store at
          WalkingPad.com and Amazon. For most of the autumn the two charged different prices, and on Cyber Monday Amazon
          was cheaper on every model we could match. That has changed. On 28 December 2026 we read every walking pad and
          treadmill in WalkingPad’s US store catalogue and looked up each model on Amazon through its product API the same
          day; on ten of the twelve models sold in both places (counting the sold-out P1 at its $349 pink price) the price was identical to the dollar. This page lists them
          all, sets them against the prices this site recorded on 28 October, 30 November and 26 December, and adds the
          costs that do not show on the price tag: shipping, return labels, extended warranties, remotes and mats. Every
          price is dated 28 December 2026 unless another date is given, and every specification comes from the Amazon
          listing or WalkingPad’s own product page. We have not tested a WalkingPad hands-on.`,
  products: [
    {
      id: 'walkingpad-z1',
      name: 'WalkingPad Z1',
      category: 'The Cheapest Fold-in-Half WalkingPad on Amazon',
      badge: 'Lowest-Priced Classic WalkingPad',
      reviewUrl: '/walkingpad-z1-review/',
      priceRange: 'About $299 (Amazon, 28 Dec 2026)',
      specs: 'Folds in half · 1–4 mph · 242 lb max user · 47.6 in. belt length · 4.1 in. high · about 50 lb · brushless motor (per the Amazon listing)',
      pros: [
        '$299 on Amazon and on WalkingPad.com on 28 December 2026, in grey or white',
        'The longest belt of the flat under-desk WalkingPads at 47.6 inches, per the listing',
        'Folds in half and is 4.1 inches high, so it slides under a bed or sofa',
        'On WalkingPad’s HSA/FSA eligible list, through Truemed',
      ],
      cons: [
        'About $34 more than the $265.04 it cost on Amazon on Cyber Monday',
        '242 lb limit and a 4 mph top speed: walking only',
        'No motor rating on the listing',
        'One-year warranty',
      ],
      bottomLine:
        'The WalkingPad to buy if you want the fold-in-half design for the least money and weigh well under 242 lb, but it was cheaper in late November.',
      description:
        'The Z1 is the entry WalkingPad and the model our full Z1 review covers in detail. On 28 December 2026 it was $299.00 on Amazon and $299 on WalkingPad’s store against a $329 “compare at” price, in both the grey and the white version. The Amazon listing gives a fold-in-half deck that halves the footprint, a 4.1-inch height, a weight of about 50 lb (WalkingPad’s FAQ says 51 lb), a 242 lb maximum user, a 47.6-inch belt length, 1 to 4 mph and a brushless motor. WalkingPad’s product page adds an LED display and a noise claim of under 65 dB. Its remote is a $20 spare on WalkingPad’s store.',
    },
    {
      id: 'walkingpad-c2',
      name: 'WalkingPad C2',
      category: 'The Colourful, Compact WalkingPad',
      badge: 'Most Compact When Folded',
      reviewUrl: '/walkingpad-c2-review/',
      priceRange: 'About $399 (Amazon, 28 Dec 2026)',
      specs: 'Folds in half · 5.4 in. folded height · 1–4 mph · 220 lb max user · 2.0 HP · 55 lb · remote and app · no assembly (per the Amazon listing)',
      pros: [
        '$399 on Amazon (two listings) and on WalkingPad.com in all five colours',
        'Folds to 5.4 inches high, per the listing, with two wheels for moving',
        'One of the few WalkingPad listings that gives a motor figure (2.0 HP)',
        'No assembly: unfold, plug in, walk',
      ],
      cons: [
        '$100 more than the Z1, which has a higher weight limit',
        '220 lb limit, the lowest of the current flat pads',
        'About $36 more than its $362.57 Cyber Monday price on Amazon',
        'A prepaid return label from WalkingPad costs $100 or more, per its policy',
      ],
      bottomLine:
        'Pay the extra $100 over the Z1 only if you want one of the five colours or the C2’s rounded design; for function alone the Z1 is the better buy.',
      description:
        'The C2 is the rounded, colourful WalkingPad most people picture. On 28 December 2026 it was $399.00 on two Amazon listings and $399 on WalkingPad’s store against a $599 “compare at” price, in white, black, blue, red and yellow. The store also sells a “C2 Mini” at $399 against $499 with nearly identical wording. The Amazon listing gives a 180-degree fold to a 5.4-inch folded height (WalkingPad’s own page says 5.3 inches), a 2.0 HP motor, a 220 lb maximum user, a 55 lb weight with two wheels, 1 to 4 mph by remote or app and no assembly. Our C2 review tracks its price on every date we checked.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A WalkingPad cost $129 to $1,699 on WalkingPad.com on 28 December 2026, and most buyers will pay $299 to
            $499 for a walking pad: the Z1 at $299, the C2 at $399 or the A1 Pro at $499.</strong> Amazon charged exactly the
            same for all three that day. For the brand, its full lineup and which model suits whom, see our
            <a href="/kingsmith-walkingpad/" class="text-[#0F62FE] font-medium">KingSmith WalkingPad</a> guide.
          </p>
          <ul>
            <li><strong>Cheapest WalkingPad-branded pads (store only):</strong> the W1 Plus Stride Station at $129, the
            Massage Step with a 5% manual incline at $229 and the H1 2-in-1 at $299.</li>
            <li><strong>Classic fold-in-half pads:</strong> Z1 $299, P1 $349 (sold out on the store, $349 on Amazon), C2
            and C2 Mini $399, A1 Pro $499, Z3 Just Walk $599 ($559 on Amazon).</li>
            <li><strong>Pads with a handle or rails for jogging:</strong> Z1R $399 ($349 on Amazon), R2 $599, MX3 $599,
            Z3 Hybrid+ $699, R3 Hybrid+ $799, Z3 Hybrid $799.</li>
            <li><strong>Running treadmills (X series and others):</strong> X21 $799, Elite Pro $799, X214 and X25 $899,
            MX10 $899, X218 and X25+ $1,299; the G5i <a href="/best-incline-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>incline treadmill</a> is $1,699.</li>
            <li><strong>Against Cyber Monday:</strong> Amazon prices were $20 to $180 higher than on 30 November 2026, so
            the holiday “sale” is not the low point of the year for most models.</li>
          </ul>
          <p>
            Free shipping over $100, a 30-day return window, 30-day price protection and a one-year limited warranty apply
            when you buy direct. For what walking pads from every brand cost, see our guide to
            ${A('/how-much-does-a-walking-pad-cost/', 'how much a walking pad costs')}.
          </p>`,
    },
    {
      id: 'price-table',
      heading: 'WalkingPad Prices by Model: WalkingPad.com vs Amazon',
      navLabel: 'Prices by Model',
      html: `          <p>
            The first table covers the walking pads: machines built mainly for walking, many of them for use under a
            standing desk. Store prices are the sale price on WalkingPad.com on 28 December 2026 with the struck-through
            “compare at” price in brackets, before tax and before any code. Amazon prices are what Amazon’s product API
            returned the same day for the WalkingPad-branded listing. Key specifications come from the Amazon listing where
            there is one, otherwise from WalkingPad’s product page.
           On 28 December 2026 the Z1 was $299 and the C2 $399 on both Amazon and WalkingPad's own store; our guide to <a href="/how-much-does-a-walkingpad-cost/" class="text-[#0F62FE] font-medium">how much a WalkingPad costs</a> lists every model's price against <a href="/cyber-monday-treadmill-deals/" class="text-[#0F62FE] font-medium" data-autolink>Cyber Monday</a>, plus shipping, return-label and warranty costs. When to buy a pad: our <a href="/best-time-to-buy-a-walking-pad/" class="text-[#0F62FE] font-medium">best time to buy a walking pad</a> guide shows that 10 of 11 pads we re-priced on 29 Dec 2026 cost 5.9% to 42.9% more than in Black Friday week. Only three WalkingPads tilt at all (the G5i, the Massage Step and the W1 Plus), and our guide to <a href="/does-walkingpad-have-incline/" class="text-[#0F62FE] font-medium">whether WalkingPad has an incline option</a> checks every model, manual or powered, with 2 Jan 2027 prices.</p>
          ${table(760, ['Model', 'WalkingPad.com (compare at)', 'Amazon', 'Key specs', 'Our page'], [
            ['W1 Plus Stride Station', '$129 ($199)', 'Not found', '0.6–4 mph, manual incline, 265 lb, 38 lb', '—'],
            ['Massage Step (5% incline)', '$229 ($399)', 'Not found', '0.6–4 mph, 5% manual incline, flips over to a foot massager, 265 lb', '—'],
            ['H1 2-in-1', '$299 ($499)', 'Not found', '0.6–5 mph, fold-down handrail, 15.4 x 39.4 in. walking area, 243 lb', '—'],
            ['Z1 (grey or white)', '$299 ($329)', '$299.00', '1–4 mph, 242 lb, 47.6 in. belt, 4.1 in. high', A('/walkingpad-z1-review/', 'Z1 review')],
            ['P1', '$349 pink, $399 silver ($399); both sold out', '$349.00', '1–3.75 mph, 16.5 in. wide belt, display on the remote', '—'],
            ['Z1R', '$399 ($499)', '$349.00', '1–5 mph, removable handle, 242 lb', '—'],
            ['C2', '$399 ($599)', '$399.00 (two listings)', '1–4 mph, 220 lb, 2.0 HP, 5.4 in. folded', A('/walkingpad-c2-review/', 'C2 review')],
            ['C2 Mini', '$399 ($499)', 'Not found', 'Same description as the C2 on WalkingPad’s store', '—'],
            ['WalkingCase', '$479 ($799); green only in stock', 'Not found', 'Suitcase handle and casters, 20 kg, FootSense, remote and app', '—'],
            ['A1 Pro (300 lb)', '$499 ($699)', '$499.00', '1–3.75 mph (Amazon), 300 lb, 47 in. belt', A('/walkingpad-a1-pro-review/', 'A1 Pro review')],
            ['R3 (330 lb / 265 lb)', '$599 / $549 ($849 / $799); both sold out', 'Listing found, no price returned', 'Up to 4 mph, 330 lb version: 47.2 x 17.3 in. belt', '—'],
            ['Z3 Just Walk', '$599 ($699)', '$559.00', '1–4 mph, 47.2 x 15.7 in., 1 HP brushless (store), tilted display', '—'],
          ])}
          <p>
            The second table covers the hybrids, whose handle or rails lift to unlock jogging speeds, and the running
            treadmills. These cost more, weigh more and mostly store upright rather than sliding under furniture.
          </p>
          ${table(760, ['Model', 'WalkingPad.com (compare at)', 'Amazon', 'Key specs', 'Type'], [
            ['R2', '$599 ($799)', '$599.00', '3.7 mph handrail down, 7.5 mph handrail up; folds and stands upright', 'Hybrid'],
            ['MX3', '$599 ($999); silver only in stock', 'Not found', '1–7.5 mph, 47.2 x 17.3 in., side handrails; WalkingPad calls it an upgraded R3 Hybrid+', 'Hybrid'],
            ['Z3 Hybrid+', '$699 ($899)', 'Not found on 28 Dec', 'Adjustable upright handle, tilted display', 'Hybrid'],
            ['R3 Hybrid+', '$799 ($999)', '$799.00', '4 mph rails down, 7.5 mph rails up, 265 lb, dual side rails', 'Hybrid'],
            ['Z3 Hybrid', '$799 ($849)', 'Not found on 28 Dec', 'Walk and jog modes, phone holder, tilted display', 'Hybrid'],
            ['Denise Austin / Denise Austin 2.0', '$399 ($899) / $429 ($999)', 'Not found on 28 Dec', 'Half-fold with side handrails; 2.0 goes to 7.5 mph', 'Compact treadmill'],
            ['X21', '$799 ($999)', '$799.00', 'Up to 7.5 mph, 18.1 x 47.6 in. belt, 3.78 in. deck, vertical fold', 'Running'],
            ['Elite Pro', '$799 ($1,499)', 'Not found', '11.5 mph, 55.1 x 20 in., 300 lb, 1.75 HP brushless (store)', 'Running'],
            ['X214', '$899 ($1,199)', '$899.00', '8.5 mph, side handrails, 47 x 18 in., 1.25 HP (store)', 'Running'],
            ['X25', '$899 ($1,399); grey only in stock', '$899.00', '10 mph, 300 lb, 19.7 in. wide belt', 'Running'],
            ['MX10', '$899 (no compare-at)', 'Not found', '1–6.5 mph, built-in laptop tray, 3 HP (store), 265 lb (store FAQ)', 'Walking treadmill'],
            ['X218', '$1,299 ($1,799)', '$1,299.00', '11.5 mph, 55.1 x 20 in., 300 lb, side handrails', 'Running'],
            ['X25+', '$1,299 ($1,499)', 'Not found', '1–10 mph, 300 lb, 1.5 HP brushless, side handrails (store)', 'Running'],
            ['G5i', '$1,699 ($1,899)', 'Not found', '18% incline in 25 levels, 1–10 mph, 4.5 HP, 300 lb (store)', 'Incline running'],
          ])}
          <p>
            Three Amazon listings returned no price on 28 December: the 330 lb R3, the G1 (a fold-in-half treadmill with a
            handlebar that is not on WalkingPad’s store) and the 330 lb MX8. A listing with no price usually means it was out
            of stock or had no seller that day, so treat those three as unavailable until a price shows. Where WalkingPad’s
            pages and the Amazon listing disagree on a figure we give the listing’s and name the conflict, as with the A1 Pro:
            its Amazon listing says 1 to 3.75 mph while WalkingPad’s FAQ says it starts at 0.5 mph.
          </p>`,
    },
    {
      id: 'z1-c2-price',
      heading: 'WalkingPad Z1 and C2 Price: What You Pay and What Changed',
      navLabel: 'Z1 and C2 Price',
      products: true,
      html: `          <p>
            <strong>The WalkingPad Z1 cost $299 and the WalkingPad C2 $399 on 28 December 2026, on Amazon and on
            WalkingPad.com alike.</strong> These are the two models people search for by name, and the two our records cover
            best, so their price history is the clearest guide to how WalkingPad prices move.
          </p>
          <p>
            The Z1 has spent most of the autumn at $299. Our ${A('/walkingpad-z1-review/', 'WalkingPad Z1 review')}
            recorded $299 on WalkingPad’s store on 28 October; it dropped to $265.04 on Amazon over Black Friday and Cyber
            Monday, while WalkingPad’s store had the white version at $279. By 26 December both sellers were back at $299, and
            that held on 28 December. The $329 “compare at” price on WalkingPad’s store is the only figure we have never seen
            anyone charge.
          </p>
          <p>
            The C2 tells the same story with bigger numbers. It was $429 on WalkingPad’s store on 15 and 28 October, $362.57
            on Amazon and $379 on WalkingPad’s store over the Thanksgiving weekend, and $399 in both places on 26 and 28
            December. Its $599 “compare at” price makes the store page say “Save $200”, but against what it actually sold for
            in October the real cut is $30, and it costs $36.43 more than on Cyber Monday. The full list of dates is in our
            ${A('/walkingpad-c2-review/', 'WalkingPad C2 review')}.
          </p>
          <p>
            Which of the two is better value? On the figures, the Z1: it costs $100 less, has a higher weight limit (242 lb
            against 220 lb) and a longer stated belt. The C2’s case is its colours, its rounded shape and a stated 2.0 HP
            motor, which the Z1’s listing does not rate at all. If you weigh more than about 220 lb, the A1 Pro at $499 is
            the WalkingPad rated to 300 lb; our ${A('/walkingpad-a1-pro-review/', 'A1 Pro review')} covers its two versions.
          </p>`,
    },
    {
      id: 'price-history',
      heading: 'Are WalkingPads Cheaper Than on Cyber Monday?',
      navLabel: 'Price vs Cyber Monday',
      html: `          <p>
            <strong>No. On 28 December 2026 every WalkingPad we could match on Amazon cost more than on Cyber Monday, by
            between $20 (Z1R) and $180 (Z3).</strong> The table sets the Amazon price this site recorded on 30 November
            2026 against the Amazon price on 28 December, with WalkingPad’s store price on both dates.
          </p>
          ${table(700, ['Model', 'Amazon, 30 Nov', 'Amazon, 28 Dec', 'Change', 'WalkingPad.com, 30 Nov', 'WalkingPad.com, 28 Dec'], [
            ['Z1', '$265.04', '$299.00', '+$33.96', '$299 grey, $279 white', '$299 both'],
            ['P1', '$312.55', '$349.00', '+$36.45', '$349', '$349–$399, sold out'],
            ['Z1R', '$329.00', '$349.00', '+$20.00', '$359', '$399'],
            ['C2', '$362.57', '$399.00', '+$36.43', '$379', '$399'],
            ['Z3 (Just Walk)', '$379.00', '$559.00', '+$180.00', '$599', '$599'],
            ['A1 Pro (300 lb)', '$402.94', '$499.00', '+$96.06', '$449', '$499'],
            ['R2', '$509.00', '$599.00', '+$90.00', '$529', '$599'],
            ['R3 Hybrid+', '$721.65', '$799.00', '+$77.35', '$759', '$799'],
            ['X21', '$664.05', '$799.00', '+$134.95', '$699', '$799'],
            ['X214', '$764.00', '$899.00', '+$135.00', '$799', '$899'],
            ['X25', '$799.00', '$899.00', '+$100.00', '$899', '$899'],
            ['X218', '$1,234.00', '$1,299.00', '+$65.00', '$1,299', '$1,299'],
          ])}
          <p>
            Two patterns stand out. First, Amazon’s Cyber Monday discount has gone, and Amazon now sits at WalkingPad’s own
            store price on ten of these twelve models; the Z1R ($50 less) and the Z3 ($40 less) are the only ones still
            cheaper on Amazon. Second, WalkingPad’s store has also moved up on its best sellers: the A1 Pro by $50, the X21,
            X214 and R2 by $70 to $100, the C2 by $20. The models it did not raise (Z1, Z3, X25, X218) were already at the
            same price on Cyber Monday.
          </p>
          <p>
            There is one exception worth knowing. The Elite Pro, WalkingPad’s 11.5 mph flagship sold only on its own store,
            fell from $899 on 30 November to $799 on 28 December, and its stated running area (55.1 by 20 inches), top speed
            and 300 lb rating match the X218, which costs $1,299. The G5i incline treadmill went the other way, from $1,599 to
            $1,699. Our ${A('/new-year-walking-pad-deals/', 'New Year walking pad deals')} page recorded the Z1 at $299, the C2
            at $399 and the R3 Hybrid+ at $799 on 26 December, so the post-Christmas prices have held for at least two days;
            if January sales repeat the November pattern, the Z1 near $265 and the C2 near $363 are the prices to wait for.
          </p>`,
    },
    {
      id: 'compare-at',
      heading: 'The “Holiday Fitness Sale” and the Compare-At Prices',
      navLabel: 'Is the Sale Real?',
      html: `          <p>
            WalkingPad’s home page on 28 December 2026 carried a “Holiday Fitness Sale” banner, “Unfold Your New Year. Up to
            $500 off”, and almost every product card showed a “Save” figure: $30 on the Z1, $200 on the C2, A1 Pro, R2 and
            R3 Hybrid+, $500 on the X25 and X218, and $700 on the Elite Pro. The arithmetic on the Denise Austin 2.0 ($429
            against $999) gives $570, more than the banner’s own “up to” figure.
          </p>
          <p>
            None of these figures is a saving against a price we have seen anyone pay. The useful test is our own dated
            records, and they show that most WalkingPads are being sold now at or above what they cost a month ago:
          </p>
          ${table(620, ['Model', '“Save” shown on 28 Dec', 'Real change vs our earlier record', 'Earlier record'], [
            ['Z1', '$30', '$0 at WalkingPad; +$34 on Amazon', '$299 at WalkingPad (28 Oct); $265.04 Amazon (30 Nov)'],
            ['C2', '$200', '−$30 at WalkingPad; +$36 on Amazon', '$429 at WalkingPad (28 Oct); $362.57 Amazon (30 Nov)'],
            ['A1 Pro', '$200', '+$50 at WalkingPad', '$449 at WalkingPad (27 and 30 Nov)'],
            ['R3 Hybrid+', '$200', '$0 at WalkingPad', '$799 at WalkingPad (13 and 28 Oct)'],
            ['Elite Pro', '$700', '−$100 at WalkingPad', '$899 at WalkingPad (30 Nov)'],
          ])}
          <p>
            A pop-up on the store also offered “EXTRA 10% OFF on eligible orders of $200 or more” in exchange for an email
            address. WalkingPad’s FAQ says discounts on WalkingPad.com “cannot be used simultaneously”, so do not count on a
            code stacking with a sale price; check the order summary before you pay. The FAQ also says price matching against
            Amazon, Costco or <a href="/dicks-sporting-goods-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>DICK’S</a> “may be available” if the request meets its current policy and the other price is for the
            same model, configuration and sales channel, and that matching against an expired promotion is not guaranteed.
          </p>
          <p>
            The practical reading: on 28 December the real price of a WalkingPad is the sale price, the compare-at price is
            decoration, and the only models with a genuine cut against our records are the C2 (at WalkingPad, against
            October) and the Elite Pro.
          </p>`,
    },
    {
      id: 'extras',
      heading: 'Shipping, Returns, Warranty and Price Protection',
      navLabel: 'Extras and Policies',
      html: `          <p>
            With Amazon and WalkingPad.com at the same price on most models, the terms decide where to buy. These are the
            terms WalkingPad’s own policy and product pages gave on 28 December 2026 for orders placed on WalkingPad.com. For
            Amazon orders, WalkingPad’s return policy says to contact the original seller, so read the return terms on the
            Amazon listing before you buy.
          </p>
          ${table(640, ['What', 'WalkingPad.com terms (28 Dec 2026)'], [
            ['Shipping cost', 'Free on orders over $100; $30 under $100. FedEx or UPS'],
            ['Where it ships', 'Contiguous US only; no Hawaii, Alaska, P.O. boxes or APO/FPO/DPO'],
            ['Delivery time', 'Shipping policy: up to 48 business hours to process, then 3–5 days. The Z1 product page says 5–10 business days shipping'],
            ['Delivery to a room or upstairs', 'Not guaranteed; White Glove is not a standard option, per the FAQ'],
            ['Returns', '30 days from delivery, authorised by customer service first, with all parts and any free gift'],
            ['Return shipping', 'You pay for a change of mind; WalkingPad pays for damaged, defective or wrong items'],
            ['Prepaid return label (deducted from refund)', 'From $100 for the C1, P1, C2 and A1 Pro; from $120 for the X21, R1 Pro and R2; from $500 for the G5i'],
            ['Warranty', 'One-year limited warranty on WalkingPad.com purchases'],
            ['Price protection', '30 days: a refund of the difference if the same item is cheaper on WalkingPad’s official site, same version and country'],
          ])}
          <p>
            The return label is the cost most buyers miss. A change-of-mind return of a $399 C2 through WalkingPad’s prepaid
            label would cost at least $100, a quarter of the price, and the policy says a used or incomplete pad may get a
            partial refund. If you are unsure whether a pad will fit under your desk or suit your stride, that is the strongest
            argument for trying one first: WalkingPad’s “Where to try” page points to selected DICK’S Sporting Goods stores
            where you can try WalkingPad models before buying, and links to models such as the C2, R2, X21, X25 and Denise
            Austin on DICKS.com.
          </p>
          <p>
            The 30-day price protection is the reason buying direct now can make sense. It applies only to WalkingPad’s own
            site, not to Amazon, but if WalkingPad’s price falls in January you can claim the difference with your order
            number. Note the wording on the product page: it protects “the same version in the same country”, so a lower
            price on a C2 Mini or a bundle will not count for a C2.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Optional protection at checkout</h3>
          <p>
            WalkingPad’s store sells two add-ons. <strong>Worry-Free Purchase</strong>, run by Seel, is shipping protection
            priced from $0.98 to $249.99 depending on the order; WalkingPad’s page says it may cover a lost, damaged or late
            parcel (in the US, not delivered within 10 days of fulfilment), and its FAQ stresses that it is separate from the
            product warranty. <strong>Product Warranty Powered by SureBright</strong> is an extended warranty listed in 2, 3
            and 4 year terms, from $44.99 to $449.99 depending on the product. We could not see which tier applies to which
            machine without starting a checkout, so check the figure in your cart.
          </p>`,
    },
    {
      id: 'parts',
      heading: 'What WalkingPad Remotes, Mats and Handrails Cost',
      navLabel: 'Parts and Accessories',
      html: `          <p>
            WalkingPad’s small parts are cheap by treadmill standards. Many of its pads are controlled mainly by a remote or
            the KS Fit app, so a spare remote is worth knowing about. Prices on WalkingPad’s store on 28 December 2026:
          </p>
          ${table(560, ['Part or accessory', 'WalkingPad.com', 'Notes'], [
            ['Remote control', '$20', 'Three versions: C2 / A1 Pro / R1 Pro, P1 / C1, and Z1 / R2'],
            ['Safety key', '$15', 'Sold out on 28 Dec'],
            ['Power cord (110 V, US)', '$25', 'In stock'],
            ['Detachable handrail', '$129', 'Shaped for the A1 Pro and P1; fits the C2 but not its shape; may disable FootSense mode'],
            ['Non-slip floor mat', '$65 treadmill size; $55 walking pad size', 'The walking pad size was sold out'],
          ])}
          <p>
            Two small facts from WalkingPad’s FAQ save money. The remotes for the C2, A1 Pro, R1 Pro, R2 and Z1 use one
            CR2032 coin cell, and the P1 and C1 remote two AAA batteries, so a “dead” remote is often a $2 battery rather than
            a $20 replacement. And the FAQ says other parts are ordered through customer service by email rather than from the
            store, so there is no published price for a belt or motor. If a WalkingPad stops with an error code, WalkingPad’s
            FAQ explains the common ones (E01 drive communication, E02 motor, E05 overcurrent, E06 motor protection, E08
            sensor) before anything needs replacing.
          </p>
          <p>
            Running costs beyond that are small: no subscription is required, and WalkingPad’s FAQ says the KS Fit app is
            free, though third-party apps such as <a href="/best-treadmills-with-kinomap/" class="text-[#0F62FE] font-medium" data-autolink>Kinomap</a> may charge their own membership. Electricity for a brushless walking
            pad and an occasional bottle of silicone lubricant are the other ongoing costs; the generic figures are in our
            walking pad cost guide linked above.
          </p>`,
    },
    {
      id: 'paying',
      heading: 'Paying for a WalkingPad: HSA/FSA, Affirm and Shop Pay',
      navLabel: 'HSA/FSA and Financing',
      html: `          <p>
            WalkingPad’s store offers three ways to soften the price, each with conditions worth reading.
          </p>
          <ul>
            <li><strong>HSA or FSA funds through Truemed.</strong> WalkingPad’s <a href="/are-treadmills-hsa-fsa-eligible/" class="text-[#0F62FE] font-medium" data-autolink>HSA/FSA</a> page says you may be able to pay with
            pre-tax money if the pad is medically necessary to treat, manage or prevent a specific condition. You complete a
            health survey at checkout, a licensed provider decides whether to issue a Letter of Medical Necessity, and having
            an HSA or FSA account “does not automatically make your purchase eligible”. The page claims buyers “qualify to save
            ~30%”, which is WalkingPad’s estimate of the tax effect, not a discount. The models it listed as eligible on 28
            December were the Z1, C2, P1, Z3 Hybrid+, R3 Hybrid+ and X25. If you are buying a pad for a health reason, talk
            to your doctor first; they are the right person to say whether walking at a desk suits you and whether a letter
            is appropriate.</li>
            <li><strong>Affirm monthly payments.</strong> WalkingPad’s Pay Over Time page offers 0% APR for up to 12 months
            for qualified customers, with rates from 0% to 36% APR otherwise. Its own example: an $800 purchase split into 12
            monthly payments of $72.21 at 15% APR, which comes to about $866.52 in total.</li>
            <li><strong>Shop Pay in 4.</strong> Four equal payments, 0% APR for eligible customers, per the same page.</li>
          </ul>
          <p>
            Amazon’s own payment options differ by account and are not covered here. If a 0% plan is available to you,
            spreading a $299 Z1 or $399 C2 costs nothing extra; at 15% APR, financing an X21 adds roughly the cost of a spare
            remote and a mat.
          </p>`,
    },
    {
      id: 'which-to-buy',
      heading: 'Which WalkingPad Is Worth the Money at Each Budget',
      navLabel: 'Which to Buy',
      html: `          <ul>
            <li><strong>Under $250:</strong> only store-only models: the W1 Plus Stride Station at $129 (manual incline, 265
            lb, 4 mph) and the Massage Step at $229 (5% manual incline and a foot massager on the reverse). The Stride Station is new (listed 14 October 2026),
            neither turned up in our Amazon searches, and there is little independent information on either, so the 30-day
            return window matters.</li>
            <li><strong>About $300:</strong> the Z1 at $299 is the classic fold-in-half WalkingPad for walkers under 242 lb.
            The H1 at the same $299 adds a fold-down handrail and 5 mph, but its 15.4 by 39.4-inch walking area is much
            shorter than the Z1’s 47.6-inch belt, and WalkingPad’s product page (243 lb) and the DICK’S page for an “H1 Walking
            Station” (265 lb) give different weight limits.</li>
            <li><strong>About $350 to $400:</strong> the Z1R at $349 on Amazon if you want a removable handle; the C2 at $399
            if you want a colour. The P1 is $349 on Amazon but sold out at WalkingPad.</li>
            <li><strong>About $500:</strong> the A1 Pro at $499 is the fold-in-half pad rated to 300 lb. It was $402.94 on
            Amazon on Cyber Monday, so it is the model where waiting for a sale is most likely to pay.</li>
            <li><strong>About $600 to $800:</strong> the R2 at $599 for walking and jogging up to 7.5 mph, or the R3 Hybrid+
            at $799 for side rails on both sides. For running, the X21 at $799 is the entry X-series treadmill.</li>
            <li><strong>About $800 to $900 for running:</strong> the Elite Pro at $799 on WalkingPad’s store has the X218’s
            stated 11.5 mph, 55.1 by 20-inch running area and 300 lb rating for $500 less. It is new (listed 20 October
            2026), so there is little owner record yet. The X25 at $899 is the proven alternative with 10 mph and 300 lb.</li>
            <li><strong>Incline:</strong> the G5i at $1,699 is the only WalkingPad with powered incline that we found on sale;
            its 18% maximum is steep. WalkingPad’s FAQ also names an H1 Plus with nine levels of <a href="/best-auto-incline-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>automatic incline</a>, but it was
            not in the store catalogue on 28 December.</li>
          </ul>
          <p>
            If you are comparing WalkingPad with other brands at the same money, the cheapest flat pads from Amazon brands
            started well under $200 in our Amazon search on 28 December, some with a manual or powered incline for under $150. What WalkingPad charges extra for is the fold-in-half
            frame, the longer belts on the Z1 and A1 Pro, and the brand’s DICK’S presence; whether that is worth $100 to $200
            more depends on how often you will fold it away.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How much does a WalkingPad cost?',
      a: `On WalkingPad.com on 28 December 2026, from $129 (W1 Plus Stride Station) to $1,699 (G5i incline treadmill). The popular walking pads were the Z1 at $299, the C2 at $399 and the A1 Pro at $499, and Amazon charged the same for all three.`,
    },
    {
      q: 'What is the WalkingPad Z1 price?',
      a: `$299 on Amazon and $299 on WalkingPad.com on 28 December 2026, against a $329 “compare at” price, in grey or white. It was $265.04 on Amazon on Cyber Monday, 30 November 2026, so it costs about $34 more now.`,
    },
    {
      q: 'What is the WalkingPad C2 price?',
      a: `$399 on two Amazon listings and on WalkingPad.com on 28 December 2026, in white, black, blue, red and yellow, against a $599 “compare at” price. It was $429 at WalkingPad in October and $362.57 on Amazon on Cyber Monday.`,
    },
    {
      q: 'Is WalkingPad cheaper on Amazon or WalkingPad.com?',
      a: `On 28 December 2026 they matched on ten of the twelve models sold in both places. The Z1R ($349 against $399) and the Z3 ($559 against $599) were cheaper on Amazon. Buying direct adds 30-day price protection and a 30-day return window; for Amazon orders the return terms are the seller’s.`,
    },
    {
      q: 'Is the WalkingPad sale a real discount?',
      a: `Mostly not. The “Save $200” on the C2 and A1 Pro is measured against compare-at prices we have not seen charged. Against our own records, the A1 Pro is $50 higher than in late November at WalkingPad, and every Amazon price we matched is $20 to $180 above Cyber Monday.`,
    },
    {
      q: 'What warranty does a WalkingPad have?',
      a: `A one-year limited warranty on purchases from WalkingPad.com, per its return policy and FAQ. WalkingPad sells an optional SureBright extended warranty in 2, 3 and 4 year terms, and says warranty terms may vary by sales channel.`,
    },
    {
      q: 'Does WalkingPad charge for shipping or returns?',
      a: `Shipping is free on orders over $100 to the contiguous US. Returns within 30 days are free only if the item is damaged, defective or wrong; for a change of mind you pay, and WalkingPad’s prepaid label starts at $100 for the C2 and A1 Pro.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Pricing a WalkingPad',
  mistakesIntro: `WalkingPad’s prices are simple once the compare-at figures and the return costs are set aside.`,
  mistakes: [
    {
      title: 'Treating the “compare at” price as the saving',
      body: `The C2 shows “Save $200”, but it sold for $429 in October and $362.57 on Cyber Monday. Measure any deal against the last price actually charged.`,
    },
    {
      title: 'Assuming Amazon is always cheaper',
      body: `It was on Cyber Monday; on 28 December Amazon matched WalkingPad’s store on ten of twelve models. Buying direct at the same price adds 30-day price protection.`,
    },
    {
      title: 'Forgetting the cost of sending it back',
      body: `A change-of-mind return through WalkingPad’s prepaid label starts at $100 for the C2 and A1 Pro. Measure your desk and space before you order, or try a model at a DICK’S store.`,
    },
    {
      title: 'Buying the wrong version',
      body: `The R3 comes in 265 lb and 330 lb versions, the A1 Pro had a 230 lb version, and the C2 and C2 Mini share a description. Check the weight limit on the exact listing.`,
    },
  ],
  relatedHeading: 'Related WalkingPad Guides',
  related: [
    {
      kicker: 'Brand',
      title: 'KingSmith WalkingPad',
      blurb: 'Every model, which to buy and the Cyber Monday price table.',
      url: '/kingsmith-walkingpad/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad Z1 Review',
      blurb: 'Specs checked, motor and noise claims, and who it suits.',
      url: '/walkingpad-z1-review/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad C2 Review',
      blurb: 'The compact fold, the 220 lb limit and its full price history.',
      url: '/walkingpad-c2-review/',
    },
    {
      kicker: 'Price',
      title: 'How Much Does a Walking Pad Cost?',
      blurb: 'Prices by type across every walking pad brand.',
      url: '/how-much-does-a-walking-pad-cost/',
    },
    {
      kicker: 'Deals',
      title: 'New Year Walking Pad Deals',
      blurb: 'The pad prices January sales have to beat.',
      url: '/new-year-walking-pad-deals/',
    },
    {
      kicker: 'Fix',
      title: 'WalkingPad Troubleshooting',
      blurb: 'Error codes, remote pairing and belt fixes before you pay for parts.',
      url: '/walkingpad-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A WalkingPad costs $129 to $1,699 on WalkingPad.com, and most buyers will pay $299 to $499.</strong>
            On 28 December 2026 the Z1 was $299, the C2 $399 and the A1 Pro $499 on both WalkingPad’s store and Amazon, the
            R3 Hybrid+ $799 and the X-series running treadmills $799 to $1,299, with the store-only Elite Pro at $799.`,
    `<strong class="text-white">Ignore the compare-at prices, and if you can wait, wait.</strong> Every model we matched on
            Amazon was cheaper on Cyber Monday, by up to $180. If you buy now, buying direct at the same price adds 30-day
            price protection; just count the $100-plus return label before you order. Our
            <a href="/kingsmith-walkingpad/" class="text-[#5AA9FF] font-bold no-underline">KingSmith WalkingPad guide</a>
            helps you pick the model first.`,
  ],
};
