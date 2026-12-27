const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';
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
  slug: 'costco-walking-pad',
  title: 'Costco Walking Pad (2026): What It Sells, Prices vs Amazon',
  description:
    '$399.99 was the Costco walking pad price on 7 Nov 2026 (KingSmith Walk & Work). Amazon’s closest WalkingPad, the Z3, was $379 on 1 Dec. Returns compared.',
  crumbLabel: 'Costco Walking Pad',
  breadcrumb: { name: 'By Price', url: '/price/' },
  kicker: 'Where to Buy',
  updated: 'December 2026',
  updatedLong: 'December 27, 2026',
  published: '2026-12-01',
  modified: '2026-12-27',
  h1: ['Costco Walking Pad:', 'What It Sells and What It Costs'],
  standfirst:
    'The walking pads Costco sells in the US are KingSmith WalkingPads, led by the Walk & Work under-desk model (item 1872115), last confirmed at $399.99 on 7 November 2026. On 1 December 2026 Amazon had the closest KingSmith equivalent, the WalkingPad Z3, at $379.00. Costco’s case is its return policy, not its price.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'Costco vs Amazon', href: '#costco-vs-amazon' },
  ],
  tags: [
    'costco walking pad',
    'walking pad costco',
    'costco under desk treadmill',
    'kingsmith walk and work walkingpad costco',
    'costco walkingpad',
    'costco walking treadmill',
    'costco walking pad return policy',
  ],
  stickyCta: { text: 'Costco vs Amazon', link: '#costco-vs-amazon' },
  lead: `A Costco walking pad is, in practice, a KingSmith WalkingPad. Every walking pad we could trace to costco.com
          is one: the Walk & Work under-desk treadmill, the WalkingPad Pro and the Performance WalkingPad. This page sets
          out what we could and could not confirm about each on 1 December 2026, what Costco’s own return, delivery and
          membership pages say, and how the Costco model compares with the KingSmith pads sold on Amazon the same day.
          A word on method: costco.com’s membership and customer-service pages loaded for us, but its product pages
          refused our requests (HTTP 429, too many requests) and its search and category pages draw their product
          lists in the browser, so we could not read a live Costco price on 1 December. Costco prices below come from
          dated deal posts we read that day, each labelled with its date. Amazon prices come from Amazon’s product API
          on 1 December. We compared listings and policies; we have not tested any of these pads hands-on.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'Does Costco Sell Walking Pads? The Short Answer',
      navLabel: 'The Short Answer',
      html: `          <p>
            <strong>Yes, but only one brand: Costco’s walking pads are KingSmith WalkingPads, and the one you are most
            likely to see is the Walk & Work under-desk treadmill, item 1872115, which a Costco deal blog recorded at
            $399.99 on 7 November 2026.</strong> It has a 16 by 48-inch belt, a 0 to 4 mph speed range and a 250 lb
            weight capacity, and it arrives fully assembled. Amazon does not sell the Walk & Work, but it does sell the
            KingSmith pads around it: on 1 December 2026 the WalkingPad Z3, with a 47.2-inch belt and 1 to 4 mph, was
            $379.00, and the Z1 was $265.04.
          </p>
          <ul>
            <li><strong>Price:</strong> at its regular $399.99 the Costco pad cost more than Amazon’s nearest KingSmith on 1 December 2026; it was cheaper during Costco promotions ($304.99 online, 12–30 August 2026) and clearance ($299.97 in warehouses, January 2026).</li>
            <li><strong>Returns:</strong> Costco’s “Risk-Free 100% Satisfaction Guarantee” sets no fixed window for a walking pad, which is not on its 90-day electronics list. Amazon gives 30 days from delivery, extended to 31 January 2027 for most items bought 1 November to 31 December 2026.</li>
            <li><strong>Membership:</strong> Gold Star is $65 a year and Executive $130 (costco.com, 1 December 2026). Joining for one pad wipes out any saving unless you will use the card.</li>
            <li><strong>Delivery:</strong> shipping is included on most costco.com items, and Costco charges nothing for return shipping on an online order.</li>
            <li><strong>Choice:</strong> one brand and two or three models at Costco, against dozens of pads on Amazon. If you want incline, a 300 lb rating or a handle, Costco is the wrong shop.</li>
          </ul>
          <p>
            If you are already a member and want a plain under-desk pad with a long belt, the Walk & Work is a sound
            buy, and the return policy is the best reason to buy it at Costco. If you are not a member, or you want a
            specific feature, start with our
            <a href="/best-walking-pads/" class="${a}">best walking pads</a> instead. For Costco’s treadmills rather
            than its pads, see our guide to
            <a href="/buying-a-treadmill-at-costco/" class="${a}">buying a treadmill at Costco</a>.
          </p>`,
    },
    {
      id: 'costco-listings',
      heading: 'Which Walking Pads Costco Sells: What We Could Confirm on 1 December 2026',
      navLabel: 'Costco Listings',
      html: `          <p>
            We looked for walking pads on costco.com on 1 December 2026, through its search page, its treadmills
            category and the product pages that search engines return for “Costco walking pad”. Three KingSmith product
            pages exist on costco.com. None of them would load for us, so the table separates what we could confirm from
            what we could not. Where a price appears, the source and its date are in the same cell.
           If the smell is coming from a walking pad rather than a full treadmill, our guide to a <a href="/walking-pad-burning-smell/" class="text-[#0F62FE] font-medium">walking pad burning smell</a> covers the dry-belt, under-desk and new-pad causes specific to pads. For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>.</p>
          ${table(720, ['Costco listing', 'What we could confirm', 'Latest price we could verify', 'Status on 1 Dec 2026'], [
            ['KingSmith Walk & Work WalkingPad Under-desk Treadmill (item 1872115)', '16 x 48 in. belt, 0–4 mph, 250 lb capacity, brushless motor, 4-layer EVA cushioning, LED display, folds, fully assembled (Costco97, 7 Nov 2026)', '$399.99 (Costco97 “New Product” post, 7 Nov 2026)', 'costco.com product page returned HTTP 429; live price not readable'],
            ['Same item, earlier promotion', 'Sold on costco.com with free shipping; “$120 OFF” 12–30 Aug 2026, limit 5 per member (Slickdeals, 16 Aug 2026)', '$304.99 online during that promotion', 'Promotion ended 30 Aug 2026'],
            ['Same item, earlier clearance', 'In-warehouse only, seen at 10 warehouses (Costco97, spotted 27 Jan 2026, updated 4 Feb 2026)', '$299.97, from $399.99', 'Marked “likely expired” by the source'],
            ['KingSmith WalkingPad Pro Folding Treadmill (costco.com product 4000233611)', 'A costco.com product page exists under this name', 'None we could verify', 'Page returned HTTP 429; no price printed here'],
            ['KingSmith Performance WalkingPad Folding Treadmill (costco.com product 4201051628)', 'A costco.com product page exists under this name', 'None we could verify', 'Page returned HTTP 429; no price printed here'],
          ])}
          <p>
            <strong>What this means in practice.</strong> The Walk & Work is the walking pad Costco actually stocks in
            quantity: it has turned up in warehouses (January 2026 clearance), on costco.com (the August promotion) and
            as a new warehouse item again in November 2026. The WalkingPad Pro and the Performance WalkingPad are
            folding treadmills with a handle rather than under-desk pads, and we could not confirm a current price or
            stock for either, so we have left them out of the price comparison. If you see one in a warehouse, judge it
            the way our guide to
            <a href="/buying-a-treadmill-at-costco/#exclusive-models" class="${a}">judging a Costco model number</a>
            describes: line by line against the nearest KingSmith model sold elsewhere.
          </p>
          <p>
            <strong>Warehouse and website differ.</strong> The three Walk & Work prices above come from three different
            channels and dates: a warehouse “new product” price, an online promotion and a warehouse clearance. Costco’s
            online prices include shipping on most items, so an online price above the warehouse price for the same item
            is normal. When you check, note which channel the price is from.
          </p>
          <p>
            <strong>What Costco does not sell.</strong> We found no Costco listing for a walking pad with a powered
            incline, a walking pad rated above 250 lb, or a pad from any brand other than KingSmith. Pads from UREVO,
            MERACH, DeerRun and the other Amazon-first brands are not part of Costco’s range. If any of those is what you
            want, the place to compare them is our
            <a href="/best-walking-pads-on-amazon/" class="${a}">best walking pads on Amazon</a>.
          </p>`,
    },
    {
      id: 'walk-and-work',
      heading: 'The Costco Walk & Work WalkingPad in Detail',
      navLabel: 'Walk & Work',
      html: `          <p>
            The Walk & Work is a KingSmith model sold under a name we did not find on Amazon. That is normal for warehouse clubs, which often carry their own version of a maker’s model. Here is
            what the sources we read on 1 December 2026 say about it.
          </p>
          <ul>
            <li><strong>Belt:</strong> 16 by 48 inches, longer than most budget pads and about the same as KingSmith’s Z1 (47.6 in.) and Z3 (47.2 in.) on Amazon.</li>
            <li><strong>Speed:</strong> 0 to 4 mph, a walking-only range. There is no running mode.</li>
            <li><strong>Capacity:</strong> 250 lb, above the Z1’s 242 lb and the C2’s 220 lb, below the <a href="/walkingpad-a1-pro-review/" class="text-[#0F62FE] font-medium" data-autolink>A1 Pro</a>’s 300 lb.</li>
            <li><strong>Build:</strong> a <a href="/best-treadmills-with-brushless-motor/" class="text-[#0F62FE] font-medium" data-autolink>brushless motor</a>, four-layer EVA cushioning, an HDF running board and a high-contrast LED display.</li>
            <li><strong>Setup and storage:</strong> fully assembled out of the box, and it folds for storage; the August listing described “patented double-fold-and-stow technology”.</li>
          </ul>
          <p>
            <strong>What is missing.</strong> None of the sources we could read gives a continuous motor rating, a
            warranty term specific to this model or a unit weight, and we could not read Costco’s own product page to
            check. Those are the three things to look for on the box or the costco.com listing before you pay. A motor
            rating matters less on a walking pad than on a running treadmill, but the warranty term matters a great deal,
            because a pad you return after a year under Costco’s guarantee is a different proposition from one you keep
            and have to get repaired.
          </p>
          <p>
            <strong>Who it suits.</strong> A walker who wants an under-desk pad with a long belt and a 250 lb rating, who
            does not need incline or a handle, and who already has a Costco card. For a taller walker the 48-inch belt is
            a real advantage over the 38 to 40-inch belts on many cheap pads; our
            <a href="/walking-pad-buying-guide/" class="${a}">walking pad buying guide</a> explains why belt length is the
            first number to check.
          </p>
          <p>
            <strong>Who it does not.</strong> Anyone who wants to jog (4 mph is the ceiling), anyone over 250 lb, and
            anyone who wants a slope. Incline is the one feature the Walk & Work lacks that changes what a pad can do for
            fitness; our <a href="/best-walking-pads-with-incline/" class="${a}">best walking pads with incline</a> ranks
            the pads that have it, none of which Costco sells.
          </p>`,
    },
    {
      id: 'prices',
      heading: 'Costco Walking Pad Prices: What the Walk & Work Has Cost in 2026',
      navLabel: 'Prices',
      html: `          <p>
            Costco’s walking pad prices move in a pattern you can plan around. Taking the dated records we could read on
            1 December 2026 in order:
          </p>
          ${table(560, ['When', 'Channel', 'Price', 'Source'], [
            ['Late January to early February 2026', 'Warehouse clearance', '$299.97 (from $399.99)', 'Costco97, spotted 27 Jan, updated 4 Feb 2026'],
            ['12–30 August 2026', 'costco.com, free shipping', '$304.99 after $120 off', 'Slickdeals, posted 16 Aug 2026'],
            ['7 November 2026', 'Warehouse (“new product”)', '$399.99', 'Costco97, 7 Nov 2026'],
            ['1 December 2026', 'costco.com', 'Not readable (page returned HTTP 429)', 'Our check, 1 Dec 2026'],
          ])}
          <p>
            Three things follow. <strong>$399.99 is the regular price.</strong> Both the January clearance and the
            November listing put it there. <strong>The online regular price is higher.</strong> $304.99 after $120 off
            implies a regular online price of about $425, which fits Costco’s practice of folding shipping into online
            prices. <strong>The good prices come at the edges of the season.</strong> The two sub-$310 prices were a
            late-January clearance and a late-summer promotion, not Black Friday or the New Year rush.
          </p>
          <p>
            Set against what walking pads cost generally, $399.99 is mid-market. Our guide to
            <a href="/how-much-does-a-walking-pad-cost/" class="${a}">how much a walking pad costs</a> puts most
            walking pads between about $130 and $450, so the Walk & Work sits in the upper half of that range. You are paying for the KingSmith
            name, the long belt and Costco’s return terms, not for features: the Walk & Work has no incline, no handle
            and no running speed.
          </p>
          <p>
            <strong>Executive members get a little back.</strong> Costco’s membership page on 1 December 2026 describes
            an annual 2% reward, up to $1,250 a year, on qualified purchases for Executive members. On $399.99 that is
            about $8. It is a bonus if you already hold Executive, and not a reason to upgrade.
          </p>`,
    },
    {
      id: 'costco-vs-amazon',
      heading: 'Costco vs Amazon for a KingSmith Walking Pad',
      navLabel: 'Costco vs Amazon',
      html: `          <p>
            <strong>The Walk & Work is not sold on Amazon, so the fair comparison is with the KingSmith pad on Amazon
            that matches it most closely, the WalkingPad Z3.</strong> Both are flat, walking-only under-desk pads with a
            belt of about 48 inches, a top speed of 4 mph, a brushless motor and no assembly. The table puts them side by
            side, with each figure’s source and date.
          </p>
          ${table(680, ['', 'Costco: KingSmith Walk & Work', 'Amazon: WalkingPad Z3'], [
            ['Price', '$399.99 (warehouse, Costco97, 7 Nov 2026); about $425 implied online', '$379.00 (Amazon, 1 Dec 2026)'],
            ['Belt', '16 x 48 in. (Costco97)', '47.2 x 15.7 in. (Amazon listing)'],
            ['Speed', '0–4 mph', '1–4 mph'],
            ['Capacity', '250 lb', 'Not stated in the listing bullets'],
            ['Motor', 'Brushless; no rating published', 'Brushless; no rating in the bullets'],
            ['Cushioning', '4-layer EVA', '8-layer, per the listing'],
            ['Assembly', 'Fully assembled', 'Arrives fully assembled'],
            ['Return window', 'No fixed window under Costco’s satisfaction guarantee (not on its 90-day list)', '30 days from delivery; bought 1 Nov–31 Dec 2026, returnable to 31 Jan 2027'],
            ['Return shipping', 'Free on costco.com orders, or return to any warehouse', 'Free at many drop-off locations for eligible items, per Amazon'],
            ['Membership needed', 'Yes: $65 Gold Star or $130 Executive', 'No'],
          ])}
          <p>
            <strong>On price, Amazon was ahead on 1 December 2026.</strong> The Z3 was $20.99 under the Walk & Work’s last
            verified warehouse price and about $46 under its implied online price. If you are not a member, the $65 Gold
            Star fee makes the gap $86 or more. Costco closes the gap only during a promotion like August’s $120 off.
          </p>
          <p>
            <strong>On capacity, Costco is clearer.</strong> The Walk & Work’s 250 lb figure was stated; the Z3’s Amazon
            bullets give none. If you are near 250 lb, the Z3 is not the like-for-like answer: on Amazon the KingSmith
            pad with a stated higher rating is the A1 Pro, 300 lb, at $402.94 on 1 December 2026. Our
            <a href="/best-walking-pads-for-heavy-people/" class="${a}">best walking pads for heavy people</a> covers
            pads rated higher still.
          </p>
          <p>
            <strong>On returns, Costco wins outright.</strong> Amazon’s window is generous this season, running to
            31 January 2027 for most holiday purchases, but it is a window. Costco’s guarantee on a walking pad has no
            fixed end date in its published policy. For a product whose main risks are that you stop using it, or that it
            fails after the first few months, that difference is the main reason to pay Costco’s price.
          </p>
          <p>
            <strong>On choice, Amazon wins outright.</strong> Costco has one under-desk pad. Amazon has the full KingSmith
            range and dozens of rival brands, including incline pads, 300 lb-plus pads and pads with handles. Our
            <a href="/best-walking-pads-on-amazon/" class="${a}">best walking pads on Amazon</a> picks the strongest of
            them.
          </p>`,
    },
    {
      id: 'amazon-kingsmith',
      heading: 'The KingSmith Pads on Amazon, 1 December 2026',
      navLabel: 'Amazon KingSmith Prices',
      html: `          <p>
            If you like the idea of a Costco KingSmith but not the membership, these are the nearest KingSmith pads on
            Amazon. Prices and specifications are from Amazon’s product API on 1 December 2026; each figure is what the
            listing’s title or bullets state.
          </p>
          ${table(640, ['Amazon model', 'Price (1 Dec 2026)', 'Belt', 'Speed', 'Capacity', 'Closest to the Walk & Work?'], [
            ['WalkingPad Z1', '$265.04', '47.6 in. long', '1–4 mph', '242 lb', 'Close; 8 lb less capacity, $135 cheaper'],
            ['WalkingPad C2', '$362.57', 'Not stated in bullets', '1–4 mph', '220 lb', 'No; lower capacity (2.0 HP stated)'],
            ['WalkingPad G1', '$369.05', '17.3 in. wide', 'Up to 7.5 mph', 'Not checked', 'No; a folding treadmill with a handle bar'],
            ['WalkingPad Z3', '$379.00', '47.2 x 15.7 in.', '1–4 mph', 'Not stated in bullets', 'Closest; same layout and fully assembled'],
            ['WalkingPad A1 Pro', '$402.94', '47 in. long', '0.5–3.75 mph', '300 lb', 'For heavier walkers; slightly slower top speed'],
          ])}
          <p>
            <strong>The Z1 is the value pick.</strong> At $265.04 it has a belt as long as the Walk & Work’s and a
            capacity 8 lb lower, for $135 less than Costco’s regular price. It is also the KingSmith we have covered in
            most depth, in our <a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1 review</a>. If capacity is not
            a concern, it is the pad most Costco shoppers should compare against first.
          </p>
          <p>
            <strong>The Z3 is the like-for-like pick.</strong> It is the Amazon pad whose description is closest to the
            Walk & Work’s, and at $379.00 it was the closer match on price too. The A1 Pro is the one to look at if the
            250 lb rating was the reason you liked the Costco pad. For the whole KingSmith range, including the models
            sold only on WalkingPad.com, see our <a href="/kingsmith-walkingpad/" class="${a}">KingSmith WalkingPad
            guide</a>.
          </p>`,
    },
    {
      id: 'picks',
      heading: 'Two Amazon Alternatives to the Costco Walking Pad',
      navLabel: 'Amazon Alternatives',
      products: true,
      html: `          <p>
            Two KingSmith pads, both sold on Amazon, both flat under-desk pads with belts of about 47 inches like the
            Costco Walk & Work. The specification lines carry only what each Amazon listing stated on 1 December 2026.
          </p>`,
    },
    {
      id: 'returns',
      heading: 'Costco’s Return Policy for a Walking Pad',
      navLabel: 'Returns',
      html: `          <p>
            <strong>Costco’s return policy is titled “Risk-Free 100% Satisfaction Guarantee” and refunds the purchase
            price on the products it sells, with listed exceptions. A walking pad is not one of them.</strong> We read the
            policy on Costco’s customer-service site on 1 December 2026. The 90-day limit applies to televisions and
            projectors; major appliances such as refrigerators, ranges, washers and dryers; and computers, touchscreen
            tablets, smart wearables, cameras, drones, camcorders, MP3 players and cell phones. Fitness equipment is not on
            that list, and neither is “electronics” as a general category.
          </p>
          <p>
            Two caveats from the same page. <strong>Costco says limitations apply</strong> and points members to the
            membership counter or costco.com for details, so read the Shipping and Returns section of the specific
            listing. <strong>Large freight-delivered items follow a separate freight returns process.</strong> If your
            listing says the pad ships by freight rather than parcel, its return will be handled that way.
          </p>
          ${table(700, ['', 'Costco warehouse', 'costco.com', 'Amazon', 'WalkingPad.com'], [
            ['Return window', 'No fixed window (satisfaction guarantee)', 'No fixed window; return at any warehouse or online', '30 days from delivery; holiday extension to 31 Jan 2027', '30 days from delivery'],
            ['Return shipping', 'You carry it back', 'Free; label or pickup where eligible', 'Free at many locations for eligible items', 'You pay if you changed your mind: label $80+ for C1, P1, C2, A1 Pro'],
            ['Shipping refunded?', 'n/a', 'Yes, shipping and handling refunded', 'Depends on the reason', 'No, on change-of-mind returns'],
            ['Warranty', 'The maker’s (KingSmith); term not published for the Walk & Work', 'The maker’s', 'The maker’s, as stated on the listing', 'One year from WalkingPad'],
            ['Source, date', 'Costco returns policy, 1 Dec 2026', 'Costco online-returns help page, 1 Dec 2026', 'Amazon return policy page, 1 Dec 2026', 'WalkingPad refund policy, 1 Dec 2026'],
          ])}
          <p>
            <strong>How an online return works.</strong> Costco’s help page for online orders says you can take the item
            to any warehouse for an immediate refund that includes shipping and handling, or start the return under
            Orders &amp; Returns on costco.com. “You won’t be charged for the return shipping,” and for large items Costco
            emails further instructions. KingSmith’s pads weigh about 50 to 55 lb by their Amazon listings, so a warehouse
            return means getting one back into a car; the online route avoids that.
          </p>
          <p>
            <strong>Compare WalkingPad’s own store.</strong> WalkingPad’s refund policy on 1 December 2026 gave a one-year
            guarantee and 30 days to return, but on a change-of-mind return the buyer pays shipping, and the pre-paid label
            costs $80 or more for its smaller pads. For items bought from another retailer it says to contact that
            retailer. So a KingSmith pad bought at Costco is returned under Costco’s terms, which is the strongest return
            arrangement for the same brand anywhere we looked.
          </p>
          <p>
            <strong>Do not treat the guarantee as a free trial.</strong> It is generous, not unlimited, and Costco
            reserves the right to apply limits. Decide the pad meets your needs first: belt length, capacity and whether
            it fits under your desk, which our guide to
            <a href="/standing-desk-height-for-walking-pad/" class="${a}">standing desk height for a walking pad</a>
            helps you check.
          </p>`,
    },
    {
      id: 'warranty',
      heading: 'Warranty: Who Fixes a Costco Walking Pad?',
      navLabel: 'Warranty',
      html: `          <p>
            Returns and warranty are separate things. Costco’s guarantee is a refund on the product; the warranty is
            KingSmith’s promise to repair it. For a walking pad you intend to keep for years, both matter.
          </p>
          <p>
            <strong>KingSmith’s published warranty is one year.</strong> WalkingPad’s refund policy, read on 1 December
            2026, gives a one-year guarantee on its pads, with free returns and repairs in the first 30 days and, after
            that, repairs at its maintenance centre with the buyer paying shipping one way. KingSmith has said in its FAQ
            that warranty terms “may vary by sales channel”, which we recorded on our
            <a href="/kingsmith-walkingpad/" class="${a}">KingSmith WalkingPad guide</a> on 30 November 2026. We could not
            read the Walk & Work’s costco.com page to see what term it states, so check the listing or the box.
          </p>
          <p>
            <strong>In practice, Costco’s guarantee sits on top.</strong> A pad that fails inside the warranty can be
            repaired by KingSmith; one that fails outside it may still be returnable to Costco under the satisfaction
            guarantee, subject to the limitations Costco mentions. That is an advantage no other channel offers for a
            KingSmith pad, and it matters more than it would on a premium treadmill, because walking pads have a shorter
            working life. Our guide to
            <a href="/how-long-do-walking-pads-last/" class="${a}">how long walking pads last</a> sets out what to expect.
          </p>
          <p>
            <strong>Keep the paperwork.</strong> Keep the receipt or order confirmation, register the pad with KingSmith if
            it asks, and note the model and serial numbers. If something goes wrong, our
            <a href="/walkingpad-troubleshooting/" class="${a}">WalkingPad troubleshooting guide</a> covers the error codes
            and resets before you decide between a repair and a return. Our
            <a href="/treadmill-warranty-guide/" class="${a}">treadmill warranty guide</a> explains how to read warranty
            terms generally.
          </p>`,
    },
    {
      id: 'delivery',
      heading: 'Delivery and Membership',
      navLabel: 'Delivery and Membership',
      html: `          <p>
            <strong>Shipping is included on most costco.com items.</strong> Costco’s shipping help page, read on 1 December
            2026, says “Shipping on most items is included”, with an extra charge only for express shipping. Most items go
            by UPS, FedEx or USPS; larger items go by freight, with options from standard freight (left near the front door)
            and curbside to threshold, room of choice and white glove. The delivery method is set by the item, so the
            Shipping and Returns section of the listing tells you which you will get. The August Walk & Work promotion
            was listed with free shipping.
          </p>
          <p>
            <strong>Fully assembled helps.</strong> The Walk & Work arrives assembled: unfold it, plug it in and walk. That
            removes the usual assembly problem with buying a treadmill at a warehouse, and leaves only the carry from the
            car or the doorstep. Lift it with two people or slide it in its box.
          </p>
          <p>
            <strong>Membership is the hidden cost.</strong> Costco’s join page on 1 December 2026 listed:
          </p>
          ${table(560, ['Membership', 'Annual fee (1 Dec 2026)', 'What it adds for a walking pad buyer'], [
            ['Gold Star', '$65 plus applicable sales tax', 'Access to warehouse and costco.com prices'],
            ['Business', '$65 plus applicable sales tax', 'The same, for a business'],
            ['Executive', '$130 plus applicable sales tax ($65 upgrade on Gold Star or Business)', '2% annual reward on qualified purchases, up to $1,250 a year: about $8 on a $399.99 pad'],
          ])}
          <p>
            The same page lists a 100% satisfaction guarantee on the membership itself, with limitations. If you join only
            to buy a pad, you can ask for a refund of the fee if you are unhappy, but at that point the trip was for
            nothing. The honest sum is the pad price plus $65 against the Amazon price, unless you would join anyway.
          </p>`,
    },
    {
      id: 'when-to-look',
      heading: 'When Costco Stocks Walking Pads',
      navLabel: 'When to Look',
      html: `          <p>
            Costco’s walking pad stock comes and goes. From the dated records we could read, the Walk & Work has followed
            this pattern in 2026:
          </p>
          <ul>
            <li><strong>Autumn:</strong> it arrives or returns in warehouses as a “new product” (7 November 2026 at $399.99).</li>
            <li><strong>New Year:</strong> the demand peak for home fitness; expect the regular price, not a discount.</li>
            <li><strong>Late January to February:</strong> remaining warehouse stock is cleared (from 27 January 2026, $299.97 at the warehouses listed).</li>
            <li><strong>Late summer:</strong> online promotions are possible (12–30 August 2026, $120 off on costco.com).</li>
          </ul>
          <p>
            That makes Costco a poor choice if you want a pad this week at a good price, and a good one if you can wait
            for a promotion and do not mind which month you start walking. For the wider pattern across retailers, see
            our <a href="/new-year-walking-pad-deals/" class="${a}">New Year walking pad deals</a>, which sets dated
            Amazon targets for January, and the
            <a href="/best-time-of-year-to-buy-a-treadmill/" class="${a}">best time of year to buy a treadmill</a>.
          </p>
          <p>
            <strong>Check both channels.</strong> A warehouse can have stock when costco.com does not, and the reverse:
            the January 2026 clearance was in-warehouse only, and the August promotion was online. Ask at your
            warehouse, or check the listing for your delivery ZIP code, before you make a special trip.
          </p>`,
    },
    {
      id: 'who-should-buy',
      heading: 'Who Should Buy a Walking Pad at Costco, and Who Should Use Amazon',
      navLabel: 'Costco or Amazon?',
      html: `          <p>
            <strong>Buy at Costco if</strong> you are already a member; you want a plain, flat under-desk pad with a long
            belt and a stated 250 lb capacity; you are unsure you will use it and want the strongest return terms available
            for a KingSmith; or the Walk & Work is on promotion or clearance below about $310, at which point it was
            cheaper than any comparable KingSmith on Amazon on 1 December 2026.
          </p>
          <p>
            <strong>Use Amazon if</strong> you are not a member; you want the lowest price for a KingSmith (the Z1 at
            $265.04); you want a feature Costco does not stock, such as incline, a handle, a running mode or a 300 lb-plus
            rating; or you want to compare reviews and listings across many brands. Amazon’s holiday window, to 31 January
            2027 for most items bought in November and December, also covers most of the risk that a gift pad goes unused.
          </p>
          <p>
            <strong>Use neither yet if</strong> you have not measured your desk height and your floor space, or decided
            whether you want to jog. A walking pad that does not fit under the desk is the commonest return. Our
            <a href="/walking-pad-buying-guide/" class="${a}">walking pad buying guide</a> takes you through the decisions
            in order, and our <a href="/best-walking-pads/" class="${a}">best walking pads</a> lists the ones worth
            shortlisting from any shop.
          </p>
          <p>
            If incline is on your list, skip both the Costco pad and its Amazon twins: the
            <a href="/best-walking-pads-with-incline/" class="${a}">walking pads with incline</a> are a different
            category, and none is sold at Costco. For the same question at Costco’s rival, see
            <a href="/sams-club-treadmills/" class="${a}">Sam’s Club treadmills</a>.
          </p>`,
    },
    {
      id: 'checklist',
      heading: 'Before You Buy a Walking Pad at Costco',
      navLabel: 'Checklist',
      html: `          <p>
            Run through these at the pallet or before you place the order.
          </p>
          <ul>
            <li><strong>Model name.</strong> Is it the Walk & Work (item 1872115), or a WalkingPad Pro or Performance folding treadmill? They are different machines.</li>
            <li><strong>Belt and capacity.</strong> Does the box or listing state the belt size and maximum user weight? The Walk & Work’s are 16 x 48 in. and 250 lb.</li>
            <li><strong>Warranty term.</strong> What does the box or listing say? KingSmith’s published term is one year.</li>
            <li><strong>Desk fit.</strong> Will your desk rise high enough for the pad’s height plus your standing height?</li>
            <li><strong>Price check.</strong> Is the Costco price, plus $65 if you are joining, below the Amazon price of the Z1 or Z3 that day?</li>
            <li><strong>Delivery route.</strong> Warehouse take-home, or online with shipping included? Who carries it in?</li>
            <li><strong>Returns.</strong> Does the listing’s Shipping and Returns section add any condition, such as freight returns?</li>
          </ul>
          <p>
            If all seven check out, a Costco walking pad is a sensible buy. If you are weighing a pad against a full
            treadmill, our <a href="/walking-pad-vs-treadmill/" class="${a}">walking pad vs treadmill</a> comparison is
            the place to settle that first.
          </p>`,
    },
  ],
  products: [
    {
      id: 'walkingpad-z3',
      name: 'WalkingPad Z3',
      category: 'Closest Amazon Match to the Costco Walk & Work',
      badge: 'Closest Match',
      priceRange: '$379.00 (Amazon, 1 Dec 2026)',
      specs: '47.2 x 15.7 in. belt · 1–4 mph · brushless motor · 8-layer cushioning · folds 180° · arrives fully assembled (per the Amazon listing)',
      pros: [
        'The same layout as the Costco pad: flat, walking-only, about a 48-inch belt, fully assembled',
        '$20.99 under the Walk & Work’s last verified Costco price, with no membership needed',
        'A 15° tilted display that stays readable from a standing desk, per the listing',
      ],
      cons: [
        'The listing bullets give no maximum user weight, where the Costco pad states 250 lb',
        'No motor rating in the bullets',
        'Amazon’s 30-day window (31 Jan 2027 for holiday purchases) is shorter than Costco’s guarantee',
      ],
      bottomLine:
        'The like-for-like Amazon alternative to the Costco Walk & Work, slightly cheaper and with no membership. Confirm the weight limit with WalkingPad if you are near 250 lb.',
      description:
        'The Z3 is the KingSmith pad on Amazon whose description is closest to the Walk & Work that Costco sells. Its listing on 1 December 2026 described a 47.2 by 15.7-inch walking surface, speeds of 1 to 4 mph from a brushless motor, eight layers of cushioning, a 180° fold for storage, a display tilted 15° toward a standing desk and delivery fully assembled, at $379.00. That is the same kind of machine as the Costco pad: flat, walking-only, long-belted and ready out of the box. What the bullets do not give is a maximum user weight, which the Costco pad states as 250 lb, or a motor rating. If you weigh close to the Costco limit, check with WalkingPad before you choose the Z3 on price, or look at the A1 Pro, which states 300 lb.',
    },
    {
      id: 'walkingpad-z1',
      name: 'WalkingPad Z1',
      category: 'Cheapest KingSmith With a Costco-Length Belt',
      badge: 'Best Value',
      reviewUrl: '/walkingpad-z1-review/',
      priceRange: '$265.04 (Amazon, 1 Dec 2026)',
      specs: '47.6 in. belt · 1–4 mph · 242 lb max user · 4.1 in. high · 50 lb · brushless motor · folds in half (per the Amazon listing)',
      pros: [
        '$134.95 under the Walk & Work’s $399.99 Costco price, with a belt just as long',
        'Only 4.1 inches high and 50 lb, so it slides under a bed or sofa',
        'A stated 242 lb capacity, close to the Costco pad’s 250 lb',
      ],
      cons: [
        '8 lb less capacity than the Costco Walk & Work',
        'Walking only, to 4 mph, like the Costco pad',
        'Sold under more than one Amazon listing; check the title says Z1',
      ],
      bottomLine:
        'The KingSmith most Costco shoppers should compare against first: the same belt length and speed for about $135 less, if 242 lb is enough.',
      description:
        'The Z1 is KingSmith’s entry pad and, on 1 December 2026, the cheapest way to buy a KingSmith with a belt as long as the Costco Walk & Work’s. Its Amazon listing gave a 47.6-inch walking belt, speeds of 1 to 4 mph, a brushless motor, a fold-in-half frame only 4.1 inches high, a 50 lb weight and a 242 lb maximum user weight, at $265.04. Against the Costco pad it gives up 8 lb of capacity and the Costco guarantee, and saves about $135 before any membership fee. For most walkers who are well under 242 lb, that is the better use of the money, and our full review covers how it holds up.',
    },
  ],
  faqs: [
    {
      q: 'Does Costco sell walking pads?',
      a: `Yes. Costco’s walking pads are KingSmith WalkingPads. The one it stocks most is the Walk & Work under-desk treadmill, item 1872115, recorded at $399.99 on 7 November 2026; costco.com also has pages for a WalkingPad Pro and a Performance WalkingPad, both folding treadmills with a handle. Stock varies by warehouse and season.`,
    },
    {
      q: 'How much is the Costco walking pad?',
      a: `The Walk & Work was $399.99 in warehouses on 7 November 2026. It has been cheaper on promotion: $304.99 online after $120 off from 12 to 30 August 2026, and $299.97 on warehouse clearance from late January 2026. We could not read a live costco.com price on 1 December 2026.`,
    },
    {
      q: 'Is the Costco walking pad on Amazon?',
      a: `Not under the Walk & Work name. The closest KingSmith pad on Amazon is the WalkingPad Z3, with a 47.2-inch belt, 1 to 4 mph and full assembly, at $379.00 on 1 December 2026. The cheaper WalkingPad Z1 has a 47.6-inch belt and a 242 lb rating for $265.04.`,
    },
    {
      q: 'Can you return a walking pad to Costco?',
      a: `Yes. Costco’s Risk-Free 100% Satisfaction Guarantee covers products it sells, and its 90-day list (TVs, projectors, major appliances, computers, tablets, wearables, cameras and phones) does not include fitness equipment. Costco says limitations apply and freight-delivered items have a separate process, so check the listing’s Shipping and Returns section.`,
    },
    {
      q: 'Is it cheaper to buy a walking pad at Costco or Amazon?',
      a: `On 1 December 2026 Amazon was cheaper: the WalkingPad Z3 was $379.00 against $399.99 for Costco’s Walk & Work, and the Z1 was $265.04. Costco was cheaper only during its August promotion and January clearance. Add $65 for a Gold Star membership if you are not already a member.`,
    },
    {
      q: 'What is the weight limit on the Costco walking pad?',
      a: `The Walk & Work is rated for 250 lb, according to the Costco deal post we read on 1 December 2026. If you need more, Costco does not stock a higher-rated pad; on Amazon the KingSmith A1 Pro states 300 lb, and other brands go higher.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Buying a Walking Pad at Costco',
  mistakesIntro:
    'Costco’s return terms forgive a lot, but they do not make up for buying the wrong pad or paying more than you needed to.',
  mistakes: [
    {
      title: 'Joining Costco just to buy one walking pad',
      body: 'With a $65 Gold Star fee on top, the Walk & Work cost $86 or more above Amazon’s WalkingPad Z3 on 1 December 2026. Join only if you will use the membership anyway, or if the pad is on a promotion big enough to cover the fee.',
    },
    {
      title: 'Confusing the Walk & Work with the WalkingPad Pro',
      body: 'Costco has listed more than one KingSmith under similar names. The Walk & Work is a flat under-desk pad; the WalkingPad Pro and Performance WalkingPad are folding treadmills with a handle. Check the item number (1872115 for the Walk & Work) before you load the cart.',
    },
    {
      title: 'Assuming the return policy is a fixed 90 days',
      body: 'The 90-day limit covers TVs, computers, phones and similar items, not fitness equipment. The opposite mistake is just as common: treating the guarantee as unlimited. Costco says limitations apply, so read the listing’s Shipping and Returns section and keep your receipt.',
    },
    {
      title: 'Buying at the regular price in January',
      body: 'The Walk & Work’s best 2026 prices were a late-January clearance at $299.97 and an August promotion at $304.99 online. The New Year rush is when demand peaks. If you can wait a few weeks, the clearance window is the time to look.',
    },
  ],
  relatedHeading: 'Related Walking Pad Guides',
  related: [
    {
      kicker: 'Where to Buy',
      title: 'Buying a Treadmill at Costco',
      blurb: 'Costco’s treadmills, model numbers, delivery and returns.',
      url: '/buying-a-treadmill-at-costco/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Walking Pads With Incline',
      blurb: 'The sloped pads Costco does not sell, ranked by grade.',
      url: '/best-walking-pads-with-incline/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Walking Pads on Amazon',
      blurb: 'The strongest pads on Amazon, from every brand.',
      url: '/best-walking-pads-on-amazon/',
    },
    {
      kicker: 'Price',
      title: 'How Much Does a Walking Pad Cost?',
      blurb: 'What pads cost at each price tier, and what you get.',
      url: '/how-much-does-a-walking-pad-cost/',
    },
    {
      kicker: 'Brand Guide',
      title: 'KingSmith WalkingPad',
      blurb: 'Every WalkingPad model, Amazon vs WalkingPad.com prices, warranty.',
      url: '/kingsmith-walkingpad/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Walking Pad Buying Guide',
      blurb: 'Belt length, capacity, desk height and the rest, in order.',
      url: '/walking-pad-buying-guide/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad C2 Review',
      blurb: 'KingSmith’s narrowest fold-in-half pad: size, 220 lb limit, the motor conflict and dated prices.',
      url: '/walkingpad-c2-review/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Costco’s walking pad is a KingSmith, and the reason to buy it there is the return
            policy, not the price.</strong> The Walk & Work was $399.99 on 7 November 2026, while Amazon had the closest
            KingSmith, the Z3, at $379.00 and the Z1 at $265.04 on 1 December. Costco only beat Amazon on promotion or
            clearance, and its satisfaction guarantee sets no fixed window on a walking pad.`,
    `If you are a member and want a plain, long-belted pad rated to 250 lb, buy it at Costco, ideally on promotion.
            Otherwise start with our <a href="/best-walking-pads/" class="text-[#5AA9FF] font-bold no-underline">best
            walking pads</a>, and if you want a hill, the
            <a href="/best-walking-pads-with-incline/" class="text-[#5AA9FF] font-bold no-underline">walking pads with
            incline</a>.`,
  ],
};
