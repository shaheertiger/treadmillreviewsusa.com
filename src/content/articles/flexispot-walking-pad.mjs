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
  slug: 'flexispot-walking-pad',
  title: 'FlexiSpot Walking Pad (2026): 4 Models, Prices and Desk Fit',
  description:
    '4 FlexiSpot walking pads cost $179.99 to $319.99 on its store on 1 Dec 2026; only the FoldX is on Amazon, at $247.99. Specs, gaps and desk fit.',
  crumbLabel: 'FlexiSpot Walking Pad',
  breadcrumb: { name: 'Brands', url: '/brands/' },
  kicker: 'Brand Guide',
  updated: 'December 2026',
  updatedLong: 'December 27, 2026',
  published: '2026-12-01',
  modified: '2026-12-27',
  h1: ['FlexiSpot Walking Pad:', 'Four Models, Prices and Desk Fit'],
  standfirst:
    'FlexiSpot, the standing-desk maker, sold four walking pads on its US store on 1 December 2026, from $179.99 (MotionX) to $319.99 (MotionX Ultra, 12% auto incline). Only one, the fold-in-half FoldX, is on Amazon, where it was $247.99 against $269.99 on FlexiSpot’s own store. The FoldX is the one to consider if storage matters; its 39.4-inch walking area and 3.7 mph top speed make it a pad for shorter strides and slow desk walking.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'Prices', href: '#prices' },
  ],
  tags: [
    'flexispot walking pad',
    'flexispot treadmill',
    'flexispot foldx',
    'flexispot motionx',
    'flexispot under desk treadmill',
    'flexispot auto incline walking treadmill',
    'flexispot wpm03',
    'flexispot standing desk and walking pad',
  ],
  stickyCta: { text: 'See the Models', link: '#picks' },
  lead: `FlexiSpot is best known for electric standing desks, and its walking pads are sold as the other half of a
          moving workstation. On 1 December 2026 its US store listed four of them: the fold-in-half FoldX (WP01), the
          basic MotionX (WPM02), the MotionX Pro 2-in-1 with a fold-down handrail (WPS02) and the MotionX Ultra with a
          12% automatic incline (WPM03). Amazon US, searched the same day under six different phrasings, carried only the
          FoldX. This page reads all four: what each one states, what the pages leave out or contradict, what each cost on
          Amazon and on flexispot.com on 1 December 2026, how high a desk each needs, and which pads from other brands are
          worth comparing. We compared listings and FlexiSpot’s own product pages; we have not tested a FlexiSpot pad
          hands-on, and we did not read owner reviews for this page. If you are still choosing a desk, start with our
          <a href="/best-treadmill-desks/" class="${a}">best treadmill desks</a>.`,
  products: [
    {
      id: 'flexispot-foldx',
      name: 'FLEXISPOT Foldable Walking Pad Treadmill',
      category: 'The Fold-in-Half FoldX, the Only FlexiSpot Pad on Amazon',
      badge: 'Best FlexiSpot Walking Pad',
      priceRange: 'About $248 (Amazon, 1 Dec 2026); $269.99 at FlexiSpot',
      specs: 'Folds to 21.6 x 28 x 5.7 in. · 264 lb · 0.8–4 mph on Amazon, 0.6–3.7 mph on FlexiSpot’s page · 16.1 x 39.4 in. walking area · brushless motor · 47.84 lb · 2-year warranty on FlexiSpot’s page',
      pros: [
        'Folds in half to 21.6 x 28 inches, one of the smallest folded sizes we have recorded',
        'Brushless motor and no assembly, with built-in wheels',
        'FlexiSpot’s page states a two-year warranty',
        '$22 cheaper on Amazon than on FlexiSpot’s store on 1 December 2026',
      ],
      cons: [
        'A 39.4-inch walking area, about 8 inches shorter than a WalkingPad Z1’s belt',
        'Speed range disagrees: 0.8–4 mph on Amazon, 0.6–3.7 mph on FlexiSpot’s page',
        'The Amazon listing promises only a 30-day replacement, not the two-year warranty',
        'No motor rating in horsepower on either page',
      ],
      bottomLine:
        'The FlexiSpot to buy if the pad must fold away under a bed or sofa; shorter walkers at slow desk speeds get the most from it.',
      description:
        'FlexiSpot calls this pad the FoldX (model WP01) on its own store; on Amazon it is the FLEXISPOT Foldable Walking Pad Treadmill. The Amazon listing (checked 1 December 2026) gives a folded size of 21.6 by 28 by 5.7 inches, a quiet brushless motor, a 264 lb capacity, 0.8 to 4 mph with a remote, no assembly, built-in wheels and free replacement within 30 days for a quality issue. FlexiSpot’s product page the same day gave the same 264 lb, a 16.1 by 39.4-inch walking area, 0.6 to 3.7 mph, a size of 21.6 by 4.4 by 28 to 46.7 inches, a weight of 47.84 lb and a two-year warranty, and warns against using it on carpet or rugs. Amazon had the dark grey version at $247.99; FlexiSpot’s store had the Black Trim version at $269.99 against a $339.99 list price.',
    },
    {
      id: 'flexispot-e6-desk',
      name: 'FLEXISPOT E6 Standing Desk 55 x 28',
      category: 'The FlexiSpot Desk to Pair With It',
      badge: 'Desk to Pair',
      priceRange: 'About $244 (Amazon, 1 Dec 2026)',
      specs: '23.6–48.8 in. height · 55.1 x 27.5 in. desktop · dual motors, 3-stage legs · 220 lb lift · 5-year frame and motor, 2-year electronics (per the Amazon listing)',
      pros: [
        'A 48.8-inch top height, enough for walkers up to about 5 ft 8 in. on the FoldX by our formula',
        'Dual motors and three-stage legs for $243.66',
        'A 55-inch desktop, wide enough to keep a pad’s front end clear of the legs',
        'Five years on frame and motor stated on the listing',
      ],
      cons: [
        'Too low for most walkers over about 5 ft 9 in. on any FlexiSpot pad',
        'The listing says it suits a 6 ft 5 in. adult; that is at floor level, not on a pad',
        'Electronics are covered for two years only',
      ],
      bottomLine:
        'A sensible budget desk for a FlexiSpot pad if you are of average height or shorter; taller walkers need a desk that rises past 50 inches.',
      description:
        'This card is the desk half of a FlexiSpot setup. The Amazon listing (checked 1 December 2026) gives a 55.1 by 27.5-inch one-piece desktop, dual motors under 50 dB, three-stage legs that move from 23.6 to 48.8 inches, a 220 lb lifting capacity, four memory presets, and a five-year guarantee on frame and motor with two years on the control panel and electronics. It was $243.66. A walking pad lifts you by its deck height, so the top of the range matters more than usual: the desk-fit table below works out who it suits on each FlexiSpot pad.',
    },
    {
      id: 'walkingpad-z1',
      name: 'WalkingPad Z1',
      category: 'The Fold-in-Half Pad With a Longer Belt',
      badge: 'Longer Belt',
      priceRange: 'About $265 (Amazon, 1 Dec 2026)',
      specs: 'Folds in half · 47.6 in. belt length · 1–4 mph · 242 lb max user · 4.1 in. tall · about 50 lb · brushless motor (per the Amazon listing)',
      pros: [
        'A 47.6-inch belt length, about 8 inches more than the FoldX’s walking area',
        'A 4.1-inch deck, lower than the FoldX’s 4.4-inch stated height',
        'From the brand that started the fold-in-half category',
      ],
      cons: [
        '$17 more than the FoldX on Amazon on 1 December 2026',
        'A 242 lb rating, 22 lb lower than the FoldX',
        'One-year warranty on WalkingPad’s own pages (30 Nov 2026), against FlexiSpot’s two',
      ],
      bottomLine:
        'The fold-in-half pad to buy instead of the FoldX if you are tall or take long strides and weigh under 242 lb.',
      description:
        'The WalkingPad Z1 is the pad most FoldX shoppers will also look at. Its Amazon listing (checked 1 December 2026) gives a fold-in-half design, a 4.1-inch profile, about 50 lb, a 242 lb capacity, a 47.6-inch walking belt length, 1 to 4 mph and a brushless motor. It was $265.04, the same price this site recorded on 30 November. Our WalkingPad Z1 review and KingSmith WalkingPad guide cover it in depth.',
    },
    {
      id: 'jagjog-foldable-walking-pad',
      name: 'JAGJOG Foldable Walking Pad Treadmill',
      category: 'A Cheaper Fold-in-Half Pad Rated to 300 lb',
      badge: 'Higher Capacity',
      priceRange: 'About $240 (Amazon, 1 Dec 2026)',
      specs: 'Folds to 28.3 x 19.5 x 6 in. · 300 lb · 0.6–4.0 mph · 550 W · FitShow app and remote (per the Amazon listing)',
      pros: [
        'A 300 lb rating, 36 lb more than the FoldX, for $8 less',
        'A similar folded length, 28.3 inches',
        'App tracking through FitShow as well as a remote',
      ],
      cons: [
        'No belt or walking-area size in the bullets; the deck is 47.3 inches end to end',
        'No warranty term in the listing bullets',
        'A smaller, Amazon-first brand',
      ],
      bottomLine:
        'Worth comparing with the FoldX if you need a higher weight rating in a fold-in-half pad and can live without a stated warranty.',
      description:
        'The JAGJOG is the closest Amazon rival to the FoldX on folded size. Its listing (checked 1 December 2026) says the deck folds nearly in half, from 47.3 by 19.5 by 3.9 inches to 28.3 by 19.5 by 6 inches, with a locking plate; it gives 0.6 to 4.0 mph, a 550 W motor, a 300 lb capacity, FitShow app support, a remote and four adjustable feet, and arrives mostly assembled with lubricating oil. It was $239.99. The listing bullets give no warranty term.',
    },
    {
      id: 'urevo-strol-2e-pro',
      name: 'UREVO Strol 2E Pro Smart Walking Pad',
      category: 'A Cheaper Alternative to the MotionX Pro 2-in-1',
      badge: 'Cheaper 2-in-1',
      priceRange: 'About $161 (Amazon, 1 Dec 2026)',
      specs: '12% incline · 0.6–6.2 mph handle up, 0.6–4 mph handle down · safety handle · UREVO Sport app · remote (per the Amazon listing)',
      pros: [
        'The same two speed ranges FlexiSpot states for the MotionX Pro, plus a stated 12% incline',
        '$58.50 less than the MotionX Pro on FlexiSpot’s store on 1 December 2026',
        'Sold on Amazon, with Amazon’s return window',
      ],
      cons: [
        'No maximum user weight in the listing bullets',
        'The incline is not described as powered',
        'UREVO’s warranty wording varies between its pages',
      ],
      bottomLine:
        'If the MotionX Pro’s fold-down handrail and 6.2 mph jogging mode are what you want, this listing offers the same speeds and an incline for less.',
      description:
        'FlexiSpot’s MotionX Pro is store-only, so this is the nearest Amazon pick. The UREVO Strol 2E Pro listing (checked 1 December 2026) gives a 12% incline, a safety handle, an open running mode at 0.6 to 6.2 mph and a folded walking mode at 0.6 to 4 mph, the UREVO Sport app, a remote with a one-key mute and a magnetic back, and asks owners to lubricate every 125 miles. It was $161.49. Those speed figures are identical to the ones FlexiSpot states for the MotionX Pro; we cannot say whether the two share a design.',
    },
    {
      id: 'urevo-smart-walking-pad',
      name: 'UREVO Smart Walking Pad',
      category: 'A Cheaper Alternative to the Basic MotionX',
      badge: 'Cheapest Alternative',
      priceRange: 'About $133 (Amazon, 1 Dec 2026)',
      specs: '0.6–4 mph · 265 lb max user · 15 x 39.8 in. belt · 2.5 HP · 4.1 in. tall · app and remote (per the Amazon listing)',
      pros: [
        'A 265 lb rating against the MotionX’s 220 lb, for $47 less',
        'A 39.8-inch belt, 2 inches longer than the MotionX’s walking area',
        'App tracking and a remote',
      ],
      cons: [
        'Does not fold',
        'The 2.5 HP figure is not described as peak or continuous',
        'No warranty term in the listing bullets',
      ],
      bottomLine:
        'For a flat, non-folding desk pad, this is the better-specified buy at a lower price than the basic MotionX.',
      description:
        'The basic FlexiSpot MotionX costs $179.99 on FlexiSpot’s store and is not on Amazon. UREVO’s Smart Walking Pad listing (checked 1 December 2026) gives a 15 by 39.8-inch belt, a five-layer belt with eight silicone shock absorbers, a 2.5 HP motor, 0.6 to 4 mph, a 265 lb maximum user, a 4.1-inch profile, built-in wheels, a remote and app control. It was $132.99.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'Is a FlexiSpot Walking Pad Worth Buying? The Short Answer',
      navLabel: 'The Short Answer',
      html: `          <p>
            <strong>The FlexiSpot FoldX is worth buying if storage is the priority: at $247.99 on Amazon on 1 December
            2026 it folds in half to 21.6 by 28 inches and carries a two-year warranty on FlexiSpot’s page. FlexiSpot’s
            other three pads are sold only on its own store, and at their 1 December prices each has an Amazon rival
            that states as much or more for less.</strong>
          </p>
          ${table(600, ['If you want…', 'Buy', 'Price, 1 Dec 2026', 'Why'], [
            ['The smallest fold from FlexiSpot', 'FlexiSpot FoldX (WP01)', '$247.99 Amazon; $269.99 FlexiSpot', 'Folds to 21.6 x 28 in.; 264 lb; 2-year warranty on FlexiSpot’s page'],
            ['FlexiSpot’s only incline pad', 'FlexiSpot MotionX Ultra (WPM03)', '$319.99 FlexiSpot only', '9 levels to 12%, 275 lb, 2-year warranty'],
            ['A fold-down handrail and jogging speeds', 'UREVO Strol 2E Pro (Amazon)', '$161.49 Amazon', 'Same speed ranges as the $219.99 MotionX Pro, plus 12% incline'],
            ['A fold-in-half pad with a longer belt', `<a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1</a>`, '$265.04 Amazon', '47.6 in. belt vs the FoldX’s 39.4 in. walking area'],
            ['A desk to go with it', 'FlexiSpot E6, 55 x 28 in.', '$243.66 Amazon', 'Rises to 48.8 in.; fits walkers to about 5 ft 8 in. on the FoldX'],
          ])}
          <ul>
            <li><strong>Prices:</strong> $179.99 (MotionX), $219.99 (MotionX Pro), $269.99 (FoldX) and $319.99 (MotionX Ultra) on flexispot.com; the FoldX is $247.99 on Amazon.</li>
            <li><strong>Capacity:</strong> 220 lb (MotionX), 264 lb (FoldX), 265 lb (MotionX Pro) and 275 lb (MotionX Ultra).</li>
            <li><strong>Warranty:</strong> two years on three models, one year on the basic MotionX, per FlexiSpot’s pages.</li>
            <li><strong>Speed:</strong> all four are walking pads at 3.7 to 4 mph; only the MotionX Pro reaches 6.2 mph, with its handrail up.</li>
          </ul>
          <p>
            Two cautions apply to all four. FlexiSpot’s product pages mix in copy and specs from other machines, so read
            the SPECS tab for the model code you are buying, not the marketing panels. And the FoldX’s Amazon listing and
            FlexiSpot’s page disagree on its speed range and warranty. If you are setting up a whole desk, our
            <a href="/standing-desk-height-for-walking-pad/" class="${a}">standing desk height for a walking pad</a> guide
            gives the formula we use below.
          </p>`,
    },
    {
      id: 'who-is-flexispot',
      heading: 'Who Is FlexiSpot, and What Walking Pads Does It Sell?',
      navLabel: 'Who Is FlexiSpot?',
      html: `          <p>
            <strong>FlexiSpot is a standing-desk and office-furniture brand that also sells walking pads, positioned as
            the thing you put under its desks.</strong> Its US store, read on 1 December 2026, sells electric standing desks
            from the EN1 and E6 up to four-leg and L-shaped frames, ergonomic chairs and bed frames alongside the pads. The
            pads sit in a “Walking Pad” category with a “2-in-1 Walking Pad” sub-category, and each product page carries a
            “Perfect Fit with Walking Pad” panel showing a FlexiSpot chair whose casters sit 31.89 inches apart, so it can
            roll over a pad when you sit back down.
           If the smell is coming from a walking pad rather than a full treadmill, our guide to a <a href="/walking-pad-burning-smell/" class="text-[#0F62FE] font-medium">walking pad burning smell</a> covers the dry-belt, under-desk and new-pad causes specific to pads. For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>.</p>
          <p>
            The category page itself loads its product grid with JavaScript and showed us nothing to read, so we found the
            range through FlexiSpot’s product URLs and confirmed each page loaded on 1 December 2026. Four pads were live
            with prices:
          </p>
          <ul>
            <li><strong>FoldX (WP01)</strong>, the 180-degree fold-in-half pad, at flexispot.com/foldable-walking-treadmil-wp01.</li>
            <li><strong>MotionX (WPM02)</strong>, the basic flat pad, at flexispot.com/under-desk-walking-treadmill-wpm02.</li>
            <li><strong>MotionX Pro (WPS02)</strong>, the 2-in-1 with a handrail that folds down, at flexispot.com/flexispot-2-in-1-walking-treadmill.</li>
            <li><strong>MotionX Ultra (WPM03)</strong>, the 12% auto-incline pad, at flexispot.com/auto-incline-walking-treadmill-wpm03.</li>
          </ul>
          <p>
            Two of those pages also offer, as a second option in the same product picker, machines under other names. The
            MotionX Ultra page lists a “2S Pro with Handrail” option, with a separate Strol 2S Pro spec block (0.6 to 7.6
            mph, 265 lb, 2.5 HP peak) and a $479.99 price; the MotionX page lists a wood-grain “SP1 Lite with App” option at
            $249.99 with its own spec block. Strol is a UREVO model name, and our
            <a href="/wooden-walking-pad/" class="${a}">wooden walking pad</a> guide found FlexiSpot selling a wood-grain
            version of UREVO’s SpaceWalk E4W in October. Neither extra option appeared to be in stock on 1 December, and the
            pages do not explain the relationship between the brands, so we treat those as separate products and leave them
            out of the lineup.
          </p>
          <p>
            On Amazon US the picture is narrower. Searches on 1 December 2026 for “flexispot walking pad”, “FLEXISPOT
            treadmill”, “FLEXISPOT under desk treadmill”, “FLEXISPOT walking treadmill incline”, “FLEXISPOT standing desk
            treadmill bundle” and “FLEXISPOT walking pad black” all returned the same single FlexiSpot pad, the FoldX, plus
            FlexiSpot desks and other brands’ pads. If you want a MotionX model, FlexiSpot’s store is the only US source we
            found.
          </p>`,
    },
    {
      id: 'lineup',
      heading: 'FlexiSpot Walking Pad Models Compared',
      navLabel: 'The Models',
      html: `          <p>
            Every figure below is from the SPECS tab of each model’s FlexiSpot page on 1 December 2026, not from the
            marketing panels above it, which disagree in places (see the listing gaps section). “Height” is the overall
            product height FlexiSpot gives, which we use as the deck height in the desk-fit maths.
          </p>
          ${table(720, ['Model', 'FlexiSpot, 1 Dec 2026', 'Speed', 'Max user', 'Walking area', 'Motor (as stated)', 'Height', 'Weight', 'Warranty'], [
            ['MotionX (WPM02)', '$179.99', '0.6–4.0 mph', '220 lb', '37.8 x 15.7 in.', '1 HP', '4.3 in.', '39.7 lb', '1 year'],
            ['MotionX Pro (WPS02)', '$219.99', '0.6–6.2 mph rail up; 0.6–4 mph rail down', '265 lb', '40.5 x 15.7 in.', '2.25 HP', '3.1 in.', '46.3 lb', '2 years'],
            ['FoldX (WP01)', '$269.99 ($247.99 Amazon)', '0.6–3.7 mph', '264 lb', '39.4 x 16.1 in.', 'Brushless, no rating', '4.4 in.', '47.84 lb', '2 years'],
            ['MotionX Ultra (WPM03)', '$319.99', '0.6–4.0 mph', '275 lb', '39.4 x 16.9 in.', '2.25 HP', '6.3 in.', '56.9 lb', '2 years'],
          ])}
          <p>
            Read across and the range is tighter than the prices suggest. All four have walking areas between 37.8 and
            40.5 inches long, which is short: WalkingPad’s Z1 gives 47.6 inches and MERACH’s W50 lists 42.5. All four top
            out at 3.7 to 4 mph as walking pads, and only the MotionX Pro adds a jogging mode with its handrail raised.
            Capacity sits between 220 and 275 lb, so heavier walkers will find more headroom elsewhere.
          </p>
          <p>
            What does change is the feature on top. The FoldX folds in half; the MotionX Pro has the handrail and the
            speed; the MotionX Ultra has the incline and the highest capacity; the MotionX is the cheapest and lightest. The
            two-year warranty on three of the four is a genuine point in FlexiSpot’s favour, since many budget pads state
            one year or none. If belt length matters to you, our
            <a href="/best-walking-pads-for-tall-people/" class="${a}">best walking pads for tall people</a> lists longer
            decks.
          </p>`,
    },
    {
      id: 'picks',
      heading: 'The FlexiSpot Pad and Desk to Buy, and Four Alternatives',
      navLabel: 'The Picks',
      products: true,
      html: `          <p>
            Only the FoldX can be bought on Amazon, so it heads the picks, followed by the FlexiSpot desk we would pair
            with it. Four Amazon alternatives follow: a longer-belt and a higher-capacity fold-in-half pad, and the nearest
            Amazon rivals to the store-only MotionX Pro and MotionX. Prices are Amazon’s on 1 December 2026. The MotionX
            Ultra has no card because it is not on Amazon; its section below covers it.
          </p>`,
    },
    {
      id: 'prices',
      heading: 'FlexiSpot Walking Pad Prices: Amazon vs FlexiSpot (1 December 2026)',
      navLabel: 'Prices',
      html: `          <p>
            <strong>On 1 December 2026, the day after Cyber Monday, FlexiSpot’s store showed all four pads below their
            list prices, by $30 to $70, under a banner calling it a last chance for Cyber Monday deals. The FoldX was $22
            cheaper on Amazon than on FlexiSpot’s store.</strong>
          </p>
          ${table(700, ['Model', 'Amazon, 1 Dec 2026', 'FlexiSpot, 1 Dec 2026', 'FlexiSpot list price', 'Earlier dated price', 'Cheaper at'], [
            ['FoldX (WP01)', '$247.99 (dark grey)', '$269.99 (Black Trim); Woodgrain Trim $339.99, not in stock', '$339.99', '$237.49 Amazon, 24 Nov; $247.99 Amazon, 30 Nov', 'Amazon, by $22'],
            ['MotionX (WPM02)', 'Not listed', '$179.99', '$209.99', 'None held', 'FlexiSpot only'],
            ['MotionX Pro (WPS02)', 'Not listed', '$219.99', '$259.99', 'None held', 'FlexiSpot only'],
            ['MotionX Ultra (WPM03)', 'Not listed', '$319.99', '$369.99', 'None held', 'FlexiSpot only'],
          ])}
          <p>
            Two things follow from the table. First, the FoldX on Amazon was $10.50 cheaper a week earlier, on 24 November,
            when this site’s <a href="/how-much-does-a-treadmill-desk-cost/" class="${a}">treadmill desk cost</a> page
            recorded $237.49. So $247.99 is not the lowest recent Amazon price; if you can wait, $240 or less is a
            reasonable target. Second, the “list prices” on FlexiSpot’s store are FlexiSpot’s own figures, and we hold no
            dated record of the MotionX models selling at them, so treat the discounts as the store’s claim.
          </p>
          <p>
            Where you buy changes the warranty paperwork as well as the price. FlexiSpot’s page states two years on the
            FoldX; the Amazon listing mentions only a free replacement within 30 days for a quality issue. Buying on Amazon
            saves $22 and gives you Amazon’s returns process; buying direct gives you the warranty in writing on the page
            you bought from. For what other pads cost after the sales, see our
            <a href="/how-much-does-a-walking-pad-cost/" class="${a}">how much a walking pad costs</a> guide and
            <a href="/new-year-walking-pad-deals/" class="${a}">New Year walking pad deals</a>.
          </p>`,
    },
    {
      id: 'foldx',
      heading: 'FlexiSpot FoldX: Amazon Listing vs FlexiSpot’s Own Page',
      navLabel: 'The FoldX',
      html: `          <p>
            <strong>The FoldX is the FlexiSpot walking pad most searchers will end up buying, because it is the only one
            on Amazon. Its two pages agree on the fold and the 264 lb rating but not on speed or warranty.</strong>
          </p>
          ${table(620, ['Figure', 'Amazon listing, 1 Dec 2026', 'FlexiSpot page, 1 Dec 2026'], [
            ['Speed', '0.8–4 mph', '0.6–3.7 mph'],
            ['Max user', '264 lb', '264 lb'],
            ['Folded size', '21.6 x 28 x 5.7 in.', 'Length 28.0 in. folded, 46.7 in. open; width 21.6 in.; height 4.4 in.'],
            ['Walking area', 'Not stated (“wider running belt”)', '16.1 x 39.4 in.'],
            ['Motor', 'Quiet brushless', 'Brushless, no rating'],
            ['Weight', 'Not stated', '47.84 lb'],
            ['Warranty', 'Free replacement within 30 days for a quality issue', '2 years'],
            ['Assembly', 'None; built-in wheels', 'Not stated'],
          ])}
          <p>
            The fold is the reason to buy it. Folded, it covers 21.6 by 28 inches, about 4.2 square feet; our
            <a href="/best-foldable-walking-pads/" class="${a}">best foldable walking pads</a> ranks it second-smallest of
            the fold-in-half pads we measured on paper, behind only the JAGJOG. FlexiSpot’s page calls that “just 0.3 m²”;
            21.6 by 28 inches is about 0.39 square metres, so measure your gap against the inches rather than the marketing
            area.
          </p>
          <p>
            The walking area is the trade-off. At 39.4 inches long it is about 8 inches shorter than the Z1’s belt, and a
            normal walking stride for a tall adult can use most of that. At slow desk speeds, around 1.5 to 2 mph, a shorter
            stride feels natural and the length matters less; at a brisk 3.5 mph a tall walker may find themselves drifting
            toward the front. The speed figures differ by source, and the lower one, 3.7 mph on FlexiSpot’s page, is the
            safer assumption. FlexiSpot’s spec table also lists “For Walking &amp; Running” under usage, which no pad that
            tops out at 3.7 or 4 mph is.
          </p>
          <p>
            One instruction on FlexiSpot’s page deserves to be followed literally: “Do NOT use on carpet or rugs – risk of
            overheating and fire.” The same warning appears on all four FlexiSpot pad pages. If your desk is on carpet, put a
            firm mat or board under the pad.
          </p>`,
    },
    {
      id: 'desk-fit',
      heading: 'FlexiSpot Walking Pad and Desk Bundles: Which Desk Height You Need',
      navLabel: 'Desk Fit and Bundles',
      html: `          <p>
            <strong>A FlexiSpot pad lifts you 3.1 to 6.3 inches, so the desk has to rise further than it would for
            standing on the floor. By our formula, FlexiSpot’s $243.66 E6 suits walkers up to about 5 ft 8 in. on the
            FoldX; taller walkers need a desk that reaches past 50 inches.</strong>
          </p>
          <p>
            We use the formula from our
            <a href="/standing-desk-height-for-walking-pad/" class="${a}">standing desk height for a walking pad</a> guide:
            desk height = standing elbow height (estimated as 0.63 times your height) + about 1 inch for shoes + the pad’s
            height. For the pad height we use the overall product height on FlexiSpot’s spec tab, which slightly overstates
            the belt surface, so the figures err on the safe side. The desks are three FlexiSpot models with Amazon prices
            and height ranges read on 1 December 2026.
          </p>
          ${table(660, ['Your height', 'MotionX Pro (3.1 in.)', 'MotionX (4.3 in.)', 'FoldX (4.4 in.)', 'MotionX Ultra (6.3 in.)'], [
            ['5 ft 4 in.', '44.4 in.', '45.6 in.', '45.7 in.', '47.6 in.'],
            ['5 ft 8 in.', '46.9 in.', '48.1 in.', '48.2 in.', '50.1 in.'],
            ['6 ft 0 in.', '49.5 in.', '50.7 in.', '50.8 in.', '52.7 in.'],
          ])}
          ${table(600, ['FlexiSpot desk (Amazon, 1 Dec 2026)', 'Price', 'Top height', 'Tallest walker on the FoldX, by our formula'], [
            ['EN1, 48 x 24 in.', '$104.45', '46.5 in.', 'About 5 ft 5 in.'],
            ['E6, 55 x 28 in.', '$243.66', '48.8 in.', 'About 5 ft 8 in.'],
            ['Heavy Duty 4-Leg frame (no top)', '$529.99', '51.6 in.', 'About 6 ft 1 in., before the desktop’s thickness'],
          ])}
          <p>
            The MotionX Ultra is the hard one to fit: at 6.3 inches it is the tallest FlexiSpot pad, and on the E6 it suits
            walkers only to about 5 ft 5 in. The four-leg frame is the FlexiSpot desk with real headroom, and four legs also
            resist the side-to-side sway walking puts into a desk; our
            <a href="/best-treadmill-desks/" class="${a}">best treadmill desks</a> covers it. Note that the E6 listing says
            its range suits “a 6’5” adult”; that is standing on the floor, not on a pad.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What a FlexiSpot pad-and-desk setup costs</h3>
          <p>
            We did not find a pad-and-desk bundle on any of the four FlexiSpot pad pages we read on 1 December 2026, so the
            table adds the two prices together. Pads bought from FlexiSpot’s store and desks from Amazon come from different
            sellers, with separate returns. If you would prefer a single product, our pick of <a href="/best-walking-pads-with-desk/" class="text-[#0F62FE] font-medium">walking pads with a built-in desk</a> covers 3-in-1 designs.
          </p>
          ${table(620, ['Setup', 'Pad, 1 Dec 2026', 'Desk, 1 Dec 2026', 'Total'], [
            ['FoldX + EN1', '$247.99 (Amazon)', '$104.45 (Amazon)', '$352.44'],
            ['MotionX + E6', '$179.99 (FlexiSpot)', '$243.66 (Amazon)', '$423.65'],
            ['MotionX Pro + E6', '$219.99 (FlexiSpot)', '$243.66 (Amazon)', '$463.65'],
            ['FoldX + E6', '$247.99 (Amazon)', '$243.66 (Amazon)', '$491.65'],
            ['MotionX Ultra + E6', '$319.99 (FlexiSpot)', '$243.66 (Amazon)', '$563.65'],
            ['FoldX + 4-Leg frame', '$247.99 (Amazon)', '$529.99 (Amazon, frame only)', '$777.98 plus a desktop'],
          ])}
          <p>
            A pad under a desk you already own is the cheapest route, provided the desk rises high enough. If it does
            not, the E6 is the budget answer for average heights and the four-leg frame for tall walkers. Our
            <a href="/how-much-does-a-treadmill-desk-cost/" class="${a}">treadmill desk cost</a> page compares these
            totals with all-in-one treadmill desks, and <a href="/under-desk-treadmills/" class="${a}">under-desk
            treadmills</a> covers what to look for in the pad itself.
          </p>`,
    },
    {
      id: 'incline',
      heading: 'Does FlexiSpot Make a Walking Pad With Incline?',
      navLabel: 'Incline',
      html: `          <p>
            <strong>Yes, one: the MotionX Ultra (WPM03), $319.99 on FlexiSpot’s store on 1 December 2026, with nine
            automatic incline levels up to 12%. The other three FlexiSpot pads are flat.</strong>
          </p>
          <p>
            Its spec tab gives 9 levels, an incline range of “1.43% - 12% (2.5° - 7°)”, 0.6 to 4.0 mph, a 275 lb capacity,
            a 39.4 by 16.9-inch walking area, 2.25 HP, Bluetooth MP3 audio, a pull handle and wheels, 56.9 lb and a two-year
            warranty. The page also quotes WIRED naming it the quietest walking pad and saying 12% is “one of the highest in
            its class”; that quotation is FlexiSpot’s, and we have not read the WIRED piece.
          </p>
          <p>
            The degree figures do not match the percentages. A 12% grade is about 6.8 degrees, so “7°” is close; but 1.43%
            is under 1 degree, not 2.5 degrees (2.5 degrees is about 4.4%). The likeliest reading is that the lowest level is
            a slight tilt, but ask FlexiSpot before relying on the bottom of the range. Further down, the same page carries
            copy about a “9% adjustable incline” with an iPad stand and a 7.6 mph motor, which belongs to the Strol 2S Pro
            option rather than the MotionX Ultra.
          </p>
          ${table(600, ['Incline pad', 'Price, 1 Dec 2026', 'Incline (stated)', 'Max user', 'Top speed', 'Warranty (stated)'], [
            ['FlexiSpot MotionX Ultra', '$319.99 (FlexiSpot)', '9 levels auto, to 12%', '275 lb', '4.0 mph', '2 years'],
            ['UREVO Strol 2E Pro', '$161.49 (Amazon)', '12%', 'Not in bullets', '6.2 mph handle up', 'See UREVO guide'],
            ['Cybergoing T10', '$141.77 (Amazon)', '7% fixed, manual', '300 lb', '4 mph', '12 months'],
          ])}
          <p>
            Against the Amazon field the Ultra’s case is its two-year warranty and powered incline; its 4 mph top speed and
            275 lb rating are ordinary. Before buying any incline pad, read our
            <a href="/best-walking-pads-with-incline/" class="${a}">best walking pads with incline</a>, which ranks pads by
            the incline their makers actually confirm and separates powered from fixed designs.
          </p>`,
    },
    {
      id: 'motionx',
      heading: 'FlexiSpot MotionX and MotionX Pro: The Store-Only Pads',
      navLabel: 'MotionX and MotionX Pro',
      html: `          <p>
            <strong>The MotionX ($179.99) is FlexiSpot’s basic flat pad and the MotionX Pro ($219.99) its 2-in-1 with a
            handrail; both were sold only on flexispot.com on 1 December 2026.</strong>
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">MotionX (WPM02)</h3>
          <p>
            The spec tab gives 0.6 to 4.0 mph, a 1 HP motor, a 220 lb capacity, a 37.8 by 15.7-inch walking area, a size of
            46.2 by 20.5 by 4.3 inches, 39.7 lb and a one-year warranty. It is the lightest and cheapest FlexiSpot pad, and
            the weakest on paper: the shortest walking area, the lowest capacity, the smallest motor and half the warranty
            of its siblings. Its page also carries panels for “Foldable Handrails” and a “5-Layer Running Belt” that belong
            to other machines; the WPM02 spec tab lists neither. UREVO’s <a href="/best-walking-pads-with-app/" class="text-[#0F62FE] font-medium" data-autolink>Smart Walking Pad</a> was $132.99 on Amazon the same day
            with a 265 lb rating and a 39.8-inch belt.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">MotionX Pro (WPS02)</h3>
          <p>
            The spec tab gives two speed ranges, 0.6 to 6.2 mph with the handrail up and 0.6 to 4 mph with it down, a 2.25
            HP motor, a 265 lb capacity, a 40.5 by 15.7-inch walking area, a 38.6-inch handrail height, eight shock pads,
            46.3 lb and a two-year warranty. FlexiSpot says the handrail lowers “with a simple tap of your foot”, and the
            picker offers a hydraulic-rod version. It is the only FlexiSpot pad you could jog on.
          </p>
          <p>
            Two details on its page need care. The headline says 264 lb and the spec tab says 265 lb, a trivial gap but a
            sign the copy was not checked against the specs. And the spec tab gives the product size as 49.2 by 20.1 by 3.1
            inches “unfolded” and 51.2 by 22.4 by 3.1 inches “folded”, which cannot both include a 38.6-inch handrail; we
            read 3.1 inches as the deck with the handrail laid flat. For other 2-in-1 pads, our
            <a href="/best-walking-pads-with-handrail/" class="${a}">best walking pads with handrail</a> compares them.
          </p>`,
    },
    {
      id: 'listing-gaps',
      heading: 'What FlexiSpot’s Walking Pad Pages Leave Out or Contradict',
      navLabel: 'Listing Gaps',
      html: `          <p>
            FlexiSpot publishes fuller spec tables than most budget pad sellers, which is to its credit. But its product
            pages reuse panels across models, and several figures conflict. Check each before you order.
          </p>
          ${table(640, ['Issue', 'Which model', 'What to ask or check'], [
            ['Speed 0.8–4 mph on Amazon, 0.6–3.7 mph on FlexiSpot', 'FoldX', 'Assume 3.7 mph; ask FlexiSpot which is current'],
            ['2-year warranty on FlexiSpot; 30-day replacement on Amazon', 'FoldX', 'Ask whether Amazon orders get the 2 years; keep the reply'],
            ['“For Walking & Running” at 3.7 mph', 'FoldX', 'Treat it as a walking pad'],
            ['No motor rating in horsepower', 'FoldX', 'Ask for a continuous rating if you plan long sessions'],
            ['Incline degrees do not match percentages (1.43% = 2.5°)', 'MotionX Ultra', 'Ask what the lowest level really is'],
            ['Strol 2S Pro copy (9% incline, 7.6 mph) on the same page', 'MotionX Ultra', 'Read only the WPM03 spec column'],
            ['Handrail and 5-layer belt panels not in the specs', 'MotionX', 'Assume a flat pad with no handrail'],
            ['264 lb headline, 265 lb spec; folded size larger than unfolded', 'MotionX Pro', 'Ask for the deck height with the rail down'],
          ])}
          <p>
            None of these is unusual for the category, and the important figures, capacity, walking area and warranty,
            are on the spec tabs. The practical rule is to read the SPECS tab, ignore the panels above it, and get any
            figure you are relying on confirmed in writing. Our
            <a href="/walking-pad-buying-guide/" class="${a}">walking pad buying guide</a> explains why horsepower figures on
            pads tell you less than they seem to.
          </p>`,
    },
    {
      id: 'warranty',
      heading: 'FlexiSpot Walking Pad Warranty, Returns and Care',
      navLabel: 'Warranty and Care',
      html: `          <p>
            <strong>FlexiSpot’s pages state two years on the FoldX, MotionX Pro and MotionX Ultra and one year on the
            MotionX. On Amazon, the FoldX listing mentions only a 30-day free replacement for quality issues.</strong>
          </p>
          <p>
            Two years is better than the 12 months Cybergoing’s T10 listing states and the one year WalkingPad’s pages gave on 30 November, and it is the main reason to consider
            buying direct despite the higher FoldX price there. If you buy on Amazon, ask FlexiSpot through Amazon’s seller
            messaging whether the two years applies to your order, and keep the answer with your order number. Either way:
          </p>
          <ul>
            <li><strong>Keep it off carpet.</strong> All four FlexiSpot pad pages warn of overheating and fire risk on carpet
            or rugs; use a firm mat or board.</li>
            <li><strong>Lubricate on a schedule.</strong> FlexiSpot links a user manual for each model; follow its interval,
            and see <a href="/how-to-lubricate-a-walking-pad/" class="${a}">how to lubricate a walking pad</a> for the
            method.</li>
            <li><strong>Test it in the return window.</strong> Walk daily at your usual speed for the first two weeks and
            listen for new noises or a drifting belt.</li>
            <li><strong>Keep the box</strong> until the return window closes.</li>
          </ul>
          <p>
            Our <a href="/treadmill-warranty-guide/" class="${a}">treadmill warranty guide</a> explains what pad warranties
            usually cover. If a FlexiSpot pad stops responding, the generic checks in
            <a href="/walking-pad-not-working/" class="${a}">walking pad not working</a> (safety key, power, remote pairing,
            belt) apply to it as to any pad; FlexiSpot also links a troubleshooting guide from the MotionX pages.
          </p>`,
    },
    {
      id: 'who-should-buy',
      heading: 'Who Should Buy a FlexiSpot Walking Pad, and Who Should Not',
      navLabel: 'Who It Suits',
      html: `          <p>
            <strong>A FlexiSpot pad suits a walker under about 5 ft 9 in. and 260 lb who wants slow desk walking, values
            a two-year warranty, and, for the FoldX, needs the pad to fold away.</strong>
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Good fit</h3>
          <ul>
            <li>Small flats where the pad must slide under a bed or sofa: the FoldX, $247.99 on Amazon.</li>
            <li>Owners of a FlexiSpot desk that rises to about 49 inches or more, who want a matching pad.</li>
            <li>Buyers who want an incline pad with a stated two-year warranty and do not mind buying direct: the MotionX
            Ultra at $319.99.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Poor fit</h3>
          <ul>
            <li>Tall walkers or long strides: every FlexiSpot walking area is 40.5 inches or shorter. A
            <a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1</a> gives 47.6 inches and still folds in half.</li>
            <li>Walkers over 275 lb: no FlexiSpot pad is rated higher. See our
            <a href="/best-walking-pads/" class="${a}">best walking pads</a> for heavier-rated options.</li>
            <li>Anyone who wants to run: only the MotionX Pro passes 4 mph, and only to 6.2 mph.</li>
            <li>Price-first buyers of a flat pad: the basic MotionX at $179.99 is out-specified by $133 Amazon pads.</li>
          </ul>`,
    },
    {
      id: 'alternatives',
      heading: 'FlexiSpot vs WalkingPad, UREVO, JAGJOG and Cybergoing',
      navLabel: 'Alternatives',
      html: `          <p>
            The pads FlexiSpot shoppers cross-shop are mostly on Amazon. The table sets them against the FlexiSpot models
            at the prices we saw on 1 December 2026.
          </p>
          ${table(680, ['Pad', 'Price, 1 Dec 2026', 'Folds in half?', 'Incline', 'Max user', 'Walking area / belt', 'Warranty (stated)'], [
            ['FlexiSpot FoldX', '$247.99 Amazon', 'Yes', 'None', '264 lb', '39.4 x 16.1 in.', '2 years (FlexiSpot page)'],
            ['FlexiSpot MotionX Ultra', '$319.99 FlexiSpot', 'No', '12% auto', '275 lb', '39.4 x 16.9 in.', '2 years'],
            ['WalkingPad Z1', '$265.04 Amazon', 'Yes', 'None', '242 lb', '47.6 in. long', '1 year (WalkingPad, 30 Nov)'],
            ['JAGJOG Foldable Walking Pad', '$239.99 Amazon', 'Nearly', 'None', '300 lb', 'Deck 47.3 in. end to end', 'Not in bullets'],
            ['UREVO Strol 2E Pro', '$161.49 Amazon', 'Handle folds', '12%', 'Not in bullets', 'Not stated', 'See UREVO guide'],
            ['UREVO Smart Walking Pad', '$132.99 Amazon', 'No', 'None', '265 lb', '39.8 x 15 in.', 'Not in bullets'],
            ['Cybergoing T10', '$141.77 Amazon', 'No', '7% fixed', '300 lb', '36 x 15 in.', '12 months'],
          ])}
          <ul>
            <li><strong>WalkingPad Z1</strong>: $17 more than the FoldX for a much longer belt, with a lower weight rating and
            a shorter warranty. See our <a href="/kingsmith-walkingpad/" class="${a}">KingSmith WalkingPad guide</a>.</li>
            <li><strong>JAGJOG</strong>: $8 less than the FoldX and rated to 300 lb, but no warranty term in its bullets.</li>
            <li><strong>UREVO</strong>: the Strol 2E Pro covers the MotionX Pro’s role for $58.50 less; the Smart Walking Pad
            undercuts the basic MotionX by $47. See our <a href="/urevo-treadmills/" class="${a}">UREVO guide</a>.</li>
            <li><strong>Cybergoing T10</strong>: a fixed 7% incline and 300 lb for $141.77. See our
            <a href="/cybergoing-walking-pad/" class="${a}">Cybergoing walking pad review</a>.</li>
          </ul>
          <p>
            If quiet running matters most at a shared desk, our
            <a href="/best-quiet-walking-pads/" class="${a}">best quiet walking pads</a> compares stated noise levels; FlexiSpot
            gives under 45 dB on the MotionX pages and no figure on the FoldX.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Is FlexiSpot a good walking pad brand?',
      a: `FlexiSpot is a reasonable choice for slow desk walking, with a two-year warranty on three of its four pads. On 1 December 2026 its pads cost $179.99 to $319.99 on its store. All four have short walking areas of 37.8 to 40.5 inches, so they suit shorter strides best.`,
    },
    {
      q: 'Is the FlexiSpot walking pad on Amazon?',
      a: `Only one is: the FoldX, sold as the FLEXISPOT Foldable Walking Pad Treadmill, at $247.99 on 1 December 2026. The MotionX, MotionX Pro and MotionX Ultra were sold only on flexispot.com that day.`,
    },
    {
      q: 'What is the weight limit on a FlexiSpot walking pad?',
      a: `220 lb on the MotionX, 264 lb on the FoldX, 265 lb on the MotionX Pro and 275 lb on the MotionX Ultra, per FlexiSpot’s spec tabs on 1 December 2026. No FlexiSpot pad is rated above 275 lb.`,
    },
    {
      q: 'Does FlexiSpot make a walking pad with incline?',
      a: `Yes, the MotionX Ultra (WPM03), with nine automatic levels up to 12%, at $319.99 on FlexiSpot’s store on 1 December 2026. Its page gives the range as 1.43% to 12% but also as 2.5 to 7 degrees, which do not match at the low end.`,
    },
    {
      q: 'What warranty does a FlexiSpot walking pad have?',
      a: `FlexiSpot’s pages state two years on the FoldX, MotionX Pro and MotionX Ultra and one year on the MotionX. The FoldX’s Amazon listing mentions only free replacement within 30 days for a quality issue, so ask FlexiSpot in writing if you buy there.`,
    },
    {
      q: 'What desk height do I need for a FlexiSpot walking pad?',
      a: `Roughly 0.63 times your height, plus an inch for shoes, plus the pad’s height of 3.1 to 6.3 inches. A 5 ft 8 in. walker on the FoldX needs about 48.2 inches, which FlexiSpot’s E6 reaches; a 6 ft walker needs about 50.8 inches.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Buying a FlexiSpot Walking Pad',
  mistakesIntro:
    'Most regrets with a FlexiSpot pad come from the desk, the belt length or the warranty paperwork. These four are worth avoiding.',
  mistakes: [
    {
      title: 'Buying a desk that stops short',
      body: 'A pad adds 3.1 to 6.3 inches. FlexiSpot’s EN1 tops out at 46.5 inches and the E6 at 48.8, which by our formula leaves most walkers over about 5 ft 8 in. too low on the FoldX. Work out your height on the pad first.',
    },
    {
      title: 'Ignoring the 39.4-inch walking area',
      body: 'The FoldX folds small because its walking area is short. If you are tall or walk briskly, a WalkingPad Z1’s 47.6-inch belt is the better fold-in-half choice.',
    },
    {
      title: 'Assuming the Amazon FoldX gets the two-year warranty',
      body: 'FlexiSpot’s page states two years; the Amazon listing mentions a 30-day replacement. Ask FlexiSpot in writing whether your Amazon order is covered, and keep the reply.',
    },
    {
      title: 'Reading the marketing panels instead of the spec tab',
      body: 'FlexiSpot’s pages reuse panels from other machines, including handrail copy on the flat MotionX and a 9% incline on the 12% MotionX Ultra page. Read the SPECS column for your model code.',
    },
  ],
  relatedHeading: 'Related Walking Pad and Desk Guides',
  related: [
    {
      kicker: 'Roundup',
      title: 'Best Treadmill Desks',
      blurb: 'FlexiSpot’s four-leg frame and the other desks that suit a pad.',
      url: '/best-treadmill-desks/',
    },
    {
      kicker: 'Guide',
      title: 'Standing Desk Height for a Walking Pad',
      blurb: 'The elbow-height formula behind our desk-fit table.',
      url: '/standing-desk-height-for-walking-pad/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Foldable Walking Pads',
      blurb: 'Where the FoldX ranks among fold-in-half pads.',
      url: '/best-foldable-walking-pads/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Walking Pads With Incline',
      blurb: 'How the MotionX Ultra’s 12% compares.',
      url: '/best-walking-pads-with-incline/',
    },
    {
      kicker: 'Guide',
      title: 'Under-Desk Treadmills',
      blurb: 'What to look for in a pad that lives under a desk.',
      url: '/under-desk-treadmills/',
    },
    {
      kicker: 'Cost',
      title: 'How Much Does a Walking Pad Cost?',
      blurb: 'What each price band buys, from $130 to $1,000.',
      url: '/how-much-does-a-walking-pad-cost/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The FlexiSpot FoldX is the FlexiSpot walking pad to buy: $247.99 on Amazon on 1 December
          2026, it folds in half to 21.6 by 28 inches, carries 264 lb and has a two-year warranty on FlexiSpot’s page.</strong>
          Its short 39.4-inch walking area and 3.7 mph top speed make it a pad for slow desk walking and shorter strides.
          The store-only MotionX models are fine machines on paper, but Amazon rivals state as much for less, except the
          MotionX Ultra’s two-year warranty on a 12% incline pad.`,
    `Before you buy, check the desk: by our formula the FlexiSpot E6 suits walkers up to about 5 ft 8 in. on the FoldX,
          and taller walkers need a desk that reaches past 50 inches, such as those in our
          <a href="/best-treadmill-desks/" class="text-[#5AA9FF] font-bold no-underline">best treadmill desks</a>. If you
          want a longer belt in a fold-in-half pad, compare the
          <a href="/walkingpad-z1-review/" class="text-[#5AA9FF] font-bold no-underline">WalkingPad Z1</a>.`,
  ],
};
