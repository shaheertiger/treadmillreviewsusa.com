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
  slug: 'kingsmith-walkingpad',
  title: 'KingSmith WalkingPad (2026): Models, Prices and Which to Buy',
  description:
    'KingSmith WalkingPads cost $265 to $1,234 on Amazon on 30 Nov 2026. The $265 Z1 suits most desks; the A1 Pro and R3 carry 300 and 330 lb.',
  crumbLabel: 'KingSmith WalkingPad',
  breadcrumb: { name: 'Brands', url: '/brands/' },
  kicker: 'Brand Guide',
  updated: 'December 2026',
  updatedLong: 'December 29, 2026',
  published: '2026-11-30',
  modified: '2026-12-29',
  h1: ['KingSmith WalkingPad:', 'Every Model, Price and Which to Buy'],
  standfirst:
    'KingSmith is the company behind WalkingPad, the fold-in-half walking pad. On Cyber Monday, 30 November 2026, its pads and folding treadmills ran from $265 (Z1) to $1,234 (X218) on Amazon, and Amazon undercut WalkingPad’s own store on every model we could match. For most under-desk walkers the Z1 is the one to buy; heavier walkers should look at the 300 lb A1 Pro or the 330 lb R3. Every WalkingPad carries a one-year warranty.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'Cyber Monday Prices', href: '#prices' },
  ],
  tags: [
    'kingsmith walkingpad',
    'kingsmith',
    'king smith walking pad',
    'kingsmith walking pad',
    'kingsmith treadmill',
    'walkingpad models',
    'walkingpad z1',
    'walkingpad a1 pro',
    'walkingpad c2',
    'walkingpad r3',
    'walkingpad x21',
  ],
  stickyCta: { text: 'See the Models', link: '#picks' },
  lead: `KingSmith sells its walking pads under one name, WalkingPad, and that is the name on the box, the Amazon brand
          field and the remote. The range has grown from a single fold-in-half pad into more than twenty machines: flat
          under-desk pads (Z1, C2, P1, A1 Pro, Z3, R3), "Hybrid" pads with a handle that unlock jogging speeds (Z1R, Z3
          Hybrid+, R2, R3 Hybrid+, G1), vertical-fold running treadmills (the X series), and a handful of newer machines
          sold only on WalkingPad’s own store, including the brand’s only incline models. This guide is the hub for all of
          them: what each model is, what it cost on Amazon and on WalkingPad.com on 30 November 2026, how the figures
          compare, which ones are worth buying, and where our detailed
          <a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1 review</a>,
          <a href="/walkingpad-a1-pro-review/" class="${a}">A1 Pro review</a> and
          <a href="/walkingpad-troubleshooting/" class="${a}">WalkingPad troubleshooting guide</a> go deeper. We compared
          listings, spec sheets and WalkingPad’s store and policy pages; we have not tested a WalkingPad hands-on.`,
  products: [
    {
      id: 'walkingpad-z1',
      name: 'WalkingPad Z1',
      category: 'The Fold-in-Half Under-Desk Pad Most People Should Buy',
      badge: 'Best WalkingPad for Most People',
      reviewUrl: '/walkingpad-z1-review/',
      priceRange: 'About $265 (Amazon, 30 Nov 2026)',
      specs: 'Folds in half · 1–4 mph · 242 lb max user · 47.6 in. belt length · 4.1 in. high · about 50 lb · brushless motor (per the Amazon listing)',
      pros: [
        'The cheapest WalkingPad on Amazon on 30 November 2026, at $265.04, against $299 on WalkingPad’s own store',
        'A 47.6-inch belt, longer than the C2 and the A1 Pro, on WalkingPad’s slimmest deck',
        'Folds in half to slide under a bed or sofa; about 50 lb to move',
        'The same $265.04 we recorded on Black Friday, so this is a steady price, not a one-day spike',
      ],
      cons: [
        'A 242 lb limit, lower than the A1 Pro (300 lb) or the R3 (330 lb)',
        'Walking only: 4 mph top speed and no handle',
        'No motor rating on the listing; WalkingPad’s own page claims “120% more horsepower” without a figure',
        'One-year warranty',
      ],
      bottomLine:
        'The WalkingPad to buy for slow, daily desk walking if you are well under 242 lb and want the pad to disappear under furniture afterwards.',
      description:
        'The Z1 is the entry point to the fold-in-half WalkingPad range and the model our full WalkingPad Z1 review covers in detail. Its Amazon listing (checked 30 November 2026) gives a 180-degree fold that halves the footprint, a 4.1-inch high deck, a weight of about 50 lb, a 242 lb maximum user, a 47.6-inch belt length, 1 to 4 mph and a brushless motor. WalkingPad’s store adds an LED display, a remote and a noise claim of under 65 dB. Two Amazon listings with identical titles were both at $265.04 on Cyber Monday; WalkingPad’s store had the grey Z1 at $299 and the white one at $279. The listing gives no motor rating, which is why our review treats its motor and noise figures as unconfirmed.',
    },
    {
      id: 'walkingpad-a1-pro',
      name: 'WalkingPad A1 Pro',
      category: 'The 300 lb Fold-in-Half Pad',
      badge: 'Best for Heavier Walkers',
      reviewUrl: '/walkingpad-a1-pro-review/',
      priceRange: 'About $403 (Amazon, 30 Nov 2026)',
      specs: 'Folds in half · 0.5–3.75 mph · 300 lb max user · 47 in. belt length · brushless motor · FootSense, remote and app (per the Amazon listing and WalkingPad)',
      pros: [
        'A 300 lb rating, the highest of the fold-in-half WalkingPads',
        'Three ways to set speed: FootSense, the remote and the KS Fit app',
        '$402.94 on Amazon against $449 on WalkingPad’s store on 30 November 2026',
      ],
      cons: [
        'A 3.75 mph top speed, slower than the Z1',
        'Costs about $138 more than the Z1 for capacity rather than features',
        'An older design: WalkingPad’s store page for it dates from 2020',
      ],
      bottomLine:
        'The fold-in-half WalkingPad for walkers between about 240 and 300 lb, at a fair Cyber Monday price.',
      description:
        'The A1 Pro is the WalkingPad that answers the Z1’s main weakness: capacity. Its Amazon listing (checked 30 November 2026) gives a 300 lb maximum user, a 47-inch belt length, 0.5 to 3.75 mph, a brushless motor, a built-in display and the same fold-in-half design. WalkingPad’s store calls it the first foldable treadmill with a 300 lb limit and lists FootSense automatic speed, a remote and app control, and a 47.2-inch belt. It was $402.94 on Amazon and $449 (from a $699 compare-at price) on WalkingPad’s store the same day. Our A1 Pro review covers the older 230 lb version and the three-way disagreement over its motor rating.',
    },
    {
      id: 'walkingpad-c2',
      name: 'WalkingPad C2',
      category: 'The Smallest WalkingPad to Store',
      badge: 'Most Compact',
      priceRange: 'About $363 (Amazon, 30 Nov 2026)',
      specs: 'Folds in half · 5.4 in. folded height · 1–4 mph · 220 lb max user · 2.0 HP · 55 lb · remote and app · no assembly (per the Amazon listing)',
      pros: [
        'Folds to 5.4 inches high, per the listing, and weighs 55 lb with two wheels',
        'One of only two WalkingPads whose listing gives a motor figure (2.0 HP)',
        'Five colours, and no assembly',
      ],
      cons: [
        'A 220 lb rating, the lowest of the pads here',
        'About $98 more than the Z1, which has a longer belt and a higher limit',
        'The listing gives no belt size',
      ],
      bottomLine:
        'Choose it over the Z1 only if you want a colour other than grey or white, or you are a light walker who values the brand’s best-known design.',
      description:
        'The C2 is the WalkingPad most people picture: the rounded, colourful pad that folds in half. Its Amazon listing (checked 30 November 2026) gives a 180-degree fold to a 5.4-inch folded height, a 2.0 HP motor, a 220 lb maximum user, a 55 lb machine weight with two wheels, 1 to 4 mph by remote or app, an LED display and no assembly. WalkingPad’s own page says 5.3 inches folded and adds FootSense automatic speed. It was $362.57 on Amazon and $379 on WalkingPad’s store on 30 November 2026, where it was $429 when we checked on 28 October. The store also sells a “C2 Mini” at $399 with almost identical wording; we could not find what separates the two.',
    },
    {
      id: 'walkingpad-r3',
      name: 'WalkingPad R3',
      category: 'The 330 lb Under-Desk Pad With a Wide Belt',
      badge: 'Highest Capacity',
      priceRange: 'About $559 (Amazon, 30 Nov 2026)',
      specs: 'Folds in half · up to 4 mph · 330 lb max user · 47.2 x 17.3 in. belt · stainless steel frame · FootSense and remote · fully assembled (per the Amazon listing)',
      pros: [
        'A 330 lb rating, the highest of any WalkingPad under-desk pad',
        'A 17.3-inch-wide belt, about 1.6 inches wider than the Z1’s',
        'Arrives assembled, with FootSense or remote control',
      ],
      cons: [
        'About $294 more than the Z1 on 30 November 2026',
        'Still walking only, at up to 4 mph',
        'Two versions exist (265 lb and 330 lb); check which listing you are on',
      ],
      bottomLine:
        'The WalkingPad for heavier walkers who want a wider deck under a desk, if the price gap over cheaper 300 lb pads does not put you off.',
      description:
        'The R3 is WalkingPad’s heavier-duty under-desk pad. The Amazon listing for the 330 lb version (checked 30 November 2026) gives a stainless steel frame, a 330 lb maximum user, a 47.2 by 17.3-inch walking surface, a fold-in-half deck, up to 4 mph set by remote or FootSense, an LED display with a status light bar, and full assembly out of the box. It was $559.10 on Amazon. WalkingPad’s store listed the 330 lb version at $599 and the 265 lb version at $549 (sold out) the same day. It is not the R3 Hybrid+, which has handrails and a lower 265 lb rating.',
    },
    {
      id: 'walkingpad-g1',
      name: 'WalkingPad G1',
      category: 'A Fold-in-Half Treadmill With a Handlebar and 7.5 mph',
      badge: 'Best for Walking and Jogging',
      priceRange: 'About $369 (Amazon, 30 Nov 2026)',
      specs: 'Folds in half · up to 7.5 mph · 47 x 17 in. belt · handlebar · rotary speed dial · app · brushless motor (per the Amazon listing)',
      pros: [
        'Up to 7.5 mph, nearly twice the Z1’s top speed, for about $104 more',
        'A 47 by 17-inch belt, wider than the Z1’s',
        'A handlebar and a rotary dial: no remote to lose',
      ],
      cons: [
        'The listing gives no maximum user weight',
        'Not on WalkingPad’s own store under that name, so there is no maker page to check',
        'A handlebar means it does not slide under a standing desk as neatly as a flat pad',
      ],
      bottomLine:
        'The cheapest WalkingPad that jogs; ask the seller for its weight limit before you order.',
      description:
        'The G1 is the newest budget WalkingPad on Amazon. Its listing (checked 30 November 2026) gives a fold-in-half deck with a handlebar that lowers for storage, up to 7.5 mph, a 47 by 17-inch belt (17.3 inches in the title), a large LED display, a rotary speed dial, app connectivity, a brushless motor and an aluminium frame. It does not give a maximum user weight. It was $369.05; a “G1 Plus” listing with the same bullets was $379. WalkingPad’s store has no product called G1, though its Denise Austin treadmill sits at a web address ending “g1-foldable-treadmill-for-home”, so the two may be related; we could not confirm it.',
    },
    {
      id: 'walkingpad-x21',
      name: 'WalkingPad X21',
      category: 'The Entry Vertical-Fold Treadmill for Running',
      badge: 'Best WalkingPad for Running',
      priceRange: 'About $664 (Amazon, 30 Nov 2026)',
      specs: 'Tri-fold, stores upright · up to 7.5 mph · 18.1 x 47.6 in. belt · 3.78 in. deck height · rotary dial · no assembly (per the Amazon listing)',
      pros: [
        'Folds twice and stands upright, so it takes less floor space than a half-fold pad',
        'The widest belt in this list at 18.1 inches, with a low 3.78-inch deck',
        '$664.05 on Amazon against $699 on WalkingPad’s store',
      ],
      cons: [
        'The listing gives no maximum user weight or motor rating',
        'Top speed is 7.5 mph, the same as the $369 G1',
        'For 10 mph and a stated 300 lb you need the X25 at $799',
      ],
      bottomLine:
        'For jogging at home where floor space is tight; serious runners should step up to the X25.',
      description:
        'The X21 is the first of WalkingPad’s X series, treadmills that fold in two steps and stand upright against a wall. Its Amazon listing (checked 30 November 2026) gives an 18.1 by 47.6-inch belt, a 3.78-inch deck height, up to 7.5 mph, a rotary speed dial, a noise-reducing system and no assembly, and calls it the “smart entry choice” for people who do not need to run fast. It gives no maximum user weight or motor rating. It was $664.05 on Amazon and $699 on WalkingPad’s store, where WalkingPad’s return policy puts pre-paid return shipping at $100 or more for this model.',
    },
  ],
  sections: [
    {
      id: 'short-answer',
      heading: 'KingSmith WalkingPad: The Short Answer',
      navLabel: 'The Short Answer',
      html: `          <p>
            <strong>KingSmith makes WalkingPad, and for most people the WalkingPad to buy is the Z1, at $265.04 on Amazon
            on 30 November 2026. Buy the A1 Pro ($402.94) or the R3 ($559.10) if you weigh more than about 240 lb, the G1
            ($369.05) if you want to jog, and look elsewhere if you want incline: no WalkingPad on Amazon has one.</strong>
          </p>
          ${table(560, ['If you want…', 'Buy', 'Amazon, 30 Nov 2026', 'Why'], [
            ['A pad that folds away under a desk or bed', '<a href="/walkingpad-z1-review/" class="' + a + '">WalkingPad Z1</a>', '$265.04', '47.6 in. belt, 242 lb, folds in half, the lowest price'],
            ['A fold-in-half pad for up to 300 lb', '<a href="/walkingpad-a1-pro-review/" class="' + a + '">WalkingPad A1 Pro</a>', '$402.94', '300 lb rating; FootSense, remote and app'],
            ['The highest capacity under a desk', 'WalkingPad R3 (330 lb)', '$559.10', '330 lb, 17.3 in. wide belt'],
            ['Walking and light jogging', 'WalkingPad G1', '$369.05', 'Up to 7.5 mph with a handlebar'],
            ['Running in a small room', 'WalkingPad X21 or X25', '$664.05 / $799.00', 'Fold twice and stand upright; X25 does 10 mph and 300 lb'],
            ['Incline', 'Not a WalkingPad', '—', 'See our <a href="/best-walking-pads-with-incline/" class="' + a + '">best walking pads with incline</a>'],
          ])}
          <p>
            Three things hold for every model. The warranty is one year. Amazon was cheaper than WalkingPad.com on all
            fourteen models we could match on Cyber Monday, by between $14 and $220. And WalkingPad’s motor figures are
            patchy: only a few listings give one, and none says whether it is a continuous or peak rating. If you are
            choosing between the Z1 and anything else, read our
            <a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1 review</a> first; it is the model this whole range
            is measured against.
          </p>`,
    },
    {
      id: 'who-is-kingsmith',
      heading: 'Who Is KingSmith, and Is It the Same as WalkingPad?',
      navLabel: 'Who Is KingSmith?',
      html: `          <p>
            <strong>Yes. KingSmith is the maker and WalkingPad is its product brand.</strong> WalkingPad’s own About page
            opens with “KingSmith WalkingPad” and describes the company as the leader in “patented folding treadmill
            innovation”, calling WalkingPad “the original” and the “creator of the walking pad category”. Those are the
            company’s own words, not something we can verify, but the fold-in-half pad is clearly the design the rest of
            the market copied.
           If you are still choosing between makers, our <a href="/walking-pad-brands-compared/" class="text-[#0F62FE] font-medium">walking pad brands compared</a> guide lines up 11 brands, from UREVO and WalkingPad to Trisomy and MERACH, on Amazon price, incline, weight limit and warranty. For the exact bolt, turn size and test speed each brand's manual gives, see our guide to <a href="/how-to-adjust-a-walking-pad-belt/" class="text-[#0F62FE] font-medium">how to adjust a walking pad belt</a>. If you are choosing between the two brands, our <a href="/merach-vs-kingsmith-walking-pad/" class="text-[#0F62FE] font-medium">Merach vs KingSmith walking pad</a> comparison puts the W50 and W60 against the WalkingPad Z1, C2 and A1 Pro at 26 December 2026 prices. If the smell is coming from a walking pad rather than a full treadmill, our guide to a <a href="/walking-pad-burning-smell/" class="text-[#0F62FE] font-medium">walking pad burning smell</a> covers the dry-belt, under-desk and new-pad causes specific to pads. For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>. On 28 December 2026 the Z1 was $299 and the C2 $399 on both Amazon and WalkingPad's own store; our guide to <a href="/how-much-does-a-walkingpad-cost/" class="text-[#0F62FE] font-medium">how much a WalkingPad costs</a> lists every model's price against Cyber Monday, plus shipping, return-label and warranty costs. When to buy a pad: our <a href="/best-time-to-buy-a-walking-pad/" class="text-[#0F62FE] font-medium">best time to buy a walking pad</a> guide shows that 10 of 11 pads we re-priced on 29 Dec 2026 cost 5.9% to 42.9% more than in Black Friday week. Only three WalkingPads tilt at all (the G5i, the Massage Step and the W1 Plus), and our guide to <a href="/does-walkingpad-have-incline/" class="text-[#0F62FE] font-medium">whether WalkingPad has an incline option</a> checks every model, manual or powered, with 2 Jan 2027 prices.</p>
          <p>
            You will see the name written several ways in searches: KingSmith, Kingsmith, King Smith. They all mean the
            same company. On Amazon the brand field reads “WALKINGPAD”, not KingSmith, which is why a search for
            “KingSmith treadmill” on Amazon returns WalkingPad listings. The KingSmith name survives mostly on WalkingPad’s
            own store, where one of its rowing machines is still titled “KingSmith WR3L”, and in the KS Fit app (KS for
            KingSmith) that most WalkingPads pair with.
          </p>
          <p>
            KingSmith now sells more than treadmills. On 30 November 2026 WalkingPad.com also listed TriFold rowing
            machines, water rowers, exercise bikes, weight benches, a stair stepper, a vibration plate, standing desks and
            desk-and-pad bundles. Walking pads and folding treadmills are still the core of the range, and they are what
            this guide covers.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Where WalkingPads are sold in the US</h3>
          <ul>
            <li><strong>Amazon US</strong>: most of the range, and on 30 November 2026 the cheaper place to buy every model
            we could match.</li>
            <li><strong>WalkingPad.com</strong>: the full range, including several models not on Amazon. It ships free over
            $100 to the contiguous US only, in a stated 3 to 5 days after up to 48 business hours of processing.</li>
            <li><strong>DICK’S Sporting Goods</strong>: WalkingPad’s FAQ points US buyers to participating <a href="/dicks-sporting-goods-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>DICK’S</a> stores
            where “selected models may be available to try or purchase”. It is the only way we found to stand on one
            before buying.</li>
          </ul>
          <p>
            WalkingPad’s FAQ is careful to say that “prices, product configurations, and warranty terms may vary by sales
            channel”. In practice that means checking which version of a model a listing describes: the A1 Pro and R3 both
            come in two weight ratings, and the Z1 and C2 are each sold under more than one Amazon listing.
          </p>`,
    },
    {
      id: 'lineup',
      heading: 'The KingSmith WalkingPad Lineup in November 2026',
      navLabel: 'The Lineup',
      html: `          <p>
            WalkingPad’s naming looks random until you sort it by what the machine does. The table groups every walking
            pad and treadmill we found on WalkingPad.com or Amazon US on 30 November 2026 into five families. Prices are
            the lower of the two where both sold it; the price table further down gives both.
          </p>
          ${table(620, ['Family', 'Models', 'What they are', 'From (30 Nov 2026)'], [
            ['Flat under-desk pads', 'Z1, C2, C2 Mini, P1, A1 Pro, Z3, R3', 'Fold in half, walking only, 3.75–4 mph, no handle', '$265.04 (Z1, Amazon)'],
            ['Hybrid pads', 'Z1R, Z3 Hybrid, Z3 Hybrid+, R2, R3 Hybrid, R3 Hybrid+, H1, MX3', 'A handle or rails that fold down for desk use and raise for jogging, 5–7.5 mph', '$299 (H1, WalkingPad.com)'],
            ['Compact treadmills', 'G1, G1 Plus, Denise Austin, Denise Austin 2.0, MX8, MX10, WalkingCase', 'Fold-in-half or vertical-fold machines with a handlebar, or (WalkingCase) wheels and a suitcase handle', '$369.05 (G1, Amazon)'],
            ['X series running treadmills', 'X21, X214, X25, X25+, X218, Elite Pro', 'Fold twice and stand upright; 7.5–11.5 mph; wider belts', '$664.05 (X21, Amazon)'],
            ['Incline', 'Massage Step (5% fixed), G5i (18% powered)', 'WalkingPad.com only', '$229 (Massage Step)'],
          ])}
          <p>
            Two things stand out. First, the cheap end of the range is crowded: the Z1, P1, C2, A1 Pro and Z3 are all
            flat, fold-in-half walking pads within about $140 of each other on Amazon, and the differences between them
            come down to belt size, weight limit and speed control. Second, the newest models (WalkingCase, Elite Pro,
            G5i, Massage Step, H1, MX10) are sold only on WalkingPad’s own store, so there is no Amazon listing, no Amazon
            return window and little independent information on them yet.
          </p>
          <p>
            Older names you may still see on secondhand listings or in old reviews, such as the R1 Pro and the C1, were not
            on sale as new machines in either place on 30 November 2026, though WalkingPad still sells remotes for them.
            The MX8, a 330 lb vertical-fold treadmill with handles, was still listed on Amazon but returned no price that
            day and was not on WalkingPad’s store.
          </p>`,
    },
    {
      id: 'picks',
      heading: 'The 6 WalkingPads Worth Buying',
      navLabel: 'The 6 to Buy',
      products: true,
      html: `          <p>
            From the full range, these six cover nearly every reason to buy a WalkingPad: a cheap pad that folds away, a
            higher weight limit, the smallest storage size, the most capacity, jogging speed, and running. Every one was in
            stock on Amazon on 30 November 2026, and every card’s figures come from its Amazon listing or WalkingPad’s
            own product page. Models we left out, and why, follow the cards.
          </p>`,
    },
    {
      id: 'left-out',
      heading: 'WalkingPads We Left Out, and Why',
      navLabel: 'Left Out',
      html: `          <p>
            Several WalkingPads are reasonable machines that simply lose to a sibling on price or figures. None of these
            is a bad buy, but each has a cheaper or better-specified alternative in the same range.
          </p>
          <ul>
            <li><strong>WalkingPad P1</strong> ($312.55 on Amazon, $349 at WalkingPad): a 16.5-inch-wide belt is its
            selling point, but its listing gives no weight limit and a 3.75 mph top speed, and it costs about $48 more than
            the Z1. WalkingPad calls it its “classic” model; its store page dates from 2021.</li>
            <li><strong>WalkingPad Z3</strong> ($379 on Amazon): a 47.2 by 15.7-inch belt, 1 to 4 mph, eight-layer
            cushioning and a display tilted 15 degrees so you can read it from a standing desk. WalkingPad’s store sells a
            “Z3 Just Walk” with the same figures and a 1 HP brushless motor at $599, $220 more than Amazon. The tilted
            display is nice, but the Z1 does the same job for $114 less.</li>
            <li><strong>WalkingPad Z1R</strong> ($329 on Amazon, $359 at WalkingPad): a Z1 with a removable handle and a 5
            mph top speed, at the same 242 lb limit. Worth it only if you want something to hold.</li>
            <li><strong>WalkingPad R2</strong> ($509 on Amazon, $529 at WalkingPad): folds in half and stands upright, 3.7
            mph in walking mode and 7.5 mph with the handrail raised. The G1 reaches the same top speed for $140 less.</li>
            <li><strong>WalkingPad R3 Hybrid+</strong> ($721.65 on Amazon, $759 at WalkingPad): dual side handrails and 7.5
            mph, but only 265 lb. Good for a walker who wants rails on both sides; expensive for what it is.</li>
            <li><strong>WalkingPad Z3 Hybrid+</strong> ($594.15 on Amazon, $699 at WalkingPad): 6.5 mph with a fold-down
            upright handle; its listing gives no weight limit.</li>
            <li><strong>WalkingPad X214, X25 and X218</strong> ($764, $799 and $1,234 on Amazon): the faster X series
            models. The X25 is the one to look at if you run: 10 mph, a stated 300 lb and a 19.7-inch belt. The X218 adds
            11.5 mph and a 55.1 by 20-inch belt with side rails.</li>
          </ul>
          <p>
            One store-only oddity deserves a mention. WalkingPad.com listed the <strong>Elite Pro</strong> at $899 (from
            $1,499) on Cyber Monday with the same 11.5 mph top speed, the same 55.1 by 20-inch running area and the same
            300 lb rating as the X218, which cost $1,299 on the same store and $1,234 on Amazon. It adds a 1.75 HP
            brushless motor rating, NFC phone pairing and a vertical fold to 42.5 by 33 by 11.6 inches. On paper it is the
            better buy of the two by several hundred dollars; it is new (listed 20 October 2026), so there is no owner
            record yet.
          </p>`,
    },
    {
      id: 'prices',
      heading: 'KingSmith WalkingPad Prices on Cyber Monday (30 November 2026)',
      navLabel: 'Cyber Monday Prices',
      html: `          <p>
            <strong>On Cyber Monday, 30 November 2026, Amazon was cheaper than WalkingPad.com on every WalkingPad we could
            match, by between $14 (the white Z1) and $220 (the Z3).</strong> The table lists each model with both
            prices, WalkingPad’s own “compare at” price (the struck-through figure on its store), and the earliest dated
            price this site holds for the same model. Amazon prices are from Amazon’s product API that day; WalkingPad
            prices from its store catalogue the same day.
          </p>
          ${table(720, ['Model', 'Amazon, 30 Nov 2026', 'WalkingPad.com, 30 Nov 2026', 'Store “compare at”', 'Earlier dated price', 'Verdict'], [
            ['Z1', '$265.04 (two listings)', '$299 grey; $279 white', '$329', '$299 at WalkingPad, 28 Oct; $265.04 on Amazon, 27 Nov', 'Good price, unchanged since Black Friday'],
            ['P1', '$312.55', '$349', '$399', 'None recorded', 'Cannot tell'],
            ['Z1R', '$329.00', '$359', '$499', 'None recorded', 'Cannot tell'],
            ['C2', '$362.57', '$379 (C2 Mini $399)', '$599', '$429 at WalkingPad, 28 Oct; $362.57 on Amazon, 27 Nov', '$66 under October; unchanged since Black Friday'],
            ['G1 / G1 Plus', '$369.05 / $379.00', 'Not listed', '—', 'None recorded', 'Cannot tell'],
            ['Z3 (Just Walk)', '$379.00', '$599', '$699', 'None recorded', 'Amazon $220 cheaper'],
            ['A1 Pro (300 lb)', '$402.94', '$449', '$699', '$449 at WalkingPad, 27 Nov', 'Amazon $46 under the store'],
            ['R2', '$509.00', '$529', '$799', 'None recorded', 'Cannot tell'],
            ['R3 (330 lb)', '$559.10', '$599 (265 lb: $549, sold out)', '$849', 'None recorded', 'Cannot tell'],
            ['Z3 Hybrid+', '$594.15', '$699', '$899', 'None recorded', 'Amazon $105 cheaper'],
            ['X21', '$664.05', '$699', '$999', 'None recorded', 'Cannot tell'],
            ['R3 Hybrid+', '$721.65', '$759', '$999', '$799 at WalkingPad, 28 Oct; $721.65 on Amazon, 27 Nov', '$77 under October; unchanged since Black Friday'],
            ['X214', '$764.00', '$799', '$1,199', 'None recorded', 'Cannot tell'],
            ['X25', '$799.00', '$899', '$1,399', 'None recorded', 'Amazon $100 cheaper'],
            ['X218', '$1,234.00', '$1,299', '$1,799', 'None recorded', 'Cannot tell'],
            ['MX8', 'No price returned', 'Not listed', '—', '$399 at WalkingPad, 27 Nov', 'Not buyable at a stated price'],
          ])}
          <p>
            Read the “compare at” column with care. WalkingPad’s store shows every treadmill against a higher struck-through
            price, so the C2 looks $220 off and the A1 Pro $250 off. Our own records are the better test: the C2 was $429
            on WalkingPad’s store on 28 October and the R3 Hybrid+ $799, so their Cyber Monday prices are real cuts of $50
            to $77 there, and Amazon goes a little lower. The Z1, C2 and R3 Hybrid+ were at exactly the same Amazon price
            on 27 and 30 November, which suggests these are event prices that held through the long weekend rather than
            one-day flashes.
          </p>
          <p>
            Store-only models on 30 November 2026: the Massage Step with a 5% incline at $229 (from $399), the H1 2-in-1 at
            $299 (from $499), the Denise Austin at $399 and Denise Austin 2.0 at $429, the WalkingCase at $479 (from $799),
            the MX3 at $599 (from $999), the MX10 at $899, the Elite Pro at $899 (from $1,499), the X25+ at $1,299 and the
            G5i incline treadmill at $1,599 (from $1,899). For how these compare with other brands’ pads after the sales,
            see our <a href="/new-year-walking-pad-deals/" class="${a}">New Year walking pad deals</a> targets and the
            <a href="/cyber-monday-walking-pad-deals/" class="${a}">Cyber Monday walking pad deals</a> page.
          </p>`,
    },
    {
      id: 'compare',
      heading: 'WalkingPad Models Compared: Speed, Capacity, Belt and Fold',
      navLabel: 'Specs Compared',
      html: `          <p>
            The table sets the main WalkingPads side by side on the figures that decide most purchases. Every figure is as
            the Amazon listing or WalkingPad’s product page states it on 30 November 2026; “not stated” means neither
            source gives it, not that the figure is low.
          </p>
          ${table(700, ['Model', 'Speed', 'Max user', 'Belt / running area', 'Fold', 'Handle', 'Motor (as stated)'], [
            ['Z1', '1–4 mph', '242 lb', '47.6 in. long', 'Half, flat', 'None', 'Brushless; no figure'],
            ['C2', '1–4 mph', '220 lb', 'Not stated', 'Half, flat (5.4 in.)', 'None', '2.0 HP'],
            ['P1', '0.5–3.75 mph', 'Not stated', '16.5 in. wide', 'Half, flat', 'None', 'No figure'],
            ['A1 Pro', '0.5–3.75 mph', '300 lb', '47 in. long', 'Half, flat', 'None', 'Brushless; no figure'],
            ['Z3', '1–4 mph', 'Not stated', '47.2 x 15.7 in.', 'Half, flat', 'None', '1 HP (WalkingPad, Z3 Just Walk)'],
            ['R3 (330 lb)', 'Up to 4 mph', '330 lb', '47.2 x 17.3 in.', 'Half, flat', 'None', 'No figure'],
            ['Z1R', '1–5 mph', '242 lb', 'Not stated', 'Half, flat', 'Removable bar', 'Brushless; no figure'],
            ['G1', 'Up to 7.5 mph', 'Not stated', '47 x 17 in.', 'Half, bar lowers', 'Handlebar', 'Brushless; no figure'],
            ['R3 Hybrid+', '4 mph desk / 7.5 mph', '265 lb', '47.2 x 17.3 in. (WalkingPad, MX3)', 'Half, stands upright', 'Side rails', 'No figure'],
            ['X21', 'Up to 7.5 mph', 'Not stated', '18.1 x 47.6 in.', 'Twice, stands upright', 'None stated', 'No figure'],
            ['X25', 'Up to 10 mph', '300 lb', '19.7 in. wide', 'Twice, stands upright', 'None stated', 'No figure'],
            ['X218', 'Up to 11.5 mph', '300 lb', '55.1 x 20 in.', 'Twice, stands upright', 'Side rails', 'Brushless; no figure'],
          ])}
          <p>
            The pattern is clear enough to guide a choice. Under a desk, every WalkingPad tops out at 3.75 to 4 mph, so the
            choice between flat pads is about belt, weight limit and storage. Above 4 mph you need a handle (Z1R, G1, the
            Hybrids) or an X series treadmill. Weight limits are only stated on about half the range; where a listing is
            silent, ask the seller in writing before buying, because the limit is the single figure most likely to decide
            how long a pad lasts. Our <a href="/best-walking-pads-for-heavy-people/" class="${a}">best walking pads for
            heavy people</a> list covers pads rated for more than 300 lb.
          </p>
          <p>
            Motor ratings are WalkingPad’s weak spot. The C2 says 2.0 HP; the Z3 Just Walk 1 HP; the X25+ 1.5 HP; the Elite
            Pro 1.75 HP; the MX10 3 HP; the G5i 4.5 HP. None says whether the figure is continuous or peak, and most models
            give no figure at all. Our <a href="/walkingpad-z1-review/" class="${a}">Z1 review</a> sets out how far the
            published figures for that one model disagree; the safe reading is that a WalkingPad motor is sized for walking
            at a desk, not for long runs at the top of its speed range.
          </p>`,
    },
    {
      id: 'under-desk',
      heading: 'Z1, C2, P1 or A1 Pro: Which Under-Desk WalkingPad?',
      navLabel: 'Z1 vs C2 vs A1 Pro',
      html: `          <p>
            <strong>Buy the Z1 unless you weigh more than about 240 lb (then the A1 Pro) or want a colour (then the
            C2).</strong> These four are the pads most “KingSmith walking pad” searches are really about, and they are
            more alike than their prices suggest: all fold in half, all walk at up to about 4 mph, all slide under a bed,
            and all carry one year of warranty.
          </p>
          ${table(560, ['', 'Z1', 'C2', 'P1', 'A1 Pro'], [
            ['Amazon, 30 Nov 2026', '$265.04', '$362.57', '$312.55', '$402.94'],
            ['Top speed', '4 mph', '4 mph', '3.75 mph', '3.75 mph'],
            ['Max user', '242 lb', '220 lb', 'Not stated', '300 lb'],
            ['Belt', '47.6 in. long', 'Not stated', '16.5 in. wide', '47 in. long'],
            ['Height / weight', '4.1 in. deck; about 50 lb', '5.4 in. folded; 55 lb', 'Not stated', 'Not stated'],
            ['Speed control', 'Remote (WalkingPad)', 'Remote, app, FootSense', 'Remote, FootSense, app', 'Remote, app, FootSense'],
            ['Pre-paid return shipping (WalkingPad.com)', 'Not listed', '$80 or more', '$80 or more', '$80 or more'],
          ])}
          <p>
            <strong>The Z1</strong> wins on price and belt length. At 47.6 inches it has the longest belt of the four on the
            listings, which matters more than it sounds: a short belt is what makes tall walkers shorten their stride at a
            desk. It is also the lightest and slimmest. Its limits are the 242 lb rating and the lack of a published motor
            figure. Our <a href="/walkingpad-z1-review/" class="${a}">full WalkingPad Z1 review</a> goes through its
            confirmed, conflicting and claimed specifications one by one, with the folding, remote and app details, and
            is the page to read before you buy one.
          </p>
          <p>
            <strong>The A1 Pro</strong> is the Z1 for heavier walkers. Its 300 lb rating is the reason to pay about $138
            more; its slower 3.75 mph top speed rarely matters at a desk. It has been on sale since 2020, so it has the
            longest owner record in the range. The <a href="/walkingpad-a1-pro-review/" class="${a}">A1 Pro review</a>
            explains the 230 lb and 300 lb versions, which share a name, and how to tell which one a listing is.
          </p>
          <p>
            <strong>The C2</strong> is the WalkingPad with a personality: five colours, rounded edges, and FootSense, which
            speeds the belt up when you walk towards the front and slows it when you drift back. It costs more than the Z1
            and carries less, so buy it for the design or the colour, not the figures.
          </p>
          <p>
            <strong>The P1</strong> is the oldest of the four and the only one whose listing gives a belt width, 16.5
            inches. If drifting sideways off a narrow belt is your worry, it is worth a look, but it costs more than the Z1
            and its listing gives no weight limit. For a wider deck with a stated limit, the R3 (17.3 inches, 330 lb) is
            the better WalkingPad, and our <a href="/best-wide-walking-pads/" class="${a}">best wide walking pads</a>
            compares other brands.
          </p>`,
    },
    {
      id: 'incline',
      heading: 'Does KingSmith Make a WalkingPad With Incline?',
      navLabel: 'Incline',
      html: `          <p>
            <strong>Only two, and neither is on Amazon: the Massage Step with a fixed 5% incline ($229) and the G5i
            treadmill with 18% powered incline ($1,599), both sold only on WalkingPad.com on 30 November 2026.</strong>
            Every WalkingPad on Amazon is flat. If incline is why you are shopping, start with our
            <a href="/best-walking-pads-with-incline/" class="${a}">best walking pads with incline</a>, which ranks the
            pads that have it by how steep they really go; that is where most incline shoppers end up, and for good reason.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The WalkingPad Massage Step (5% fixed)</h3>
          <p>
            WalkingPad describes it as a two-sided machine: one side is an under-desk walking pad with a built-in 5% manual
            incline, 0.6 to 4 mph by remote and a 265 lb rating; flip it over and the other side is a shiatsu-style foot
            massager. It arrives assembled, with transport wheels. It was $229 (from $399) on WalkingPad’s store on Cyber
            Monday. A fixed 5% is a gentle slope, roughly the grade of a modest hill, and you cannot walk it flat. The store
            page gives no belt size or motor figure.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The WalkingPad G5i (18% powered)</h3>
          <p>
            The G5i is a full <a href="/best-folding-treadmills-with-incline/" class="text-[#0F62FE] font-medium" data-autolink>folding incline treadmill</a>, not a pad: 25 incline levels up to 18%, 1 to 10 mph, a 4.5 HP
            brushless motor, a 300 lb rating and a 51.2 by 19.7-inch running area, per WalkingPad. It folds flat or stores
            upright on wheels. At $1,599 (from $1,899) it competes with established folding incline treadmills rather than
            walking pads, and it was listed only in June 2026, so independent evidence is thin.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Incline pads on Amazon instead</h3>
          ${table(600, ['Pad', 'Amazon, 30 Nov 2026', 'Incline', 'Max user', 'Speed'], [
            ['MERACH NovaWalk W50', '$256.49', '12% auto', '400 lb', 'Up to 4 mph'],
            ['UREVO Strol 2E Pro', '$161.49', '12%', 'Not in bullets', '0.6–4 mph (6.2 mph handle up)'],
            ['UREVO CyberPad for Office', '$349.25', '14% auto', 'Not in bullets', 'Not in bullets'],
            ['Cybergoing T10', '$141.77', '7% fixed', '300 lb', '0.6–4 mph'],
            ['WalkingPad Z1 (for scale)', '$265.04', 'None', '242 lb', '1–4 mph'],
          ])}
          <p>
            The comparison is stark. For about the price of a flat Z1, the MERACH W50 adds a powered 12% incline and a 400
            lb rating, and the UREVO Strol 2E Pro does 12% for $104 less. What WalkingPad offers in exchange is the
            fold-in-half design and a longer record. If you want both a slope and the ability to tuck the pad away, read
            the <a href="/best-walking-pads-with-incline/" class="${a}">incline roundup</a> for how each of these folds or
            stores, and our <a href="/merach-treadmills/" class="${a}">MERACH</a> and
            <a href="/urevo-treadmills/" class="${a}">UREVO</a> brand guides for their warranties.
          </p>`,
    },
    {
      id: 'hybrids',
      heading: 'WalkingPads With a Handle: Z1R, G1, R2 and the Hybrids',
      navLabel: 'With a Handle',
      html: `          <p>
            WalkingPad’s answer to “can I jog on it?” is a handle. On every flat pad the top speed is capped at about 4
            mph; on the Hybrid models raising the handle or rails unlocks a higher speed, and lowering it caps the pad back
            to desk speed. WalkingPad presents this as a safety feature, and it is a sensible one: jogging on a pad with
            nothing to hold is how people fall off.
          </p>
          ${table(600, ['Model', 'Amazon, 30 Nov 2026', 'Handle', 'Desk speed / top speed', 'Max user', 'Storage'], [
            ['Z1R', '$329.00', 'Removable bar', '1–5 mph', '242 lb', 'Folds in half'],
            ['G1', '$369.05', 'Handlebar, lowers', 'Up to 7.5 mph', 'Not stated', 'Folds in half'],
            ['R2', '$509.00', 'Handrail, raises', '3.7 / 7.5 mph', 'Not stated', 'Folds in half, stands upright'],
            ['Z3 Hybrid+', '$594.15', 'Upright handle, folds', 'Up to 6.5 mph', 'Not stated', 'Folds, slides under furniture'],
            ['R3 Hybrid+', '$721.65', 'Dual side rails', '4 / 7.5 mph', '265 lb', 'Double fold, stands upright'],
            ['H1 (WalkingPad.com)', '$299 at WalkingPad', 'Fold-down handrail', '0.6–5 mph', '243 lb', 'Handrail folds'],
          ])}
          <p>
            The G1 is the value pick: it reaches the same 7.5 mph as the R2 and R3 Hybrid+ for $140 to $350 less. What it
            lacks is a stated weight limit and a page on WalkingPad’s own store. The R3 Hybrid+ is the one for walkers who
            want support on both sides, such as older users; WalkingPad’s listing mentions seniors and rehab users
            specifically. Our <a href="/best-walking-pads-with-handrail/" class="${a}">best walking pads with handrail</a>
            compares these against other brands, and
            <a href="/can-you-run-on-a-walking-pad/" class="${a}">can you run on a walking pad</a> explains where a pad stops
            being safe for running.
          </p>
          <p>
            The H1 is worth knowing about because it is the cheapest WalkingPad with a handle at $299 (from $499), but it is
            on WalkingPad’s store only, with a 15.4 by 39.4-inch walking area that is shorter than any of the Amazon pads.
            The MX3, described by WalkingPad as an upgraded R3 Hybrid+ with a 47.2 by 17.3-inch running area and 7.5 mph,
            was $599 there, about $123 less than the R3 Hybrid+ on Amazon.
          </p>`,
    },
    {
      id: 'x-series',
      heading: 'The X Series: WalkingPad Treadmills for Running',
      navLabel: 'The X Series',
      html: `          <p>
            The X series is where WalkingPad stops being a walking pad. These are treadmills with a running deck that folds
            in two steps and then stands on end, so the stored footprint is a few square feet against a wall. WalkingPad
            calls the fold “tri-fold technology”. All four on Amazon use a rotary dial for speed rather than a remote.
          </p>
          <ul>
            <li><strong>X21</strong> ($664.05 on Amazon): 7.5 mph, an 18.1 by 47.6-inch belt and a 3.78-inch deck. The
            entry model, for jogging rather than running.</li>
            <li><strong>X214</strong> ($764): 8.5 mph and foldable side handrails.</li>
            <li><strong>X25</strong> ($799): 10 mph, a stated 300 lb and a 19.7-inch belt. The X series model we would look
            at first for running. WalkingPad’s store sells it at $899 and a related X25+ (1.5 HP, 300 lb, folds to 9.6 by
            30.4 by 41.5 inches) at $1,299.</li>
            <li><strong>X218</strong> ($1,234): 11.5 mph, 300 lb, a 55.1 by 20-inch running surface and dual side handrails.
            The flagship on Amazon.</li>
          </ul>
          <p>
            The X series sells on space rather than specification. A 47.6-inch belt on the X21 is short for running; most
            running treadmills have 55 to 60 inches, which only the X218 and the store-only Elite Pro reach. The stated
            motor ratings that exist (1.5 HP on the X25+, 1.75 HP on the Elite Pro) are modest for running. For a buyer who
            mainly runs, a conventional folding treadmill from our
            <a href="/best-folding-treadmills/" class="${a}">best folding treadmills</a> list will usually give a longer
            deck and a longer motor warranty for the money; the X series makes sense when the treadmill must disappear
            against a wall every day. Our <a href="/walking-pad-vs-folding-treadmill/" class="${a}">walking pad vs folding
            treadmill</a> guide sets out that trade-off.
          </p>`,
    },
    {
      id: 'controls',
      heading: 'FootSense, the Remote and the KS Fit App',
      navLabel: 'FootSense and App',
      html: `          <p>
            WalkingPad’s distinctive feature after the fold is <strong>FootSense</strong>. WalkingPad describes it as
            sensors that detect where you are on the belt: step forward to speed up, stay in the middle to hold the pace,
            drift back to slow down. It is a setting called Automatic Mode; Manual Mode uses the remote. WalkingPad’s own
            note on the C2 says it “works best on hard surfaces”, so a pad on thick carpet may behave less predictably.
          </p>
          <p>
            Which control a model has varies, and the listings are the place to check:
          </p>
          <ul>
            <li><strong>Remote</strong>: the flat pads and most Hybrids. WalkingPad sells replacement remotes for $20 in
            three versions (C2/A1 Pro/R1 Pro, P1/C1, Z1/R2), so a remote from one model will not necessarily pair with
            another.</li>
            <li><strong>FootSense</strong>: the A1 Pro, C2, P1, R3 and WalkingCase, per WalkingPad and the listings.</li>
            <li><strong>Rotary dial</strong>: the G1 and the X series, which WalkingPad calls SpeedDial.</li>
            <li><strong>KS Fit app</strong>: most models, for recording time, speed, distance and calories, and on the X25+
            and Elite Pro for training programmes.</li>
          </ul>
          <p>
            None of this needs a subscription. If you want a pad that connects to other apps, our
            <a href="/best-walking-pads-with-app/" class="${a}">best walking pads with app</a> compares the options, and the
            <a href="/walkingpad-troubleshooting/" class="${a}">WalkingPad troubleshooting guide</a> covers remote pairing
            and app connection problems step by step.
          </p>`,
    },
    {
      id: 'warranty',
      heading: 'KingSmith WalkingPad Warranty and Returns',
      navLabel: 'Warranty and Returns',
      html: `          <p>
            <strong>Every WalkingPad bought from WalkingPad.com has a one-year limited warranty, and WalkingPad accepts
            returns within 30 days of delivery, but you pay return shipping on a change-of-mind return: $80 or more for the
            C2, P1 and A1 Pro, and $100 or more for the X21 and R2.</strong> These are the terms on WalkingPad’s refund
            policy and FAQ on 30 November 2026.
          </p>
          ${table(560, ['Term', 'WalkingPad.com (30 Nov 2026)', 'What it means for you'], [
            ['Warranty', 'One-year limited warranty on products bought directly', 'Short; most rival pads also give one year'],
            ['First 30 days', '“Complimentary returns and repairs” within 30 days of delivery', 'A fault in the first month costs you nothing to fix'],
            ['After 30 days, within a year', 'You ship it to the maintenance centre; WalkingPad repairs and returns it free', 'You pay one-way shipping on a 50–60 lb box'],
            ['Change-of-mind return', 'Within 30 days, original packaging; shipping charges not refunded', 'Keep the box until you are sure'],
            ['Pre-paid return label', '$80+ (C1, P1, C2, A1 Pro); $100+ (X21, R1 Pro, R2)', 'A return can wipe out most of a Cyber Monday saving'],
            ['Bought elsewhere', 'Return to the retailer you bought from', 'Amazon’s own return terms apply to Amazon orders'],
          ])}
          <p>
            Two practical points follow. First, because Amazon was cheaper on every model on 30 November 2026, and an
            Amazon order is returned under Amazon’s terms rather than WalkingPad’s, buying on Amazon is the lower-risk way
            to buy most WalkingPads. Second, WalkingPad’s FAQ says warranty terms “may vary by sales channel”, so if you buy
            on Amazon, check the listing’s warranty wording too. The Z1 listing and WalkingPad agree on one year, as our
            <a href="/walkingpad-z1-review/" class="${a}">Z1 review</a> records.
          </p>
          <p>
            WalkingPad also sells an optional extended warranty through a third party, SureBright, at $124.99 to $174.99
            depending on the product, and a separate “Worry-Free Purchase” shipping protection at checkout. The FAQ is
            explicit that the shipping protection covers loss, damage or delay in transit and is not a product warranty.
            For how one year compares across brands, see our
            <a href="/treadmill-warranty-guide/" class="${a}">treadmill warranty guide</a>.
          </p>`,
    },
    {
      id: 'problems',
      heading: 'Common WalkingPad Problems and Where to Fix Them',
      navLabel: 'Common Problems',
      html: `          <p>
            Most WalkingPad problems fall into a few groups, and each has its own guide on this site. Before contacting
            WalkingPad, work through the one that matches what you see; a reset or a belt adjustment fixes a large share of
            them.
          </p>
          ${table(560, ['What you see', 'Likely cause', 'Where to start'], [
            ['E01 to E11 on the display', 'A fault code; many clear after 10 minutes unplugged', '<a href="/walkingpad-troubleshooting/" class="' + a + '">WalkingPad troubleshooting</a>'],
            ['SAFE, Press or Rest', 'Safety key out, start prompt, or the pad wants to cool down', '<a href="/walkingpad-troubleshooting/" class="' + a + '">WalkingPad troubleshooting</a>'],
            ['Remote does nothing', 'Battery, or the remote has unpaired', '<a href="/walkingpad-troubleshooting/" class="' + a + '">WalkingPad troubleshooting</a>'],
            ['Belt drifts or slips', 'Belt tension or tracking', '<a href="/walking-pad-belt-slipping/" class="' + a + '">walking pad belt slipping</a>'],
            ['Squeaks, clicks or hums', 'Lubrication, belt or rollers', '<a href="/walking-pad-making-noise/" class="' + a + '">walking pad making noise</a>'],
            ['Stops after a long session', 'Run-time limit or overheating', '<a href="/walking-pad-overheating/" class="' + a + '">walking pad overheating</a>'],
          ])}
          <p>
            Regular lubrication is the maintenance step that matters most on any pad; our guide on
            <a href="/how-to-lubricate-a-walking-pad/" class="${a}">how to lubricate a walking pad</a> covers how often and
            with what. For parts, WalkingPad’s FAQ says to contact customer service; its store sells remotes ($20), a power
            cord ($25), a safety key ($15, out of stock on 30 November 2026) and a detachable handrail ($129).
          </p>`,
    },
    {
      id: 'who-suits',
      heading: 'Who Should Buy a KingSmith WalkingPad, and Who Should Not',
      navLabel: 'Who It Suits',
      html: `          <p>
            <strong>A WalkingPad suits someone who walks slowly at a desk most days, weighs comfortably under the model’s
            limit, and needs the machine out of sight afterwards.</strong> That is the job it was designed for, and the
            fold-in-half Z1, C2 and A1 Pro still do it as compactly as anything on the market.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Good fit</h3>
          <ul>
            <li>Remote workers who want 5,000 to 10,000 extra steps a day under a standing desk: the Z1, or the A1 Pro if
            you are heavier. Our <a href="/standing-desk-height-for-walking-pad/" class="${a}">standing desk height guide</a>
            covers setting the desk.</li>
            <li>Small flats where the pad must slide under a bed or sofa: any fold-in-half model; the C2 is the smallest
            folded.</li>
            <li>People who want to walk and occasionally jog: the G1, or the R3 Hybrid+ if you want rails on both sides.</li>
            <li>Runners with no room for a treadmill: the X25, which stands upright against a wall.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Poor fit</h3>
          <ul>
            <li>Anyone who wants incline: no WalkingPad on Amazon has it. Go to our
            <a href="/best-walking-pads-with-incline/" class="${a}">best walking pads with incline</a>.</li>
            <li>Walkers over 300 lb: only the R3 and the MX8 are rated to 330 lb. Other brands go to 400 lb.</li>
            <li>Buyers who want a long warranty: one year is the norm for pads, but it is still one year.</li>
            <li>Price-first shoppers: a flat Z1 at $265 costs about $100 more than a 12% incline UREVO Strol 2E Pro on the
            same day. You pay for the fold and the name.</li>
          </ul>
          <p>
            If you are unsure whether a pad is right at all, our
            <a href="/walking-pad-buying-guide/" class="${a}">walking pad buying guide</a> and
            <a href="/how-much-does-a-walking-pad-cost/" class="${a}">how much a walking pad costs</a> set out the trade-offs
            across every price band.
          </p>`,
    },
    {
      id: 'alternatives',
      heading: 'KingSmith WalkingPad vs UREVO, MERACH and Cybergoing',
      navLabel: 'Alternatives',
      html: `          <p>
            WalkingPad’s rivals on Amazon are mostly cheaper, often heavier-rated and frequently inclined. What they do not
            usually do is fold in half. The table compares the Z1 with the pads it is most often cross-shopped against, at
            Amazon prices on 30 November 2026.
          </p>
          ${table(620, ['Pad', 'Amazon, 30 Nov 2026', 'Folds in half?', 'Incline', 'Max user', 'Warranty'], [
            ['WalkingPad Z1', '$265.04', 'Yes', 'None', '242 lb', '1 year'],
            ['WalkingPad A1 Pro', '$402.94', 'Yes', 'None', '300 lb', '1 year'],
            ['MERACH NovaWalk W50', '$256.49', 'No', '12% auto', '400 lb', 'See our MERACH guide'],
            ['UREVO Strol 2E Pro', '$161.49', 'Handle folds; deck does not fold in half', '12%', 'Not in bullets', 'See our UREVO guide'],
            ['Cybergoing T10', '$141.77', 'No', '7% fixed', '300 lb', '12 months (listing)'],
          ])}
          <ul>
            <li><strong>Against UREVO</strong>, WalkingPad wins on the fold and loses on price and incline. Our
            <a href="/urevo-treadmills/" class="${a}">UREVO guide</a> covers its range and its inconsistent warranty
            wording.</li>
            <li><strong>Against MERACH</strong>, the W50 is the stronger machine on paper for the same money as a Z1: 12%
            powered incline and 400 lb. See <a href="/merach-treadmills/" class="${a}">MERACH treadmills</a>.</li>
            <li><strong>Against Cybergoing</strong>, the T10 is about $123 cheaper with a 7% slope and 300 lb, from a very
            new brand. See our <a href="/cybergoing-walking-pad/" class="${a}">Cybergoing walking pad review</a>.</li>
          </ul>
          <p>
            If you are not set on WalkingPad, our <a href="/best-walking-pads/" class="${a}">best walking pads</a> roundup
            ranks the whole field, and <a href="/best-walking-pads-with-incline/" class="${a}">best walking pads with
            incline</a> covers the sloped pads WalkingPad does not sell on Amazon. If you are set on WalkingPad, start with
            the <a href="/walkingpad-z1-review/" class="${a}">WalkingPad Z1 review</a>.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Is KingSmith the same as WalkingPad?',
      a: `Yes. KingSmith is the company and WalkingPad is its brand of walking pads and folding treadmills. WalkingPad’s own site calls it “KingSmith WalkingPad”, and its app is called KS Fit. On Amazon the brand field reads WALKINGPAD.`,
    },
    {
      q: 'Which KingSmith WalkingPad is best?',
      a: `For most people the WalkingPad Z1, at $265.04 on Amazon on 30 November 2026: it folds in half, has a 47.6-inch belt and walks at 1 to 4 mph. Choose the A1 Pro (300 lb) or R3 (330 lb) if you are heavier, the G1 to jog, and the X25 to run.`,
    },
    {
      q: 'How much does a KingSmith WalkingPad cost?',
      a: `On 30 November 2026 WalkingPads on Amazon ran from $265.04 (Z1) to $1,234 (X218). WalkingPad’s own store was dearer on every model we matched, from $279 for the white Z1 to $1,599 for the G5i incline treadmill.`,
    },
    {
      q: 'What is the weight limit on a WalkingPad?',
      a: `It depends on the model: 220 lb for the C2, 242 lb for the Z1 and Z1R, 265 lb for the R3 Hybrid+, 300 lb for the A1 Pro and X25, and 330 lb for the R3 and MX8, per their listings. Several models, including the G1 and X21, state no limit, so ask before you buy.`,
    },
    {
      q: 'Does the WalkingPad have an incline?',
      a: `No WalkingPad sold on Amazon has an incline. WalkingPad’s own store sells two: the Massage Step with a fixed 5% incline at $229 and the G5i treadmill with up to 18% powered incline at $1,599, as of 30 November 2026.`,
    },
    {
      q: 'What warranty does WalkingPad give?',
      a: `A one-year limited warranty on products bought from WalkingPad.com, with free returns and repairs in the first 30 days. After that you pay to ship the pad to WalkingPad’s maintenance centre and it repairs and returns it free within the year.`,
    },
    {
      q: 'Is it cheaper to buy a WalkingPad on Amazon or from WalkingPad.com?',
      a: `On 30 November 2026 Amazon was cheaper on every model we could match, by $14 to $220. Amazon orders also return under Amazon’s terms, while WalkingPad.com charges $80 or more for a pre-paid return label on most pads.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Buying a KingSmith WalkingPad',
  mistakesIntro:
    'WalkingPad’s range is large and its names are similar, so most buying mistakes come from mixing models up or trusting the wrong number.',
  mistakes: [
    {
      title: 'Buying the wrong version of the same name',
      body: 'The A1 Pro and the R3 each come in two weight ratings, and the R3 and R3 Hybrid+ are different machines. Check the capacity in the listing title or bullets, not just the model name.',
    },
    {
      title: 'Reading the “compare at” price as the saving',
      body: 'WalkingPad’s store shows every model against a higher struck-through price. Compare with a dated earlier price instead: the C2 was $429 there on 28 October and $379 on 30 November, a $50 cut, not the $220 the store implies.',
    },
    {
      title: 'Expecting incline or running speed from a flat pad',
      body: 'Flat WalkingPads stop at 3.75 to 4 mph and none on Amazon inclines. If you want either, buy a Hybrid or X series model, or an incline pad from another brand.',
    },
    {
      title: 'Buying direct without pricing the return',
      body: 'WalkingPad.com charges $80 or more for a pre-paid return label on the C2, P1 and A1 Pro, and $100 or more on the X21 and R2. If you are unsure, buy on Amazon, which was also cheaper on Cyber Monday.',
    },
  ],
  relatedHeading: 'Related WalkingPad and Walking Pad Guides',
  related: [
    {
      kicker: 'Review',
      title: 'WalkingPad Z1 Review',
      blurb: 'The WalkingPad most people should buy, specification by specification.',
      url: '/walkingpad-z1-review/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Walking Pads With Incline',
      blurb: 'The sloped pads WalkingPad does not sell on Amazon, ranked by grade.',
      url: '/best-walking-pads-with-incline/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad A1 Pro Review',
      blurb: 'The 300 lb fold-in-half pad and its two versions.',
      url: '/walkingpad-a1-pro-review/',
    },
    {
      kicker: 'Fix',
      title: 'WalkingPad Troubleshooting',
      blurb: 'Error codes E01 to E11, SAFE, Rest and remote pairing.',
      url: '/walkingpad-troubleshooting/',
    },
    {
      kicker: 'Brand Guide',
      title: 'UREVO Treadmills',
      blurb: 'WalkingPad’s biggest rival on Amazon, read the same way.',
      url: '/urevo-treadmills/',
    },
    {
      kicker: 'Roundup',
      title: 'Best Walking Pads',
      blurb: 'Where WalkingPad sits against the whole field.',
      url: '/best-walking-pads/',
    },
    {
      kicker: 'Review',
      title: 'WalkingPad C2 Review',
      blurb: 'KingSmith’s narrowest fold-in-half pad: size, 220 lb limit, the motor conflict and dated prices.',
      url: '/walkingpad-c2-review/',
    },
    {
      kicker: 'Where to buy',
      title: 'Costco Walking Pad',
      blurb: 'What Costco sells, dated prices against Amazon, membership cost and the return guarantee.',
      url: '/costco-walking-pad/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">KingSmith’s WalkingPad is still the walking pad to buy if folding it away matters most,
          and the Z1 at $265.04 on Amazon is the one to buy.</strong> Heavier walkers should pay for the A1 Pro (300 lb) or R3
          (330 lb); joggers should look at the G1; runners short of space at the X25. Every model carries one year of
          warranty, and on Cyber Monday 2026 Amazon was cheaper than WalkingPad’s own store on every model we matched.`,
    `If you want incline, a WalkingPad is the wrong place to start: see our
          <a href="/best-walking-pads-with-incline/" class="text-[#5AA9FF] font-bold no-underline">best walking pads with incline</a>.
          If you have settled on a WalkingPad, read the
          <a href="/walkingpad-z1-review/" class="text-[#5AA9FF] font-bold no-underline">WalkingPad Z1 review</a> before you order.`,
  ],
};
