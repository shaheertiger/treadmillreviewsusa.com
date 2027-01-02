const th = (cells, extra = '') =>
  `<tr>${cells.map((c) => `<th class="text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4${extra}">${c}</th>`).join('')}</tr>`;
const tr = (cells) =>
  `<tr>${cells.map((c) => `<td class="border-b border-gray-100 py-2 pr-4 text-gray-700">${c}</td>`).join('')}</tr>`;
const table = (head, rows) => `<div class="not-prose overflow-x-auto my-8"><table class="min-w-[480px] w-full text-sm border-collapse">
            <thead>
              ${th(head)}
            </thead>
            <tbody>
              ${rows.join('\n              ')}
            </tbody>
          </table></div>`;

export default {
  slug: 'walkingpad-a1-pro-review',
  title: 'WalkingPad A1 Pro Review (2026): Specs, Price, Is It Still Sold?',
  description: "The WalkingPad A1 Pro is still sold at $499 and folds to 32.5 in. long. Check whether it is the 230 or 300 lb version, and compare the $299 Z1 and $399 C2.",
  crumbLabel: 'WalkingPad A1 Pro Review',
  kicker: 'Model Review',
  updated: 'December 2026',
  updatedLong: 'December 28, 2026',
  published: '2026-11-05',
  modified: '2026-12-28',
  socialProof: '1.2k',
  h1: ['WalkingPad A1 Pro', 'Under-Desk Treadmill Review'],
  standfirst:
    'The A1 Pro is the fold-in-half walking pad that made KingSmith’s name, and it is still on sale from WalkingPad in late 2026 even as other retailers drop it. This review sets out what the maker and independent sources agree on, the figures they do not, which of its two weight versions you are looking at, and whether a newer WalkingPad is the better buy.',
  ctas: [
    { label: 'Is It Still Sold?', href: '#still-sold' },
    { label: 'The Specifications', href: '#specifications' },
  ],
  tags: [
    'walkingpad a1 pro foldable under desk treadmill',
    'walkingpad a1 pro treadmill',
    'walkingpad a1 pro review',
    'walkingpad a1 pro foldable under desk treadmill reviews',
    'kingsmith walkingpad a1 pro',
  ],
  stickyCta: { text: 'See the Verdict', link: '#who-should-buy' },
  breadcrumb: { name: 'Reviews', url: '/reviews/' },
  lead: `The WalkingPad A1 Pro foldable under-desk treadmill is the machine most people picture when
          they hear "walking pad": a slim, fully assembled deck that folds in half, slides under a desk or
          sofa, and runs at walking pace from a remote or a phone. It has been on sale since 2020, and in
          2026 it sits in an odd place. Best Buy no longer sells it new and some of its Amazon listings
          have gone, yet WalkingPad’s own US store still lists it, at $499 on 5 November 2026. This page
          sets out what that means for a buyer, which figures you can rely on, and how it compares with
          the cheaper and newer pads in WalkingPad’s own range.`,
  products: [
    {
      id: "walkingpad-z1r",
      name: "WalkingPad Z1R",
      category: "Closest on Amazon: a Fold-in-Half WalkingPad With a Handle",
      badge: "Closest on Amazon",
      priceRange: "About $359 (Amazon, 6 Nov 2026)",
      specs: "57.7 lb net (WalkingPad) · 47.6 x 15.7 in. walking area · 1–5 mph · 242 lb capacity · removable handle · folds in half",
      pros: [
        "The longest walking area here, 47.6 inches, at under 60 lb",
        "Folds 180 degrees, so it stores in half the length of a flat pad",
        "A removable handle for steadier walking, and a 5 mph top speed for a brisk walk or light jog",
        "Capacity and speed agree between the Amazon listing and WalkingPad’s site",
      ],
      cons: [
        "WalkingPad’s own pages give two different motor ratings, so we have not printed one",
        "A 242 lb limit leaves little margin for heavier walkers",
        "No incline",
      ],
      bottomLine: "The fold-in-half WalkingPad to buy on Amazon if you want what the A1 Pro does, with a removable handle and a slightly higher top speed.",
      description: "The A1 Pro is sold through WalkingPad's own store rather than on Amazon US, and Amazon's WalkingPad listings pool several models, so this card shows the closest fold-in-half WalkingPad that Amazon sells under its own name; its figures are those checked for our lightweight treadmill guide. The Z1R is WalkingPad's Z1 with a handle, and, like the A1 Pro, it folds in half for storage. WalkingPad's product page gives a net weight of 57.7 lb, a 47.6 by 15.7-inch walking area and a 242 lb maximum user weight, and the Amazon listing gives the same capacity, a speed range of 1 to 5 mph from a brushless motor, an eight-layer belt, a deck described as about 1.69 inches thick, a 180-degree fold and a handle bar that installs or comes off in seconds. A belt of nearly 48 inches is long for a pad, enough for a natural walking stride for most people and an easy jog at the top of the speed range; the handle helps with balance when you step on or speed up. Folded in half, it is short enough to carry more comfortably than a flat pad and to slide under a bed. The figure we have not printed is the motor: WalkingPad's specification table lists 0.75 HP while its marketing copy says 1.5 HP. There is no incline. Amazon showed it at $359.00 on 6 November 2026.",
    },
    {
      id: 'walkingpad-z1',
      name: 'WalkingPad Z1',
      category: 'Cheaper Fold-in-Half Pad',
      badge: 'Best Value Alternative',
      amazonUrl: 'https://www.amazon.com/s?k=WalkingPad+Z1+Treadmill&tag=sktiger-20',
      reviewUrl: '/walkingpad-z1-review/',
      priceRange: '$299 at WalkingPad (5 Nov 2026)',
      specs: '47.6 x 15.7 in. walking area · 1-4 mph · 242 lb capacity · about 51 lb · folds in half',
      pros: [
        'Folds in half like the A1 Pro for $200 less at WalkingPad’s 5 November prices',
        'About 12 lb lighter, which matters if you move it daily',
        'Slightly higher top speed (4 mph) on WalkingPad’s figures',
      ],
      cons: [
        'Lower weight limit (242 lb) than the 300 lb A1 Pro',
        'A narrower walking area, by about an inch',
        'Several Amazon listings in circulation, so check the seller',
      ],
      bottomLine:
        'The better buy for most walkers under about 240 lb who want the fold-in-half design without paying A1 Pro money.',
      description:
        'The Z1 is WalkingPad’s newer, cheaper fold-in-half pad. In our October 2026 review WalkingPad and an independent review agreed on a 47.6 by 15.7-inch walking area, a 1 to 4 mph speed range, a 242 lb limit and a weight of about 51 lb. It folds in half for storage like the A1 Pro and uses the same KS Fit app. On 5 November 2026 WalkingPad listed it at $299 against a $329 reference price.',
    },
    {
      id: 'walkingpad-c2',
      name: 'WalkingPad C2',
      category: 'Fold-in-Half Pad in Colours',
      badge: 'Middle Option',
      amazonUrl: 'https://www.amazon.com/s?k=WalkingPad+C2+Treadmill&tag=sktiger-20',
      priceRange: '$399 at WalkingPad (5 Nov 2026)',
      specs: '47.2 x 15.7 in. walking area · 220 lb capacity · about 55 lb · folds in half',
      pros: [
        'The same fold-in-half format, $100 below the A1 Pro at WalkingPad on the day',
        'Sold in several colours, and in bundles with KingSmith standing desks',
        'Lighter than the A1 Pro',
      ],
      cons: [
        'The lowest weight limit of the three at 220 lb',
        'A narrower walking area than the A1 Pro',
        'Costs $100 more than the Z1 for similar figures',
      ],
      bottomLine:
        'Worth it mainly for the colour choice or a desk bundle; on figures alone the Z1 is cheaper and the A1 Pro carries more weight.',
      description:
        'The C2 is another WalkingPad fold-in-half pad, sold in white, black, red and yellow (blue was out of stock on 5 November 2026) and in bundles with KingSmith desks. In our October 2026 quiet walking pad roundup we confirmed a 47.2 by 15.7-inch walking area, a 220 lb limit and a unit weight of about 55 lb. WalkingPad listed it at $399 against a $599 reference price on 5 November 2026.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'WalkingPad A1 Pro: The Short Answer',
      products: true,
      html: `          <p>
            <strong>The WalkingPad A1 Pro is a well-proven fold-in-half walking pad that is still worth
            buying in 2026 if folding storage matters to you, but only at around $499 and only once you
            have checked which weight version you are getting.</strong> It walks, it does not run, and it
            has no incline. What it does well is disappear: folded, it is about 32.5 inches long and
            5 inches tall.
          </p>
          <p>
            The A1 Pro is sold through WalkingPad's own store rather than on Amazon US, so the card
            below shows the closest fold-in-half WalkingPad that Amazon does sell, the Z1R.
          </p>
          <p>
            Two things have changed since most A1 Pro reviews were written. First, it is now sold in a
            230 lb and a 300 lb version under the same name, and WalkingPad’s main listing on 5 November
            2026 offered only the 300 lb one. Second, WalkingPad’s own range has filled in underneath it:
            the Z1 folds the same way for $299, and the C2 for $399. The A1 Pro’s case against them is its
            higher weight limit and its slightly wider deck.
           If you are choosing between the two brands, our <a href="/merach-vs-kingsmith-walking-pad/" class="text-[#0F62FE] font-medium">Merach vs KingSmith walking pad</a> comparison puts the W50 and W60 against the WalkingPad Z1, C2 and A1 Pro at 26 December 2026 prices. If the smell is coming from a walking pad rather than a full treadmill, our guide to a <a href="/walking-pad-burning-smell/" class="text-[#0F62FE] font-medium">walking pad burning smell</a> covers the dry-belt, under-desk and new-pad causes specific to pads. For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>. On 28 December 2026 the Z1 was $299 and the C2 $399 on both Amazon and WalkingPad's own store; our guide to <a href="/how-much-does-a-walkingpad-cost/" class="text-[#0F62FE] font-medium">how much a WalkingPad costs</a> lists every model's price against Cyber Monday, plus shipping, return-label and warranty costs. Only three WalkingPads tilt at all (the G5i, the Massage Step and the W1 Plus), and our guide to <a href="/does-walkingpad-have-incline/" class="text-[#0F62FE] font-medium">whether WalkingPad has an incline option</a> checks every model, manual or powered, with 2 Jan 2027 prices.</p>
          <p>
            We have not tested the A1 Pro. What follows is what WalkingPad’s figures, an independent
            long-term review, a spec tracker and retailer listings show, with the places they disagree
            set out rather than smoothed over.
          </p>`,
    },
    {
      id: 'still-sold',
      heading: 'Is the WalkingPad A1 Pro Still Sold?',
      html: `          <p>
            Yes, by WalkingPad itself. On 5 November 2026 WalkingPad’s US store showed the A1 Pro Foldable
            Under Desk Treadmill as in stock at $499, against a $699 reference price, with a <a href="/treadmill-black-friday-deals/" class="text-[#0F62FE] font-medium" data-autolink>Black Friday</a>
            label. A second WalkingPad product page for the same machine, which offers a choice of 230 lb
            and 300 lb versions, also showed $499 and an add-to-cart button. The product was first
            published on WalkingPad’s store in April 2020, which makes it one of the oldest walking pads
            still on sale from its maker.
          </p>
          <p>
            Elsewhere the picture is thinner. Best Buy’s listing says the A1 Pro is no longer available
            new. An independent tracker reported in August 2026 that <a href="/kingsmith-walkingpad/" class="text-[#0F62FE] font-medium" data-autolink>KingSmith</a>’s other storefront showed it
            out of stock and that two of its Amazon listings had stopped working, which it put down to
            Amazon consolidating listings rather than the product ending. Amazon reviews for WalkingPad
            pads are also pooled across several models on one listing, so a star rating you see next to
            "A1 Pro" may not be about the A1 Pro at all.
          </p>
          <p>
            What this means in practice:
          </p>
          <ul>
            <li><strong>Buying new:</strong> WalkingPad’s own store is the one place we could confirm it on sale on the day. The Amazon button on this page runs a search, because we could not tie a current Amazon listing to this exact model and version.</li>
            <li><strong>Buying from a third-party seller:</strong> check the weight rating on the listing and on the box label, and check who handles the warranty, since a one-year warranty is only useful if the seller will honour it.</li>
            <li><strong>Buying used:</strong> the A1 Pro is common on local marketplaces because it has been around for six years. Our <a href="/where-to-buy-a-used-treadmill/" class="text-[#0F62FE] font-medium">guide to buying a used treadmill</a> covers where to look, and the section on buying one secondhand below covers what to check on this model.</li>
          </ul>`,
    },
    {
      id: 'specifications',
      heading: 'WalkingPad A1 Pro Specifications, Checked',
      html: `          <p>
            The first part of the table lists figures on which WalkingPad and at least one independent
            source agree. The second part lists what is disputed or given only by WalkingPad.
          </p>
          ${table(['Specification', 'Figure', 'Status'], [
            tr(['Walking area', '47 x 16.5 in. (1200 x 415 mm)', 'WalkingPad, one review and the tracker']),
            tr(['Speed range', '0.5-3.75 mph (6 km/h); some listings round to 3.7', 'WalkingPad, one review, Best Buy']),
            tr(['Footprint in use', '56.5 x 21.5 x 5 in.', 'WalkingPad and one review (56.37 in.)']),
            tr(['Folded size', '32.5 x 21.5 x 5 in.', 'WalkingPad and the tracker']),
            tr(['Weight', '63 lb net (69.5 lb boxed)', 'WalkingPad; one review weighed 61.7 lb']),
            tr(['Incline', 'None', 'All sources']),
            tr(['Controls', 'Remote, KS Fit app, FootSense foot-position mode', 'WalkingPad and one review']),
            tr(['Warranty', '1 year', 'WalkingPad, one review and the tracker']),
            tr(['Price seen', '$499 ($699 reference)', 'walkingpad.com, 5 November 2026']),
            th(['Disputed, or WalkingPad only', 'Figure', 'Status'], ' pt-6'),
            tr(['Motor', '3.75 HP brushless (WalkingPad page); 1.25 HP (Best Buy); 2 HP (Amazon, per the tracker)', 'Conflict']),
            tr(['Maximum user weight', '230 lb or 300 lb depending on version', 'Two versions; one review advises the lower figure']),
            tr(['Belt width', '16.5 in. on the product page; 16 in. in a KingSmith parameter table, per the tracker', 'Minor conflict']),
            tr(['Noise', 'Under 65 dB (WalkingPad marketing); 40 dB (tracker)', 'Unverified']),
            tr(['Supply', '110 V', 'WalkingPad only']),
          ])}
          <p>
            The motor conflict is the one to notice. WalkingPad’s current A1 Pro page calls it a 3.75 HP
            <a href="/best-treadmills-with-brushless-motor/" class="text-[#0F62FE] font-medium" data-autolink>brushless motor</a>, Best Buy lists 1.25 HP, and the tracker reports 2 HP on Amazon, which it reads as a
            peak figure. Walking-pad motor ratings are rarely stated on a common basis, and a pad limited
            to 3.75 mph does not need much power at walking pace. We would not choose between pads on any
            of these numbers; our <a href="/treadmill-horsepower-guide/" class="text-[#0F62FE] font-medium">horsepower guide</a>
            explains why peak and continuous figures are not comparable.
          </p>`,
    },
    {
      id: 'two-versions',
      heading: 'The 230 lb and 300 lb Versions',
      html: `          <p>
            The A1 Pro has been sold with two weight ratings. The original was rated at about 220 to
            230 lb; WalkingPad now sells a version rated at 300 lb, and one of its product pages offers
            both. On 5 November 2026 the store’s main A1 Pro listing had a single option, "300 lbs", and
            its stock code ended in "A1PLUS". WalkingPad’s page also mentions an "A1 Plus" in an image
            label without describing it as a separate product. We read that as the 300 lb build sold under
            the A1 Pro name, but WalkingPad does not say so, and we could not find a published list of what
            else differs between the two.
          </p>
          <p>
            Two points follow. If you weigh more than about 220 lb, make sure the listing, the box and the
            label on the machine all say 300 lb before you pay. And treat the weight limit as a ceiling,
            not a target: Treadmill Review Guru, after more than a year with an A1 Pro, suggested the lower
            figure is the more realistic one for long-term durability and cautioned users above about
            250 lb. Heavier walkers have better-suited options in our
            <a href="/best-walking-pads-for-heavy-people/" class="text-[#0F62FE] font-medium">walking pads for heavy people</a>
            roundup, several of them rated to 350 or 400 lb.
          </p>`,
    },
    {
      id: 'living-with-it',
      heading: 'Folding, Speed Control and Daily Use',
      html: `          <p>
            The A1 Pro’s defining feature is the fold. The deck hinges in the middle and folds to roughly
            half its length, so it fits in a cupboard or under a bed where an unfolded pad would not. Two
            front wheels let you tip it and roll it. At about 63 lb it is light enough for most adults to
            move, but heavier than most single-piece pads; if you will move it every day, the Z1’s roughly
            51 lb is worth weighing up.
          </p>
          <p>
            The trade-off of a hinge is that it sits under your feet. The long-term review we read says the
            fold can be felt while walking. That is not a fault, but it is a reason to stand on one before
            you buy if you can.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Speed control</h3>
          <p>
            There are three ways to set the speed. The remote and the free KS Fit app work as you would
            expect. FootSense, WalkingPad’s automatic mode, speeds the belt up when you walk towards the
            front and slows it when you drift back. The same review found it hard to hold a steady pace in
            automatic mode on a deck this size, which matches what owners of other foot-sensing pads
            report; most people who walk at a desk use manual mode. That review also reports that the top
            speed is only available after pairing with the app. Keep the remote somewhere safe: if it is
            lost, you are relying on the app until you buy a replacement. If a remote that was paired stops working, our <a href="/walkingpad-troubleshooting/" class="text-[#0F62FE] font-medium">guide to WalkingPad faults</a> walks through pairing it again.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">At a desk</h3>
          <p>
            The A1 Pro has no handrail or console, so it works best under a standing desk, where the desk
            gives you something to steady yourself on. Set the desk height for walking rather than
            standing; our <a href="/standing-desk-height-for-walking-pad/" class="text-[#0F62FE] font-medium">desk height guide</a>
            explains the difference. A 16.5-inch belt is fine for walking in a straight line but narrow if
            you turn to a second monitor, which the long-term review also notes. Walking pads are built for
            this kind of steady, moderate use, not for running, as our guide on
            <a href="/can-you-run-on-a-walking-pad/" class="text-[#0F62FE] font-medium">running on a walking pad</a>
            explains.
          </p>`,
    },
    {
      id: 'reviews-say',
      heading: 'What Independent Reviews Report',
      html: `          <p>
            Search results for "WalkingPad A1 Pro foldable <a href="/under-desk-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>under desk treadmill</a> reviews" are mostly
            retailer pages and pooled Amazon ratings. We list a point here only when it comes from an
            independent review or recurs across sources.
          </p>
          <ul>
            <li><strong>Compact and easy to store.</strong> Every source we read singles out the fold and the 5-inch height.</li>
            <li><strong>Sturdy and quiet for its size.</strong> The long-term review describes it as both; neither WalkingPad’s "under 65 dB" nor the tracker’s 40 dB is a measurement we can check.</li>
            <li><strong>Narrow for some users.</strong> At 16.5 inches it is wider than many pads but narrower than a 20-inch treadmill belt.</li>
            <li><strong>Walking, not long-distance or running use.</strong> The review describes it as unsuited to jogging, running or very long daily sessions.</li>
            <li><strong>Automatic mode takes practice.</strong> Steady pace is easier by remote or app.</li>
          </ul>
          <p>
            Be careful with star ratings. The tracker found that Amazon pools reviews for the A1 Pro in both
            weight versions with the P1 and Z1, so a rating next to the A1 Pro name can describe a different
            machine. Our guide to
            <a href="/how-to-read-treadmill-reviews/" class="text-[#0F62FE] font-medium">reading treadmill reviews</a>
            covers pooled listings and other traps.
          </p>`,
    },
    {
      id: 'vs-newer',
      heading: 'A1 Pro vs Z1, C2 and R3',
      html: `          <p>
            Prices are those on WalkingPad’s US store on 5 November 2026. Z1 and C2 figures were checked
            for our October 2026 pages.
          </p>
          ${table(['Published figure', 'A1 Pro', 'Z1', 'C2'], [
            tr(['Walking area', '47 x 16.5 in.', '47.6 x 15.7 in.', '47.2 x 15.7 in.']),
            tr(['Top speed', '3.75 mph', '4 mph', 'About 3.7 mph']),
            tr(['Max user weight', '230 or 300 lb', '242 lb', '220 lb']),
            tr(['Weight', 'About 63 lb', 'About 51 lb', 'About 55 lb']),
            tr(['Folds in half', 'Yes', 'Yes', 'Yes']),
            tr(['Price at WalkingPad', '$499', '$299', '$399']),
          ])}
          <p>
            <strong>Z1.</strong> The same idea, newer and $200 cheaper, with a slightly higher top speed and
            a lighter frame. It gives up width and weight rating. For a walker under about 240 lb it is the
            better value; our <a href="/walkingpad-z1-review/" class="text-[#0F62FE] font-medium">WalkingPad Z1 review</a>
            sets out its figures and the motor and noise claims that do not hold up.
          </p>
          <p>
            <strong>C2.</strong> Close to the Z1 on figures, $100 more, with colour choices and desk
            bundles. Buy it for those reasons rather than for the hardware.
          </p>
          <p>
            <strong>R3.</strong> Amazon describes the R3 family as a newer model than the A1 Pro, but it is a
            different kind of machine: a wider, faster pad that does not fold in half. WalkingPad listed the
            R3 at $649 for a 265 lb version and $699 for a 330 lb version on 5 November. If you want a little
            jogging and have room to store a full-length deck, it is worth a look; if folding is the point,
            it is not a replacement.
          </p>
          <p>
            Pads from other brands, including incline models and ones with a handrail, are ranked in our
            <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium">best walking pads</a> roundup, and our
            <a href="/walking-pad-vs-treadmill/" class="text-[#0F62FE] font-medium">walking pad vs treadmill</a>
            guide covers when a full treadmill is the better buy.
          </p>`,
    },
    {
      id: 'buying-used',
      heading: 'Buying a WalkingPad A1 Pro Secondhand',
      html: `          <p>
            Because the A1 Pro has been on sale for six years, a lot of them are on resale sites. A used
            one can be good value, but a walking pad’s warranty rarely transfers, and the parts that wear
            are the belt, the deck and the motor. Check these before you hand over money:
          </p>
          <ol>
            <li><strong>The weight rating on the label.</strong> The label under or behind the deck should say whether it is the 230 lb or the 300 lb version. Sellers often do not know.</li>
            <li><strong>Run it at full speed for several minutes.</strong> Listen for grinding or a rising whine, and watch for the belt hesitating when you step on. Our guide to a <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">belt that slows when you step on it</a> explains what that means.</li>
            <li><strong>Check the belt for fraying and drift.</strong> A belt that wanders to one side needs adjusting and may have been neglected.</li>
            <li><strong>Fold and unfold it.</strong> The hinge should lock firmly with no play.</li>
            <li><strong>Ask for the remote and the safety items.</strong> A missing remote means relying on the app.</li>
            <li><strong>Ask about lubrication.</strong> Walking pads need occasional silicone under the belt; our <a href="/how-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">walking pad lubrication guide</a> covers how and how often.</li>
          </ol>
          <p>
            On price, a used A1 Pro only makes sense well below WalkingPad’s $499 new price, because a new
            Z1 is $299 with a warranty. Our <a href="/used-treadmill-buying-checklist/" class="text-[#0F62FE] font-medium">used treadmill checklist</a>
            covers the general checks, and <a href="/how-long-do-walking-pads-last/" class="text-[#0F62FE] font-medium">how long walking pads last</a>
            helps you judge how much life an older one has left.
          </p>`,
    },
    {
      id: 'who-should-buy',
      heading: 'Who Should Buy the WalkingPad A1 Pro',
      html: `          <p>
            <strong>Buy it if folding storage is essential and you weigh more than the Z1 allows.</strong>
            The 300 lb version’s rating and the 16.5-inch belt are the real reasons to pay $200 more than
            the Z1.
          </p>
          <p>
            <strong>Buy the Z1 instead</strong> if you are under about 240 lb and want the same fold for
            less, or if you will move the pad every day and want it lighter.
          </p>
          <p>
            <strong>Look beyond WalkingPad</strong> if you want incline, a handrail, a top speed above
            4 mph or a weight rating above 300 lb; our roundups of
            <a href="/best-walking-pads-with-incline/" class="text-[#0F62FE] font-medium">walking pads with incline</a>
            and <a href="/best-walking-pads-with-handrail/" class="text-[#0F62FE] font-medium">walking pads with a handrail</a>
            cover those.
          </p>
          <p>
            <strong>Buy it at $499 or less.</strong> WalkingPad’s $699 reference price is not what it sells
            for, and our <a href="/black-friday-walking-pad-deals/" class="text-[#0F62FE] font-medium">walking pad Black Friday guide</a>
            explains how to judge a November discount.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Is the WalkingPad A1 Pro discontinued?',
      a: 'Not by WalkingPad. On 5 November 2026 WalkingPad’s US store listed the A1 Pro as in stock at $499 against a $699 reference price. Best Buy no longer sells it new and some Amazon listings have gone, so availability elsewhere is patchy.',
    },
    {
      q: 'What is the weight limit of the WalkingPad A1 Pro?',
      a: 'It depends on the version. The A1 Pro is sold in a 230 lb and a 300 lb version, and on 5 November 2026 WalkingPad’s main listing offered only the 300 lb one. Check the listing and the label on the machine. One long-term review suggests the lower figure is the more realistic one for durability.',
    },
    {
      q: 'How fast does the WalkingPad A1 Pro go?',
      a: 'WalkingPad lists 0.5 to 3.75 mph (6 km/h); some listings round it to 3.7 mph. It is a walking machine with no incline. One review reports that the top speed is only available after pairing the pad with the KS Fit app.',
    },
    {
      q: 'What motor does the WalkingPad A1 Pro have?',
      a: 'Sources disagree. WalkingPad’s current page calls it a 3.75 HP brushless motor, Best Buy lists 1.25 HP, and an independent tracker reports 2 HP on Amazon. Because the figures conflict we do not quote one, and at walking speeds the rating matters less than the weight limit and warranty.',
    },
    {
      q: 'WalkingPad A1 Pro vs Z1: which should I buy?',
      a: 'Both fold in half. The A1 Pro has a slightly wider 16.5-inch walking area and a 300 lb version; the Z1 is about 12 lb lighter, reaches 4 mph and is rated at 242 lb. On 5 November 2026 WalkingPad sold the A1 Pro at $499 and the Z1 at $299, so the Z1 is the better value for walkers under about 240 lb.',
    },
    {
      q: 'Does the WalkingPad A1 Pro need assembly?',
      a: 'No. WalkingPad lists it as fully assembled. Unfold it, plug it into a 110 V outlet, and pair the remote or the KS Fit app.',
    },
  ],
  mistakesHeading: 'Common Mistakes Buying a WalkingPad A1 Pro',
  mistakesIntro:
    'The A1 Pro is simple to buy, but these errors catch people out because of its age and its two versions.',
  mistakes: [
    {
      title: 'Not checking which weight version you are buying',
      body: 'The 230 lb and 300 lb versions share a name. If you are over about 220 lb, confirm 300 lb on the listing, the box and the machine label before paying.',
    },
    {
      title: 'Trusting a pooled star rating',
      body: 'Amazon pools reviews for several WalkingPad models on one listing, so a rating shown next to the A1 Pro may be about the Z1 or P1. Read the reviews themselves, or an independent review.',
    },
    {
      title: 'Paying close to the reference price',
      body: 'WalkingPad shows $699 as the reference and sold it at $499 on 5 November 2026. A third-party listing near $699 is not a bargain, and a used one should cost well under $499.',
    },
    {
      title: 'Buying a fold-in-half pad when you do not need the fold',
      body: 'The hinge is the reason to buy an A1 Pro and the part you feel underfoot. If you have room to store a flat pad, a single-piece deck may be cheaper and feel more solid.',
    },
  ],
  relatedHeading: 'Related Reviews &amp; Guides',
  related: [
    {
      kicker: 'Model Review',
      title: 'WalkingPad Z1 Review',
      blurb: 'The cheaper fold-in-half WalkingPad: what its figures say and what they do not.',
      url: '/walkingpad-z1-review/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Walking Pads',
      blurb: 'Six walking pads checked against their makers and independent sources.',
      url: '/best-walking-pads/',
    },
    {
      kicker: 'Heavier Users',
      title: 'Best Walking Pads for Heavy People',
      blurb: 'Pads rated to 350 and 400 lb, with the figures that matter for durability.',
      url: '/best-walking-pads-for-heavy-people/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Foldable Walking Pads',
      blurb: 'Seven walking pads that fold in half, ranked by folded size, with clearance under furniture.',
      url: '/best-foldable-walking-pads/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad C2 Review',
      blurb: 'KingSmith’s narrowest fold-in-half pad: size, 220 lb limit, the motor conflict and dated prices.',
      url: '/walkingpad-c2-review/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The WalkingPad A1 Pro is still on sale from WalkingPad and still a sound
            fold-in-half walking pad</strong>, with a 47 by 16.5-inch deck, a 300 lb version and a folded length
            of about 32.5 inches. It walks only, it has no incline, and its motor rating is disputed.`,
    `Buy it at $499 or less, confirm the 300 lb version if you need it, and compare it with the
            <a href="/walkingpad-z1-review/" class="text-[#5AA9FF] font-bold no-underline">WalkingPad Z1</a>,
            which folds the same way for $200 less and suits most walkers under about 240 lb.`,
  ],
};
