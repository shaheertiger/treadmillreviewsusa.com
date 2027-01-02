/**
 * The site's information architecture.
 *
 * Each entry becomes a section hub at `/<slug>/` that groups the existing
 * articles covering that intent. The articles keep their original flat URLs —
 * the hubs are a navigation and topical-authority layer over them, not a
 * migration — so every `url` below points at a page that already exists and is
 * checked by `npm run validate:links`.
 */

export interface SectionPage {
  title: string;
  description: string;
  badge: string;
  url: string;
}

export interface SectionGroup {
  name: string;
  pages: SectionPage[];
}

export interface Section {
  /** Hub route, `/<slug>/`. */
  slug: string;
  /** Short label used in navigation and on sibling hubs. */
  name: string;
  icon: string;
  /** Sentence describing the section, used on sibling hubs and the footer. */
  tagline: string;
  /** <title>, before the site suffix. */
  title: string;
  metaDescription: string;
  /** <h1>, with `highlight` rendered in the accent colour. */
  heading: string;
  highlight: string;
  standfirst: string;
  /** Body copy above the card grid. Real editorial, not filler. */
  intro: string[];
  groups: SectionGroup[];
  /**
   * Hubs with no destinations of their own are kept out of the index until
   * they have some — see /tools/.
   */
  noindex?: boolean;
}

export const SECTIONS: Section[] = [
  {
    slug: 'best',
    name: 'Best Treadmills',
    icon: '🏆',
    tagline: 'Ranked picks for a specific person, room and running style.',
    title: 'Best Treadmills by Use Case (2026)',
    metaDescription:
      'Every Treadmill Reviews USA roundup, grouped by who the machine is for — home, folding, walking, incline and low-impact picks, checked against published specs.',
    heading: 'Best treadmills, sorted by',
    highlight: 'who is using them',
    standfirst:
      'The right treadmill for a marathon runner in a garage is the wrong one for a walker in a third-floor flat. These roundups are grouped by that decision, not by brand.',
    intro: [
      'Most treadmill rankings answer a question nobody asks: which machine is best in the abstract. In practice the constraint is almost never quality — it is a ceiling height, a stride length, a neighbour below, or a budget that will not move. Every guide in this section starts from one of those constraints and works back to the hardware.',
      'That is also why the same machine appears near the top of one list and not at all in another. The NordicTrack Commercial 1750 is our default recommendation for a dedicated home gym and a poor suggestion for a shared flat, because the thing that makes it good — a heavy deck on a rigid frame — is exactly what carries impact into the floor below.',
      'Each guide states what its picks were checked against. Where a pick depends on a measurement you can take at home, such as belt length against your stride or clearance behind the deck, the guide says what to measure before you compare models at all.',
    ],
    groups: [
      {
        name: 'Home & everyday running',
        pages: [
          {
            title: 'Best Foot Pods for Garmin Watches (2026): 3 Sensors That Work',
            description:
              'Three sensors give a Garmin watch treadmill pace today: the HRM 600 ($153 on Amazon), HRM-Fit ($106) and Stryd 5.0 ($299). Garmin\'s own foot pod is gone.',
            badge: 'Roundup',
            url: '/best-foot-pods-for-garmin/',
          },
          {
            title: 'Which Treadmill Has the Best Deck and Motor? (2026): 6 Picks',
            description:
              'The Landice L8 has the best deck and motor we found: a 4 HP continuous-duty motor, a 1-inch reversible 22 x 63 in. deck and lifetime parts. Six picks compared.',
            badge: 'Roundup',
            url: '/which-treadmill-has-the-best-deck-and-motor/',
          },
          {
            title: 'Best Treadmills for Home',
            description:
              'Seven home treadmills ranked on motor, deck, incline and warranty, and which type of home buyer you are.',
            badge: 'Flagship guide',
            url: '/best-treadmills-for-home/',
          },
          {
            title: 'Best Rebounders for Women (2026): 6 Picks From $89.99 to $649',
            description:
              'The JumpSport 39" Essential (Model 220) is the best rebounder for most women: soft cords, arched legs, 250 lb, $246.99 on 17 Dec 2026. Six picks from $89.99.',
            badge: 'Roundup',
            url: '/best-rebounders-for-women/',
          },
          {
            title: 'Best Rebounder Brands (2026): 8 Makers, Prices and Warranties',
            description:
              'JumpSport, bellicon and Needak lead our 8 rebounder brands, priced from $54.99 (Darchen) to $1,199 (bellicon) on 16 Dec 2026, with suspension and warranties.',
            badge: 'Roundup',
            url: '/best-rebounder-brands/',
          },
          {
            title: 'Best Rebounder With Springs (2026): 7 Picks From $60 to $585',
            description:
              'The Needak Soft-Bounce Folding is the best rebounder with springs: 36 springs, 40 in. frame, 300 lb, $399.99 on 16 Dec 2026. Seven spring picks from $60.',
            badge: 'Roundup',
            url: '/best-spring-rebounders/',
          },
          {
            title: 'Best Mini Trampolines (2026): 7 Adult Picks from 36 to 48 Inches',
            description:
              'The Sunny 40-inch bungee is the best mini trampoline: 300 lb rating, 5-level handlebar, $110.25 on 16 Dec 2026. Seven adult picks from $54.99 to $199.99.',
            badge: 'Roundup',
            url: '/best-mini-trampolines/',
          },
          {
            title: 'Best 48-Inch Rebounders (2026): 7 Big-Frame Picks, 44 to 51 in.',
            description:
              'The BCAN BT2 48" is the best 48-inch rebounder for most: 550 lb rating and a 3-height handle for $142.48 on 15 Dec 2026. Seven large picks from 44 to 51 in.',
            badge: 'Roundup',
            url: '/best-48-inch-rebounders/',
          },
          {
            title: 'Best Resistance Band Bars (2026): 7 Bar and Band Kits Compared',
            description:
              'The Gorilla Bow Original is the best resistance band bar kit: a 56 in. bow and 8 bands up to 330 lb, $229.99 on Amazon on 11 Dec 2026. Seven kits from $54.95.',
            badge: 'Roundup',
            url: '/best-resistance-band-bars/',
          },
          {
            title: 'Best Rebounders for Seniors (2026): 7 Picks With Stability Bars',
            description:
              'The JumpSport 39" Premium is the best rebounder for seniors: arched legs, a 30-40 in. handlebar and a 275 lb rating for $429.99. Seven picks from $99.99.',
            badge: 'Roundup',
            url: '/best-rebounders-for-seniors/',
          },
          {
            title: 'Best Anti-Static Treadmill Mats (2026): 7 Picks That Drain Static',
            description:
              'The Static Care 2 x 3 ft ESD floor mat, $60 with a 15 ft ground cord, is the best anti-static mat beside a treadmill. 7 picks from $8.34, 9 Dec 2026.',
            badge: 'Roundup',
            url: '/best-anti-static-treadmill-mats/',
          },
          {
            title: 'Best 4 HP Treadmills (2026): 7 Picks, Peak vs Continuous Checked',
            description:
              'Only 1 of 7 "4 HP" treadmills states its continuous rating: 2 HP. The 3G Cardio Elite Runner X ($4,250) is best overall; UREVO is best under $1,000.',
            badge: 'Roundup',
            url: '/best-4-hp-treadmills/',
          },
          {
            title: 'Best 20-Inch Wide Treadmills (2026): 7 Picks From $627 to $1,099',
            description:
              'The Horizon 7.0 AT is the best 20-inch wide treadmill: a 20 x 60 in. deck, 325 lb rating and $1,099 on 7 Dec 2026. Seven 20-inch belts from $626.99.',
            badge: 'Roundup',
            url: '/best-20-inch-wide-treadmills/',
          },
          {
            title: 'Best Rebounders for Heavy People (2026): 7 Rated 310 to 550 lb',
            description:
              'The BCAN BT4 is the best rebounder for heavy people: 500 lb rating, adjustable bungees and a handle for $299.99 on 7 Dec 2026. Seven picks rated 310 to 550 lb.',
            badge: 'Roundup',
            url: '/best-rebounders-for-heavy-people/',
          },
          {
            title: 'Best Folding Rebounders (2026): 7 Picks by Folded Size and Setup',
            description:
              'The BCAN BT8 is the best folding rebounder: one-step fold, 500 lb static rating, $239.99 on 7 Dec 2026. Seven foldable picks from $69.97 to $849.',
            badge: 'Roundup',
            url: '/best-folding-rebounders/',
          },
          {
            title: "Best Treadmills for Two People",
            description:
              "Six treadmills for couples: capacity margin, a belt long enough for the taller user, and two-profile consoles.",
            badge: "Couples",
            url: '/best-treadmills-for-two-people/',
          },
          {
            title: 'Best Non-Folding Treadmills',
            description:
              'Fixed-deck machines for buyers who want stability over storage, and who should fold after all.',
            badge: 'Non-folding',
            url: '/best-non-folding-treadmills/',
          },
          {
            title: 'Best Treadmills for a Garage',
            description:
              'Machines and set-ups that cope with cold, damp and dust, and the warranty small print to check.',
            badge: 'Garage',
            url: '/best-treadmills-for-garage/',
          },
        ],
      },
      {
        name: 'Running & performance',
        pages: [
          {
            title: 'Best Treadmills for Running',
            description:
              '400 miles across six machines at 7-10 mph. Deck length and frame rigidity decided it, not horsepower.',
            badge: 'Runners',
            url: '/best-treadmills-for-running/',
          },
          {
            title: "Best Treadmills for Walking and Running",
            description:
              "Six treadmills for a home with one walker and one runner: 55-60 in. belts, 10-12 mph, low start speeds and incline.",
            badge: "Walk + run",
            url: '/best-treadmills-for-walking-and-running/',
          },
          {
            title: 'Best Treadmills With a 60-Inch Deck',
            description:
              "Seven treadmills with a 60-inch running surface, from Horizon's T202 to the Spirit XT485, and who needs the length.",
            badge: '60-inch',
            url: '/best-treadmills-with-60-inch-deck/',
          },
          {
            title: 'Best Budget Treadmills for Running',
            description:
              'Six treadmills under $800 with the belt, speed and motor to carry a runner, from a $370 10 mph pick to the Horizon T101.',
            badge: 'Under $800',
            url: '/best-budget-treadmills-for-running/',
          },
          {
            title: 'Best Treadmills for Tall Runners',
            description:
              'Usable deck length, not just the quoted belt size, plus the ceiling height nobody checks before buying.',
            badge: 'Over 6 ft',
            url: '/best-treadmills-for-tall-runners/',
          },
          {
            title: 'Best Treadmills for Tall Walkers',
            description:
              'Seven walking treadmills with 55 to 60 in. belts, compared by step-up height, ceiling math and weight rating.',
            badge: 'Tall walkers',
            url: '/best-treadmills-for-tall-walkers/',
          },
          {
            title: "Best Treadmills for Short People",
            description:
              "Five treadmills with a low step-up, from a 2.9 in. Jogtica deck to Horizon's 7 1/8 in. T101, plus reach and fold weight.",
            badge: "Low step-up",
            url: '/best-treadmills-for-short-people/',
          },
          {
            title: 'Best Treadmills for HIIT',
            description:
              'Fast speed and incline changes, motors for hard efforts, and the curved-treadmill option.',
            badge: 'HIIT',
            url: '/best-treadmills-for-hiit/',
          },
          {
            title: 'Best Treadmills for Marathon Training',
            description:
              'Long decks, motors and cooling for two- and three-hour runs, plus decline for hilly courses.',
            badge: 'Marathon',
            url: '/best-treadmills-for-marathon-training/',
          },
          {
            title: 'Best Wide Treadmills',
            description:
              'Treadmills with a verified 22-inch running surface, and listed width versus usable width.',
            badge: 'Wide deck',
            url: '/best-wide-treadmills/',
          },
        ],
      },
      {
        name: 'Folding & small spaces',
        pages: [
          {
            title: 'Best Compact Folding Treadmills',
            description:
              'Seven folding treadmills ranked on fold design, deck size and warranty, from ultra-compact to full-size.',
            badge: 'Flagship guide',
            url: '/best-folding-treadmills/',
          },
          {
            title: 'Best Folding Treadmill Under $500 (2026): 7 Picks From $270',
            description:
              'The WELLFIT 15% Auto Incline ($399.99) is the best folding treadmill under $500 for most homes. Seven folding picks from $269.99, with 42.5 to 51-inch belts.',
            badge: 'Roundup',
            url: '/best-folding-treadmills-under-500/',
          },
          {
            title: 'Folding Treadmills Explained',
            description: 'Fold mechanisms compared — hydraulic, manual latch and motorised.',
            badge: 'Explainer',
            url: '/folding-treadmills/',
          },
          {
            title: 'Quiet Treadmills for Apartments',
            description:
              'Airborne versus structure-borne noise, and why the quietest deck is not always the quietest room below.',
            badge: 'Noise',
            url: '/quiet-treadmills/',
          },
          {
            title: "Best Treadmills With Brushless Motors",
            description:
              "Seven brushless treadmills and walking pads from $187 to the Sole F85, and what brushless does and doesn't change.",
            badge: "Brushless",
            url: '/best-treadmills-with-brushless-motor/',
          },
          {
            title: "Best Treadmills With an AC Motor",
            description:
              "Five commercial-grade AC-motor treadmills from Precor, Spirit and Life Fitness, with each maker's circuit requirement.",
            badge: "AC motor",
            url: '/best-treadmills-with-ac-motor/',
          },
          {
            title: 'Best Treadmills for Apartments',
            description:
              'The whole apartment constraint set — the neighbour below, the footprint, the stairwell and the lease.',
            badge: 'Apartments',
            url: '/best-treadmills-for-apartments/',
          },
          {
            title: 'Best Treadmills for Small Spaces',
            description:
              'Folded footprints at the widest point, and why fold effort decides this rather than fold size.',
            badge: 'Compact',
            url: '/best-treadmills-for-small-spaces/',
          },
          {
            title: "Best Portable and Lightweight Treadmills",
            description: "Six portable treadmills sorted by unit weight, the five lightest under 70 lb, and what portability gives up.",
            badge: "Portable",
            url: '/best-portable-treadmills/',
          },
          {
            title: "Best Treadmills for Low Ceilings",
            description: "Low-deck treadmills from 2.76 in. and the step-up + height + clearance maths for basements.",
            badge: "Low Ceilings",
            url: '/best-treadmills-for-low-ceilings/',
          },
          {
            title: 'Best Low-Profile Treadmills',
            description:
              'Low step-up, slim folded height and light weight: the three meanings of low profile, with picks for each.',
            badge: 'Low profile',
            url: '/best-low-profile-treadmills/',
          },
          {
            title: 'Best Mini Treadmills',
            description:
              'Five walking pads ranked by checked footprint and weight, from a 37 lb flat pad to fold-in-half models.',
            badge: 'Mini',
            url: '/best-mini-treadmills/',
          },
        ],
      },
      {
        name: 'Walking & low-impact',
        pages: [
          {
            title: 'Best Walking Treadmills',
            description:
              'Six machines judged at 2.5–4 mph, the speeds most treadmills are actually used at.',
            badge: 'Pillar guide',
            url: '/best-walking-treadmills/',
          },
          {
            title: 'Best Walking Treadmills With Incline (2027): 6 Picks From $400',
            description:
              'The Horizon T202 is the best walking treadmill with incline: 12 incline levels, a 20 x 60 in. deck and 325 lb rating for $799.99 on 1 Jan 2027. Six picks.',
            badge: 'Roundup',
            url: '/best-walking-treadmills-with-incline/',
          },
          {
            title: 'Best Walking Treadmills for Home (2026): 6 Picks From $380',
            description:
              'The Horizon T101 Connect is the best walking treadmill for home: 20 x 55 in. deck, 7 1/8 in. step-on, 300 lb, $739.99 on 18 Dec 2026. Six picks from $380.',
            badge: 'Roundup',
            url: '/best-walking-treadmills-for-home/',
          },
          {
            title: 'Best Treadmills for Long Walks (2026): 6 Picks for 2+ Hours a Day',
            description:
              'The LifeSpan TR5000B Pro+ is rated for 9 hours of walking a day ($1,699, 15 Dec 2026). Six picks with a stated run-time or continuous-duty rating.',
            badge: 'Roundup',
            url: '/best-treadmills-for-long-walks/',
          },
          {
            title: 'Best Treadmills With Adjustable Handlebars (2026): 7 Picks',
            description:
              'The CIIHI 15% is the best treadmill with adjustable handlebars: 6 heights from 26.5 to 39.5 in., 400 lb, $263.99 on 7 Dec 2026. Seven picks compared.',
            badge: 'Roundup',
            url: '/best-treadmills-with-adjustable-handlebars/',
          },
          {
            title: 'Best Basic Treadmill for Walking (2026): 7 Simple Picks From $368',
            description:
              'The best basic treadmill for walking is the Sunny Auto Incline Treadmill: 20 x 53 in. belt, 2.5 HP, 300 lb, 15% incline, $699.99 (7 Dec 2026). 7 picks.',
            badge: 'Roundup',
            url: '/best-basic-treadmills-for-walking/',
          },
          {
            title: 'Best Walking Pads on Amazon',
            description:
              'Seven walking pads matched to their Amazon listings, from a $135 flat pad to 14% incline, with seller, return and warranty checks.',
            badge: 'Amazon',
            url: '/best-walking-pads-on-amazon/',
          },
          {
            title: 'Best Under-Desk Walking Pads',
            description:
              'Five walking pads for a standing desk, compared on belt length, speed range, noise, capacity and storage.',
            badge: 'Walking pads',
            url: '/under-desk-treadmills/',
          },
          {
            title: 'Best Treadmills for Seniors',
            description:
              'Re-scored on step-up height, handrail length, stopping distance and console legibility.',
            badge: 'Accessibility',
            url: '/best-treadmills-for-seniors/',
          },
          {
            title: 'Best Treadmill for Seniors Under $500 (2027): 7 Picks From $300',
            description:
              'The best treadmill for seniors under $500 is the Exerpeutic Senior Fitness at $349: full-length rails, a 0.3 mph start and 400 lb capacity. Seven from $300.',
            badge: 'Roundup',
            url: '/best-treadmills-for-seniors-under-500/',
          },
          {
            title: 'Best Folding Treadmills for Seniors (2026): 6 Easy-Fold Picks',
            description:
              'The Redliro Treadmill for Seniors folds on a gas spring, starts at 0.3 mph and cost $339.97 on 30 Dec 2026. Six folding treadmills compared by lift and size.',
            badge: 'Roundup',
            url: '/best-folding-treadmills-for-seniors/',
          },
          {
            title: 'Best Treadmills for Arthritis (2026): 7 Low-Step, Long-Rail Picks',
            description:
              'The Exerpeutic TF2000 suits arthritic joints best: a 5 in. deck, 49 in. padded rails, a 0.2 mph start and 10 deck cushions. Seven picks from $319.99.',
            badge: 'Roundup',
            url: '/best-treadmills-for-arthritis/',
          },
          {
            title: 'Best Small Treadmills for Seniors (2026): 6 Compact Picks',
            description:
              'The Redliro Treadmill for Seniors is the smallest pick: 46.8 x 22.6 in. with full-length rails, $269.99 on 20 Dec 2026. Six compact treadmills compared.',
            badge: 'Roundup',
            url: '/best-small-treadmills-for-seniors/',
          },
          {
            title: 'Senior Treadmill With Rails (2026): 7 Best Long-Handrail Picks',
            description:
              'The Jogtica 400 lb senior treadmill has full-length rails 41.3 in. off the floor and a 3.5 in. step-on for $389.99. Seven rail treadmills from $209.',
            badge: 'Roundup',
            url: '/best-treadmills-for-seniors-with-handrails/',
          },
          {
            title: 'Best Walking Machines for Seniors',
            description:
              'Rail treadmills, low-deck walkers, walking pads and seated steppers, matched to balance and mobility.',
            badge: 'Seniors',
            url: '/best-walking-machines-for-seniors/',
          },
          {
            title: 'Best Walking Pads for Seniors',
            description:
              'Five walking pads with handrails, chosen for low deck height, slow starts and simple remotes.',
            badge: 'Seniors',
            url: '/best-walking-pads-for-seniors/',
          },
          {
            title: "Best Treadmills With Handrails",
            description: "Five treadmills with full-length side rails for walkers, seniors and anyone wanting support.",
            badge: "Handrails",
            url: '/best-treadmills-with-handrails/',
          },
          {
            title: 'Best Treadmills for Bad Knees',
            description:
              'Deck give and rebound explained. The softest deck is not the kindest — incline is the real tool.',
            badge: 'Low impact',
            url: '/best-treadmills-for-bad-knees/',
          },
          {
            title: 'Walking Pad Buying Guide',
            description:
              'Belt length, motor rating, capacity, desk height, warranty and where to try one: what to check first.',
            badge: 'Walking pads',
            url: '/walking-pad-buying-guide/',
          },
          {
            title: 'Best Walking Pads',
            description: 'Our pick for most people, plus budget, long-belt, heavy-duty, incline and jogging pads.',
            badge: 'Walking pads',
            url: '/best-walking-pads/',
          },
          {
            title: 'Best Low Step Up Walking Pads (2026): 6 Pads 3.9 to 6 in. Tall',
            description:
              'RHYTHM FUN’s $139.99 pad folds to 3.9 inches and Superun’s flat pad is 3.94 inches thick (Amazon, 30 Dec 2026); no listing states a true step-up height.',
            badge: 'Roundup',
            url: '/best-low-step-up-walking-pads/',
          },
          {
            title: 'Best Walking Pad With Cooling Fan (2026): 4 Pads + 1 Treadmill',
            description:
              '4 Amazon walking pads state a motor cooling fan, from the $129.99 LIFErank to the $209.99 YPOO R3; none blows air at you. Prices checked 29 Dec 2026.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-cooling-fan/',
          },
          {
            title: 'Best Walking Pad Under 150 (2026): 7 Picks From $115.99',
            description:
              'The best walking pad under $150 on 28 Dec 2026 is the $119.99 Goplus 2 in 1 (340 lb, fold-up handle); Cardirun adds a 10% incline for $139.98.',
            badge: 'Roundup',
            url: '/best-walking-pads-under-150/',
          },
          {
            title: 'Commercial Walking Pad (2026): 6 Heavy-Duty Picks for the Office',
            description:
              'A commercial walking pad is rated for long daily use: LifeSpan’s TR5000B allows 9 hours a day and the $2,595 iMovR Unsit is sold as commercial-grade. 6 picks.',
            badge: 'Roundup',
            url: '/best-commercial-walking-pads/',
          },
          {
            title: 'Best Walking Pads With Bluetooth Speakers (2026): 7 From $160',
            description:
              'The MERACH W60 (about $350) is the best walking pad with a Bluetooth speaker; CHAOKE’s is cheapest at $160 and Rayspace’s $171 pad holds 450 lb.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-speakers/',
          },
          {
            title: 'Best Walking Pads With Incline',
            description:
              'Walking pads that add a powered or fixed incline, and how much grade a pad can realistically give you.',
            badge: 'Incline pad',
            url: '/best-walking-pads-with-incline/',
          },
          {
            title: 'Best Foldable Walking Pad With Incline (2026): 7 Folding Picks',
            description:
              'The HILLO 15% auto incline pad is the best foldable walking pad with incline: it folds to 4.76 in. tall, $339.99 on 31 Dec 2026. Seven picks from $149.99.',
            badge: 'Roundup',
            url: '/best-foldable-walking-pads-with-incline/',
          },
          {
            title: 'Best Incline Walking Pad Under 300 (2026): 7 Picks From $219.99',
            description:
              'The best incline walking pad under $300 on 29 Dec 2026 is the $248.98 PACEROCKER: 12% auto incline, 450 lb and a 3-year warranty. 7 picks from $219.99.',
            badge: 'Roundup',
            url: '/best-incline-walking-pads-under-300/',
          },
          {
            title: 'Best Walking Pad With Auto Incline and Handle (2026): 6 Picks',
            description:
              'The best walking pad with auto incline and handle is the Cardirun 12% Bosch pad at $299.99; the Trisomy climbs to 15% for $195.99. Six picks from $195.99.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-auto-incline-and-handle/',
          },
          {
            title: 'Best Cheap Walking Pads With Incline (2026): 7 Under $200',
            description:
              'The best cheap walking pad with incline is the Trisomy 15% auto incline pad at $195.99; the Trygoal 12% auto pad is $99.99. 7 budget picks, 16 Dec 2026.',
            badge: 'Roundup',
            url: '/best-cheap-walking-pads-with-incline/',
          },
          {
            title: 'Fastest Walking Pads With Incline (2026): 7 Picks, 6 to 8 MPH',
            description:
              'The fastest walking pads with incline reach 7.5 to 8 mph. The WELLFIT 12% auto incline pad hits 7.6 mph for $299.98 on 16 Dec 2026. Seven picks compared.',
            badge: 'Roundup',
            url: '/fastest-walking-pads-with-incline/',
          },
          {
            title: 'Best Auto Incline Walking Pads (2026): 6 Picks From 12% to 15%',
            description:
              'The MERACH W50 TrekPad is the best auto incline walking pad: a motorized 12% incline, 400 lb rating, $299.99 on 14 Dec 2026. Six powered pads from $195.99.',
            badge: 'Roundup',
            url: '/best-auto-incline-walking-pads/',
          },
          {
            title: 'Best 15% Incline Walking Pads (2026): 7 Picks From $130 to $330',
            description:
              'The Trisomy 15% auto-incline pad with handle bar is our top pick: 12 levels, 450 lb, $249.99 on 13 Dec 2026. Seven 15%-plus pads compared.',
            badge: 'Roundup',
            url: '/best-15-percent-incline-walking-pads/',
          },
          {
            title: 'Best Walking Pads With Long Warranty (2026): 6 Picks to 10 Years',
            description:
              'The LifeSpan TX6 has the longest walking pad warranty we found: 10 years on the frame and 2 on parts, $1,299. Most pads get 1 to 2 years. 6 picks compared.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-long-warranty/',
          },
          {
            title: 'Best Walking Pads With Desk (2026): 7 3-in-1 Picks From $160',
            description:
              'The Hccsport 4.0HP 3-in-1 is the best walking pad with desk: a 24.5 x 12 in. removable desk, 330 lb rating and 9% incline for $279.99 on 7 Dec 2026.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-desk/',
          },
          {
            title: 'Best Cheap Walking Pads',
            description:
              'Seven walking pads from $70 to $200, cheapest first, and what you give up under $200: belt, motor and warranty.',
            badge: 'Under $200',
            url: '/best-cheap-walking-pads/',
          },
          {
            title: 'Best Foldable Walking Pads',
            description:
              'Seven walking pads that fold in half, ranked by folded size, with folded dimensions, clearance under furniture and 30 Nov prices.',
            badge: 'Folds in half',
            url: '/best-foldable-walking-pads/',
          },
          {
            title: "Best Walking Pads With an App",
            description:
              "Six walking pads whose listings name an app (MERACH, UREVO, Kinomap, Zwift), and how each runs without it.",
            badge: "App",
            url: '/best-walking-pads-with-app/',
          },
          {
            title: "Best Walking Pads With a Remote",
            description:
              "Six pads from $133 with a remote, and what each one offers if the remote is lost or stops pairing.",
            badge: "Remote",
            url: '/best-walking-pads-with-remote/',
          },
          {
            title: 'Best Walking Pads With Handrail',
            description:
              '2-in-1 pads with a fold-up rail, what the rail unlocks, and who needs a real treadmill instead.',
            badge: 'Handrail',
            url: '/best-walking-pads-with-handrail/',
          },
          {
            title: 'Best Treadmill Desks',
            description:
              'Integrated treadmill desks and standing desks that suit a walking pad, compared on height range and stability.',
            badge: 'Desk',
            url: '/best-treadmill-desks/',
          },
          {
            title: 'Best Cushioned Treadmills',
            description:
              'Machines with named deck-cushioning systems for low-impact walking and running, and what cushioning does.',
            badge: 'Cushioned',
            url: '/best-cushioned-treadmills/',
          },
          {
            title: 'Softest Deck Treadmill Under $1500 (2026): 6 Cushioned Picks',
            description:
              'No lab ranks deck softness, but the $1,299 NordicTrack T Series 16 is the one you can set soft. Six cushioned treadmills under $1,500, priced 24 Dec 2026.',
            badge: 'Roundup',
            url: '/best-cushioned-treadmills-under-1500/',
          },
          {
            title: 'Best Walking Pads for Tall People',
            description:
              'Pads with belts of 48 in. or more, the stride arithmetic, and when a full treadmill is better.',
            badge: 'Tall users',
            url: '/best-walking-pads-for-tall-people/',
          },
          {
            title: 'Best Quiet Walking Pads',
            description:
              'Walking pads for apartments and shared offices, and why the dB claim is not the noise that matters.',
            badge: 'Quiet',
            url: '/best-quiet-walking-pads/',
          },
          {
            title: 'Wooden Walking Pads',
            description:
              'Wood-look pads, solid-wood manual desk treadmills and wooden slat machines: what wood changes, US prices, warranties and care.',
            badge: 'Walking pads',
            url: '/wooden-walking-pad/',
          },
        ],
      },
      {
        name: 'Incline & hill training',
        pages: [
          {
            title: 'Best Incline Treadmills',
            description:
              'Steep-incline trainers for hill and trail-style training, from 12% to 40% grade.',
            badge: 'Incline',
            url: '/best-incline-treadmills/',
          },
          {
            title: 'Best Commercial Incline Treadmills (2026): 6 Picks on Amazon',
            description:
              'The 3G Cardio Elite Runner X is the best commercial incline treadmill on Amazon: 15% incline, 400 lb, $4,250. Five more, and which are truly commercial-rated.',
            badge: 'Roundup',
            url: '/best-commercial-incline-treadmills/',
          },
          {
            title: 'Best Treadmill With 15% Incline (2026): 7 High Incline Picks',
            description:
              'The Sole F83 is the best treadmill with 15% incline: 0–15% power incline, a 22 x 60 in. deck and 350 lb, $1,699.99 on 30 Dec 2026. Seven picks from $299.99.',
            badge: 'Roundup',
            url: '/best-treadmills-with-15-percent-incline/',
          },
          {
            title: 'Best Incline Treadmills for Women (2026): 5 Picks With Prices',
            description:
              'The Horizon T202 ($799.99, 12% incline, 7 1/4 in. step-on) leads five incline treadmills from $399.99, sorted by height, space and budget on 26 Dec 2026.',
            badge: 'Roundup',
            url: '/best-incline-treadmills-for-women/',
          },
          {
            title: 'Best Incline Treadmills for Seniors (2026): 6 Picks From 0.3 mph',
            description:
              'The Horizon T202 is the best incline treadmill for seniors: 0.5 mph start, 7 1/4 in. step-on, 12% incline, 325 lb, $799.99 on 19 Dec 2026. Six picks.',
            badge: 'Roundup',
            url: '/best-incline-treadmills-for-seniors/',
          },
          {
            title: 'Best Incline Treadmills for Home (2026): 6 Picks Sized to Fit',
            description:
              'The Horizon 7.8 AT is the best incline treadmill for home: 375 lb rating, 22 x 60 in. deck, folds to 42 in. long, $1,999 on 18 Dec 2026. Six room-fit picks.',
            badge: 'Roundup',
            url: '/best-incline-treadmills-for-home/',
          },
          {
            title: 'Best 40% Incline Treadmills (2026): 6 Picks From $230 to $3,000',
            description:
              'A 40% incline is 21.8 degrees. On 14 Dec 2026 Amazon listed 40% manual-incline treadmills from $229.99 and powered 45% and 50% trainers at $2,199.99 and up.',
            badge: 'Roundup',
            url: '/best-40-percent-incline-treadmills/',
          },
          {
            title: 'Best 25 Percent Incline Treadmills (2026): 7 Picks From $190',
            description:
              'The Vitalwalk Apollo 11 Ultimate+ climbs to 25% on a 49 x 18 in. belt for $829.97; the TREAFLOW does 25% for $439.99 (Amazon, 14 Dec 2026). 25% is 14 degrees.',
            badge: 'Roundup',
            url: '/best-25-percent-incline-treadmills/',
          },
          {
            title: 'Best Heavy Duty Incline Treadmills (2026): 7 Picks, 330-500 lb',
            description:
              'The Spirit XT685 is the best heavy-duty incline treadmill: 425 lb rating, 15 incline levels, 4.0 HP, $2,899 on 12 Dec 2026. Six more picks rated 330 to 500 lb.',
            badge: 'Roundup',
            url: '/best-heavy-duty-incline-treadmills/',
          },
          {
            title: 'Best 30% Incline Treadmills (2026): 6 Picks From 25% to 32%',
            description:
              'The FreeMotion i11.9 reaches 30% with decline for $2,875; the CURSOR hits 32% by hand for $209.99 (Amazon, 9 Dec 2026). 30% is 16.7 degrees. Six picks.',
            badge: 'Roundup',
            url: '/best-30-percent-incline-treadmills/',
          },
          {
            title: 'Best Treadmills for 12-3-30 (2026): 7 Picks That Reach 12%',
            description:
              'The Horizon T202 is the best treadmill for 12-3-30: a 12% incline, 20 x 60 in. deck and 325 lb rating for $801.82 on 7 Dec 2026. Seven picks from $127.49.',
            badge: 'Roundup',
            url: '/best-treadmills-for-12-3-30/',
          },
          {
            title: 'Best Treadmills With Manual Incline (2026): 7 Picks From $140',
            description:
              'The MERACH T16 is the best manual incline treadmill: 3 levels to 8%, a 16.5 x 43.5 in. belt and 300 lb rating for $332.99 on 7 Dec 2026. 7 picks, $140 to $600.',
            badge: 'Roundup',
            url: '/best-treadmills-with-manual-incline/',
          },
          {
            title: 'Best Low-Maintenance Treadmills With Incline (2026): 7 Picks',
            description:
              'The Life Fitness Run CX lists no lube step and Landice asks for lube once a year. 7 incline treadmills ranked by maker-stated upkeep and warranty.',
            badge: 'Roundup',
            url: '/best-low-maintenance-treadmills/',
          },
          {
            title: "Best Incline Trainers",
            description: "True incline trainers that climb to 30\u201345%, and where NordicTrack's X-series fits.",
            badge: "Incline",
            url: '/best-incline-trainers/',
          },
          {
            title: "Best Auto Incline Treadmills",
            description: "Six treadmills and pads with powered incline, from a desk pad to a 15% folding runner.",
            badge: "Auto Incline",
            url: '/best-auto-incline-treadmills/',
          },
          {
            title: 'Best Treadmills With Decline',
            description:
              'Machines with confirmed powered decline for downhill race and hiking prep, and how much decline is useful.',
            badge: 'Decline',
            url: '/best-treadmills-with-decline/',
          },
          {
            title: 'Best Treadmill With Decline Under $1000 (2026): 5 Picks to -5%',
            description:
              'The best treadmill with decline under $1000 is the NordicTrack Commercial LE: -3% to 12% for $999.99. Sunny goes to -5%; Garvee costs $447.99. Prices 29 Dec.',
            badge: 'Roundup',
            url: '/best-treadmills-with-decline-under-1000/',
          },
          {
            title: 'Best Walking Pads With Decline (2026): 3 Pads + 4 Treadmills',
            description:
              'Only 3 Amazon walking pads list decline, all to -4%: Mokirui ($169.99), HILLO and Rockare. Plus 4 folding treadmills from -1% to -5%. Prices 25 Dec 2026.',
            badge: 'Roundup',
            url: '/best-walking-pads-with-decline/',
          },
          {
            title: 'Best Treadmills for Hiking',
            description:
              'Incline and decline machines for trail and mountain prep, with a weighted-pack workout.',
            badge: 'Hiking',
            url: '/best-treadmills-for-hiking/',
          },
          {
            title: 'Best Folding Treadmills With Incline',
            description:
              'Six treadmills that climb up to 18% and still fold, from a $220 manual-incline model to a NordicTrack with decline.',
            badge: 'Fold + incline',
            url: '/best-folding-treadmills-with-incline/',
          },
          {
            title: 'Treadmills With the Highest Incline',
            description:
              'Machines ranked by maximum grade, from 15% folders to 40% incline trainers, with degrees explained.',
            badge: 'Max incline',
            url: '/treadmills-with-the-highest-incline/',
          },
        ],
      },
      {
        name: 'Getting started & ownership',
        pages: [
          {
            title: 'Best Treadmills With the Longest Warranty',
            description:
              'Seven treadmills ranked by parts and labour cover, from Spirit’s lifetime deck to Horizon’s two years of labour.',
            badge: 'Warranty',
            url: '/best-treadmills-with-long-warranty/',
          },
          {
            title: 'Best Treadmills for Beginners',
            description:
              'Ranked on assembly, console simplicity and safety — and an argument for spending less than you think.',
            badge: 'First treadmill',
            url: '/best-treadmills-for-beginners/',
          },
          {
            title: 'Best Treadmills Without Subscriptions',
            description:
              'What each machine becomes when you stop paying, and the five-year cost of the ones that need a fee.',
            badge: 'No fees',
            url: '/best-treadmills-without-subscriptions/',
          },
          {
            title: 'Best Treadmill for Seniors Without Subscription (2026): 6 Picks',
            description:
              'The Exerpeutic TF2000 ($849) starts at 0.2 mph with 49-inch rails, a 5-inch step-up and no app. Six senior treadmills from $349 that need no subscription.',
            badge: 'Roundup',
            url: '/best-treadmills-for-seniors-without-subscription/',
          },
          {
            title: 'Best Walking Treadmills Without a Subscription (2026): 7 Picks',
            description:
              'The Schwinn SFT4.1 ($691.96) walks from its own console: 5 programs, 10% incline, no membership. Seven handrail treadmills from $349, checked 21 Dec 2026.',
            badge: 'Roundup',
            url: '/best-walking-treadmills-without-subscription/',
          },
          {
            title: 'Best Treadmills Without Apps (2026): 7 Picks That Need No Phone',
            description:
              'The Horizon T202 ($799.99) runs fully from its console: no app, account or Wi-Fi. Seven treadmills and pads from $139.99, checked on 15 Dec 2026.',
            badge: 'Roundup',
            url: '/best-treadmills-without-apps/',
          },
          {
            title: 'Best Running Treadmills Without Subscription (2026): 7 at 12 MPH',
            description:
              'The SOLE F65 is the best running treadmill without a subscription: 12 mph, a 20 x 60 in. deck and a free app for $1,399.99 (13 Dec 2026). 7 picks from $627.',
            badge: 'Roundup',
            url: '/best-running-treadmills-without-subscription/',
          },
          {
            title: 'Best Incline Treadmills Without Subscription (2026): 7 Picks 15%+',
            description:
              'The Horizon 7.4 AT is the best incline treadmill without a subscription: 0-15%, 11 built-in programs, $1,499.99 on 13 Dec 2026. Seven picks, 15% to 25%.',
            badge: 'Roundup',
            url: '/best-incline-treadmills-without-subscription/',
          },
          {
            title: 'Best Budget Treadmills Without Subscription (2026): 6 Under $1K',
            description:
              'The Horizon T202 is the best budget treadmill without a subscription: 20 x 60 in. deck, 6 programs, $835.08 on Amazon (11 Dec 2026). Six picks from $542.',
            badge: 'Roundup',
            url: '/best-budget-treadmills-without-subscription/',
          },
          {
            title: 'Commercial Grade Treadmills Without Membership (2026): 6 Picks',
            description:
              'The 3G Cardio Elite Runner X needs no membership: 400 lb rating, 22 x 62 in. deck, $4,250 on 8 Dec 2026. Six heavy-duty picks from $1,799 that run with no app.',
            badge: 'Roundup',
            url: '/best-commercial-treadmills-without-subscription/',
          },
          {
            title: 'Best Folding Treadmills With Touchscreen (2026): 8 Real Screens',
            description:
              'The Sole F83 ($1,799.99) is the best folding treadmill with a touchscreen and no subscription. 8 picks with real 10 to 24 in. screens, from $468.',
            badge: 'Roundup',
            url: '/best-folding-treadmills-with-touchscreen/',
          },
          {
            title: 'Scenic Route Treadmills Without Subscription: 3 Free Ways to Run',
            description:
              'Yes, you can: free YouTube route videos, the free SunnyFit app (10,000+ scenic routes) and Kinomap’s free map mode all work with no membership.',
            badge: 'Roundup',
            url: '/scenic-treadmill-routes-without-subscription/',
          },
          {
            title: 'Does Sole Treadmill Require a Subscription? No: 9 Models Checked',
            description:
              'No. All 9 treadmills on Sole’s US site list a free SOLE+ app and no monthly subscription (7 Dec 2026). Zwift and Kinomap are optional paid extras.',
            badge: 'Roundup',
            url: '/does-sole-treadmill-require-a-subscription/',
          },
        ],
      },
      {
        name: 'Capacity & support',
        pages: [
          {
            title: 'Best Treadmills for Heavy People',
            description:
              'Capacity is a warranty term, not an engineering limit. Ranked on roller diameter, frame flex and motor heat.',
            badge: 'High capacity',
            url: '/best-treadmills-for-heavy-people/',
          },
          {
            title: "Best Treadmills for Heavy Runners",
            description:
              "Six treadmills rated 375-425 lb that also run to 12 mph, with the running margin each one leaves you.",
            badge: "Running, 350 lb+",
            url: '/best-treadmills-for-heavy-runners/',
          },
          {
            title: 'Best Walking Pads for Heavy People',
            description:
              'High-capacity walking pads where the rating holds up across sources, and when a full treadmill is the better buy.',
            badge: 'High capacity',
            url: '/best-walking-pads-for-heavy-people/',
          },
        ],
      },
      {
        name: 'Specialty & smart',
        pages: [
          {
            title: 'Best Smart Treadmills',
            description:
              'Screens and coaching apps compared across iFIT, Peloton, JRNY and open-app machines, with the subscription cost stated plainly.',
            badge: 'Smart',
            url: '/best-smart-treadmills/',
          },
          {
            title: 'Best Treadmills With a Heart Rate Monitor',
            description:
              'Six treadmills with chest-strap or Bluetooth heart rate support, and why grip sensors are not enough.',
            badge: 'Heart rate',
            url: '/best-treadmills-with-heart-rate-monitor/',
          },
          {
            title: "Best Treadmills With Bluetooth Speakers",
            description: "Five folding treadmills with built-in speakers, $114 to $1,200, and what Bluetooth really means.",
            badge: "Speakers",
            url: '/best-treadmills-with-bluetooth-speakers/',
          },
          {
            title: 'Best Treadmills With USB Charging Ports',
            description:
              'Eight treadmills whose maker or listing states a USB charging port, $249.99 to $1,299.99 (3 Dec 2026).',
            badge: 'USB',
            url: '/best-treadmills-with-usb-charging/',
          },
          {
            title: "Best iFIT Treadmills",
            description: "Six NordicTrack and ProForm treadmills with iFIT, and which membership each one needs.",
            badge: "iFIT",
            url: '/best-ifit-treadmills/',
          },
          {
            title: 'Best Treadmills for Zwift',
            description:
              'Machines that pair with Zwift over Bluetooth FTMS, and the foot-pod route that works with any treadmill.',
            badge: 'Zwift',
            url: '/best-treadmills-for-zwift/',
          },
          {
            title: 'Best Treadmills That Sync With Strava',
            description:
              'Seven treadmills whose apps send runs to Strava, $297 to $2,560 (2 Dec 2026), via iFIT, SOLE+, Peloton, Echelon, Zwift or Kinomap.',
            badge: 'Strava',
            url: '/best-treadmills-that-sync-with-strava/',
          },
          {
            title: 'Best Treadmills With Kinomap',
            description:
              'Six treadmills whose listings name Kinomap, from a $212 rehab walker to a 20% incline runner, and what “compatible” means.',
            badge: 'Kinomap',
            url: '/best-treadmills-with-kinomap/',
          },
          {
            title: 'Best FitShow Treadmills',
            description:
              'Seven treadmills and pads whose listings name the FitShow app, and what the app does.',
            badge: 'FitShow',
            url: '/best-treadmills-with-fitshow/',
          },
          {
            title: 'Best Treadmills With a Built-In Fan',
            description:
              'Seven treadmills whose listing or maker names a console fan, from about $387 to the Sole F65.',
            badge: 'Fan',
            url: '/best-treadmills-with-fan/',
          },
          {
            title: 'Best No-Assembly Treadmills',
            description:
              'Seven treadmills and pads whose listings say they arrive fully assembled.',
            badge: 'No assembly',
            url: '/best-no-assembly-treadmills/',
          },
          {
            title: 'Best Wide Walking Pads',
            description:
              'Five pads with 18 to 20-inch belts whose width the listing or maker states.',
            badge: 'Wide',
            url: '/best-wide-walking-pads/',
          },
          {
            title: '20 Inch Wide Walking Pads (2026): 6 Picks From $699 to $1,799',
            description:
              'Few walking pads reach 20 inches: the Sunny Auto Incline (20 x 53 in.) is cheapest at $699.99, LifeSpan desk pads cost $1,099 to $1,799, and Bowflex sells none.',
            badge: 'Roundup',
            url: '/best-20-inch-wide-walking-pads/',
          },
          {
            title: 'Best Walking Pads With Vibration',
            description:
              'Six walking pad and vibration plate combos from $99.99, plus the pad-and-separate-plate option.',
            badge: 'Vibration',
            url: '/best-walking-pads-with-vibration/',
          },
          {
            title: 'Best Pink Walking Pads',
            description:
              'Eight pink walking pads from $59.90 compared by speed, incline, capacity and size.',
            badge: 'Pink',
            url: '/best-pink-walking-pads/',
          },
          {
            title: 'Best Walking Pads for Jogging',
            description:
              'Walking pads and 2-in-1 pads that reach 6 to 7.6 mph, ranked by belt length, with the limits of jogging on one.',
            url: '/best-walking-pads-for-jogging/',
          },
          {
            title: 'Best 3 HP Treadmills',
            description:
              'Seven picks, each labelled continuous, peak or unstated for its 3 HP rating.',
            badge: '3 HP',
            url: '/best-3-hp-treadmills/',
          },
          {
            title: 'Best Treadmills for the Peloton App',
            description:
              'Six treadmills for Peloton classes without a Tread, from a $627 12 mph machine to the 15% incline Sole F65.',
            badge: 'Peloton App',
            url: '/best-treadmills-for-peloton-app/',
          },
          {
            title: 'Best Curved Treadmills',
            description:
              'Self-powered curved trainers for runners, what the slat belt changes, and who should not spend this much.',
            badge: 'Curved',
            url: '/best-curved-treadmills/',
          },
          {
            title: "Best Treadmills for Sprinting",
            description: "A 14 mph motorised treadmill, an interval pick and three curved trainers with no speed limit.",
            badge: "Sprinting",
            url: '/best-treadmills-for-sprinting/',
          },
          {
            title: 'Best Fast Treadmills',
            description:
              'Six treadmills from 12 to 15.6 mph, with belt length and motor for each, from the Sole F83 to a 15.5 mph STEPR.',
            badge: '12-15 mph',
            url: '/best-fast-treadmills/',
          },
          {
            title: 'Best Manual Treadmills',
            description:
              'Non-motorised walkers and runners, from budget magnetic-resistance folders to premium curved units.',
            badge: 'Manual',
            url: '/best-manual-treadmills/',
          },
          {
            title: 'Best Dog Treadmills',
            description:
              'Purpose-built dog treadmills sized by breed, with the safety rules that matter more than the machine.',
            badge: 'Dogs',
            url: '/best-dog-treadmills/',
          },
          {
            title: 'Best Dog Treadmills for Medium Dogs (2026): 30 to 60 lb Picks',
            description:
              'A 30 to 60 lb dog needs a deck twice its length. HSAUPI’s 58 x 18 in. slatmill suits dogs up to 26 in. long, $999.49; most motorised belts are 35 to 41 in.',
            badge: 'Roundup',
            url: '/best-dog-treadmills-for-medium-dogs/',
          },
          {
            title: "Best Dog Treadmill Harnesses",
            description: "Five harnesses for guiding a dog by hand on a treadmill, and why you never tie one to it.",
            badge: "Dogs",
            url: '/best-dog-treadmill-harnesses/',
          },
          {
            title: 'How to Build a Dog Treadmill',
            description: 'Dog-powered slatmills and carpet mills: design, costs, failure modes, and why not a motor.',
            badge: 'DIY',
            url: '/how-to-build-a-dog-treadmill/',
          },
          {
            title: 'Dog Treadmill vs. Human Treadmill',
            description:
              'Belt length, side panels, speed and controls compared, and when a human machine is a poor fit for a dog.',
            badge: 'Dogs',
            url: '/dog-treadmill-vs-human-treadmill/',
          },
          {
            title: 'Best VR Treadmills',
            description:
              'Omnidirectional VR treadmills for home, what they cost, and why they are not fitness treadmills.',
            badge: 'VR',
            url: '/best-vr-treadmills/',
          },
          {
            title: 'Best Dog Treadmills for Large Dogs',
            description:
              'Machines with the length and capacity for large and giant breeds, and the safety rules.',
            badge: 'Large dogs',
            url: '/best-dog-treadmills-for-large-dogs/',
          },
          {
            title: 'Underwater Treadmills for Dogs',
            description:
              'Canine hydrotherapy: what it is, who provides it, what sessions cost, and home units.',
            badge: 'Hydrotherapy',
            url: '/underwater-treadmill-for-dogs/',
          },
          {
            title: 'Best Treadmills for Apple Watch',
            description:
              'GymKit and tap-to-connect machines, and what works fine without pairing at all.',
            badge: 'Apple Watch',
            url: '/best-treadmills-for-apple-watch/',
          },
          {
            title: 'Best Treadmills With Screens',
            description:
              '10 to 23.8 in. touchscreens: screen size, platform, and what works without a subscription.',
            badge: 'Screens',
            url: '/best-treadmills-with-screens/',
          },
          {
            title: "Best Treadmills With Netflix",
            description:
              "Six consoles whose listings name Netflix or streaming apps, what iFIT locks out, and the tablet-holder alternative.",
            badge: "Streaming",
            url: '/best-treadmills-with-netflix/',
          },
          {
            title: 'Best Dog Treadmills for Small Dogs',
            description:
              'Motorised machines sized for toy and small breeds, what was in stock, and the safety rules.',
            badge: 'Small dogs',
            url: '/best-dog-treadmills-for-small-dogs/',
          },
        ],
      },
    ],
  },
  {
    slug: 'price',
    name: 'By Price',
    icon: '💵',
    tagline: 'What each budget tier actually buys, and where the cliffs are.',
    title: 'Best Treadmills by Price (2026)',
    metaDescription:
      'Treadmill picks by budget — under $1,000, under $1,500, over $2,500 and commercial grade — with what each tier buys and where the quality cliffs fall.',
    heading: 'Treadmills by budget, and',
    highlight: 'what each tier buys',
    standfirst:
      'Treadmill quality does not rise smoothly with price. It steps, and the steps are not where the marketing suggests they are.',
    intro: [
      'The most useful thing to know before setting a treadmill budget is where the cliffs fall. Below roughly $800 the constraint is the motor and the deck: continuous-duty ratings drop under 2.5 CHP, decks shorten to 55 inches or less, and both limit the machine to walking and light jogging regardless of what the box claims. That is a genuine ceiling, not a matter of taste.',
      'Between about $1,000 and $1,800 sits the widest gap between the best and worst machines at the same price, because it is the band where brands choose between spending on the motor, the screen, or the subscription ecosystem. Two treadmills at $1,400 can differ by a full horsepower of continuous-duty rating and 5 inches of deck length.',
      'Above roughly $2,500 the improvements are real but they compound slowly — heavier rollers, AC rather than DC motors, longer warranties on parts that rarely fail anyway. The guides below say which of those you will notice in a home setting and which you are paying for on principle.',
    ],
    groups: [
      {
        name: 'Budget tiers',
        pages: [
          {
            title: 'How Much Does a WalkingPad Cost? (2026): Z1, C2 and Every Model',
            description:
              'A WalkingPad costs $129 to $1,699 on WalkingPad.com on 28 Dec 2026. The Z1 is $299 and the C2 $399, the same as on Amazon; the A1 Pro is $499.',
            badge: 'Cost',
            url: '/how-much-does-a-walkingpad-cost/',
          },
          {
            title: 'How Much Does a Yesoul Treadmill Cost? (2026): Every Model',
            description:
              'Yesoul treadmills cost $449.99 (T3S) to $1,799.99 (T5 Ultra) on Yesoul’s store on 27 Dec 2026; the T5 Plus is $1,399.99 and the T3S Plus $799.99.',
            badge: 'Cost',
            url: '/how-much-does-a-yesoul-treadmill-cost/',
          },
          {
            title: 'How Much Does a Famistar Treadmill Cost? (2026): Every Model',
            description:
              'Famistar treadmills cost $268.99 to $799.99 on famistar.net on 23 Dec 2026, and its walking pad $165.99. Every model priced, plus shipping and warranty.',
            badge: 'Cost',
            url: '/how-much-does-a-famistar-treadmill-cost/',
          },
          {
            title: 'Best Treadmills Under $500',
            description:
              'What this budget genuinely buys — and why a walking pad is usually the better product here.',
            badge: 'Entry',
            url: '/best-treadmills-under-500/',
          },
          {
            title: 'Walking Pad Belt Replacement Cost (2026): $0-$380 or a New Pad',
            description:
              'A walking pad belt costs $0 under warranty. Out of it, makers quote by email; treadmill belts ran $58-$216 on 7 Dec 2026, and a technician adds $269.99.',
            badge: 'Cost guide',
            url: '/walking-pad-belt-replacement-cost/',
          },
          {
            title: 'How Much Electricity Does a Walking Pad Use? ~180 W, $1/Month',
            description:
              'A walking pad draws about 100 to 300 watts while you walk, around 180 W typically, so an hour a day costs about $1 a month at the 18-cent US average rate.',
            badge: 'Cost guide',
            url: '/how-much-electricity-does-a-walking-pad-use/',
          },
          {
            title: 'How Much Does an AlterG Treadmill Cost? (2026): $32K to $45K',
            description:
              'An AlterG treadmill costs about $32,000 to $45,000 to buy (median $40,620 across 22 federal orders); sessions run $12.50 to $75 each in the US.',
            badge: 'Cost guide',
            url: '/how-much-does-an-alterg-treadmill-cost/',
          },
          {
            title: 'Best Treadmills Under $600',
            description:
              'Five real treadmills (not walking pads) from $552 to $590: 18-20 in. belts, up to 400 lb, picked for walking and jogging.',
            badge: 'Under $600',
            url: '/best-treadmills-under-600/',
          },
          {
            title: "Best Treadmills Under $700",
            description:
              "Five treadmills from $510 to $700 with 12 mph or 12-20% incline, from Sunny and Aeriflo to a 500 lb WELLFIT.",
            badge: "Under $700",
            url: '/best-treadmills-under-700/',
          },
          {
            title: 'Best Treadmills Under $800',
            description:
              'The first tier worth buying. Deck, motor, frame and warranty all cross thresholds here.',
            badge: 'Value peak',
            url: '/best-treadmills-under-800/',
          },
          {
            title: 'Best Treadmills Under $1,000',
            description:
              'Budget treadmills that don’t feel cheap — ranked on motor durability and real value for money.',
            badge: 'Flagship guide',
            url: '/best-treadmill-under-1000-reviews/',
          },
          {
            title: 'Best Treadmills Under $1,500',
            description: 'The sweet spot between entry-level and commercial-grade — five picks compared on specs and warranty.',
            badge: 'Mid tier',
            url: '/treadmills-under-1500/',
          },
          {
            title: 'Best Treadmills Under $300',
            description:
              'What around $300 really buys — mostly walking pads and compact folders — and the picks worth having.',
            badge: 'Under $300',
            url: '/best-treadmills-under-300/',
          },
          {
            title: 'Best Treadmills Under $400',
            description:
              'Six folding treadmills at $340 to $380 with up to 18% auto incline and 250 to 400 lb ratings.',
            badge: 'Under $400',
            url: '/best-treadmills-under-400/',
          },
          {
            title: 'Best Incline Treadmills Under $1,000',
            description:
              'Seven treadmills with 10% to 20% powered incline from $739.99 to $999.99 (1 Dec 2026).',
            badge: 'Incline',
            url: '/best-incline-treadmills-under-1000/',
          },
          {
            title: 'Best Treadmills for Rucking',
            description:
              'Seven treadmills rated 300 to 500 lb with real incline for walking with a weighted pack (3 Dec 2026 prices).',
            badge: 'Rucking',
            url: '/best-treadmills-for-rucking/',
          },
          {
            title: "Best Treadmills Under $200",
            description: "Walking pads, 2-in-1s and a manual treadmill under $200, and why nothing at this price is for running.",
            badge: "Under $200",
            url: '/best-treadmills-under-200/',
          },
          {
            title: 'Best Budget Treadmills',
            description:
              'The best cheap treadmill at each realistic budget, what each band gives up, and where cheap gets expensive.',
            badge: 'Budget',
            url: '/best-budget-treadmills/',
          },
        ],
      },
      {
        name: 'The running tier',
        pages: [
          {
            title: 'Best Treadmills Under $2,000',
            description:
              'Where 60-inch decks meet frames heavy enough to run on, and where subscriptions start costing more than the hardware.',
            badge: 'Runners',
            url: '/best-treadmills-under-2000/',
          },
        ],
      },
      {
        name: 'Deciding what to spend',
        pages: [
          {
            title: 'Treadmills for Sale: Where to Buy',
            description:
              'Four markets sell the same machine at four prices. What each is good at, and when the discount is real.',
            badge: 'Where to buy',
            url: '/treadmills-for-sale/',
          },
          {
            title: 'How Much Should You Spend?',
            description:
              'Five questions about your actual use, and the budget falls out of the answers.',
            badge: 'Framework',
            url: '/how-much-should-you-spend-on-a-treadmill/',
          },
          {
            title: 'How Much Does a Treadmill Cost?',
            description:
              'Typical US prices from walking pads to gym machines, what each tier buys, and the costs after checkout.',
            badge: 'Price tiers',
            url: '/how-much-does-a-treadmill-cost/',
          },
          {
            title: 'How Much Does a Technogym Treadmill Cost? (2026): All 7 Priced',
            description:
              'Technogym treadmills cost $5,390 (MyRun) to $25,490+ (Artis Run) on its US store on 31 Dec 2026, with delivery and installation included. The Run is $14,350.',
            badge: 'Cost',
            url: '/how-much-does-a-technogym-treadmill-cost/',
          },
          {
            title: 'How Much Does a Small Treadmill Cost? (2026): $190 to $1,100',
            description:
              'A small treadmill with rails and a console cost $190 to $700 on 19 Dec 2026, median about $540; compact models with a 10-inch touchscreen ran $990 to $1,100.',
            badge: 'Cost guide',
            url: '/how-much-does-a-small-treadmill-cost/',
          },
          {
            title: 'Treadmill Price List 2026: 84 Models From $133 to $7,829',
            description:
              'Treadmill prices on 15 Dec 2026: 84 models from $132.99 to $7,829. Median walking pad $299.99, median full-size treadmill $1,299. Tables by type and brand.',
            badge: 'Cost guide',
            url: '/treadmill-price-list/',
          },
          {
            title: 'How Much Does a Dog Treadmill Cost? (2026): $170 to $2,995',
            description:
              'A dog treadmill cost $170 to $250 for a budget motorized model and $500 to $1,400 for a slatmill on Amazon on 15 Dec 2026; US-made units ran $590 to $2,995.',
            badge: 'Cost guide',
            url: '/how-much-does-a-dog-treadmill-cost/',
          },
          {
            title: 'Best Treadmills Under $100 (2026): 7 Walking Pads From $65.95',
            description:
              'Yes, treadmills under $100 exist: on 9 Dec 2026 Amazon listed walking pads from $65.95 to $99.99. 7 picks, and the limits on motor, capacity and warranty.',
            badge: 'Cost guide',
            url: '/best-treadmills-under-100/',
          },
          {
            title: 'Treadmill Drive Belt Replacement Cost (2026): $20-$40, Median $25',
            description:
              'A treadmill drive belt cost $20 to $40 on 7 Dec 2026 (median $24.99 across 419 parts). Maker stores asked $7.19 to $38.99; a technician adds $185 to $270.',
            badge: 'Cost guide',
            url: '/treadmill-drive-belt-replacement-cost/',
          },
          {
            title: 'How Much Does a UMAY Treadmill Cost? (2026): $129 to $600',
            description:
              'A UMAY treadmill costs $129.49 to $499.99 on Amazon and $159.99 to $599.99 on UMAY’s store (7 Dec 2026); most models sell for about $240 to $300.',
            badge: 'Cost guide',
            url: '/how-much-does-a-umay-treadmill-cost/',
          },
          {
            title: 'How Much Does a DeerRun Walking Pad Cost? (2026): $119–$319',
            description:
              'DeerRun walking pads cost $119 to $319 on DeerRun’s store on 7 Dec 2026, about $239 typical; Amazon had them from $119. Every model, extras and returns.',
            badge: 'Cost guide',
            url: '/how-much-does-a-deerrun-walking-pad-cost/',
          },
          {
            title: 'How Much Does a Smart Treadmill Cost? (2026): $999 to $2,900',
            description:
              'Most smart treadmills with a touchscreen cost $999 to $2,900 (7 Dec 2026), about $2,000 typical, plus $0 to $49.99 a month for classes.',
            badge: 'Cost guide',
            url: '/how-much-does-a-smart-treadmill-cost/',
          },
          {
            title: 'How Much Does a WELLFIT Treadmill Cost? (2026): $160 to $850',
            description:
              'WELLFIT treadmills cost $159.99 to $849.99 on its store on 7 Dec 2026: the TM037 pad $159.99, the TM007 $429.99. Amazon prices, warranty and return fees.',
            badge: 'Cost guide',
            url: '/how-much-does-a-wellfit-treadmill-cost/',
          },
          {
            title: 'How Much Does a NordicTrack Treadmill Cost?',
            description:
              'Every model\'s list and Black Friday price, plus the iFIT membership over three and five years.',
            badge: 'NordicTrack',
            url: '/how-much-does-a-nordictrack-treadmill-cost/',
          },
          {
            title: 'How Much Is a Peloton Treadmill?',
            description:
              'Every Tread\'s list and Black Friday price, the $299 Tread+ assembly, and All-Access over three and five years.',
            badge: 'Peloton',
            url: '/how-much-does-a-peloton-tread-cost/',
          },
          {
            title: 'How Much Does a ProForm Treadmill Cost?',
            description:
              'Every current ProForm treadmill price from $479 to $1,665, plus the iFIT membership.',
            badge: 'ProForm',
            url: '/how-much-does-a-proform-treadmill-cost/',
          },
          {
            title: 'How Much Does a Sole Treadmill Cost?',
            description:
              'Every Sole treadmill at list price, $899.99 to $2,899.99, and what the extra money buys.',
            badge: 'Sole',
            url: '/how-much-does-a-sole-treadmill-cost/',
          },
          {
            title: 'How Much Does a Horizon Treadmill Cost?',
            description:
              'Every Horizon from the $699 T101 to the $1,999 7.8 AT, Amazon vs Horizon prices, and the reference prices to ignore.',
            badge: 'Horizon',
            url: '/how-much-does-a-horizon-treadmill-cost/',
          },
          {
            title: 'How Much Does an Incline Trainer Cost?',
            description:
              'NordicTrack X16 and X24 prices, iFIT Pro on top, and cheaper high-incline treadmills.',
            badge: 'Incline trainers',
            url: '/how-much-does-an-incline-trainer-cost/',
          },
          {
            title: 'How Much Does a Curved Treadmill Cost?',
            description:
              '21 curved treadmills priced, from $1,095 SB Fitness to TrueForm, and why curved costs more.',
            badge: 'Curved',
            url: '/how-much-does-a-curved-treadmill-cost/',
          },
          {
            title: 'How Much Does a Treadmill Desk Cost?',
            description:
              'Walking pad plus standing desk from about $215, or an integrated treadmill desk from $2,048.',
            badge: 'Treadmill desks',
            url: '/how-much-does-a-treadmill-desk-cost/',
          },
          {
            title: 'How Much Does an Incline Treadmill Cost?',
            description:
              'About $500 to $3,000 in Dec 2026, typical model near $1,100; incline trainers reach $4,299.',
            badge: 'Incline',
            url: '/how-much-does-an-incline-treadmill-cost/',
          },
          {
            title: 'How Much Does a Folding Treadmill Cost?',
            description:
              'Fold-flat pads $127 to $600, full-size folders $238 to $1,100, premium $1,199 to $2,700 (1 Dec 2026).',
            badge: 'Folding',
            url: '/how-much-does-a-folding-treadmill-cost/',
          },
          {
            title: 'How Much Does a Manual Treadmill Cost?',
            description:
              'Flat folding walkers $50 to $257; curved manual treadmills $800 to $10,195 (2 Dec 2026).',
            badge: 'Manual',
            url: '/how-much-does-a-manual-treadmill-cost/',
          },
          {
            title: 'How Much Does a Heavy Duty Treadmill Cost?',
            description:
              '$250 to $900 for 400-500 lb Amazon-brand listings, $1,200 to $4,250 from Sole, Spirit or 3G; median about $2,300.',
            badge: 'Heavy duty',
            url: '/how-much-does-a-heavy-duty-treadmill-cost/',
          },
          {
            title: 'Treadmill Console Replacement Cost',
            description:
              'A console assembly ran $300 to $900 on 2 Dec 2026 (median $585); boards $110 to $340, cables $10 to $120.',
            badge: 'Repair',
            url: '/treadmill-console-replacement-cost/',
          },
          {
            title: 'Treadmill Incline Motor Replacement Cost',
            description:
              'A lift motor cost $100 to $250 on 3 Dec 2026 (median $135); add $185 to $270 if a technician fits it.',
            badge: 'Repair',
            url: '/treadmill-incline-motor-replacement-cost/',
          },
          {
            title: 'Treadmill Roller Replacement Cost',
            description:
              'A front or rear roller cost $80 to $140 on 4 Dec 2026 (median $117); add $185 to $270 if a technician fits it.',
            badge: 'Repair',
            url: '/treadmill-roller-replacement-cost/',
          },
          {
            title: 'How Much Does a Bowflex Treadmill Cost?',
            description:
              'T6, T9 and T16 prices, delivery tiers, JRNY on top, and five-year cost.',
            badge: 'Bowflex',
            url: '/how-much-does-a-bowflex-treadmill-cost/',
          },
          {
            title: 'Treadmill Motor Replacement Cost',
            description:
              'Drive motors from about $130 to $550 by brand, technician rates, and when to replace the treadmill instead.',
            badge: 'Repairs',
            url: '/treadmill-motor-replacement-cost/',
          },
          {
            title: 'How Much Does a Used Treadmill Cost?',
            description:
              'Dated used and refurbished prices against new, and when a Black Friday new price beats used.',
            badge: 'Used',
            url: '/how-much-does-a-used-treadmill-cost/',
          },
          {
            title: 'How Much Does a LifeSpan Treadmill Cost?',
            description:
              'Under-desk treadmills $1,199 to $1,699 and desk sets $2,048 to $2,748, warranty and returns.',
            badge: 'LifeSpan',
            url: '/how-much-does-a-lifespan-treadmill-cost/',
          },
          {
            title: 'How Much Does an Echelon Treadmill Cost?',
            description:
              'Stride prices at Echelon and Amazon, Premier membership on top, and five-year cost.',
            badge: 'Echelon',
            url: '/how-much-does-an-echelon-treadmill-cost/',
          },
          {
            title: 'How Much Does a Landice Treadmill Cost?',
            description:
              'L7 and L8 by console and belt, the Black Friday cart price, $399 delivery and Landice warranty terms.',
            badge: 'Landice',
            url: '/how-much-does-a-landice-treadmill-cost/',
          },
          {
            title: 'How Much Does a MERACH Treadmill Cost?',
            description:
              'Walking pads $199.99 to $282.12 and folding treadmills to $552.49, store vs Amazon, warranty.',
            badge: 'MERACH',
            url: '/how-much-does-a-merach-treadmill-cost/',
          },
          {
            title: 'How Much Does a Schwinn Treadmill Cost?',
            description:
              'SFT3.1 to the 815, $399.99 to $1,099, $199 delivery, JRNY optional, warranty terms.',
            badge: 'Schwinn',
            url: '/how-much-does-a-schwinn-treadmill-cost/',
          },
          {
            title: 'How Much Does a Spirit Treadmill Cost?',
            description:
              'XT185 to XT685ENT at Spirit, Abt and Amazon, warranty and free curbside freight.',
            badge: 'Spirit',
            url: '/how-much-does-a-spirit-treadmill-cost/',
          },
          {
            title: 'How Much Does a Matrix Treadmill Cost?',
            description:
              'Matrix home treadmills $3,299 to $7,399 by console, rebuilt club units from $3,799, warranty terms.',
            badge: 'Matrix',
            url: '/how-much-does-a-matrix-treadmill-cost/',
          },
          {
            title: 'How Much Does a LifeSmart Treadmill Cost?',
            description:
              'Every LifeSmart from the $599 AT1 Pro to the $1,699 TM5000, Costco models and delivery.',
            badge: 'LifeSmart',
            url: '/how-much-does-a-lifesmart-treadmill-cost/',
          },
          {
            title: 'How Much Does a Goplus Treadmill Cost?',
            description:
              'Goplus treadmills ran $119.99 to $629.99 on Amazon (median $259.99) and up to $722.99 at Costway on 4 Dec 2026.',
            badge: 'Goplus',
            url: '/how-much-does-a-goplus-treadmill-cost/',
          },
          {
            title: 'How Much Does an XTERRA Treadmill Cost?',
            description:
              'Every XTERRA from the $399.99 WS200 to the $2,199.99 TR95H, sale vs regular, warranty.',
            badge: 'XTERRA',
            url: '/how-much-does-an-xterra-treadmill-cost/',
          },
          {
            title: 'How Much Does a Precor Treadmill Cost?',
            description:
              'New TRM models from $5,885 at a dealer, rebuilt from $2,495, warranty and the 20-amp circuit.',
            badge: 'Precor',
            url: '/how-much-does-a-precor-treadmill-cost/',
          },
          {
            title: 'How Much Does a Life Fitness Treadmill Cost?',
            description:
              'F3, T3, Run CX, Atmos and Club Series+ by console, the 20% Black Friday cut, delivery and warranty.',
            badge: 'Life Fitness',
            url: '/how-much-does-a-life-fitness-treadmill-cost/',
          },
          {
            title: 'How Much Does a Walking Pad Cost?',
            description:
              'Prices by type, from $130 flat pads to $800 handrail pads, what more money buys, and the costs after checkout.',
            badge: 'Walking pads',
            url: '/how-much-does-a-walking-pad-cost/',
          },
          {
            title: 'How Much Does a UREVO Walking Pad Cost?',
            description:
              'Every UREVO pad on its store and Amazon, what the compare-at price hides, warranty and parts.',
            badge: 'UREVO',
            url: '/how-much-does-a-urevo-walking-pad-cost/',
          },
          {
            title: 'How Much Does a Sunny Treadmill Cost?',
            description:
              'Every Sunny type from $199.99 to $2,999.99, store against Amazon by SF number, parts and warranty.',
            badge: 'Sunny',
            url: '/how-much-does-a-sunny-treadmill-cost/',
          },
          {
            title: 'How Much Does a Commercial Treadmill Cost?',
            description:
              'Dated new prices by gym brand, remanufactured prices, leasing, delivery and service costs.',
            badge: 'Commercial',
            url: '/how-much-does-a-commercial-treadmill-cost/',
          },
          {
            title: 'Cheap vs. Premium Treadmill',
            description:
              'Component by component, what the extra money buys — and which three parts you will notice.',
            badge: 'Comparison',
            url: '/cheap-vs-premium-treadmill/',
          },
          {
            title: 'Is iFIT Worth It?',
            description:
              'What the membership gets you, what the machine does without it, and the five- to ten-year cost.',
            badge: 'Subscription',
            url: '/is-ifit-worth-it/',
          },
          {
            title: 'Best Time of Year to Buy',
            description:
              'The same machine swings 20-35% across a year. The cycle, and the three weeks to avoid.',
            badge: 'Timing',
            url: '/best-time-of-year-to-buy-a-treadmill/',
          },
          {
            title: 'Best Time to Buy a Walking Pad: What 12 Pads Cost, Oct to Dec',
            description:
              'Buy a walking pad in Black Friday to Cyber Monday week. On 29 Dec 2026, 10 of 11 pads we re-priced cost 5.9% to 42.9% more than their late-November lows.',
            badge: 'Cost',
            url: '/best-time-to-buy-a-walking-pad/',
          },
          {
            title: 'Buying a Treadmill at Costco',
            description:
              'How to judge a Costco-only model number, what the return policy means for a treadmill, and delivery.',
            badge: 'Where to buy',
            url: '/buying-a-treadmill-at-costco/',
          },
          {
            title: 'Costco Walking Pad',
            description:
              'What Costco sells (KingSmith Walk & Work), dated prices vs Amazon, membership cost and Costco\'s return guarantee.',
            badge: 'Where to buy',
            url: '/costco-walking-pad/',
          },
          {
            title: 'Treadmill Black Friday Deals 2026',
            description:
              'Seven treadmills worth watching with our target prices, and how to spot inflated list prices and bundles.',
            badge: 'Deals',
            url: '/treadmill-black-friday-deals/',
          },
          {
            title: 'Treadmill Financing',
            description:
              '0% vs. deferred interest, buy now pay later, store cards and subscription bundles, with worked examples.',
            badge: 'Financing',
            url: '/treadmill-financing/',
          },
        ],
      },
      {
        name: 'Premium & commercial',
        pages: [
          {
            title: 'Best Treadmills Over $2,500',
            description: 'When premium pricing is actually worth it, and when it’s overkill.',
            badge: 'Premium',
            url: '/treadmills-over-2500/',
          },
          {
            title: 'Best Commercial-Grade Treadmills',
            description: 'Gym-quality AC-motor machines built to handle daily use for years.',
            badge: 'Commercial',
            url: '/commercial-treadmills/',
          },
        ],
      },
      {
        name: 'Spending less',
        pages: [
          {
            title: 'Buying a Used Treadmill: Checklist',
            description:
              'Fifteen checks that separate a bargain from someone else’s dead controller board.',
            badge: 'Used market',
            url: '/used-treadmill-buying-checklist/',
          },
          {
            title: 'How Long Do Treadmills Last?',
            description: 'Realistic lifespans by tier, what fails first, and the repair-or-replace arithmetic.',
            badge: 'Cost of ownership',
            url: '/how-long-do-treadmills-last/',
          },
          {
            title: 'New vs. Used Treadmill',
            description:
              'Used buys roughly twice the hardware per dollar. What you give up, and how to inspect properly.',
            badge: 'Used market',
            url: '/new-vs-used-treadmill/',
          },
          {
            title: 'Refurbished Treadmills',
            description:
              'Factory vs. dealer vs. "refurbished" used: what gets replaced, warranty terms, typical discounts, red flags.',
            badge: 'Refurbished',
            url: '/refurbished-treadmills/',
          },
          {
            title: 'Treadmill Rental vs. Rent-to-Own',
            description:
              'When renting makes sense, why rent-to-own can cost 2-3x retail, and the buy-used-then-resell option.',
            badge: 'Renting',
            url: '/rent-a-treadmill/',
          },
          {
            title: 'Are Treadmills HSA or FSA Eligible?',
            description:
              'When a treadmill can qualify, what a Letter of Medical Necessity does, and why the retailer label decides nothing.',
            badge: 'HSA / FSA',
            url: '/are-treadmills-hsa-fsa-eligible/',
          },
        ],
      },
      {
        name: 'Where to buy',
        pages: [
          {
            title: 'Where to Buy a Cheap Treadmill',
            description: 'Used, clearance, open-box and gym surplus, ranked by what a decent treadmill really costs.',
            badge: 'Cheap',
            url: '/where-to-buy-a-cheap-treadmill/',
          },
          {
            title: 'Buying a Treadmill on Amazon',
            description:
              'Check the seller, read listings and reviews critically, and know how freight delivery and returns work.',
            badge: 'Amazon',
            url: '/buying-a-treadmill-on-amazon/',
          },
          {
            title: 'Walmart Treadmills',
            description: 'Mostly online. How to tell Walmart-sold from Marketplace listings, and heavy-item returns.',
            badge: 'Walmart',
            url: '/walmart-treadmills/',
          },
          {
            title: 'Home Depot Treadmills',
            description: 'Online only, from little-known budget brands. What it lists, short warranties, and returns.',
            badge: 'Home Depot',
            url: '/home-depot-treadmills/',
          },
          {
            title: 'Dick’s Sporting Goods Treadmills',
            description:
              'Use the in-store test, then check delivery, assembly, returns and price matching before you pay.',
            badge: 'In store',
            url: '/dicks-sporting-goods-treadmills/',
          },
          {
            title: 'Best Buy Treadmills',
            description:
              'What an electronics retailer gets right and wrong on treadmills, plus open-box, returns and restocking fees.',
            badge: 'Open-box',
            url: '/best-buy-treadmills/',
          },
          {
            title: 'Treadmill Stores Near Me',
            description:
              'Six kinds of store, a 10-minute in-store test, questions for the salesperson and how to negotiate.',
            badge: 'Near me',
            url: '/where-to-buy-a-treadmill-near-me/',
          },
          {
            title: 'Where to Buy a Used Treadmill',
            description:
              'Where used treadmills turn up, how to collect safely, fair prices, and the scams to avoid.',
            badge: 'Used',
            url: '/where-to-buy-a-used-treadmill/',
          },
          {
            title: 'Treadmill Return Policies',
            description:
              'Trial periods, restocking fees, pickup charges and packaging rules, and how to read a policy before buying.',
            badge: 'Returns',
            url: '/treadmill-return-policies/',
          },
          {
            title: 'Best Treadmills on Amazon',
            description:
              'Machines sold by Amazon or the brand itself, with the delivery, return and seller traps explained.',
            badge: 'Amazon',
            url: '/best-treadmills-on-amazon/',
          },
          {
            title: 'Wayfair Treadmills',
            description:
              'House brands, marketplace sellers, delivery, the 30-day return terms and protection plans.',
            badge: 'Wayfair',
            url: '/wayfair-treadmills/',
          },
          {
            title: 'Scheels Treadmills',
            description:
              'Brands Scheels carries, the 90-day returns, freight delivery and its price-match conditions.',
            badge: 'Scheels',
            url: '/scheels-treadmills/',
          },
          {
            title: 'Academy Sports Treadmills',
            description:
              'Brands and prices Academy lists, bulk delivery tiers, the 60-day returns and its beat-by-5% price match.',
            badge: 'Academy',
            url: '/academy-sports-treadmills/',
          },
          {
            title: 'Sam\'s Club Treadmills',
            description:
              'NordicTrack and ProForm at Sam\'s: members-only prices, the retailer-only Commercial LE, a return policy that doesn\'t name treadmills, vs Costco.',
            badge: 'Sam\'s Club',
            url: '/sams-club-treadmills/',
          },
          {
            title: 'Buying a Used Peloton Treadmill',
            description:
              'The 2021 recalls and how to confirm the fix, the $95 activation fee, fair prices against a new Tread Flex, and where to look.',
            badge: 'Used',
            url: '/used-peloton-tread/',
          },
          {
            title: 'Rogue Fitness Treadmills',
            description:
              'The eight Woodway, TrueForm and STEPR treadmills Rogue sells, $3,495–$11,395, and how the Rogue | Woodway Curve LTG compares.',
            badge: 'Rogue',
            url: '/rogue-treadmills/',
          },
        ],
      },
      {
        name: 'Black Friday & Cyber Monday 2026',
        pages: [
          {
            title: 'Black Friday Treadmill Deals 2026',
            description:
              'The treadmills worth watching this Black Friday in every tier, what each normally sells for, and the price we would wait for.',
            badge: 'Start here',
            url: '/treadmill-black-friday-deals/',
          },
          {
            title: 'Cyber Monday Treadmill Deals 2026',
            description:
              'What changes between Friday and Monday, Christmas delivery for freight boxes, and the machines to watch online.',
            badge: 'Cyber Monday',
            url: '/cyber-monday-treadmill-deals/',
          },
          {
            title: 'Cyber Monday Walking Pad Deals 2026',
            description:
              'Six pads checked on 27 November against October prices: which hit a real-deal price and which to wait on.',
            badge: 'Walking pads',
            url: '/cyber-monday-walking-pad-deals/',
          },
          {
            title: 'NordicTrack Cyber Monday Deals',
            description:
              'T Series and Commercial prices on Amazon during the Cyber Monday event, and the price Monday must beat.',
            badge: 'NordicTrack',
            url: '/nordictrack-cyber-monday-deals/',
          },
          {
            title: 'Christmas Treadmill Deals',
            description:
              'Gift picks from $178 to the Commercial 1750, the prices December must beat, and published delivery times.',
            badge: 'Christmas',
            url: '/christmas-treadmill-deals/',
          },
          {
            title: 'Incline Treadmill Deals',
            description:
              'Eight incline treadmills from 12% to 45% at Cyber Monday prices, each checked against earlier dated prices.',
            badge: 'Incline',
            url: '/incline-treadmill-deals/',
          },
          {
            title: 'New Year Treadmill Deals',
            description:
              'The prices January sales must beat, model by model, with each lowest recorded price and its date.',
            badge: 'New Year',
            url: '/new-year-treadmill-deals/',
          },
          {
            title: 'New Year Walking Pad Deals',
            description:
              'Eight walking pads with the price January sales must beat, each pad\'s lowest recorded price and its date.',
            badge: 'New Year',
            url: '/new-year-walking-pad-deals/',
          },
          {
            title: 'Black Friday Walking Pad Deals 2026',
            description:
              'Walking pads are discounted all year, so price history matters most here. The pads worth watching and what to pay.',
            badge: 'Walking pads',
            url: '/black-friday-walking-pad-deals/',
          },
          {
            title: 'Black Friday Treadmill Deals Under $500',
            description:
              'The budget tier gets the biggest badges and the most inflated list prices. What $500 really buys on sale.',
            badge: 'Under $500',
            url: '/black-friday-treadmill-deals-under-500/',
          },
          {
            title: 'Black Friday Treadmill Deals Under $1,000',
            description:
              'The mid-range, where genuine reductions and model-year clearance usually land, and the running specs to check.',
            badge: 'Under $1,000',
            url: '/black-friday-treadmill-deals-under-1000/',
          },
          {
            title: 'Black Friday Folding Treadmill Deals',
            description:
              'Folding treadmills worth watching for small spaces, with the folded size, weight and model checks to run first.',
            badge: 'Folding',
            url: '/black-friday-folding-treadmill-deals/',
          },
          {
            title: 'NordicTrack Black Friday Deals 2026',
            description:
              'Which NordicTrack treadmills to watch, how to value a bundled iFIT membership, and Amazon versus buying direct.',
            badge: 'NordicTrack',
            url: '/nordictrack-black-friday-deals/',
          },
          {
            title: 'Sole Treadmill Black Friday Deals 2026',
            description:
              "Every Sole treadmill's Black Friday price to 27 Nov, what each sold for before, and which drops are real.",
            badge: 'Sole',
            url: '/sole-treadmill-black-friday-deals/',
          },
          {
            title: 'Horizon Treadmill Black Friday Deals',
            description:
              "Horizon's Black Friday codes on the T202, 7.0 AT, 7.4 AT and 7.8 AT, against earlier prices.",
            badge: 'Horizon',
            url: '/horizon-treadmill-black-friday-deals/',
          },
          {
            title: 'ProForm Black Friday Deals',
            description:
              "Every ProForm treadmill's Amazon price, which beat October, and iFIT on top.",
            badge: 'ProForm',
            url: '/proform-black-friday-deals/',
          },
          {
            title: 'Peloton Tread Black Friday Deals',
            description:
              'Tread Flex, Tread Vision and Tread+ Vision sale prices, against earlier dated prices.',
            badge: 'Peloton',
            url: '/peloton-tread-black-friday-deals/',
          },
          {
            title: 'Bowflex Treadmill Black Friday Deals',
            description:
              'T6, T9 and T16 sale prices to 26-27 Nov, and which match October lows.',
            badge: 'Bowflex',
            url: '/bowflex-treadmill-black-friday-deals/',
          },
        ],
      },
    ],
  },
  {
    slug: 'brands',
    name: 'Brands',
    icon: '🏭',
    tagline: 'Who actually builds each lineup, and how the model numbers work.',
    title: 'Treadmill Brands Compared (2026)',
    metaDescription:
      'Brand-by-brand treadmill guides — NordicTrack, ProForm, Sole, Life Fitness, Matrix and Bowflex — covering lineups, model numbering, warranties and subscriptions.',
    heading: 'Treadmill brands, and how',
    highlight: 'their lineups work',
    standfirst:
      'Model numbers are the hardest part of treadmill shopping. Two machines a hundred dollars apart can share a frame, and two that look identical can be four years apart in design.',
    intro: [
      'Treadmill brands do not name their products the way most consumer hardware does. NordicTrack and ProForm are the same parent company and share components across price tiers; a "new" model year often changes the console and nothing structural; and the same chassis is sold under different numbers at different retailers.',
      'Each brand guide below explains that lineup on its own terms — which series sit above which, what a model number encodes, where the subscription is optional and where it is effectively required to use the machine, and which warranty terms are genuinely better rather than merely longer on paper.',
      'Two of these are worth flagging honestly. Bowflex Max Trainers are not treadmills; they are included because people cross-shop them and deserve a straight answer about the difference. And Life Fitness and Matrix sell genuine commercial hardware whose home models carry commercial pricing — the guides say when that is justified.',
    ],
    groups: [
      {
        name: 'Consumer brands',
        pages: [
          {
            title: 'Wellfit Treadmill Reviews (2026): 15 Listings and Complaints',
            description:
              'WELLFIT had 15 treadmills and walking pads on Amazon at $142.99 to $849.99 on 31 Dec 2026. The catch: 180-day parts cover and 20% store return fees.',
            badge: 'Review',
            url: '/wellfit-treadmills/',
          },
          {
            title: 'Compare Brands of Walking Pads (2026): 11 Brands Side by Side',
            description:
              'Walking pad brands compared: 11 brands on Amazon from $94.99 (Yagud) to $1,299 (WalkingPad), with top speed, incline, 220 to 450 lb limits and warranty.',
            badge: 'Review',
            url: '/walking-pad-brands-compared/',
          },
          {
            title: 'CIIHI Treadmill Reviews (2026): Incline, 450 lb and Senior Models',
            description:
              'CIIHI sells 5 treadmills on Amazon, $199.99 to $499.99 on 22 Dec 2026: an 18% model, three 15% auto-incline models up to 450 lb, and a senior walker.',
            badge: 'Review',
            url: '/ciihi-treadmills/',
          },
          {
            title: 'FLIMDER Treadmill Reviews (2026): Senior, Folding and Pad Models',
            description:
              'FLIMDER sells 6 treadmills and walking pads on Amazon, $129.99 to $399.99 on 20 Dec 2026. The $139.99 pad suits a desk; the Senior handrail model costs more.',
            badge: 'Review',
            url: '/flimder-treadmills/',
          },
          {
            title: 'JAGJOG Treadmill Reviews (2026): 15% to 24% Incline Models',
            description:
              '5 JAGJOG treadmills cost $249.99 to $468.29 on Amazon on 20 Dec 2026, with 15%, 18% or 24% auto incline. None of the listings states a warranty term.',
            badge: 'Review',
            url: '/jagjog-treadmills/',
          },
          {
            title: 'NordicTrack Treadmills',
            description: 'The full C-Series, Commercial Series and X Series lineup, explained.',
            badge: 'Brand guide',
            url: '/nordictrack/',
          },
          {
            title: 'Lastforever Treadmill Reviews (2026): 6 Models, Long Rails',
            description:
              'Lastforever sells 6 treadmills on Amazon at $139.99 to $379.99 (19 Dec 2026). The $299.99 long-rail walker is the value pick; every spec is a listing claim.',
            badge: 'Review',
            url: '/lastforever-treadmills/',
          },
          {
            title: 'Cardirun Walking Pad Reviews (2026): 4 Models, Specs and Prices',
            description:
              '4 Cardirun walking pads cost $139.99 to $299.99 on Amazon on 19 Dec 2026. The $140 10% pad is the value pick; only the $300 12% model states a warranty.',
            badge: 'Review',
            url: '/cardirun-walking-pad/',
          },
          {
            title: 'Trisomy Walking Pad Review (2026): 12% and 15% Pads Checked',
            description:
              'Trisomy walking pads cost $95.99 to $195.99 on Amazon on 19 Dec 2026. The $195.99 pad has 15% auto incline, a handle bar, 450 lb and 6 mph.',
            badge: 'Review',
            url: '/trisomy-walking-pad/',
          },
          {
            title: 'JumpSport Rebounder Reviews (2026): 6 Models, Prices, Limits',
            description:
              'JumpSport sells 6 rebounders from $279 to $649 at its store. The 39-inch PRO (300 lb, 36 adjustable cords) suits most people; the 48-inch PRO holds 425 lb.',
            badge: 'Review',
            url: '/jumpsport-rebounders/',
          },
          {
            title: 'Goplus Treadmill Reviews (2026): 13 Models, Is It a Good Brand?',
            description:
              'Goplus sold 13 treadmills on Amazon on 13 Dec 2026, from $119.99 to $659.99: SuperFit 2-in-1 pads, a 300 lb senior model and 15% incline folders.',
            badge: 'Review',
            url: '/goplus-treadmills/',
          },
          {
            title: 'Acezoe Treadmill Reviews (2026): 2-in-1 and 3-in-1 Walking Pads',
            description:
              'Acezoe walking pads cost about $170 to $344 on Amazon (12 Dec 2026), all rated 300 lb with 10-15% incline. Which model to buy and which claims to doubt.',
            badge: 'Review',
            url: '/acezoe-treadmills/',
          },
          {
            title: 'FOUSAE Walking Pad Review (2026): 6.2 MPH and 10% Incline Checked',
            description:
              'FOUSAE walking pads cost $149.99 to $199.99 on Amazon on 12 Dec 2026. The $159.99 pad lists 6.2 mph, a 10% manual incline and 350 lb; none states a warranty.',
            badge: 'Review',
            url: '/fousae-walking-pad/',
          },
          {
            title: 'Vitalwalk Walking Pad Review (2026): 4 Pads and 4 Treadmills',
            description:
              'Vitalwalk sells 4 walking pads on Amazon from $314.99 to $599.99 (11 Dec 2026), all with auto incline of 12% to 20%, plus 4 Apollo 11 folding treadmills.',
            badge: 'Review',
            url: '/vitalwalk-walking-pad/',
          },
          {
            title: 'KASSADIN Walking Pad Review (2026): Is KASSADIN a Good Brand?',
            description:
              'KASSADIN sells 4 near-identical handlebar walking pads on Amazon for $98.99 to $129.99 (11 Dec 2026), but its 10 mph, 3.5 HP and 400 lb claims do not add up.',
            badge: 'Review',
            url: '/kassadin-walking-pad/',
          },
          {
            title: 'BORGUSI Treadmill Reviews (2026): 7 Models From $389.99 Checked',
            description:
              'BORGUSI listed 9 folding incline treadmills on Amazon on 10 Dec 2026, $389.99 to $849.99, rated 300 to 400 lb. What each listing states, and what it leaves out.',
            badge: 'Review',
            url: '/borgusi-treadmills/',
          },
          {
            title: 'FYC Treadmill Reviews (2026): Walking Pads and Folding Models',
            description:
              'FYC sells 7 treadmills on Amazon from $239.99 to $579.99 (10 Dec 2026): long-handrail walkers for seniors, two folding incline models and a 15% walking pad.',
            badge: 'Review',
            url: '/fyc-treadmills/',
          },
          {
            title: 'GYMAX Treadmill Reviews (2026): 10 Models From $119.99 Checked',
            description:
              'GYMAX lists 10 treadmills on Amazon from $119.99 to $629.99 (9 Dec 2026): walking pads, a desk model and 15% incline folders. Specs, limits and gaps.',
            badge: 'Review',
            url: '/gymax-treadmills/',
          },
          {
            title: 'XTERRA TR95H Hiker Treadmill Review (2026): Specs, Price, Desk',
            description:
              'The XTERRA TR95H Hiker is $2,199.99 (7 Dec 2026): 3.0 HP, a 20 x 52 in. deck, 7.5 mph, 40 climbing levels, a built-in desk and a 300 lb limit.',
            badge: 'Review',
            url: '/xterra-tr95h-treadmill/',
          },
          {
            title: 'ProForm Treadmills',
            description: 'NordicTrack’s budget-accessible sibling brand, model by model.',
            badge: 'Brand guide',
            url: '/proform-treadmill/',
          },
          {
            title: 'Sole Fitness Treadmills',
            description: 'No-subscription-required hardware — the F63, F65 and F80 compared.',
            badge: 'Brand guide',
            url: '/sole-fitness/',
          },
          {
            title: 'Best NordicTrack Treadmills',
            description:
              'The current T, Commercial and X lines ranked by buyer, with what NordicTrack confirms and what it does not.',
            badge: 'NordicTrack',
            url: '/best-nordictrack-treadmills/',
          },
          {
            title: 'Best ProForm Treadmills',
            description:
              'The current ProForm lineup ranked by buyer, with only the figures ProForm and independent coverage agree on.',
            badge: 'ProForm',
            url: '/best-proform-treadmills/',
          },
          {
            title: 'Best Sole Treadmills',
            description:
              'The current Sole range sorted by use, with the contested F80 and F85 figures handled honestly.',
            badge: 'Sole',
            url: '/best-sole-treadmills/',
          },
          {
            title: 'Best Horizon Treadmills',
            description:
              'Horizon models that work without a subscription, from the entry folders to the 7-series.',
            badge: 'Horizon',
            url: '/best-horizon-treadmills/',
          },
          {
            title: 'Is ProForm a Good Brand?',
            description:
              'What ProForm does well and less well, its iFIT dependence and warranty patterns, and who should buy one.',
            badge: 'ProForm',
            url: '/is-proform-a-good-brand/',
          },
          {
            title: 'Is Horizon a Good Treadmill Brand?',
            description:
              'The no-subscription approach, warranty patterns, what Horizon does not publish, and its recall history.',
            badge: 'Horizon',
            url: '/is-horizon-a-good-treadmill-brand/',
          },
          {
            title: 'Spirit Fitness Treadmills',
            description:
              "Dyaco's heavier-built line: the XT485 and XT685, capacities, and the conflicting retailer figures.",
            badge: 'Spirit',
            url: '/spirit-treadmills/',
          },
          {
            title: 'LifeSpan Treadmills',
            description:
              'Walking pads, treadmill desks and folders: what is in stock and the figures LifeSpan states two ways.',
            badge: 'LifeSpan',
            url: '/lifespan-treadmills/',
          },
          {
            title: 'Nautilus Treadmills',
            description:
              'No longer sold: the T614, T616 and T618 figures, the 2022 recall with no remedy left, and the Bowflex models that replace them.',
            badge: 'Discontinued',
            url: '/nautilus-treadmills/',
          },
          {
            title: 'Schwinn Treadmills',
            description:
              'Four folding treadmills, $699 to $1,099 (810, 815, SFT4.1, SFT4.3), the old 830, missing motor figures and a 1-year parts warranty.',
            badge: 'From $699',
            url: '/schwinn-treadmills/',
          },
        ],
      },
      {
        name: 'Commercial brands',
        pages: [
          {
            title: 'What Treadmills Do Gyms Use?',
            description: 'The commercial brands in US gyms, who owns them, and how to read the badge on yours.',
            badge: 'Question',
            url: '/what-treadmills-do-gyms-use/',
          },
          {
            title: 'Life Fitness Treadmills',
            description: 'Genuine commercial gym pedigree, from the T3 to the Platinum Club Series.',
            badge: 'Brand guide',
            url: '/life-fitness/',
          },
          {
            title: 'Matrix Fitness Treadmills',
            description: 'Commercial-grade hardware from the makers of real gym equipment.',
            badge: 'Brand guide',
            url: '/matrix-fitness/',
          },
          {
            title: 'Landice Treadmills',
            description:
              'The family-owned New Jersey maker: the L7, L8 and M2, warranty conditions and where to try one.',
            badge: 'Landice',
            url: '/landice-treadmills/',
          },
          {
            title: 'Star Trac Treadmills',
            description:
              'A commercial brand most home buyers meet used or refurbished: what to check and what it costs.',
            badge: 'Star Trac',
            url: '/star-trac-treadmills/',
          },
          {
            title: 'Precor Treadmills',
            description:
              'Peloton-owned and commercial-only now: the TRM lines, used prices, the 20-amp circuit and what the warranty covers.',
            badge: 'Precor',
            url: '/precor-treadmills/',
          },
          {
            title: 'Technogym Treadmills',
            description:
              'The Italian club maker’s US home range: the MyRun, the slat-belt Run, the app, the two-year warranty and delivery.',
            badge: 'Technogym',
            url: '/technogym-treadmills/',
          },
          {
            title: 'TRUE Fitness Treadmills',
            description:
              'Who TRUE is, the Z500 and Performance 1000, 3000 and 8000, the warranty fine print and how TRUE compares with Sole, Spirit and Landice.',
            badge: 'Dealer-sold',
            url: '/true-fitness-treadmills/',
          },
          {
            title: 'Woodway Treadmills',
            description:
              'The Waukesha slat-belt maker: the 4Front, Vive, Mercury and Curve ranges, prices, warranty, home power needs and buying used.',
            badge: 'Woodway',
            url: '/woodway-treadmills/',
          },
          {
            title: 'TrueForm Treadmills',
            description:
              'Runner vs Trainer curved manual treadmills: prices, the shallow curve, warranty and cheaper rivals.',
            badge: 'Brand guide',
            url: '/trueform-treadmills/',
          },
          {
            title: 'Freemotion Treadmills',
            description:
              'iFIT\'s commercial brand: the t8.9b, Reflex t10.9b and t22.9, the incline trainers, home-store prices and the 20-amp circuit.',
            badge: 'Freemotion',
            url: '/freemotion-treadmills/',
          },
          {
            title: 'Cybex Treadmills',
            description:
              'Discontinued since Life Fitness absorbed the brand: the 770T and R Series, the old recalls and buying remanufactured.',
            badge: 'Used only',
            url: '/cybex-treadmills/',
          },
          {
            title: 'Vision Fitness Treadmills',
            description:
              'One dealer-sold treadmill left, the light-commercial T600; the old T9200, T40 and T80 and the January 2026 recall.',
            badge: 'Dealer only',
            url: '/vision-fitness-treadmills/',
          },
        ],
      },
      {
        name: 'Cross-shopped alternatives',
        pages: [
          {
            title: 'Bowflex',
            description: 'Three folding treadmills, the T6, T9 and T16, plus the Max Trainer M5 and M7, and who owns the brand now.',
            badge: 'Treadmills + Max Trainer',
            url: '/bowflex/',
          },
          {
            title: 'Trimline Treadmills',
            description:
              'A discontinued US brand: buying one used, finding parts and manuals, and what replaced it.',
            badge: 'Legacy',
            url: '/trimline-treadmill/',
          },
          {
            title: 'LIVESTRONG Treadmills',
            description:
              'A discontinued Johnson Health Tech line: the LS10.0T, buying used, parts and what replaced it.',
            badge: 'Legacy',
            url: '/livestrong-treadmill/',
          },
          {
            title: 'LIVESTRONG Elliptical Models: LS13.0E Status, Specs and Parts',
            description:
              'LIVESTRONG ellipticals (LS7.9E to LS15.0E) were made by Johnson Health Tech from 2009 and are no longer sold new. The LS13.0E is rated 350 lb; parts remain.',
            badge: 'Review',
            url: '/livestrong-elliptical/',
          },
          {
            title: "Gold's Gym Treadmills",
            description:
              "Why no current Gold's Gym treadmill could be found, and what to know about the older ICON-made models.",
            badge: 'Legacy',
            url: '/golds-gym-treadmill/',
          },
          {
            title: 'Reebok Treadmills',
            description:
              'Who makes Reebok treadmills, the i-Run and FR models by market, and thin US availability.',
            badge: 'Reebok',
            url: '/reebok-treadmills/',
          },
          {
            title: 'MaxKare Treadmills',
            description:
              'A Walmart-led marketplace brand: what its listings claim and where they contradict themselves.',
            badge: 'Marketplace',
            url: '/maxkare-treadmill/',
          },
          {
            title: 'Famistar Treadmills',
            description:
              'Another marketplace brand: the listings, the three warranty lengths, and the shipping terms.',
            badge: 'Marketplace',
            url: '/famistar-treadmill/',
          },
          {
            title: 'Echelon Treadmills',
            description:
              'Fold-flat Stride treadmills, what the Premier membership adds and what works without it, and Echelon vs Peloton.',
            badge: 'Echelon',
            url: '/echelon-treadmills/',
          },
          {
            title: 'Deer Run Treadmills',
            description:
              'DeerRun’s walking pads and folding treadmills: what the listings claim, where they contradict each other, and the real warranty and return terms.',
            badge: 'Marketplace',
            url: '/deer-run-treadmill/',
          },
          {
            title: 'UREVO Treadmills',
            description:
              'UREVO’s walking pads, 2-in-1s and CyberMega: checkout prices, conflicting weight limits, the app-dependent 18-month warranty and 14-day returns.',
            badge: 'Marketplace',
            url: '/urevo-treadmills/',
          },
          {
            title: 'Peloton Treadmills',
            description:
              'Tread Flex, Tread Vision and Tread+ Vision: delivered prices, All-Access, Just Run, the 2021 recalls and used buys.',
            badge: 'Peloton',
            url: '/peloton-tread/',
          },
          {
            title: 'InMovement Treadmill Desk',
            description:
              'The maker of the Unsit: buying direct vs iMovR, the $3,215 bundle, and InMovement vs LifeSpan.',
            badge: 'Desk',
            url: '/inmovement-treadmill-desk/',
          },
          {
            title: 'Zofdim Treadmills',
            description:
              'A brand we could not trace beyond its search volume: how to check its listings, and alternatives.',
            badge: 'Marketplace',
            url: '/zofdim-treadmills/',
          },
          {
            title: 'XTERRA Treadmills',
            description:
              'Dyaco\'s budget brand: the TRX1200, TR75 and TR95H Hiker, the TR150\'s status, compare-at prices and short warranties.',
            badge: 'XTERRA',
            url: '/xterra-treadmills/',
          },
          {
            title: 'Sunny Health & Fitness Treadmills',
            description:
              'Sunny\'s ~30 treadmills, pads and manual walkers: day-of prices, SF-T4400 vs SF-T4400SMART, peak-HP-only motors and a frame-heavy warranty.',
            badge: 'Budget',
            url: '/sunny-health-fitness-treadmills/',
          },
          {
            title: 'ANCHEER Treadmills',
            description:
              'An Amazon-only walking-pad brand with no working treadmill site: conflicting listing figures, finding a manual, warranty via the seller.',
            badge: 'Marketplace',
            url: '/ancheer-treadmills/',
          },
          {
            title: 'Yesoul Treadmills',
            description:
              'T3S Plus screen treadmill and the 30%-incline T5 Plus, Max and Ultra: day-of prices, 14/30-day trials, warranty, no required subscription.',
            badge: 'Yesoul',
            url: '/yesoul-treadmills/',
          },
          {
            title: 'Is Yesoul a Good Brand? Warranty, Returns, Recalls and Reviews',
            description:
              'Yes, if you buy direct: the T5 has a 5-year frame warranty, no Yesoul recall is on the CPSC list and no subscription is forced. The T3S Plus gets 12 months.',
            badge: 'Review',
            url: '/is-yesoul-a-good-brand/',
          },
          {
            title: 'KingSmith WalkingPad',
            description:
              'Every WalkingPad model with 30 Nov Amazon and store prices: Z1, C2, A1 Pro, R3, G1 and X21, which suits a desk and which carries 300 lb or more.',
            badge: 'WalkingPad',
            url: '/kingsmith-walkingpad/',
          },
          {
            title: 'Yagud Walking Pads',
            description:
              'Four Yagud pads from $93 to $339 checked against their listings, the gaps in their specs and the rivals that match them on paper.',
            badge: 'Yagud',
            url: '/yagud-walking-pad/',
          },
          {
            title: 'Toputure Walking Pads',
            description:
              'Five Toputure pads from $165 to $400 on Amazon, their incline and motor claims checked, and the look-alike listings.',
            badge: 'Toputure',
            url: '/toputure-walking-pad/',
          },
          {
            title: 'FlexiSpot Walking Pads',
            description:
              'FoldX and three MotionX pads from $180 to $320 on FlexiSpot\'s store, the FoldX on Amazon, and which desk height each needs.',
            badge: 'FlexiSpot',
            url: '/flexispot-walking-pad/',
          },
          {
            title: 'AJOOSOS 2-in-1 Treadmill',
            description:
              'A scooter brand\'s Amazon walking pad we could not verify: what the listing says, how to check it, and checked 2-in-1 alternatives.',
            badge: 'Marketplace',
            url: '/ajoosos-treadmills/',
          },
          {
            title: 'UMAY Treadmills',
            description:
              'UMAY Fitness\'s SF20, U20F and L20: store prices, figures that disagree, a one-year warranty and possible ANCHEER hardware.',
            badge: 'Budget',
            url: '/umay-treadmills/',
          },
          {
            title: 'FUNMILY Treadmills',
            description:
              'An Amazon-led brand whose pads carry 2.5 or 3.5 HP and 300–400 lb depending on the source: models, manuals and checks.',
            badge: 'Marketplace',
            url: '/funmily-treadmills/',
          },
          {
            title: 'RHYTHM FUN Treadmills',
            description:
              'Manual-incline walking pads from $199.99: the 13% handle-bar pad, the discontinued AP01/AP02 and a likely YPOO link.',
            badge: 'Marketplace',
            url: '/rhythm-fun-treadmill/',
          },
          {
            title: 'LifeSmart Treadmills',
            description:
              'The self-folding PowerTouch range: TM4500 discontinued, TM4000C, TM6500 at Costco, and a 1-year warranty.',
            badge: 'PowerTouch',
            url: '/lifesmart-treadmills/',
          },
          {
            title: 'Merach Treadmills',
            description:
              'W50 TrekPad and W60 Plus incline walking pads and four T12 folding treadmills under $600, compared, with the 1+1-year warranty.',
            badge: 'Walking pads',
            url: '/merach-treadmills/',
          },
          {
            title: 'Merach vs KingSmith Walking Pad Treadmill (2026): 5 Pads Compared',
            description:
              'Merach vs KingSmith: Merach pads add 12% or 12-level incline and 400 lb max from $269.99; WalkingPads fold in half and lift 220 to 300 lb from $299.',
            badge: 'Review',
            url: '/merach-vs-kingsmith-walking-pad/',
          },
          {
            title: 'LONTEK Walking Pads',
            description:
              'Which LONTEK is 15% and which is 32%, set by hand, plus the 1-year warranty and the seller.',
            badge: 'Amazon brand',
            url: '/lontek-walking-pad/',
          },
          {
            title: 'THERUN Treadmills',
            description:
              'An Amazon budget brand: walking pads from about $80, TR06 incline treadmills under $300, a 20% runner at $800, one-year warranty.',
            badge: 'Amazon only',
            url: '/therun-treadmills/',
          },
          {
            title: 'AKLUER Treadmills',
            description:
              'Is AKLUER legit? Seven Amazon models from about $70 to $360, their sellers, and the 1-year warranty you must activate.',
            badge: 'Amazon walking pads',
            url: '/akluer-treadmills/',
          },
          {
            title: 'Superun Treadmills',
            description:
              'Amazon walking pads from about $94, a 12-month warranty, and which listing figures disagree.',
            badge: 'Budget walking pads',
            url: '/superun-treadmills/',
          },
          {
            title: 'Cybergoing Walking Pad Review',
            description:
              "T10, T12 and T16 on Amazon, the Bosch motor claim, warranty terms from Cybergoing's store.",
            badge: 'Walking pad brand',
            url: '/cybergoing-walking-pad/',
          },
          {
            title: 'SereneLife Treadmill Reviews',
            description:
              'Folding treadmills and walking pads on Amazon, listing specs, and the 1-year warranty.',
            badge: 'Budget brand',
            url: '/serenelife-treadmills/',
          },
          {
            title: 'YPOO Treadmill Reviews',
            description:
              'Incline walking pads and an 8 mph folding treadmill on Amazon, YPOO Care warranty terms.',
            badge: 'Walking pad brand',
            url: '/ypoo-treadmills/',
          },
          {
            title: 'CURSOR FITNESS Treadmill Reviews',
            description:
              'Walking pads and high-incline treadmills on Amazon, sellers, warranty and listing conflicts.',
            badge: 'Walking pad brand',
            url: '/cursor-fitness-treadmills/',
          },
          {
            title: 'Ksports Treadmill Reviews',
            description:
              'Rehab and folding treadmills and walking pads on Amazon, sold by Spreetail, 1-year warranty.',
            badge: 'Budget brand',
            url: '/ksports-treadmills/',
          },
          {
            title: 'Merax Treadmill Reviews',
            description:
              'Folding treadmills and pads on Amazon from $99.99, sold by Lepus, warranty by listing.',
            badge: 'Budget brand',
            url: '/merax-treadmills/',
          },
          {
            title: 'Centr Treadmills',
            description:
              'Chris Hemsworth\'s brand: the folding Runr and Runr-S and the $6,999 Centr x HYROX Perform Tread race treadmill.',
            badge: 'Brand guide',
            url: '/centr-treadmills/',
          },
          {
            title: 'Tru Grit Treadmills',
            description:
              'The Grit Runner and Runner Elite curved manual treadmills: sled-push settings, dealer prices and what Tru Grit doesn\'t publish.',
            badge: 'Brand guide',
            url: '/tru-grit-treadmills/',
          },
          {
            title: 'OMA Treadmills',
            description:
              'The folding brand sold on Amazon behind the 7200EB: what its figures say, where they conflict, and checked alternatives.',
            badge: 'Marketplace',
            url: '/oma-treadmills/',
          },
        ],
      },
    ],
  },
  {
    slug: 'reviews',
    name: 'Model Reviews',
    icon: '🔍',
    tagline: 'One machine at a time, with the faults named.',
    title: 'Treadmill Reviews by Model (2026)',
    metaDescription:
      'Individual treadmill reviews — NordicTrack, ProForm, Sole, Life Fitness, Matrix and Bowflex models assessed one at a time, with real cons on every machine.',
    heading: 'Individual treadmill',
    highlight: 'model reviews',
    standfirst:
      'A roundup has to compare. A review can sit with one machine long enough to find what irritates you in month three rather than week one.',
    intro: [
      'These are single-machine assessments. Each one covers the motor and deck on their own terms, the console and any subscription attached to it, the assembly and the footprint once assembled, and the failure modes owners report after the first year.',
      'Every review carries real cons. That is the site’s position: a machine with no listed drawbacks has not been used properly. Where a fault is common to a whole lineup rather than one model, the review says so and links to the brand guide that covers it.',
      'Specifications on the older reviews here are editorial approximations in the site’s established style. The newer ones state where their figures came from and when they were checked: those pages carry the manufacturer’s published figures, cross-checked against retailer listings and independent coverage on a stated date. Either way, a model name can outlive the hardware underneath it — verify against the exact model year you are buying before treating any figure as authoritative.',
    ],
    groups: [
      {
        name: 'NordicTrack',
        pages: [
          {
            title: 'LS 8.0T Treadmill (2026): LiveStrong Specs, Manual & Warranty',
            description:
              'The LiveStrong LS8.0T is a discontinued Johnson folding treadmill rated for 325 lb on a dedicated 15-amp circuit. Manual specs, 8 programs and warranty.',
            badge: 'Review',
            url: '/livestrong-ls8-0t-treadmill/',
          },
          {
            title: 'Yesoul T3S Treadmill Review (2026): $449.99, Specs, T3S vs Plus',
            description:
              'The Yesoul T3S is $449.99 at Yesoul but sold out (28 Dec 2026): 0.6–8.7 mph, no incline, 300 lb, a 45.3 x 17.7 in. belt. Conflicting specs and the alternatives.',
            badge: 'Review',
            url: '/yesoul-t3s-treadmill/',
          },
          {
            title: 'LiveStrong LS15.0T Treadmill (2026): 350 lb, Manual & Cut-Outs',
            description:
              'The LiveStrong LS15.0T is a discontinued 2012 Johnson touchscreen treadmill rated for 350 lb. Specs, warranty and the 8 blink codes behind motor cut-outs.',
            badge: 'Review',
            url: '/livestrong-ls15-0t-treadmill/',
          },
          {
            title: 'Yesoul T5 Ultra Treadmill Review (2026): $1,799.99, -3% Decline',
            description:
              'The Yesoul T5 Ultra is $1,799.99 at Yesoul (26 Dec 2026): the T5 Max plus a -3% decline and a built-in fan, for $200 more. Not sold on Amazon.',
            badge: 'Review',
            url: '/yesoul-t5-ultra-treadmill/',
          },
          {
            title: 'Yesoul T5 Max Treadmill Review (2026): $1,599.99, 30% Incline',
            description:
              'The Yesoul T5 Max is $1,599.99 at Yesoul (21 Dec 2026): the T5 Plus treadmill plus a touchscreen, built-in apps and a 4MP camera, for $200 more.',
            badge: 'Review',
            url: '/yesoul-t5-max-treadmill/',
          },
          {
            title: 'Senior Fitness Treadmill Reviews (2026): Exerpeutic 4002 Checked',
            description:
              'The Exerpeutic Senior Fitness Treadmill was $349 on Amazon on 21 Dec 2026: full-length rails, 0.3–4 mph, 400 lb. Who it suits, what the listing leaves out.',
            badge: 'Review',
            url: '/exerpeutic-senior-fitness-treadmill/',
          },
          {
            title: 'NordicTrack Commercial 1750',
            description: 'Our pick for most home users who want commercial-grade durability.',
            badge: 'Top pick',
            url: '/nordictrack-commercial-1750-treadmill/',
          },
          {
            title: 'LifeSmart TM4000 Treadmill Review (2026): TM4000C Specs, Price',
            description:
              'The LifeSmart TM4000C PowerTouch costs $1,199: a 20 x 60 in. belt, 0-14 mph, 3.5 HP brushless motor, -3% to 10% incline, 300 lb limit and a 1-year warranty.',
            badge: 'Review',
            url: '/lifesmart-tm4000-treadmill/',
          },
          {
            title: 'AlterG Anti-Gravity Treadmill (2026): NEO, NEO+ and PRO Specs',
            description:
              'The AlterG anti-gravity treadmill unweights you to as little as 20% of body weight in 1% steps. NEO and NEO+ take users of 80-400 lb and run to 10 mph.',
            badge: 'Review',
            url: '/alterg-anti-gravity-treadmill/',
          },
          {
            title: 'LifeSmart TM5000 Treadmill Review (2026): Specs, Price, Verdict',
            description:
              'The LifeSmart TM5000 is $1,699 on Amazon: 15% incline, -3% decline, 14 mph, a 20 x 60 in. belt, a 16 in. screen and auto-fold, with a 1-year warranty.',
            badge: 'Review',
            url: '/lifesmart-tm5000-treadmill/',
          },
          {
            title: 'LifeSmart TM3000 Treadmill Review (2026): $1,199, Specs, Warranty',
            description:
              'The LifeSmart TM3000 is a self-folding treadmill: 20 x 55 in. belt, 0.6-12.5 mph, -3% to 10% incline, 300 lb. $1,199 on Amazon, 7 Dec 2026.',
            badge: 'Review',
            url: '/lifesmart-tm3000-treadmill/',
          },
          {
            title: 'LifeSmart TM2202 Treadmill Review (2026): $599 Walking Pad Desk',
            description:
              'The LifeSmart TM2202 is a $599 3-in-1 walking pad with a tabletop: 17 x 48 in. belt, 0-3.7 mph walking, 7.5 mph jogging, 2.5 HP brushless motor, 265 lb.',
            badge: 'Review',
            url: '/lifesmart-tm2202-treadmill/',
          },
          {
            title: 'LiveStrong LS10.0T Treadmill (2026): Specs, Size, Warranty',
            description:
              'The LiveStrong LS10.0T has a 2.75 CHP motor, a 325 lb limit and folds to 35 x 43 in. Warranty: lifetime frame and motor, 3 yr parts, 1 yr labour. Discontinued.',
            badge: 'Review',
            url: '/livestrong-ls10-0t-treadmill/',
          },
          {
            title: 'Yesoul T5 Plus Treadmill Review (2026): 30% Incline, $1,399.99',
            description:
              'The Yesoul T5 Plus is $1,399.99 at Yesoul (7 Dec 2026): 20 x 60 in. deck, 12.4 mph, 30% incline, 2.0 HP continuous, 5-year frame. Not sold on Amazon.',
            badge: 'Review',
            url: '/yesoul-t5-plus-treadmill/',
          },
          {
            title: 'LifeSmart TM6500 PowerTouch Treadmill Review (2026): Specs, Price',
            description:
              'The LifeSmart TM6500 is a Costco-only PowerTouch treadmill: 22 in. touchscreen, 4.0 HP, 14 mph, 20 x 60 in. deck, 325 lb and a one-year warranty.',
            badge: 'Review',
            url: '/lifesmart-tm6500-treadmill/',
          },
          {
            title: 'LifeSmart AT1 Pro Treadmill Review (2026): $599, Specs, Warranty',
            description:
              'The LifeSmart AT1 Pro is a $599 self-folding walking treadmill: 16 x 47 in. belt, 0.6-7.5 mph, 10% incline, -1% decline, 250 lb, one-year warranty.',
            badge: 'Review',
            url: '/lifesmart-at1-pro-treadmill/',
          },
          {
            title: 'Yesoul T3S Plus Review (2026): Specs, $799.99 Price, T3S vs Plus',
            description:
              'The Yesoul T3S Plus is $799.99 (7 Dec 2026): a 21.5-in. screen, 0–10% incline, 8.7 mph and a 45.3-in. belt. Built for walking, not running; 12-month warranty.',
            badge: 'Review',
            url: '/yesoul-t3s-plus-treadmill/',
          },
          {
            title: 'LifeSmart TM4500 Treadmill Review (2026): Specs, Price, Status',
            description:
              'The LifeSmart TM4500 PowerTouch is discontinued: a 20 x 60 in. belt, 0-14 mph, 3.5 HP motor. Its replacement, the TM4000C, was $1,199 with a 1-year warranty.',
            badge: 'Review',
            url: '/lifesmart-tm4500-treadmill/',
          },
          {
            title: 'NordicTrack Commercial 2450',
            description: 'A stronger motor and steeper incline for serious hill training.',
            badge: 'Review',
            url: '/nordictrack-commercial-2450-treadmill/',
          },
          {
            title: 'NordicTrack Commercial 2950',
            description: 'NordicTrack’s flagship, with the largest screen in the lineup.',
            badge: 'Review',
            url: '/nordictrack-commercial-2950-treadmill/',
          },
          {
            title: 'NordicTrack C 700',
            description: 'The budget entry point into the NordicTrack lineup.',
            badge: 'Review',
            url: '/nordictrack-c-700-treadmill/',
          },
          {
            title: 'NordicTrack C 990',
            description: 'An affordable, iFit-ready mid-tier C-Series machine.',
            badge: 'Review',
            url: '/nordictrack-c-990-treadmill/',
          },
          {
            title: 'NordicTrack C 1650',
            description: 'The C-Series sweet spot, with a full 60-inch deck.',
            badge: 'Review',
            url: '/nordictrack-c-1650-treadmill/',
          },
          {
            title: 'NordicTrack X22i Incline Trainer',
            description: 'True hill and trail training with -6% to 40% incline.',
            badge: 'Incline trainer',
            url: '/nordictrack-x22i-incline-trainer-treadmill/',
          },
          {
            title: 'NordicTrack X9i Incline Trainer',
            description: 'The value incline trainer, same incline hardware as the X22i.',
            badge: 'Incline trainer',
            url: '/nordictrack-x9i-incline-trainer-treadmill/',
          },
          {
            title: 'NordicTrack T 6.5 S',
            description: 'The entry machine — a walking treadmill wearing a running brand, and what it does without iFit.',
            badge: 'Entry level',
            url: '/nordictrack-t-6-5-s-treadmill/',
          },
          {
            title: 'NordicTrack Commercial 1250 Review',
            description:
              'The current NTL14125 checked against NordicTrack and two retailers: 3.6 CHP, 22 x 60 in., 400 lb.',
            badge: 'NordicTrack',
            url: '/nordictrack-commercial-1250-treadmill/',
          },
          {
            title: 'NordicTrack T Series Review',
            description:
              'The T Series 10 and 16 on nordictrack.com and the retailer-only T Series 8, with the figures that agree.',
            badge: 'NordicTrack',
            url: '/nordictrack-t-series-treadmill/',
          },
          {
            title: 'NordicTrack T Series 10 Treadmill Review (2026): Specs, vs 16',
            description:
              'The NordicTrack T Series 10 has a 20 x 60 in. belt, 12 mph, 12% incline, a 325 lb limit and a 10 in. touchscreen, $999 on Amazon (7 Dec 2026).',
            badge: 'Review',
            url: '/nordictrack-t-series-10-treadmill/',
          },
          {
            title: 'NordicTrack EXP 7i',
            description:
              'An older model no longer in the US range: what it was, buying one used, and the current equivalents.',
            badge: 'Older model',
            url: '/nordictrack-exp-7i-treadmill/',
          },
          {
            title: 'NordicTrack X24 Treadmill Review',
            description:
              'The -6% to 40% incline trainer: speed caps at steep grades, ceiling height, iFIT cost, and X24 vs X16.',
            badge: 'Incline',
            url: '/nordictrack-x24-treadmill/',
          },
          {
            title: 'NordicTrack C950i',
            description:
              'Discontinued: what is known about it, what iFIT\'s 2023 cut-off means, parts, buying used, and what replaced it.',
            badge: 'Used only',
            url: '/nordictrack-c950i-treadmill/',
          },
        ],
      },
      {
        name: 'ProForm',
        pages: [
          {
            title: 'ProForm Pro 2000',
            description: 'A budget-friendly alternative to the Commercial 1750.',
            badge: 'Review',
            url: '/proform-pro-2000-treadmill/',
          },
          {
            title: 'ProForm Power 995i',
            description: 'ProForm’s mid-tier value pick, iFit-compatible.',
            badge: 'Review',
            url: '/proform-power-995i-treadmill/',
          },
          {
            title: 'ProForm Power 1295i',
            description: 'Also sold as the Smart Power 1295i — bigger screen, steeper incline.',
            badge: 'Review',
            url: '/proform-power-1295i-treadmill/',
          },
          {
            title: 'ProForm Pro 5000',
            description: 'A 22 x 60-inch deck and decline for well under $2,000 — the best running hardware ProForm sells for the money.',
            badge: 'Best value deck',
            url: '/proform-pro-5000-treadmill/',
          },
          {
            title: 'ProForm 505 CST',
            description: 'A 325 lb capacity at a price where 300 is the ceiling. The volume budget machine.',
            badge: 'Best capacity',
            url: '/proform-505-cst-treadmill/',
          },
          {
            title: 'ProForm Carbon Pro 9000 Review',
            description:
              'The current 16 in. touchscreen model, and how it differs from the older Pro 9000 people still search for.',
            badge: 'ProForm',
            url: '/proform-carbon-pro-9000-treadmill/',
          },
          {
            title: 'ProForm Carbon TLS Review',
            description:
              "ProForm's compact entry machine: confirmed figures, the motor and warranty conflicts, and the price gap.",
            badge: 'ProForm',
            url: '/proform-carbon-tls-treadmill/',
          },
        ],
      },
      {
        name: 'Sole',
        pages: [
          {
            title: 'Sole F63',
            description: 'Sole’s budget entry, no subscription required.',
            badge: 'Review',
            url: '/sole-f63-treadmill/',
          },
          {
            title: 'Sole F65',
            description: 'The Sole treadmill most owners actually recommend.',
            badge: 'Review',
            url: '/sole-f65-treadmill/',
          },
          {
            title: 'Sole F89 Treadmill',
            description:
              "Sole's former flagship folder: what it was, where it is still sold, and what to buy from the current range.",
            badge: 'Withdrawn',
            url: '/sole-f89-treadmill/',
          },
          {
            title: 'Sole F80 Treadmill Review',
            description:
              'The 2026 F80 checked against Sole and independent sources, with the older versions explained.',
            badge: 'Sole',
            url: '/sole-f80-treadmill/',
          },
          {
            title: 'Sole F85 Treadmill Review',
            description:
              'The 2026 F85 on what Sole confirms, the conflicting older figures, and who should buy it.',
            badge: 'Sole',
            url: '/sole-f85-treadmill/',
          },
          {
            title: 'Sole TT8 Treadmill Review',
            description:
              'Sole\'s non-folding decline model: the two versions, the shorter current warranty, and what to buy while it is sold out.',
            badge: 'Sole',
            url: '/sole-tt8-treadmill/',
          },
        ],
      },
      {
        name: 'Bowflex',
        pages: [
          {
            title: 'Bowflex T6',
            description:
              'A 20 x 60 in. deck, 15% incline and no subscription required, read against the Bowflex T9 and the Sole F63.',
            badge: 'Bowflex',
            url: '/bowflex-t6-treadmill/',
          },
          {
            title: 'Bowflex T9 Treadmill Review',
            description:
              'The 22 x 60 in. JRNY folder checked against Bowflex and two independent reviews, with the owner complaints that recur.',
            badge: 'Bowflex',
            url: '/bowflex-t9-treadmill/',
          },
          {
            title: 'Bowflex T16 Treadmill Review',
            description:
              'The 16 in. touchscreen flagship checked against Bowflex and two independent reviews.',
            badge: 'Bowflex',
            url: '/bowflex-t16-treadmill/',
          },
          {
            title: 'Bowflex Treadmill 10',
            description:
              'Discontinued. The checked specs, a warranty that does not transfer, what to test on a used one, and the T9 or T16 instead.',
            badge: 'Discontinued',
            url: '/bowflex-treadmill-10/',
          },
        ],
      },
      {
        name: 'Budget & entry-level',
        pages: [
          {
            title: 'Horizon T101',
            description: 'The walker’s default — no subscription, and a lifetime frame and motor warranty under $1,000.',
            badge: 'Walker’s pick',
            url: '/horizon-t101-treadmill/',
          },
          {
            title: 'Weslo Cadence G 5.9',
            description: 'Discontinued. What it was, what a used one is worth, and what to buy instead.',
            badge: 'Discontinued',
            url: '/weslo-cadence-g-5-9-treadmill/',
          },
          {
            title: 'Wellfit TM037',
            description:
              'A budget 2-in-1 walking pad: what the listing claims, what an independent teardown disputes, and who it suits.',
            badge: 'Walking pad',
            url: '/wellfit-tm037-treadmill/',
          },
          {
            title: 'TREAFLOW Walking Pad Review',
            description:
              'The 3100W peg-incline pad on what its listing and independent trackers agree, and what remains a claim.',
            badge: 'Walking pad',
            url: '/treaflow-walking-pad/',
          },
          {
            title: 'WalkingPad Z1 Review',
            description:
              'KingSmith’s fold-in-half pad: what WalkingPad, Amazon and an independent review agree on, the disputed motor and noise figures, and the 242 lb limit.',
            badge: 'Walking pad',
            url: '/walkingpad-z1-review/',
          },
          {
            title: 'WalkingPad C2 Review',
            description:
              'KingSmith\'s narrowest fold-in-half pad: confirmed size and 220 lb limit, the 3 HP vs 2.0 HP motor conflict, and dated prices.',
            badge: 'Walking pad',
            url: '/walkingpad-c2-review/',
          },
          {
            title: 'Streamdale Folding Treadmill',
            description:
              'Who Streamdale is, what its unbranded folding treadmills claim, and the return terms to read first.',
            badge: 'Marketplace',
            url: '/streamdale-folding-treadmill/',
          },
          {
            title: 'East Urban Home Treadmill',
            description:
              'Why the "compact foldable electric treadmill" listings describe furniture, and what to buy instead.',
            badge: 'Wayfair',
            url: '/east-urban-home-treadmill/',
          },
          {
            title: 'Horizon 7.0 AT Review',
            description:
              "Horizon's best-selling folder: confirmed specs, the missing motor rating, and how to judge a sale price.",
            badge: 'Horizon',
            url: '/horizon-7-0-at-treadmill/',
          },
          {
            title: 'Horizon 7.4 AT',
            description: '22-inch deck, 12 mph, 350 lb and five years on parts: the mid-range Horizon, against the 7.0 and 7.8 AT.',
            badge: 'Review',
            url: '/horizon-7-4-at-treadmill/',
          },
          {
            title: 'Goplus 2-in-1 Treadmill Review',
            description:
              'The SuperFit 2-in-1 behind the long listing title, its versions, and what the warranty really is.',
            badge: 'Walking pad',
            url: '/goplus-2-in-1-treadmill/',
          },
          {
            title: 'Redliro Under Desk Treadmill',
            description:
              'What Redliro listings claim, where they disagree, and the return terms to read first.',
            badge: 'Walking pad',
            url: '/redliro-under-desk-treadmill/',
          },
          {
            title: 'Horizon 7.8 AT Treadmill Review',
            description:
              'Horizon\'s 375 lb flagship: confirmed specs, the missing motor rating, and whether it beats the 7.4 AT.',
            badge: 'Horizon',
            url: '/horizon-7-8-at-treadmill/',
          },
          {
            title: 'WalkingPad A1 Pro Review',
            description:
              'KingSmith\'s fold-in-half pad, still sold at $499: the 230 vs 300 lb versions, a three-way motor conflict, and whether the Z1 is the better buy.',
            badge: 'Walking pad',
            url: '/walkingpad-a1-pro-review/',
          },
          {
            title: 'Horizon T202 Review',
            description:
              'The cheapest 60-inch Horizon: checked specs, the unrated motor, one-year parts cover, and T101 vs 7.0 AT.',
            badge: 'Budget',
            url: '/horizon-t202-treadmill/',
          },
        ],
      },
      {
        name: 'Commercial & alternatives',
        pages: [
          {
            title: 'Aviron Treadmills',
            description:
              'Justice, Podium and Summit: prices, what works without the membership, and the conditions on the 20-year warranty.',
            badge: 'Aviron',
            url: '/aviron-treadmill/',
          },
          {
            title: 'Life Fitness T3',
            description: 'Genuine commercial-grade AC motor durability for the home.',
            badge: 'Review',
            url: '/life-fitness-t3-treadmill/',
          },
          {
            title: 'Life Fitness F3 Folding Treadmill Review',
            description:
              'The gym brand’s folding treadmill: 350 lb rating, 10 mph, 12% incline, two consoles and a lifetime frame warranty.',
            badge: 'Life Fitness',
            url: '/life-fitness-f3-treadmill/',
          },
          {
            title: 'Life Fitness Platinum Club Series',
            description: 'The aspirational flagship — boutique-gym quality at home.',
            badge: 'Review',
            url: '/life-fitness-platinum-club-series-treadmill/',
          },
          {
            title: 'Matrix Fitness T7xe',
            description: 'A genuine commercial-grade machine for serious home users.',
            badge: 'Review',
            url: '/matrix-fitness-t7xe-treadmill/',
          },
          {
            title: 'Bowflex Max Trainer M7',
            description: 'A compact HIIT cardio alternative to a treadmill.',
            badge: 'Not a treadmill',
            url: '/bowflex-max-trainer-m7/',
          },
          {
            title: 'Bowflex Max Trainer M5',
            description: 'The entry-level Max Trainer, fewer resistance levels.',
            badge: 'Not a treadmill',
            url: '/bowflex-max-trainer-m5/',
          },
          {
            title: 'AssaultRunner Pro Review',
            description:
              'The best-known curved trainer: confirmed figures, the conflicting frame warranty, and who should buy it.',
            badge: 'Curved',
            url: '/assaultrunner-pro-treadmill/',
          },
          {
            title: 'SB Fitness CT550 Curved Treadmill',
            description:
              'A direct-sold budget curved trainer, its listing claims, the restocking fee and the sprinting caveat.',
            badge: 'Curved',
            url: '/sb-fitness-ct550-curved-treadmill/',
          },
          {
            title: 'Reebok FR20z Floatride Treadmill',
            description:
              "Reebok's cushioned folder: confirmed specs, why US stock is thin, and the alternatives.",
            badge: 'Reebok',
            url: '/reebok-fr20z-floatride-treadmill/',
          },
          {
            title: 'Life Fitness Run CX Review',
            description:
              'A gym-derived home treadmill with FlexDeck cushioning, checked against Life Fitness and dealers.',
            badge: 'Life Fitness',
            url: '/life-fitness-run-cx-treadmill/',
          },
          {
            title: 'Life Fitness Integrity Series Treadmill',
            description:
              'The commercial Integrity+ for home buyers: naming, delivery and installation, and the warranty conflict.',
            badge: 'Commercial',
            url: '/life-fitness-integrity-series-treadmill/',
          },
          {
            title: 'Matrix T5x Treadmill',
            description:
              'A commercial machine sold remanufactured in the US: confirmed figures, conflicts and the recalls to know.',
            badge: 'Commercial',
            url: '/matrix-t5x-treadmill/',
          },
          {
            title: 'iMovR Unsit Treadmill Desk',
            description:
              'The office treadmill and Lander desk set: what iMovR confirms and the figures it states three ways.',
            badge: 'Desk',
            url: '/imovr-unsit-treadmill-desk/',
          },
          {
            title: 'Pro 6 Arcadia Air Runner',
            description:
              'A curved trainer sold by Pro 6 and its dealers, on what the spec sheet claims.',
            badge: 'Curved',
            url: '/pro-6-arcadia-air-runner/',
          },
          {
            title: 'TKO AirRaid Runner Treadmill',
            description:
              'The 8CTM, now sold as the AirRaid Force, and how it differs from the newer AirRaid Runner.',
            badge: 'Curved',
            url: '/tko-airraid-runner-treadmill/',
          },
          {
            title: 'NOHrD Sprintbok',
            description:
              'The German-made wooden slat treadmill: confirmed figures, prices by finish and the warranty by market.',
            badge: 'Curved',
            url: '/nohrd-sprintbok/',
          },
          {
            title: 'SB Fitness CT700 Curved Treadmill',
            description:
              "The CT550's steel-bearing sibling, and the three weight limits in the seller's own documents.",
            badge: 'Curved',
            url: '/sb-fitness-ct700-curved-treadmill/',
          },
          {
            title: 'LifeSpan TX6-GlowUp Review',
            description:
              'The 20-inch, 400 lb desk treadmill checked against LifeSpan and independent sources, with its weight, step-up and motor conflicts.',
            badge: 'Desk',
            url: '/lifespan-tx6-under-desk-treadmill/',
          },
          {
            title: 'Life Fitness Club Series+',
            description:
              'The current club-grade home model: SE4 vs SL consoles, the 15-amp outlet, and how it differs from the Platinum Club Series.',
            badge: 'Life Fitness',
            url: '/life-fitness-club-series-plus-treadmill/',
          },
          {
            title: 'Bells of Steel Blitz Treadmill',
            description:
              'Steep-curve manual treadmill with six magnetic resistance levels and a 400 lb rating.',
            badge: 'Review',
            url: '/bells-of-steel-blitz-treadmill/',
          },
          {
            title: 'Wahoo KICKR RUN',
            description:
              '$6,999.99 smart treadmill: RunFree, -3 to 15% grade, Zwift incline control, 250 lb limit.',
            badge: 'Review',
            url: '/wahoo-kickr-run-treadmill/',
          },
          {
            title: 'Landice L7 Treadmill Review',
            description:
              'Every L7 configuration priced, how it differs from the L8, and what the L7 RTM rehab version adds.',
            badge: 'Light commercial',
            url: '/landice-l7-treadmill/',
          },
          {
            title: 'Life Fitness 95T / 95Ti',
            description:
              'The discontinued Elevation Series 95T and older 95Ti bought remanufactured: consoles, prices and the 20-amp circuit.',
            badge: 'Used only',
            url: '/life-fitness-95t-treadmill/',
          },
        ],
      },
    ],
  },
  {
    slug: 'compare',
    name: 'Comparisons',
    icon: '⚖️',
    tagline: 'Head-to-head, where the decision is genuinely close.',
    title: 'Treadmill Comparisons Head-to-Head (2026)',
    metaDescription:
      'Direct treadmill comparisons — walking pad versus treadmill, treadmill versus elliptical — decided on deck, noise, footprint and ten-year cost rather than spec sheets.',
    heading: 'Head-to-head',
    highlight: 'comparisons',
    standfirst:
      'A comparison earns its place when the answer is genuinely close. If one option wins outright, that belongs in a review instead.',
    intro: [
      'These pages exist for the decisions where both options are defensible and the right answer depends on your room, your joints or your budget rather than on which machine is better built.',
      'Each comparison is decided on the same axes: what the hardware physically allows, what it costs to run over ten years rather than to buy once, how much space it needs in use and in storage, and how much noise it puts into the room below. Spec sheets are used only where a number is verifiable.',
      'Where a comparison has a clear winner for most people, the page says so in the first paragraph rather than withholding it. This section is growing — direct model-versus-model comparisons are the next additions.',
    ],
    groups: [
      {
        name: 'Format decisions',
        pages: [
          {
            title: 'Cardirun vs Wellfit Walking Pad (2027): 7 Pads, Prices, Warranty',
            description:
              'Cardirun vs Wellfit: the 10% pads cost $139.98 and $142.99, the 12% auto pads $299.98 and $299.99 on Amazon (2 Jan 2027). Warranty terms are the real gap.',
            badge: 'Comparison',
            url: '/cardirun-vs-wellfit-walking-pad/',
          },
          {
            title: 'Yesoul T5 Plus vs T5 Max (2027): Same Treadmill, $200 Screen',
            description:
              'Yesoul T5 Plus vs T5 Max: the same 30% incline, 20 x 60 in. deck and motor. The Max adds a touchscreen, built-in apps and a camera for $200 more.',
            badge: 'Comparison',
            url: '/yesoul-t5-plus-vs-t5-max/',
          },
          {
            title: 'Stryd vs Garmin Foot Pod (2027): HRM 600, RD Pod and COROS POD 2',
            description:
              'Stryd vs Garmin foot pod: Garmin\'s pod is gone, so it is Stryd 5.0 ($199 to $299) vs the HRM 600 ($130, Amazon). Only Stryd adds power and fits 7 watch brands.',
            badge: 'Comparison',
            url: '/stryd-vs-garmin-foot-pod/',
          },
          {
            title: 'iFIT Train vs Pro (2027): $144 or $396 a Year and Which You Need',
            description:
              'iFIT Train is $144 a year for phone-and-tablet use on screenless machines; iFIT Pro is $396 a year for touchscreens and covers the household.',
            badge: 'Comparison',
            url: '/ifit-train-vs-pro/',
          },
          {
            title: 'Landice L7 vs L8 (2026): Deck, 500 lb Rating and the $900 Gap',
            description:
              'Landice L7 vs L8: the same 4 HP motor, 12 mph and 15% incline. The L8 adds a 22 x 63 in. deck and a 500 lb rating for $900 to $1,000 more (21 Dec 2026).',
            badge: 'Comparison',
            url: '/landice-l7-vs-l8/',
          },
          {
            title: 'NordicTrack Commercial 2450 vs T Series 16 (2026): $1,000 Apart',
            description:
              'NordicTrack Commercial 2450 vs T Series 16: the 2450 adds 14 mph, -3% decline, a 24 in. screen and lifetime motor cover for $1,000 more on Amazon.',
            badge: 'Comparison',
            url: '/nordictrack-t-series-16-vs-commercial-2450/',
          },
          {
            title: 'LifeSmart TM6500 vs Yesoul T5 Treadmill Comparison (2026)',
            description:
              'The LifeSmart TM6500 reaches 14 mph with a -3% decline; the Yesoul T5 Plus reaches 30% incline and 350 lb for $1,399.99 at Yesoul. Neither is on Amazon.',
            badge: 'Comparison',
            url: '/lifesmart-tm6500-vs-yesoul-t5-plus/',
          },
          {
            title: 'Walking Pad vs. Treadmill',
            description:
              'The two formats compared on deck, incline, noise, storage and true cost per year.',
            badge: 'Format',
            url: '/walking-pad-vs-treadmill/',
          },
          {
            title: 'LifeSmart TM5000 vs TM6500 (2026): 16 vs 22-Inch Screen Compared',
            description:
              'LifeSmart TM5000 vs TM6500: same 4.0 HP, 14 mph and 20 x 60 in. belt. The TM6500 adds a 22 in. screen and 325 lb; the TM5000 is $1,699 on Amazon.',
            badge: 'Comparison',
            url: '/lifesmart-tm5000-vs-tm6500/',
          },
          {
            title: 'Mini Trampoline vs Rebounder: Same Thing? 6 Real Differences',
            description:
              'A mini trampoline and a rebounder are usually the same adult fitness product. The real split is kids’ 36-inch trampolines (to 132 lb) vs 39-48 in. rebounders.',
            badge: 'Comparison',
            url: '/mini-trampoline-vs-rebounder/',
          },
          {
            title: 'Resistance Band Bar vs Curl Bar: Cost, Max Load, Which to Buy',
            description:
              'A band bar kit costs $55 to $230 and packs into a bag; an EZ curl bar with 35 to 75 lb of plates costs about $99 to $141 and loads in exact 5 lb steps.',
            badge: 'Comparison',
            url: '/resistance-band-bar-vs-curl-bar/',
          },
          {
            title: 'Spring vs Bungee Rebounders: Bounce, Noise, Parts and Price',
            description:
              'Spring vs bungee rebounders: bungees sink deeper and run quieter but cords wear out (bellicon: 1.5-2 years); springs are firmer and cheaper, from $53.',
            badge: 'Comparison',
            url: '/spring-vs-bungee-rebounders/',
          },
          {
            title: 'Sole F63 vs F65 (2026): Motor, Deck and the $200 Price Gap',
            description:
              'Sole F63 vs F65: same 20 x 60 in. deck, 12 mph and 15% incline; the F65 adds a 3.25 HP motor and 350 lb rating for $200 more (Sole, 7 Dec 2026).',
            badge: 'Comparison',
            url: '/sole-f63-vs-f65/',
          },
          {
            title: 'ProForm Carbon Pro 9000 vs Carbon TLS (2026): Run or Walk?',
            description:
              'ProForm Carbon Pro 9000 vs Carbon TLS: $1,599 vs $754.97 on Amazon (7 Dec 2026). The 9000 adds a 20 x 60 in. belt, 12 mph, 350 lb and a 16 in. screen.',
            badge: 'Comparison',
            url: '/proform-carbon-pro-9000-vs-carbon-tls/',
          },
          {
            title: 'NordicTrack 10 vs 16 Treadmill (2026): T10 vs T16, $300 Apart',
            description:
              'NordicTrack T10 vs T16: the T16 adds a 16-inch screen and a 3.6 CHP motor (vs 3.0). Amazon had them at $999 and $1,299 on 7 Dec 2026; all else matches.',
            badge: 'Comparison',
            url: '/nordictrack-t10-vs-t16/',
          },
          {
            title: 'Walking Pad vs Treadmill for Seniors',
            description:
              'Rails, step height, starting speed and space compared for older walkers, with real machines and prices.',
            badge: 'Seniors',
            url: '/walking-pad-vs-treadmill-for-seniors/',
          },
          {
            title: 'Treadmill vs. Elliptical',
            description:
              'Joints, calorie burn, bone density, footprint, noise and ten-year cost — compared honestly.',
            badge: 'Machine type',
            url: '/treadmill-vs-elliptical/',
          },
          {
            title: 'Elliptical vs Treadmill Calories',
            description: '2024 Compendium MET maths for three body weights, and why both consoles run high.',
            badge: 'Calories',
            url: '/elliptical-vs-treadmill-calories/',
          },
          {
            title: 'Manual vs. Motorized Treadmill',
            description:
              'Flat manual, curved self-powered or motorized: which is worth buying, and who each one suits.',
            badge: 'Machine type',
            url: '/manual-vs-motorized-treadmill/',
          },
          {
            title: 'Treadmill vs. Running Outside',
            description:
              'Why the same pace is a little easier indoors, what the 1% incline rule means, and how to blend both.',
            badge: 'Indoor vs. road',
            url: '/treadmill-vs-running-outside/',
          },
          {
            title: 'StairMaster vs. Treadmill',
            description:
              'Muscles, calories, knees and home fit compared, with a verdict and the incline-treadmill middle ground.',
            badge: 'Machine type',
            url: '/stairmaster-vs-treadmill/',
          },
          {
            title: 'Incline Trainer vs. Treadmill',
            description:
              'What a 40% incline is worth, what it costs in money, weight and ceiling height, and who needs one.',
            badge: 'Machine type',
            url: '/incline-trainer-vs-treadmill/',
          },
          {
            title: 'Folding vs. Non-Folding Treadmill',
            description:
              'What a fold costs in stability, deck length, motor and capacity, and how much space it really saves.',
            badge: 'Format',
            url: '/folding-vs-non-folding-treadmill/',
          },
          {
            title: 'Curved Treadmills Explained',
            description:
              'How a curved manual treadmill works, which benefits are real, the drawbacks, and who should and should not buy one.',
            badge: 'Curved',
            url: '/curved-treadmill-guide/',
          },
          {
            title: 'Walking Pad vs. Folding Treadmill',
            description:
              'Footprint, storage, deck, speed, incline and rail compared, with 2-in-1 pads as the middle ground.',
            badge: 'Format',
            url: '/walking-pad-vs-folding-treadmill/',
          },
        ],
      },
      {
        name: 'Brands',
        pages: [
          {
            title: 'NordicTrack vs. ProForm',
            description:
              'Same owner, same iFIT software: where the two brands differ, where they overlap, and how to compare models.',
            badge: 'Brands',
            url: '/nordictrack-vs-proform/',
          },
          {
            title: 'NordicTrack Commercial 1250 vs. 1750',
            description:
              'The confirmed differences are the screen, the motor warranty and the price. What is the same, and what sources disagree on.',
            badge: 'NordicTrack',
            url: '/nordictrack-commercial-1250-vs-1750/',
          },
          {
            title: 'NordicTrack T Series vs. Commercial',
            description:
              'The two lines compared on what NordicTrack confirms, and who each one suits.',
            badge: 'NordicTrack',
            url: '/nordictrack-t-series-vs-commercial/',
          },
          {
            title: 'NordicTrack Commercial LE vs 1250 (2026): Which Is Quieter?',
            description:
              'Neither is proven quieter: no dB figure is published and both share a 22 x 60 in. deck. The LE is $500 less on Amazon; the 1250 adds a 10 in. touchscreen.',
            badge: 'Comparison',
            url: '/nordictrack-commercial-le-vs-1250/',
          },
          {
            title: 'Sole vs. NordicTrack',
            description:
              'Hardware-first and subscription-free against the iFIT ecosystem, with the warranty structures side by side.',
            badge: 'Sole vs. NordicTrack',
            url: '/sole-vs-nordictrack/',
          },
        ],
      },
      {
        name: 'Apps & subscriptions',
        pages: [
          {
            title: 'iFIT vs. Peloton',
            description:
              'The two connected-fitness ecosystems compared for treadmill buyers: hardware lock-in, training feel, life without the subscription.',
            badge: 'Subscriptions',
            url: '/ifit-vs-peloton/',
          },
          {
            title: 'Can You Use NordicTrack Without iFIT?',
            description:
              'What still works without a membership, what does not, and what that means for resale.',
            badge: 'iFIT',
            url: '/can-you-use-nordictrack-without-ifit/',
          },
          {
            title: 'Does NordicTrack Require a Subscription? No: What You Pay, When',
            description:
              'No. Every NordicTrack runs in manual mode with no plan. iFIT Pro is $396 a year and Train $144 on Amazon (30 Dec 2026); bundles include 1 month.',
            badge: 'Comparison',
            url: '/does-nordictrack-require-a-subscription/',
          },
          {
            title: 'NordicTrack Treadmills Without iFIT: 9 Models, What Each Loses',
            description:
              'No current NordicTrack treadmill ships without iFIT, but all 9 on Amazon run with no paid plan. The 4 LCD models lose least; the 5 touchscreens lose most.',
            badge: 'Comparison',
            url: '/nordictrack-treadmills-without-ifit/',
          },
          {
            title: 'Can You Watch Netflix on a NordicTrack?',
            description:
              'Which streaming apps iFIT puts on the screen, the plan they need, and why the privileged-mode hack is a bad idea.',
            badge: 'iFIT',
            url: '/can-you-watch-netflix-on-nordictrack/',
          },
        ],
      },
      {
        name: 'Other cardio machines',
        pages: [
          {
            title: 'Treadmill vs. Exercise Bike',
            description:
              'Calories at the same effort, knee comfort, bone loading, space, noise and cost compared honestly.',
            badge: 'Machine type',
            url: '/treadmill-vs-exercise-bike/',
          },
          {
            title: 'Treadmill vs. Rowing Machine',
            description:
              'Whole body vs. lower body, impact, learning the stroke, back strain, space and noise compared.',
            badge: 'Machine type',
            url: '/treadmill-vs-rowing-machine/',
          },
          {
            title: 'Choosing Home Cardio Equipment',
            description:
              'Treadmill, walking pad, bike, elliptical, rower or stair climber: choose by goal, joints, space and noise.',
            badge: 'Decision guide',
            url: '/home-cardio-equipment-guide/',
          },
        ],
      },
      {
        name: 'Cost',
        pages: [
          {
            title: 'Home Treadmill vs. Gym Membership',
            description:
              'Break-even maths with example figures, hidden costs on both sides, resale value and a clear verdict.',
            badge: 'Break-even',
            url: '/home-treadmill-vs-gym-membership/',
          },
        ],
      },
    ],
  },
  {
    slug: 'guides',
    name: 'Buying Guides',
    icon: '📘',
    tagline: 'The specifications that matter, explained before you shop.',
    title: 'Treadmill Buying Guides & Spec Explainers (2026)',
    metaDescription:
      'Treadmill buying guides and spec explainers — horsepower, belt size, footprint, incline grades and running costs, so you can read a spec sheet properly.',
    heading: 'Buying guides and',
    highlight: 'spec explainers',
    standfirst:
      'Treadmill spec sheets are written to be skimmed favourably. These guides explain what each number means and which ones you can safely ignore.',
    intro: [
      'Almost every confusing treadmill specification is confusing on purpose. Peak horsepower is a larger number than continuous-duty horsepower and describes a condition the motor cannot sustain. Incline is quoted as a percentage because 15% sounds steeper than its true 8.5 degrees. Deck length is quoted in inches of belt, not inches of usable stride.',
      'The explainers here take one specification at a time and answer three questions about it: what the number actually measures, what value you need given your height, weight and pace, and what goes wrong if you buy under it. Where a figure can be checked at home with a tape measure, the guide says how.',
      'The broader buying guides sit above the explainers and put them in order — what to settle first, what to compare second, and what to leave until you are choosing between two specific machines.',
    ],
    groups: [
      {
        name: 'Start here',
        pages: [
          {
            title: 'Does WalkingPad Have an Incline Option? Yes, but Only 3 Models',
            description:
              'Only 3 WalkingPads incline: the G5i (18% powered, $1,699), the Massage Step (5% manual, $229) and the W1 Plus. None on Amazon on 2 Jan 2027.',
            badge: 'Guide',
            url: '/does-walkingpad-have-incline/',
          },
          {
            title: 'NordicTrack Commercial 1750 Without iFIT: What the Screen Shows',
            description:
              'Yes. The Commercial 1750 runs in manual mode with no iFIT plan: 0-12 mph, -3% to 12% incline and live stats on its 16-inch screen. Streaming needs $39/mo Pro.',
            badge: 'Guide',
            url: '/can-you-use-nordictrack-commercial-1750-without-ifit/',
          },
          {
            title: 'Walking Pad Dimensions: Typical Sizes of 20 Pads, Flat and Folded',
            description:
              'Most walking pads are 42 to 57 in. long, 19 to 25 in. wide and 4 to 6 in. tall; the median of 14 listed pads is 47.7 x 21.4 in. Folded sizes and weights too.',
            badge: 'Guide',
            url: '/walking-pad-dimensions/',
          },
          {
            title: 'Do Walking Pads Need Electricity? Yes, and 5 Non-Electric Options',
            description:
              'Yes. Every motorized walking pad runs from a wall outlet; Sunny asks for 3.65 amps on a grounded 120 V circuit. 5 non-electric options run from $119.99.',
            badge: 'Guide',
            url: '/do-walking-pads-need-electricity/',
          },
          {
            title: 'Apple Fitness+ on a Treadmill: How to Use It on Any Machine',
            description:
              'Apple Fitness+ works on any treadmill: play a Treadmill Run on iPhone, iPad, Apple TV or an AirPlay TV for $9.99 a month. An Apple Watch is optional.',
            badge: 'Guide',
            url: '/apple-fitness-plus-on-a-treadmill/',
          },
          {
            title: 'Can You Use NordicTrack T Series Without iFIT? Model by Model',
            description:
              'Yes. All 6 T Series models on Amazon run in manual mode with no iFIT plan, and the T Series 5 boots straight into it. Touchscreen setup asks for a free account.',
            badge: 'Guide',
            url: '/can-you-use-nordictrack-t-series-without-ifit/',
          },
          {
            title: 'Can a NordicTrack Rowing Machine Be Used Without a Subscription?',
            description:
              'Yes. All 5 NordicTrack rower manuals we read have a manual mode needing no membership: you row and set the resistance. iFIT Pro ($39/mo) adds classes.',
            badge: 'Guide',
            url: '/can-you-use-nordictrack-rower-without-ifit/',
          },
          {
            title: 'Can You Use an Echelon Treadmill Without a Membership?',
            description:
              'Yes. Every current Echelon Stride runs in Manual Mode with no membership. Premier costs $39.99 a month or $399.99 a year and adds classes and 5-year cover.',
            badge: 'Guide',
            url: '/can-you-use-echelon-treadmill-without-membership/',
          },
          {
            title: 'Can You Use NordicTrack 2950 Without iFIT? What Still Works',
            description:
              'Yes. The Commercial 2950 runs in manual mode with no iFIT plan, and older 2950 consoles keep 32+ onboard workouts. Streaming and trainer classes need Pro.',
            badge: 'Guide',
            url: '/can-you-use-nordictrack-2950-without-ifit/',
          },
          {
            title: 'LIVESTRONG Treadmill Dimensions: LS10.0T 72 x 35 in., All Models',
            description:
              'LIVESTRONG treadmill dimensions: the LS10.0T is about 72 x 35 x 63 in. in use and 43 in. deep folded. Johnson manuals for the other models print no size.',
            badge: 'Guide',
            url: '/livestrong-treadmill-dimensions/',
          },
          {
            title: 'Can You Use NordicTrack 2450 Without iFIT? What the Screen Shows',
            description:
              'Yes. The Commercial 2450 runs in manual mode with no iFIT plan: 0-14 mph, -3% to 12% incline and live stats on screen. Streaming needs $39/mo Pro.',
            badge: 'Guide',
            url: '/can-you-use-nordictrack-2450-without-ifit/',
          },
          {
            title: 'The Complete Treadmill Buying Guide',
            description:
              'Motor power, deck size, folding vs. fixed and budget tiers — everything to check before comparing models.',
            badge: 'Pillar guide',
            url: '/treadmill-buying-guide-2026/',
          },
          {
            title: 'GymProLuxe Exercises: 32 Moves by Body Part, Leg Press, Height',
            description:
              'GymProLuxe lists 32 exercises across 7 body parts. Leg press is not one, but a lying band version works, and the seller says any height can use the kit.',
            badge: 'Guide',
            url: '/gymproluxe-exercises/',
          },
          {
            title: 'Types of Home Exercise Equipment: 15 Kinds, Costs and Space',
            description:
              'The 15 main types of home exercise equipment, from $10 resistance bands to $990 rowers: what each trains, the floor space it needs and what to check in reviews.',
            badge: 'Guide',
            url: '/types-of-home-exercise-equipment/',
          },
          {
            title: 'Best Time to Buy Exercise Equipment: Month and Sale Calendar',
            description:
              'Black Friday beat mid-December on all 6 walking pads we priced, but a $990 Concept2 rower held its price. When to buy bikes, rowers, weights and home gyms.',
            badge: 'Guide',
            url: '/best-time-to-buy-exercise-equipment/',
          },
          {
            title: 'How Long Can a Treadmill Run Continuously? 30 Min to 4 Hours',
            description:
              'Stated limits run from 30 minutes to 4 hours per session; 2 hours then a 10-30 minute rest is the most common. Some desk models list 6-9 hours a day.',
            badge: 'Guide',
            url: '/how-long-can-a-treadmill-run-continuously/',
          },
          {
            title: 'Can You Use a NordicTrack Bike Without iFIT? Bikes and Rowers',
            description:
              'Yes. NordicTrack bikes and rowers have a Manual Start mode that needs no membership; resistance and incline still work. iFIT Pro ($39/mo) adds classes.',
            badge: 'Guide',
            url: '/can-you-use-a-nordictrack-bike-without-ifit/',
          },
          {
            title: 'What Is a Walking Machine? 6 Types, Prices and Who Each Suits',
            description:
              'A walking machine is usually a walking treadmill or walking pad (about $76-$800 on Amazon); the name also covers manual treadmills, ellipticals and air walkers.',
            badge: 'Guide',
            url: '/what-is-a-walking-machine/',
          },
          {
            title: 'Bosch Treadmill Motor: 3 Brands That Use It, How Long It Lasts',
            description:
              'A Bosch treadmill motor is named on 8 Amazon listings from 3 brands (Cybergoing, WELLFIT, CARDIRUN) from $152.99. None gives horsepower or a lifespan.',
            badge: 'Guide',
            url: '/bosch-treadmill-motor/',
          },
          {
            title: 'Do Walking Pads Have Decline? Yes, but Only 3 Go to -4%',
            description:
              'Most walking pads have no decline. On 7 Dec 2026 we found 3 detailed Amazon listings that go to -4%, set by hand. What -4% does, who it suits and what to check.',
            badge: 'Guide',
            url: '/do-walking-pads-have-decline/',
          },
          {
            title: 'What Speed to Walk on a Walking Pad: 1-2 mph Desk, 3 mph Workout',
            description:
              'Walk 1 to 2 mph on a walking pad while you type, and 2.5 to 3.5 mph for a workout. Most pads stop at 4 mph. How to find your speed and build it up.',
            badge: 'Guide',
            url: '/what-speed-to-walk-on-a-walking-pad/',
          },
          {
            title: 'Walking Pad on Hardwood Floor: Is It Safe? 5 Rules to Follow',
            description:
              'Yes, a walking pad is fine on hardwood if it sits on a firm 4 to 6 mm non-staining mat. The 5 rules that prevent dents, scratches and rubber stains.',
            badge: 'Guide',
            url: '/walking-pad-on-hardwood-floor/',
          },
          {
            title: 'How to Clean a Walking Pad: Belt, Deck and Under the Belt',
            description:
              'Unplug it, wipe the belt top with a barely damp microfiber cloth, lift the belt edge to wipe the deck, vacuum the vents. 1 minute daily, 15 minutes monthly.',
            badge: 'Guide',
            url: '/how-to-clean-a-walking-pad/',
          },
          {
            title: 'Should I Buy a Treadmill?',
            description: 'Who a home treadmill pays off for, who regrets one, cost per use and a self-test.',
            badge: 'Decision',
            url: '/should-i-buy-a-treadmill/',
          },
          {
            title: 'What Treadmill Should I Buy?',
            description: 'A decision table: from how you’ll use it to the type, minimum specs and roundup.',
            badge: 'Decision',
            url: '/what-treadmill-should-i-buy/',
          },
          {
            title: 'Treadmill Reviews 2026',
            description:
              'How we test and score every treadmill, plus this year’s category winners.',
            badge: 'Methodology',
            url: '/treadmill-reviews-2026/',
          },
          {
            title: 'Treadmill Buying Mistakes',
            description:
              'Fifteen pre-order mistakes, from peak horsepower and short decks to ceiling height and subscription lock-in.',
            badge: 'Checklist',
            url: '/treadmill-buying-mistakes/',
          },
          {
            title: 'How to Turn On a Treadmill',
            description:
              'The power switch, the safety key, the console boot and quick start — and what to check when nothing happens.',
            badge: 'First use',
            url: '/how-to-turn-on-a-treadmill/',
          },
          {
            title: 'How to Start a Horizon Treadmill',
            description: 'Horizon’s start sequence from its manuals: switch, safety key, Start, and what to check.',
            badge: 'First use',
            url: '/how-to-start-a-horizon-treadmill/',
          },
          {
            title: 'How to Read Treadmill Reviews',
            description:
              'Merged listings, incentivised reviews and what the one-star reviews actually tell you about failure.',
            badge: 'Reviews',
            url: '/how-to-read-treadmill-reviews/',
          },
          {
            title: 'Types of Treadmills',
            description:
              'Every kind of treadmill explained, from walking pads to incline trainers, with who each one suits.',
            badge: 'Explainer',
            url: '/types-of-treadmills/',
          },
        ],
      },
      {
        name: 'Motor, deck & incline',
        pages: [
          {
            title: 'What Horsepower Do I Need?',
            description: 'CHP versus peak HP, and the figure your weight and pace actually need.',
            badge: 'Spec',
            url: '/treadmill-horsepower-guide/',
          },
          {
            title: 'Is a 1.0 HP Motor Enough for a Treadmill? Walking vs Running',
            description:
              'A 1.0 HP motor is enough for walking at up to about 4 mph inside its weight limit (220 to 265 lb on the listings we read), not for jogging or running.',
            badge: 'Guide',
            url: '/is-1-hp-enough-for-a-treadmill/',
          },
          {
            title: 'Treadmill Motor Size for Heavy People: CHP for 250 to 400 lb',
            description:
              'At 300 lb, buy 2.5 to 3.0 CHP to walk and 3.25 to 3.5 CHP to jog: add 0.25 CHP per 50 lb over 200 lb, and halve any peak HP figure first.',
            badge: 'Guide',
            url: '/treadmill-motor-size-for-heavy-people/',
          },
          {
            title: 'Treadmill Belt Size Guide',
            description: 'Deck length and width by stride — and why height is only a proxy.',
            badge: 'Spec',
            url: '/treadmill-belt-size-guide/',
          },
          {
            title: 'Treadmill Belt Length for Height: Chart From 5\'0" to 6\'6"',
            description:
              'Treadmill belt length for height: walkers to 5\'10" need 50-55 in., joggers 55 in., runners 5\'10"-6\'2" 60 x 20 in., and over 6\'2" 60-62 x 22 in.',
            badge: 'Guide',
            url: '/treadmill-belt-length-for-height/',
          },
          {
            title: 'Commercial Treadmill Belt Size: 22 x 60 in. Standard, by Brand',
            description:
              'Most commercial treadmills use a 22 x 60 in. (56 x 152 cm) belt. Specs for 9 gym brands, how home belts compare, and how to size a replacement.',
            badge: 'Guide',
            url: '/commercial-treadmill-belt-size/',
          },
          {
            title: 'Average Treadmill Belt Size: 20 x 55 in Median of 64 Models',
            description:
              'The median treadmill belt across 64 current models is 20 x 55 inches (51 x 140 cm). Walking pads median 16 x 40 in; commercial machines 22 x 60 in.',
            badge: 'Guide',
            url: '/average-treadmill-belt-size/',
          },
          {
            title: 'Treadmill Weight Capacity Guide',
            description:
              'What a weight limit really means, why running multiplies the load, and how much capacity to buy.',
            badge: 'Sizing',
            url: '/treadmill-weight-capacity-guide/',
          },
          {
            title: 'Treadmill Weight Limit by Brand: 17 Brands, From 220 to 500 lb',
            description:
              'Treadmill weight limits by brand: most walking pads 220-265 lb, Sole, Horizon and Bowflex 300-375 lb, commercial Life Fitness and True 400-500 lb.',
            badge: 'Guide',
            url: '/treadmill-weight-limit-by-brand/',
          },
          {
            title: 'How Fast Do Treadmills Go?',
            description:
              'Typical top and minimum speeds by type, the speeds people actually use, and why max speed rarely matters.',
            badge: 'Speed',
            url: '/how-fast-do-treadmills-go/',
          },
          {
            title: 'Incline: Percentage vs. Degrees',
            description: '15 per cent is only 8.5 degrees. The conversion chart and what each grade demands.',
            badge: 'Spec',
            url: '/treadmill-incline-percent-vs-degrees/',
          },
          {
            title: 'Gym Treadmill Incline Settings: What 6% Means, Brand by Brand',
            description:
              'On a gym treadmill, 6 incline means a 6% grade: 6 feet of rise per 100 feet, about 3.4 degrees. Ranges for Technogym, Life Fitness, Precor, Matrix and more.',
            badge: 'Guide',
            url: '/gym-treadmill-incline-settings/',
          },
          {
            title: 'What Is 3% Incline on a Treadmill? 1.72 Degrees, Look and Effort',
            description:
              'A 3% treadmill incline is 1.72 degrees: 3 feet of rise per 100 feet, about 158 feet per mile walked. What it looks like, how hard it is, and 1% to 5% compared.',
            badge: 'Guide',
            url: '/what-is-3-incline-on-a-treadmill/',
          },
          {
            title: 'What Is 40% Incline on a Treadmill? 21.8 Degrees and Machines',
            description:
              'A 40% treadmill incline is 21.8 degrees, not 40: 40 feet of rise per 100 feet, about 1,961 feet per mile walked. Which treadmills reach it and how hard it is.',
            badge: 'Guide',
            url: '/what-is-40-incline-on-a-treadmill/',
          },
          {
            title: 'Treadmill Cushioning Explained',
            description:
              'How deck suspension works, why "% less impact" claims can’t be checked, and how to judge it yourself.',
            badge: 'Spec',
            url: '/treadmill-cushioning-explained/',
          },
          {
            title: 'AC vs. DC Treadmill Motor',
            description:
              'Why home treadmills run on DC, when AC is worth it, brushless motors, and the motor specs that matter.',
            badge: 'Spec',
            url: '/ac-vs-dc-treadmill-motor/',
          },
          {
            title: 'Are Treadmill Motors 12 V? Treadmill Motor Voltage Explained',
            description:
              'No. Home treadmill drive motors are rated 90, 130 or 180 volts DC, not 12 V. The 12 V figure comes from slow belt speeds and low-voltage console circuits.',
            badge: 'Guide',
            url: '/treadmill-motor-voltage/',
          },
        ],
      },
      {
        name: 'Space & running costs',
        pages: [
          {
            title: 'Dimensions & Space Requirements',
            description:
              'Footprint, six feet of clearance behind, ceiling height and the delivery route.',
            badge: 'Space',
            url: '/treadmill-dimensions-space-requirements/',
          },
          {
            title: 'Can You Put a Treadmill Upstairs? Floor Load, Noise and Stairs',
            description:
              'Yes, on a sound floor. A 187-330 lb treadmill plus a 200 lb user loads about 22-27 lb per sq ft, below the 30-40 psf homes are designed for. Noise is the catch.',
            badge: 'Guide',
            url: '/can-you-put-a-treadmill-upstairs/',
          },
          {
            title: 'Can You Have a Treadmill in an Apartment? 6 Things to Check First',
            description:
              'Yes, in most apartments: a treadmill and user load the floor at about 25 psf, under the 40 psf design load. Check the lease, the unit below and the outlet.',
            badge: 'Guide',
            url: '/can-you-have-a-treadmill-in-an-apartment/',
          },
          {
            title: 'How to Make a Treadmill Quieter: 8 Fixes for Neighbors Below',
            description:
              'Make a treadmill quieter with 8 fixes: level it, tighten bolts, tension and lube the belt, add a rubber mat ($25 to $63) and pads, and soften your stride.',
            badge: 'Guide',
            url: '/how-to-make-a-treadmill-quieter/',
          },
          {
            title: 'How Much Does a Treadmill Weigh?',
            description:
              'Typical weights by type, boxed vs. assembled, floor load, and how weight differs from capacity.',
            badge: 'Weight',
            url: '/how-much-does-a-treadmill-weigh/',
          },
          {
            title: 'How Much Electricity Does a Treadmill Use?',
            description: 'Real draw figures, the monthly cost, and the circuit advice that actually matters.',
            badge: 'Running cost',
            url: '/treadmill-electricity-usage/',
          },
          {
            title: 'Can You Put a Treadmill on Carpet?',
            description:
              'Yes, with conditions — fibres in the motor, blocked airflow, and a base that steers the belt.',
            badge: 'Placement',
            url: '/treadmill-on-carpet/',
          },
          {
            title: 'Do You Need a Treadmill Mat?',
            description:
              'When a mat is essential, what it can and can’t do for noise, and how to choose thickness and size.',
            badge: 'Setup',
            url: '/do-you-need-a-treadmill-mat/',
          },
          {
            title: 'Do You Need a Surge Protector?',
            description:
              'Surge protectors, power strips and extension cords: what manuals say, what to buy, what to avoid.',
            badge: 'Electrical',
            url: '/treadmill-surge-protector/',
          },
          {
            title: 'Treadmill Extension Cords and Outlets',
            description:
              'Why manufacturers say no, when a heavy short cord is the lesser evil, dedicated circuits and GFCI trips.',
            badge: 'Electrical',
            url: '/treadmill-extension-cord/',
          },
          {
            title: 'Walking Pad Extension Cord: Can You Use One? 5 Makers\' Rules',
            description:
              'Plug a walking pad straight into a grounded wall outlet. Of 5 makers checked, Sunny says plug directly into the socket and Ascend says avoid extension cords.',
            badge: 'Guide',
            url: '/walking-pad-extension-cord/',
          },
          {
            title: 'Where to Put a Treadmill',
            description:
              'Bedroom, upstairs, basement, garage or living room: clearance, ceiling height, noise, power and humidity, room by room.',
            badge: 'Placement',
            url: '/where-to-put-a-treadmill/',
          },
        ],
      },
      {
        name: 'Background & tech',
        pages: [
          {
            title: 'History of the Treadmill',
            description:
              'From Roman treadwheels and the 1818 prison treadmill to the medical machine and the first home treadmill.',
            badge: 'History',
            url: '/history-of-the-treadmill/',
          },
          {
            title: 'Connect an Apple Watch to a Treadmill',
            description:
              'GymKit pairing, Indoor Run workouts without it, why distances disagree, and logging runs on Strava.',
            badge: 'How-to',
            url: '/how-to-connect-apple-watch-to-treadmill/',
          },
          {
            title: 'What Is Apple GymKit? How the Treadmill Tap Works and What Syncs',
            description:
              'Apple GymKit pairs an Apple Watch, or an iPhone on iOS 27, with a treadmill in one tap, so up to 6 metrics such as speed, distance and incline sync to it.',
            badge: 'Guide',
            url: '/what-is-apple-gymkit/',
          },
          {
            title: 'Apple Watch on a Planet Fitness Treadmill',
            description:
              'Which club consoles support GymKit, the 4-step tap, the PF app and Apple Health, and fixing a tap that won\'t connect.',
            badge: 'How-to',
            url: '/how-to-connect-apple-watch-to-planet-fitness-treadmill/',
          },
          {
            title: 'Smart Treadmill vs. Regular',
            description:
              'Touchscreens, auto-adjust, subscriptions and Bluetooth apps: what a smart treadmill adds and costs.',
            badge: 'Smart',
            url: '/smart-treadmill-vs-regular/',
          },
          {
            title: 'Using Zwift With a Treadmill',
            description:
              'Where the speed signal comes from, foot pods and calibration, what Zwift Run can and cannot control, and set-up.',
            badge: 'Zwift',
            url: '/zwift-treadmill-guide/',
          },
          {
            title: 'Treadmill Calibration',
            description:
              'Calibrating the belt and incline, the mark-and-count speed check, and calibrating a Garmin or Apple Watch to it.',
            badge: 'Calibration',
            url: '/treadmill-calibration/',
          },
          {
            title: 'Anti-Gravity Treadmills',
            description:
              'What AlterG and other anti-gravity treadmills are, who uses them, and what a session costs.',
            badge: 'AlterG',
            url: '/anti-gravity-treadmill/',
          },
        ],
      },
      {
        name: 'Safety, warranty & delivery',
        pages: [
          {
            title: 'Treadmill Safety Tips',
            description:
              'Safety key habits, keeping kids and pets away, clearance, folding-deck and cord hazards, footwear.',
            badge: 'Safety',
            url: '/treadmill-safety-tips/',
          },
          {
            title: 'Kids Treadmill Guide',
            description:
              'Age limits by brand, CDC and AAP activity advice, child injury data, toy treadmills and a home checklist.',
            badge: 'Kids',
            url: '/kids-treadmill/',
          },
          {
            title: 'Treadmill Warranty Explained',
            description:
              'Frame, motor, parts and labor terms, what "lifetime" means, what voids cover, and how to claim.',
            badge: 'Warranty',
            url: '/treadmill-warranty-guide/',
          },
          {
            title: 'Treadmill Delivery Options',
            description:
              'Curbside to white glove: what each delivery tier includes, typical costs, and what to check before signing.',
            badge: 'Delivery',
            url: '/treadmill-delivery-guide/',
          },
        ],
      },
      {
        name: 'Choosing for your situation',
        pages: [
          {
            title: 'Best Treadmill for Weight Loss',
            description:
              'Incline, deck comfort, a daily-rated motor and capacity headroom, and why no machine causes weight loss.',
            badge: 'Weight loss',
            url: '/best-treadmill-for-weight-loss/',
          },
          {
            title: 'Family Treadmill Guide',
            description:
              'Size for the tallest runner and heaviest user, rate the motor for combined hours, plan for kids and noise.',
            badge: 'Shared use',
            url: '/family-treadmill-guide/',
          },
          {
            title: 'Gym Treadmill for Home',
            description:
              'Commercial machines at home: floors, stairs, 20-amp circuits, ceiling height, warranty terms, ex-gym units.',
            badge: 'Commercial',
            url: '/gym-treadmill-for-home/',
          },
          {
            title: 'Best Treadmill Brands',
            description:
              'How to judge a treadmill brand, and where NordicTrack, ProForm, Sole, Life Fitness and Matrix fit.',
            badge: 'Brands',
            url: '/best-treadmill-brands/',
          },
          {
            title: 'Treadmills for Dogs',
            description:
              'Why a human treadmill is a compromise for a dog, the non-negotiable safety rules, and when a dog treadmill is the answer.',
            badge: 'Dogs',
            url: '/treadmill-for-dogs/',
          },
          {
            title: 'What Happens If You Exceed the Weight Limit?',
            description:
              'What fails first, what it does to the warranty, and how much capacity margin to buy.',
            badge: 'Capacity',
            url: '/what-happens-if-you-exceed-treadmill-weight-limit/',
          },
          {
            title: 'Can You Use a Treadmill Outdoors?',
            description:
              'Porches, patios and covered decks, what manufacturers actually say, and the electrical rules.',
            badge: 'Outdoors',
            url: '/outdoor-treadmill/',
          },
        ],
      },
      {
        name: 'Walking pads, answered',
        pages: [
          {
            title: 'What Is a Walking Pad?',
            description:
              'How a walking pad differs from a treadmill, who it suits, the speeds, and what it cannot do.',
            badge: 'Explainer',
            url: '/what-is-a-walking-pad/',
          },
          {
            title: 'Are Walking Pads Worth It?',
            description:
              'Who gets their money back and who regrets it, with cost-per-use arithmetic and the lifespan question.',
            badge: 'Verdict',
            url: '/are-walking-pads-worth-it/',
          },
          {
            title: 'Can You Run on a Walking Pad?',
            description:
              'Why most cannot take a running stride, what the 2-in-1 fold-up models allow, and what to buy instead.',
            badge: 'Running',
            url: '/can-you-run-on-a-walking-pad/',
          },
        ],
      },
      {
        name: 'Accessories',
        pages: [
          {
            title: 'Best Treadmill Mats',
            description:
              'Mats sized for full treadmills and walking pads, for hard floors, carpet and upstairs rooms.',
            badge: 'Mats',
            url: '/best-treadmill-mats/',
          },
          {
            title: "Best Treadmill Mats for Carpet",
            description: "Dense rubber and solid vinyl mats that stay flat on carpet pile, and when you need a board.",
            badge: "Carpet",
            url: '/best-treadmill-mats-for-carpet/',
          },
          {
            title: 'Best Treadmill Accessories',
            description:
              'One verified pick per category: mat, lubricant, heart-rate strap, power protection, fan and more.',
            badge: 'Accessories',
            url: '/best-treadmill-accessories/',
          },
          {
            title: 'Best Running Shoes for Treadmill',
            description:
              'Current daily trainers, tempo, stability and walking shoes suited to belt running, and when to replace them.',
            badge: 'Shoes',
            url: '/best-running-shoes-for-treadmill/',
          },
          {
            title: 'How Thick Should a Treadmill Mat Be?',
            description:
              'Thickness bands and what each does for floors, noise and carpet, and why too soft makes a machine unstable.',
            badge: 'Mat thickness',
            url: '/how-thick-should-a-treadmill-mat-be/',
          },
          {
            title: 'Standing Desk Height for a Walking Pad',
            description:
              'The elbow-height arithmetic with the deck added, a height table, and why many desks top out too low.',
            badge: 'Desk height',
            url: '/standing-desk-height-for-walking-pad/',
          },
          {
            title: 'Best Walking Shoes for Treadmill',
            description:
              'Cushioned walking and hybrid shoes for belt and incline walking, with the confirmed specs.',
            badge: 'Walking shoes',
            url: '/best-walking-shoes-for-treadmill/',
          },
          {
            title: "Best Women's Running Shoes for Treadmill",
            description:
              "Women's versions of current trainers, lasts and widths, and sizing for belt running.",
            badge: "Women's shoes",
            url: '/best-womens-running-shoes-for-treadmill/',
          },
          {
            title: "Best Men's Running Shoes for Treadmill",
            description: "Six men's models, from the Inov-8 F-Fly gym shoe to stability trainers in 2E and 4E.",
            badge: "Men's",
            url: '/best-mens-running-shoes-for-treadmill/',
          },
          {
            title: 'Best Foot Pods for Treadmill',
            description:
              'Foot pods for accurate treadmill pace and Zwift, with the watches and apps each one pairs with.',
            badge: 'Foot pod',
            url: '/best-foot-pods-for-treadmill/',
          },
          {
            title: 'Best Headphones for Treadmill Running',
            description:
              'Open-ear, ear-hook and in-ear options that stay put at pace, and the safety-key cord problem.',
            badge: 'Audio',
            url: '/best-headphones-for-treadmill-running/',
          },
          {
            title: 'Best Treadmill Fans',
            description:
              'Floor, pedestal and purpose-built training fans, where to put one, and sharing the circuit.',
            badge: 'Cooling',
            url: '/best-treadmill-fans/',
          },
          {
            title: 'Best Surge Protectors for Treadmills',
            description:
              'Single-outlet protectors rated for the load, why a power strip is the wrong tool, and what the manual says.',
            badge: 'Electrical',
            url: '/best-surge-protectors-for-treadmills/',
          },
          {
            title: 'Best Treadmill Tablet Holders',
            description:
              'Mounts that stay steady at running pace without blocking the stop button or safety key.',
            badge: 'Mounts',
            url: '/best-treadmill-tablet-holders/',
          },
          {
            title: "Best Treadmill Phone Holders",
            description: "Clamp, strap and magnetic phone mounts with stated bar ranges, and where to mount one safely.",
            badge: "Phone",
            url: '/best-treadmill-phone-holders/',
          },
          {
            title: "Best Treadmill TV Stands and Mounts",
            description: "Tall stands, rolling carts and wall mounts, with eye-height and viewing-distance maths.",
            badge: "TV",
            url: '/best-treadmill-tv-stands/',
          },
          {
            title: "Best Treadmill Cup Holders and Trays",
            description: "Clip-on cup holders, bottle cages, strap pouches and trays, and where to put a drink safely.",
            badge: "Cups",
            url: '/best-treadmill-cup-holders/',
          },
          {
            title: 'Best Treadmill Covers',
            description:
              'Dust and garage covers, measuring folded versus unfolded, and why breathable matters.',
            badge: 'Covers',
            url: '/best-treadmill-covers/',
          },
          {
            title: 'Best Treadmill Cleaning Products',
            description:
              'Console-safe cleaners, cloths and tools for under the belt, and the products to keep away from a deck.',
            badge: 'Cleaning',
            url: '/best-treadmill-cleaning-products/',
          },
          {
            title: 'Best Treadmill Anti-Vibration Pads',
            description:
              'Isolation pads and feet for upstairs rooms, what they can fix, and what only a mat or a move will.',
            badge: 'Vibration',
            url: '/best-treadmill-anti-vibration-pads/',
          },
          {
            title: 'Best Treadmill Laptop Holders',
            description:
              'Laptop boards, pole trays and phone clamps that strap to a treadmill, how to measure the rails, and when a standing desk is better.',
            badge: 'Laptop holders',
            url: '/best-treadmill-laptop-holders/',
          },
        ],
      },
    ],
  },
  {
    slug: 'problems',
    name: 'Fault Diagnosis',
    icon: '🛠️',
    tagline: 'Symptom first, cause second, repair bill last.',
    title: 'Treadmill Problems & Fault Diagnosis',
    metaDescription:
      'Diagnose a treadmill fault by symptom — won’t turn on, belt won’t move, slipping, slowing under load or a new noise — in the order that finds the cause cheapest.',
    heading: 'Diagnose a fault',
    highlight: 'by symptom',
    standfirst:
      'Most treadmill faults are diagnosed in the wrong order, which is why so many end with a replaced controller board that was never the problem.',
    intro: [
      'These pages start from what you can observe — a machine that will not power up, a belt that stops under load, a noise that was not there last week — and work through causes cheapest and most likely first. That order matters: friction and tension account for a large share of faults that get misread as motor or electronics failures.',
      'Every page in this section carries the same safety rule, and it is not decorative. Unplug the machine at the wall before touching the belt, the deck, the motor hood or any fastener. A treadmill motor can turn under stored energy, and the safety key is not an isolator.',
      'Four symptoms mean stop using the machine and stop diagnosing it: a burning or hot-plastic smell, visible sparking, a belt that moves when the machine is off, and any smoke. Those are not troubleshooting problems.',
    ],
    groups: [
      {
        name: 'Start here',
        pages: [
          {
            title: 'Treadmill Troubleshooting',
            description:
              'Won’t start, cuts out, error codes and new noises — plus the four symptoms that mean stop.',
            badge: 'Pillar guide',
            url: '/treadmill-troubleshooting/',
          },
          {
            title: 'DeerRun Walking Pad Troubleshooting: Won’t Start, Belt, Remote',
            description:
              'DeerRun walking pad stopped or won’t start? Check 4 things first: power, the safety key, heat and belt friction. Then the remote, belt, codes and support.',
            badge: 'Fix guide',
            url: '/deerrun-walking-pad-troubleshooting/',
          },
          {
            title: 'Walking Pad Incline Not Working? 8 Fixes, From Remote to Motor',
            description:
              'Most walking pad incline faults are 1 of 4 things: a remote or mode that can’t send incline, a pad that lost calibration, a blocked deck or a failed lift motor.',
            badge: 'Fix guide',
            url: '/walking-pad-incline-not-working/',
          },
          {
            title: 'LIVESTRONG Treadmill Troubleshooting: LUBE, E1, Belt, Incline',
            description:
              'LIVESTRONG treadmill stuck on LUBE? Lubricate, then hold STOP and SPEED + for 5 seconds. E1 means a lost speed signal: check the sensor wire first.',
            badge: 'Fix guide',
            url: '/livestrong-treadmill-troubleshooting/',
          },
          {
            title: 'Can You Use a ProForm Without iFIT? Yes, and What $39 Adds',
            description:
              'Yes: every ProForm runs in manual mode with no membership. iFIT Pro costs $39 a month or $396 a year, Train $15; here is what still works without it.',
            badge: 'Fix guide',
            url: '/can-you-use-proform-without-ifit/',
          },
        ],
      },
      {
        name: 'Power & motion faults',
        pages: [
          {
            title: 'Treadmill Won’t Turn On',
            description: 'Safety key, reset switch, outlet, cord and fuse — before you blame the board.',
            badge: 'No power',
            url: '/treadmill-wont-turn-on/',
          },
          {
            title: 'How to Reset a NordicTrack Treadmill',
            description:
              'Turning it on in the right order, the reset breaker, console factory resets, and taking it apart to move.',
            badge: 'NordicTrack',
            url: '/how-to-reset-nordictrack-treadmill/',
          },
          {
            title: 'Old NordicTrack Treadmill Problems: Reset Button and 7 Fixes',
            description:
              'On an old NordicTrack, the reset button is a breaker by the power cord: wait 5 minutes, press it in, then reset the console with Stop, key out, key in.',
            badge: 'Fix guide',
            url: '/old-nordictrack-treadmill-problems/',
          },
          {
            title: 'How to Turn On a NordicTrack Treadmill',
            description:
              'The power switch by the cord, the safety key, demo mode, touchscreen setup and activation.',
            badge: 'NordicTrack',
            url: '/how-to-turn-on-a-nordictrack-treadmill/',
          },
          {
            title: 'Turns On but the Belt Won’t Move',
            description:
              'Silence, a hum, a click or a free-spinning motor — each points somewhere different.',
            badge: 'No motion',
            url: '/treadmill-turns-on-but-belt-wont-move/',
          },
          {
            title: 'Treadmill Shuts Off by Itself',
            description:
              'Keeps stopping mid-workout? Sort it by when it stops: at start, after minutes, under load or at speed.',
            badge: 'Cuts out',
            url: '/treadmill-shuts-off-by-itself/',
          },
          {
            title: 'Treadmill Tripping the Breaker',
            description:
              'Breaker or GFCI tripping? Tell a crowded circuit from a real fault, and what never to do at the panel.',
            badge: 'Electrical',
            url: '/treadmill-trips-breaker/',
          },
          {
            title: 'Treadmill Trips AFCI Breaker: Why It Happens and 5 Safe Fixes',
            description:
              'A treadmill trips an AFCI breaker when its motor looks like an arc to the breaker, or when a real arc exists. 5 safe fixes, and what 4 treadmill manuals say.',
            badge: 'Fix',
            url: '/treadmill-trips-afci-breaker/',
          },
          {
            title: 'Treadmill Outlet Requirements: 15 vs 20 Amp Circuits Explained',
            description:
              'Most home treadmills need a grounded 120-volt outlet on a dedicated 15-amp circuit; 20 amps is for heavy or commercial machines. How to check yours.',
            badge: 'Fix guide',
            url: '/treadmill-outlet-requirements/',
          },
          {
            title: 'Treadmill GFCI Outlet: Why It Trips and What 9 Makers Say',
            description:
              'Most treadmill manuals say not to plug into a GFCI outlet, which cuts power at about 4 to 6 mA of leakage. How to tell a nuisance trip from a real fault.',
            badge: 'Fix guide',
            url: '/treadmill-gfci-outlet/',
          },
          {
            title: 'Treadmill Incline Not Working',
            description:
              'Stuck or stopping at one level? Calibration, obstructions, power, sensors and the motor, in order.',
            badge: 'Incline',
            url: '/treadmill-incline-not-working/',
          },
          {
            title: 'NordicTrack Incline Not Working: 4 Calibration Methods by Model',
            description:
              'Every NordicTrack manual we read with an incline fault entry gives 1 fix: calibrate it. The 4 ways to do that by console, T Series to X22i, and what comes next.',
            badge: 'Fix',
            url: '/nordictrack-incline-not-working/',
          },
          {
            title: 'Treadmill Overheating',
            description:
              'Normal warmth vs. a motor running hot: dry deck, tight belt, blocked vents, brushes, and the thermal cut-out.',
            badge: 'Heat',
            url: '/treadmill-overheating/',
          },
          {
            title: 'ProForm Treadmill Troubleshooting',
            description:
              'Resetting the console, iFIT screens that freeze, belt and incline faults, and what to have ready for support.',
            badge: 'ProForm',
            url: '/proform-treadmill-troubleshooting/',
          },
          {
            title: 'How to Update Pro-Form Treadmill Firmware: 4 Console Types',
            description:
              'Update a ProForm touchscreen from Settings > Maintenance > Update on Wi-Fi; Bluetooth models update in the iFIT app in 15-20 minutes. Never unplug mid-update.',
            badge: 'Fix',
            url: '/how-to-update-proform-treadmill/',
          },
          {
            title: 'ProForm Sport 1200 Treadmill Troubleshooting: 5 Manual Fixes',
            description:
              'ProForm Sport 1200 troubleshooting from its PFTL59506.0 manual: reset the breaker after 5 minutes, set a 3 to 4 inch belt lift and recalibrate the incline.',
            badge: 'Fix',
            url: '/proform-sport-1200-treadmill/',
          },
          {
            title: 'ProForm 735CS Troubleshooting: Manual Fixes, Specs and Parts',
            description:
              'ProForm 735CS troubleshooting from its manual: reset the breaker after 5 minutes, set the belt to a 3 to 4 inch lift, and recalibrate the incline with the key.',
            badge: 'Fix',
            url: '/proform-735-cs-treadmill/',
          },
          {
            title: 'ProForm Treadmill Error Codes: What 15 Manuals Actually Say',
            description:
              'None of the 15 ProForm manuals we read prints a numbered error code. The d, E, CAL and DON letters are settings; here is what each means and what to do.',
            badge: 'Fix',
            url: '/proform-treadmill-error-codes/',
          },
          {
            title: 'ProForm Treadmill Speeds Up on Its Own: 8 Causes by Console Type',
            description:
              'A ProForm that speeds up on its own is usually running 1 of 7 features, from iFIT classes to heart rate programmes. If it surges in manual mode, pull the key.',
            badge: 'Fix guide',
            url: '/proform-treadmill-speeds-up-on-its-own/',
          },
          {
            title: 'ProForm 680 LT Troubleshooting: 8 Fixes From the Owner’s Manual',
            description:
              'Most ProForm 680 LT faults are 1 of 5: outlet, key, reset/off breaker (wait 5 minutes), belt tension or incline calibration. Exact manual steps here.',
            badge: 'Fix guide',
            url: '/proform-680-lt-treadmill-troubleshooting/',
          },
          {
            title: 'ProForm XP 542 Treadmill Troubleshooting: Stuck Incline + 6 Fixes',
            description:
              'ProForm XP 542 stuck on incline? Press Incline, pull the key while it moves, reinsert it after a few seconds. Plus 6 more fixes from the XP 542 manuals.',
            badge: 'Fix guide',
            url: '/proform-xp-542-treadmill-troubleshooting/',
          },
          {
            title: 'ProForm XP 550 Treadmill Troubleshooting: 7 Fixes From the Manual',
            description:
              'Most ProForm XP 550 faults are 1 of 5: the key, the reset/off breaker (wait 5 minutes), a 1/8" reed switch gap, belt tension or incline calibration.',
            badge: 'Fix guide',
            url: '/proform-xp-550-treadmill-troubleshooting/',
          },
          {
            title: 'ProForm Treadmill Humming but Won\'t Move: 7 Causes and Fixes',
            description:
              'A ProForm that hums but won\'t move is usually 1 of 7 things: the key, a jam, an over-tight belt, the drive belt, the incline motor, the controller or the motor.',
            badge: 'Fix guide',
            url: '/proform-treadmill-humming-but-wont-move/',
          },
          {
            title: 'ProForm Treadmill Won\'t Turn On: Safety Key, Breaker, Outlet',
            description:
              'A ProForm that won\'t turn on is usually 1 of 3 things: the outlet or surge suppressor, a tripped power switch by the cord (wait 5 minutes), or the safety key.',
            badge: 'Fix guide',
            url: '/proform-treadmill-wont-turn-on/',
          },
          {
            title: 'ProForm Treadmill Display Not Working: 8 Fixes, Key to Console',
            description:
              'A blank ProForm display is usually 1 of 4 things: dead AA batteries, the safety key or tripped switch, a loose upright wire, or a frozen iFIT screen.',
            badge: 'Fix guide',
            url: '/proform-treadmill-display-not-working/',
          },
          {
            title: 'Treadmill Speeds Up on Its Own? 7 Causes and How to Stop It',
            description:
              'A treadmill that speeds up on its own is usually 1 of 7 things: a workout, iFIT smart adjust, a stuck button, power, the speed sensor, belt slip or the board.',
            badge: 'Fix guide',
            url: '/treadmill-speeds-up-on-its-own/',
          },
          {
            title: 'ProForm Treadmill Won\'t Speed Up: 8 Fixes From ProForm Manuals',
            description:
              'A ProForm that won\'t speed up is usually an iFIT setting, a 10 mph top speed, metric units or a tight belt. 8 checks from ProForm manuals, in order.',
            badge: 'Fix guide',
            url: '/proform-treadmill-wont-speed-up/',
          },
          {
            title: 'Treadmill Error Codes: What E1, E2, E5 and E7 Mean by Brand',
            description:
              'There is no standard: E1 is a speed-sensor fault on an XTERRA TR65 but a console-cable fault on a Sunny SF-T4400. 4 brands’ manual tables compared.',
            badge: 'Fix guide',
            url: '/treadmill-error-codes/',
          },
          {
            title: 'Treadmill Motor Control Board: 8 Signs It Has Failed and Tests',
            description:
              'A bad treadmill motor control board shows as a lit console with a silent motor, a dark board light or a motor error code. New boards cost $99 to $289.',
            badge: 'Fix guide',
            url: '/treadmill-motor-control-board/',
          },
          {
            title: 'How to Tell If a Treadmill Motor Is Bad: 6 Signs and 4 Tests',
            description:
              'A bad treadmill motor hums without turning, smells hot or loses power after the deck is ruled out. 6 signs, plus 4 tests to run before buying a motor.',
            badge: 'Fix guide',
            url: '/how-to-tell-if-treadmill-motor-is-bad/',
          },
          {
            title: 'How to Reset a Treadmill: 4 Kinds of Reset and the Order to Try',
            description:
              'To reset a treadmill, pull the key, switch off and unplug for 5 minutes, then press in the breaker by the cord. Factory reset is the last resort.',
            badge: 'Fix guide',
            url: '/how-to-reset-a-treadmill/',
          },
          {
            title: 'iFIT Treadmill Troubleshooting: 9 Fixes From iFIT and the Manuals',
            description:
              'Most iFIT treadmill faults clear with 1 of 3 fixes: a 5-minute power reset, a firmware update in Maintenance, or the pinhole factory reset. Steps for each.',
            badge: 'Fix guide',
            url: '/ifit-treadmill-troubleshooting/',
          },
          {
            title: 'ProForm Treadmill Incline Not Working: 3 Ways to Calibrate It',
            description:
              'A stuck ProForm incline is usually fixed by calibrating it. Here are the 3 calibration methods by console, from 10 ProForm manuals, and what to do if it fails.',
            badge: 'Fix guide',
            url: '/proform-incline-not-working/',
          },
          {
            title: 'Old ProForm Treadmill Problems: 7 Fixes From the Original Manuals',
            description:
              'Most old ProForm treadmill problems are 1 of 5: the key, the reset/off breaker, the reed switch gap, belt tension or incline calibration. Manual-backed fixes.',
            badge: 'Fix guide',
            url: '/old-proform-treadmill-problems/',
          },
          {
            title: 'How to Reset a ProForm Treadmill: 4 Resets and the 5-Minute Rule',
            description:
              'To reset a ProForm treadmill, unplug it for 5 minutes, plug in and press the frame power switch into reset. On current models that switch is the reset button.',
            badge: 'Fix guide',
            url: '/how-to-reset-proform-treadmill/',
          },
          {
            title: 'ProForm Treadmill Stops After a Few Minutes: 7 Manual Fixes',
            description:
              'A ProForm that runs then stops is usually its power switch, key or circuit: wait 5 minutes, press the switch in, reseat the key and check the 2-3 in. belt lift.',
            badge: 'Fix guide',
            url: '/proform-treadmill-stops-after-a-few-minutes/',
          },
          {
            title: 'Peloton Tread Troubleshooting',
            description:
              'Safety key, outlet, restart, frozen screen, Tread Lock and belt fixes from Peloton support.',
            badge: 'Peloton',
            url: '/peloton-tread-troubleshooting/',
          },
          {
            title: 'XTERRA Treadmill Troubleshooting',
            description:
              'Breaker, safety key, E0-E7 codes from XTERRA manuals, belt slip and LUBE reminders.',
            badge: 'XTERRA',
            url: '/xterra-treadmill-troubleshooting/',
          },
          {
            title: 'Schwinn Treadmill Troubleshooting',
            description:
              "810 error codes E0-E8, breaker, safety key, belt tension and lube, from Schwinn's own manuals.",
            badge: 'Schwinn',
            url: '/schwinn-treadmill-troubleshooting/',
          },
          {
            title: 'Echelon Treadmill Troubleshooting',
            description:
              'E00-E09 codes, keeps-stopping checklist, belt and app pairing, from Echelon manuals and support.',
            badge: 'Echelon',
            url: '/echelon-treadmill-troubleshooting/',
          },
          {
            title: 'Goplus Treadmill Troubleshooting',
            description:
              'Error codes E01 to E07 from the Costway manual, remote pairing, belt and fuse fixes.',
            badge: 'Goplus',
            url: '/goplus-treadmill-troubleshooting/',
          },
          {
            title: 'Yesoul Treadmill Troubleshooting',
            description:
              '27 error codes from three Yesoul manuals, plus safety key, remote, belt and warranty fixes.',
            badge: 'Yesoul',
            url: '/yesoul-treadmill-troubleshooting/',
          },
          {
            title: 'Life Fitness Treadmill Troubleshooting',
            description:
              'Nine manual-backed fixes: E-Stop key, circuit, belt tracking, Energy Saver and incline calibration.',
            badge: 'Life Fitness',
            url: '/life-fitness-treadmill-troubleshooting/',
          },
          {
            title: "Treadmill Won't Speed Up",
            description:
              'Eight causes in check order: speed caps and modes, low voltage, belt drag, the speed sensor and the motor board.',
            badge: 'Speed',
            url: '/treadmill-wont-speed-up/',
          },
          {
            title: 'Freemotion Treadmill Troubleshooting',
            description:
              'Ten manual-backed fixes: safety key, shared circuits, belt tension, incline calibration and the network.',
            badge: 'Freemotion',
            url: '/freemotion-treadmill-troubleshooting/',
          },
          {
            title: 'Star Trac Treadmill Troubleshooting',
            description:
              'Nine manual-backed fixes: stop switch, shared circuits, belt tension, incline calibration and E Series codes.',
            badge: 'Star Trac',
            url: '/star-trac-treadmill-troubleshooting/',
          },
          {
            title: 'Matrix Treadmill Troubleshooting',
            description:
              'Ten manual-backed fixes: safety key, shared circuits, the LUBE lockout, belt tension and Matrix error codes.',
            badge: 'Matrix',
            url: '/matrix-treadmill-troubleshooting/',
          },
          {
            title: 'WELLFIT Walking Pad Troubleshooting',
            description:
              'Error codes from the TM037 and TM037 Pro manuals, remote pairing, belt and lubrication fixes.',
            badge: 'WELLFIT',
            url: '/wellfit-walking-pad-troubleshooting/',
          },
          {
            title: 'LifeSpan Treadmill Troubleshooting',
            description:
              'Intelli-Guard stops, Omni Hub UART errors, DC codes, belt and lube, from LifeSpan manuals.',
            badge: 'LifeSpan',
            url: '/lifespan-treadmill-troubleshooting/',
          },
          {
            title: 'Precor Treadmill Troubleshooting',
            description:
              '20-amp circuit, reset switch, safety clip, status light and error log, from Precor manuals.',
            badge: 'Precor',
            url: '/precor-treadmill-troubleshooting/',
          },
          {
            title: 'Treadmill Bluetooth Not Connecting',
            description:
              'App permissions, in-app pairing, one device at a time, firmware, Zwift, Apple Watch and HR straps.',
            badge: 'Bluetooth',
            url: '/treadmill-bluetooth-not-connecting/',
          },
          {
            title: 'Treadmill Fan Not Working',
            description:
              "Fan off or on auto, sleeping console, loose cable, blocked grille or a failed fan, from makers' manuals.",
            badge: 'Fan',
            url: '/treadmill-fan-not-working/',
          },
          {
            title: 'Sunny Treadmill Troubleshooting',
            description:
              "Non-GFCI outlet, safety key, E01-E10 codes by model, belt and the OIL reminder, from Sunny's help centre.",
            badge: 'Sunny',
            url: '/sunny-treadmill-troubleshooting/',
          },
          {
            title: 'NordicTrack Treadmill Troubleshooting',
            description:
              'Safety key and reset breaker, speed or incline changing by itself, frozen iFIT screens, belt and decline faults.',
            badge: 'NordicTrack',
            url: '/nordictrack-treadmill-troubleshooting/',
          },
          {
            title: 'NordicTrack Treadmill Error Codes: E1, E6, E20-E24 by Model',
            description:
              'On a NordicTrack, E1 can mean incline or speed: 3 PowerTread models print E1, E6 and E20-E24. Newer T Series and Commercial manuals list symptoms, not codes.',
            badge: 'Fix',
            url: '/nordictrack-treadmill-error-codes/',
          },
          {
            title: 'Horizon Treadmill Troubleshooting',
            description:
              'Safety key and dashes, the dedicated-circuit rule, belt tension and centring, LUBE BELT resets and Horizon support.',
            badge: 'Horizon',
            url: '/horizon-treadmill-troubleshooting/',
          },
          {
            title: 'Horizon Treadmill Belt Not Moving: Causes and Fixes by Model',
            description:
              'Horizon treadmill belt not moving? Check the key, LUBE message and a dedicated 15-amp circuit; E-1 means no speed-sensor signal, per Horizon’s manuals.',
            badge: 'Fix',
            url: '/horizon-treadmill-belt-not-moving/',
          },
          {
            title: 'Sole Treadmill Troubleshooting',
            description:
              'Safety key and front breaker, the 90-hour lube, belt tension and tracking, error codes and calling Sole.',
            badge: 'Sole',
            url: '/sole-treadmill-troubleshooting/',
          },
          {
            title: 'Sole Treadmill Error Codes: E1, E01-E31 and ST90 Codes by Model',
            description:
              'Sole treadmill error codes depend on the manual: 2023 F80, F85, F89 and TT8 use E1-E7, 2026 models E01-E31, the ST90 E-01H to E-52H. 14 manuals compared.',
            badge: 'Fix',
            url: '/sole-treadmill-error-codes/',
          },
          {
            title: 'Bowflex Treadmill Troubleshooting',
            description:
              'SAFETY KEY OFF, the no-GFCI outlet rule, belt tension and centring, LUBE BELT resets, JRNY and Bowflex support.',
            badge: 'Bowflex',
            url: '/bowflex-treadmill-troubleshooting/',
          },
          {
            title: 'Weslo Treadmill Troubleshooting',
            description:
              'The power switch by the cord, the no-GFCI rule, belt tension and centring, and parts for a discontinued Weslo.',
            badge: 'Weslo',
            url: '/weslo-treadmill-troubleshooting/',
          },
          {
            title: 'Treadmill Water Damage',
            description:
              'What to do before switching it back on, what water harms first, typical repair costs and when to replace.',
            badge: 'Water',
            url: '/treadmill-water-damage/',
          },
        ],
      },
      {
        name: 'Belt behaviour',
        pages: [
          {
            title: 'Belt Slipping or Drifting?',
            description:
              'Why tightening a slipping belt is usually the wrong first move, and how to set tension and tracking.',
            badge: 'Slipping',
            url: '/treadmill-belt-slipping/',
          },
          {
            title: 'Treadmill Belt Fraying or Curling at the Edges: 6 Causes, Fixes',
            description:
              'A fraying treadmill belt edge almost always means the belt is rubbing the frame. Stop the rub with 1/4-turn tracking adjustments at 3 mph, then trim or replace.',
            badge: 'Fix guide',
            url: '/treadmill-belt-fraying/',
          },
          {
            title: 'Belt Slows Down When I Step on It',
            description: 'Friction four times out of five — the fix order, and why tightening first does damage.',
            badge: 'Slowing',
            url: '/treadmill-belt-slows-down-when-i-step-on-it/',
          },
          {
            title: 'Treadmill Belt Jerking or Surging',
            description:
              'Once per revolution, with each step, or on its own: time the jerk to find the fault, and know when to stop.',
            badge: 'Speed faults',
            url: '/treadmill-belt-jerking/',
          },
          {
            title: 'Treadmill Cracked Deck',
            description:
              'The symptoms of a cracked or broken deck, why to stop using it, and repair or replace.',
            badge: 'Deck',
            url: '/treadmill-cracked-deck/',
          },
        ],
      },
      {
        name: 'Noise, smell & vibration',
        pages: [
          {
            title: 'Treadmill Making a Squeaking Noise',
            description: 'Three questions that locate any treadmill noise, and the lubricants that ruin decks.',
            badge: 'Noise',
            url: '/treadmill-squeaking-noise/',
          },
          {
            title: 'Treadmill Thumping Noise',
            description:
              'Time a thump against the belt and your stride to trace it to the belt, deck, rollers, motor or incline.',
            badge: 'Noise',
            url: '/treadmill-thumping-noise/',
          },
          {
            title: 'Treadmill Clicking Noise',
            description:
              'Time the click against the belt, your steps or the motor to find the belt, frame or drive fault.',
            badge: 'Noise',
            url: '/treadmill-clicking-noise/',
          },
          {
            title: 'Treadmill Humming Noise',
            description:
              'Normal motor hum or a warning? Five hums that mean stop, and checks in order.',
            badge: 'Noise',
            url: '/treadmill-humming-noise/',
          },
          {
            title: 'Treadmill Grinding Noise',
            description:
              'Rollers, bearings, motor or drive belt: find the grind by when it happens, and when to stop.',
            badge: 'Noise',
            url: '/treadmill-grinding-noise/',
          },
          {
            title: 'Why Does My Treadmill Keep Beeping?',
            description:
              'Safety key, LUBE reminders, error codes and countdowns, and how makers say to mute them.',
            badge: 'Beeping',
            url: '/treadmill-keeps-beeping/',
          },
          {
            title: 'Treadmill Burning Smell',
            description:
              'Burning rubber, hot plastic or dust? Which smells mean unplug now, and what to check after.',
            badge: 'Stop symptom',
            url: '/treadmill-burning-smell/',
          },
          {
            title: 'Walking Pad Burning Smell? Causes, Fixes and When to Stop',
            description:
              'A walking pad burning smell is usually a dry belt: lubricate 5-10 ml under it first. Hot plastic, smoke or a smell that keeps coming back means unplug and stop.',
            badge: 'Fix',
            url: '/walking-pad-burning-smell/',
          },
          {
            title: 'Treadmill Shaking or Wobbling',
            description:
              'Levelling feet, carpet, settled bolts, uprights, rollers and the motor end, plus when vibration means stop.',
            badge: 'Stability',
            url: '/treadmill-shaking-or-wobbling/',
          },
        ],
      },
      {
        name: 'Console & sensors',
        pages: [
          {
            title: 'Treadmill Console Not Working',
            description:
              'Blank display or dead buttons? The key, a full reset, the upright cable and the keypad before the board.',
            badge: 'Console',
            url: '/treadmill-console-not-working/',
          },
          {
            title: 'Safety Key Not Working or Lost',
            description:
              'Why a key stops working, how to order the right replacement, and why you should never bypass the switch.',
            badge: 'Safety',
            url: '/treadmill-safety-key-not-working/',
          },
          {
            title: 'Lost Treadmill Safety Key? 7 Steps to Get Running Again Safely',
            description:
              'Lost your treadmill safety key? It will not run without one. Find your model number and order the matching key: $6 to $24 on 7 Dec 2026.',
            badge: 'Fix guide',
            url: '/lost-treadmill-safety-key/',
          },
          {
            title: 'Heart Rate Monitor Not Working',
            description:
              'Grip sensors, chest straps and watches: why each fails, what fixes it, and which number to trust.',
            badge: 'Heart rate',
            url: '/treadmill-heart-rate-not-working/',
          },
          {
            title: 'Is My Treadmill Speed Accurate?',
            description:
              'How treadmills measure speed, why slip makes them read fast, and a belt-count test with worked maths.',
            badge: 'Accuracy',
            url: '/is-my-treadmill-speed-accurate/',
          },
          {
            title: 'Treadmill Static Shock',
            description:
              'Why belt friction, dry air and carpet zap you, how grounding fixes it, and when a shock isn’t static.',
            badge: 'Static',
            url: '/treadmill-static-shock/',
          },
          {
            title: 'Do Shoes Cause Treadmill Static Shock? Soles, Socks and 6 Fixes',
            description:
              'Yes: rubber and foam soles charge against the belt and keep the charge on you. Humidity of 30% to 50%, a grounded outlet and 4 other fixes help most.',
            badge: 'Fix guide',
            url: '/do-shoes-cause-treadmill-static-shock/',
          },
          {
            title: 'How to Ground a Treadmill: 6 Steps From the Makers\' Manuals',
            description:
              'To ground a treadmill, plug its 3-prong plug straight into a grounded outlet and confirm it with a $10 tester. The 6 steps, and why static can persist.',
            badge: 'Fix guide',
            url: '/how-to-ground-a-treadmill/',
          },
          {
            title: 'Treadmill Electric Shock vs Static: 5 Signs of a Real Fault',
            description:
              'Static is 1 sharp snap after walking. A tingle with the motor running, a shock before you step on, a burning smell or a tripping GFCI is a fault: unplug it.',
            badge: 'Fix guide',
            url: '/treadmill-electric-shock-vs-static/',
          },
          {
            title: 'Treadmill Speed Sensor',
            description:
              'What the sensor does, the symptoms when it fails, how to test and realign it, and when the board is the real fault.',
            badge: 'Sensor',
            url: '/treadmill-speed-sensor/',
          },
        ],
      },
    ],
  },
  {
    slug: 'maintenance',
    name: 'Maintenance',
    icon: '🧰',
    tagline: 'Under an hour a year, for roughly double the machine’s life.',
    title: 'Treadmill Maintenance & Ownership',
    metaDescription:
      'The complete treadmill maintenance schedule — belt lubrication intervals, tension and tracking adjustment, and the checks that roughly double a machine’s life.',
    heading: 'Maintenance that',
    highlight: 'doubles a machine’s life',
    standfirst:
      'The total maintenance a home treadmill needs is under an hour a year. Skipping it is the single most common reason a machine dies before it should.',
    intro: [
      'Almost every treadmill that fails early fails for the same reason: friction between the belt and the deck went unaddressed until it pulled the motor and the controller board down with it. Lubrication is a ten-minute job that most owners never do once, and it is the highest-return maintenance task on the machine by a wide margin.',
      'The pages here cover the full schedule — what to do monthly, what to do every 40 to 50 running hours, and what to check once a year — plus the two adjustments that account for most of the rest, belt tension and belt tracking. Both are commonly done in the wrong order, and both can damage the machine when overdone.',
      'One authority note: your manual overrides everything here on lubrication interval and deck type. Some decks are pre-waxed and must never be lubricated, and applying silicone to one will ruin it. Check the manual before the first application.',
      'Intervals, lifespan ranges and repair costs on these pages are editorial estimates drawn from warranty terms and owner reports, not measured data.',
    ],
    groups: [
      {
        name: 'Start here',
        pages: [
          {
            title: 'Treadmill Maintenance',
            description:
              'The complete owner’s schedule — under an hour a year, and roughly double the machine’s life.',
            badge: 'Pillar guide',
            url: '/treadmill-maintenance/',
          },
        ],
      },
      {
        name: 'Lubrication',
        pages: [
          {
            title: 'How to Lubricate a Treadmill Belt',
            description:
              'The ten-minute job most owners never do, step by step — and the products that destroy decks.',
            badge: 'How-to',
            url: '/treadmill-belt-lubrication/',
          },
          {
            title: 'How Often to Lubricate a Treadmill',
            description: 'Every 40–50 hours, not every three months — plus the finger test that settles it.',
            badge: 'Interval',
            url: '/how-often-to-lubricate-treadmill/',
          },
          {
            title: 'Best Treadmill Lubricant',
            description:
              '100% silicone, and which applicator — plus how to tell whether your deck is pre-waxed.',
            badge: 'Products',
            url: '/best-treadmill-lubricant/',
          },
          {
            title: "Best Treadmill Replacement Belts",
            description: "Six belts matched by model, part number or size, and how to measure your old belt so it fits.",
            badge: "Belts",
            url: '/best-treadmill-replacement-belts/',
          },
          {
            title: "Best Treadmill Safety Keys",
            description: "Magnetic vs pin keys, matching by brand and part number, and how to test a key stops the belt.",
            badge: "Safety Keys",
            url: '/best-treadmill-safety-keys/',
          },
          {
            title: 'Can You Use WD-40 on a Treadmill?',
            description:
              'No. It is a solvent, not a lubricant, and the residue makes friction worse. What to do if you already have.',
            badge: 'Warning',
            url: '/can-you-use-wd40-on-a-treadmill/',
          },
          {
            title: 'How to Lubricate a Walking Pad',
            description:
              'Lubricating a deck with no rails to lift: loosen, lift the edge, apply silicone, re-tension and re-centre.',
            badge: 'Walking pad',
            url: '/how-to-lubricate-a-walking-pad/',
          },
          {
            title: 'How Often to Lubricate a Walking Pad: What 6 Makers Say',
            description:
              'Walking pad makers say to lubricate every 100 to 125 miles or about every 3 months; a daily desk walker can hit that in 5 weeks. Maker-by-maker table.',
            badge: 'Guide',
            url: '/how-often-to-lubricate-a-walking-pad/',
          },
          {
            title: 'How to Adjust a Walking Pad Belt: Center It and Tighten It',
            description:
              'Adjust a walking pad belt at the 2 rear roller bolts: a 1/4 turn clockwise on the side it drifts toward to center it, equal turns on both to tighten it.',
            badge: 'Guide',
            url: '/how-to-adjust-a-walking-pad-belt/',
          },
          {
            title: 'Best Walking Pad Lubricant (2026): 7 Silicone Picks From $6.98',
            description:
              'The best walking pad lubricant is 100% silicone in a bottle with a long tube: Godora’s 4 oz, 1000 cSt bottle was $8.98. UREVO manuals say 5–10 ml a time.',
            badge: 'Guide',
            url: '/best-walking-pad-lubricant/',
          },
          {
            title: 'Walking Pad Not Working',
            description:
              'Power, safety key, remote, belt and auto-stop: walking pad fixes in the order worth checking.',
            badge: 'Walking pad',
            url: '/walking-pad-not-working/',
          },
          {
            title: 'Walking Pad Belt Slipping or Off-Center',
            description:
              'Lubricate first, then quarter turns on the rear bolts: slipping and drift fixed on walking pads.',
            badge: 'Walking pad',
            url: '/walking-pad-belt-slipping/',
          },
          {
            title: 'Walking Pad Making Noise?',
            description:
              'Squeaks, clicks and hums by when they happen, and what UREVO and WalkingPad advise.',
            badge: 'Walking pad',
            url: '/walking-pad-making-noise/',
          },
          {
            title: 'Walking Pad Overheating',
            description:
              'Run-time limits makers state, thermal cut-outs, dry belts, carpet and power strips.',
            badge: 'Walking pad',
            url: '/walking-pad-overheating/',
          },
          {
            title: 'UREVO Walking Pad Troubleshooting',
            description:
              'Safety-key and wiring codes, belt turns, lubrication, remote and child lock, from UREVO’s own pages.',
            badge: 'UREVO',
            url: '/urevo-walking-pad-troubleshooting/',
          },
          {
            title: 'WalkingPad Troubleshooting',
            description:
              'E01 to E11, SAFE, Press and Rest, remote pairing and CALI belt centring, from WalkingPad.',
            badge: 'WalkingPad',
            url: '/walkingpad-troubleshooting/',
          },
          {
            title: 'Sperax Walking Pad Recall?',
            description:
              'No recall: the CPSC warned owners of four Sperax models to stop using them. What to do.',
            badge: 'Safety',
            url: '/sperax-walking-pad-recall/',
          },
        ],
      },
      {
        name: 'Belt tension & tracking',
        pages: [
          {
            title: 'How to Center a Treadmill Belt',
            description: 'The quarter-turn method — and the thirty seconds of waiting everyone skips.',
            badge: 'How-to',
            url: '/how-to-center-treadmill-belt/',
          },
          {
            title: 'How to Tighten a Treadmill Belt',
            description: 'Quarter turns on the rear bolts, the two-to-three-inch lift test, and why over-tightening costs motors.',
            badge: 'Adjustment',
            url: '/how-to-adjust-treadmill-belt/',
          },
        ],
      },
      {
        name: 'Deep cleaning',
        pages: [
          {
            title: 'How to Clean Under a Treadmill Belt',
            description:
              'The annual deep clean that makes lubrication work — and what the debris you find tells you.',
            badge: 'Annual',
            url: '/how-to-clean-under-treadmill-belt/',
          },
          {
            title: 'How to Vacuum a Motor Compartment',
            description:
              'The most skipped task in treadmill maintenance, done safely — and what not to touch.',
            badge: 'Annual',
            url: '/how-to-vacuum-treadmill-motor-compartment/',
          },
          {
            title: 'How to Move a Treadmill',
            description:
              'Weights, measuring the route, locking the deck, stairs with a dolly, and the checks to do before running.',
            badge: 'Moving',
            url: '/how-to-move-a-treadmill/',
          },
          {
            title: 'How to Clean a Treadmill',
            description:
              'Belt, console, rails and the floor beneath: what to clean with, what to avoid, and disinfecting safely.',
            badge: 'Cleaning',
            url: '/how-to-clean-a-treadmill/',
          },
        ],
      },
      {
        name: 'Wear, cost & lifespan',
        pages: [
          {
            title: 'Treadmill Maintenance Cost',
            description:
              '$15-$40 a year in upkeep against $300-$800 per failure it prevents. The full cost picture.',
            badge: 'Cost',
            url: '/treadmill-maintenance-cost/',
          },
          {
            title: 'How Often to Replace a Treadmill Belt',
            description:
              'Five to ten years maintained, two to three neglected. The five signs, and why the deck goes with it.',
            badge: 'Wear part',
            url: '/how-often-should-a-treadmill-belt-be-replaced/',
          },
          {
            title: 'How to Replace a Treadmill Belt',
            description:
              'Measure the old belt, order the right one, fit it step by step, then tension, centre and break it in.',
            badge: 'How-to',
            url: '/how-to-replace-treadmill-belt/',
          },
          {
            title: 'How Long Do Treadmill Motors Last?',
            description:
              'Motors die of heat, and heat comes from friction — which makes this a property of the owner.',
            badge: 'Lifespan',
            url: '/how-long-do-treadmill-motors-last/',
          },
          {
            title: 'How to Dispose of a Treadmill',
            description:
              'Selling, donating, haul-away, bulk pickup, scrap and junk removal costs, and wiping the console first.',
            badge: 'End of life',
            url: '/how-to-dispose-of-a-treadmill/',
          },
          {
            title: 'Treadmill Belt Replacement Cost',
            description:
              'The belt, the labour and the extras, how to tell a worn belt from a dry one, and when the machine is not worth it.',
            badge: 'Cost',
            url: '/treadmill-belt-replacement-cost/',
          },
          {
            title: 'How Long Do Walking Pads Last?',
            description:
              'Typical lifespans by daily hours, what wears first, warranty lengths and repair-or-replace.',
            badge: 'Walking pads',
            url: '/how-long-do-walking-pads-last/',
          },
          {
            title: 'Make a Cheap Treadmill Last Longer',
            description:
              'Capacity, session length, lubrication, tension, power and placement for budget machines.',
            badge: 'Budget care',
            url: '/how-to-make-a-cheap-treadmill-last-longer/',
          },
        ],
      },
      {
        name: 'Repairs',
        pages: [
          {
            title: 'Treadmill Motor Brushes',
            description:
              'Signs of worn DC motor brushes, how to inspect and replace them safely, and when it’s the commutator.',
            badge: 'Motor',
            url: '/treadmill-motor-brushes/',
          },
          {
            title: 'Treadmill Drive Belt',
            description:
              'Drive belt vs. running belt, signs of slip, tension, replacement steps and ordering the right part.',
            badge: 'Drive belt',
            url: '/treadmill-drive-belt/',
          },
          {
            title: 'Treadmill Repair Guide',
            description:
              'Which faults are DIY, which need a technician, what repairs typically cost, and the repair-or-replace maths.',
            badge: 'Repair',
            url: '/treadmill-repair-guide/',
          },
          {
            title: 'Treadmill Deck Replacement',
            description:
              'How the deck wears, the symptoms, when it can be flipped instead of replaced, and what the job costs.',
            badge: 'Deck',
            url: '/treadmill-deck-replacement/',
          },
          {
            title: 'Treadmill Repair Near Me',
            description:
              'Finding a qualified technician through the manufacturer or independently, typical costs and red flags.',
            badge: 'Repair',
            url: '/treadmill-repair-near-me/',
          },
          {
            title: 'NordicTrack Treadmill Repair',
            description:
              'Warranty claims through iFIT, out-of-warranty options, parts by model number and what common repairs cost.',
            badge: 'NordicTrack',
            url: '/nordictrack-treadmill-repair/',
          },
          {
            title: 'ProForm Treadmill Repair',
            description:
              'Warranty claims through iFIT, service plans, parts by model number and what common repairs cost.',
            badge: 'ProForm',
            url: '/proform-treadmill-repair/',
          },
          {
            title: 'Treadmill Parts: Where to Buy',
            description:
              'How to find your model and serial number, OEM against aftermarket, each brand\'s parts route, and when a part isn\'t worth buying.',
            badge: 'Parts',
            url: '/treadmill-parts/',
          },
        ],
      },
      {
        name: 'Setup & storage',
        pages: [
          {
            title: 'How to Assemble a Treadmill',
            description:
              'Typical assembly times, tools, the console-cable trap, professional assembly costs and first-run checks.',
            badge: 'Assembly',
            url: '/how-to-assemble-a-treadmill/',
          },
          {
            title: 'How to Fold a Treadmill',
            description:
              'Fold and unfold safely, seat the latch and pin, and fix a deck that won’t fold or stay latched.',
            badge: 'How-to',
            url: '/how-to-fold-a-treadmill/',
          },
          {
            title: 'How to Store a Treadmill',
            description:
              'Where to keep it, cleaning, belt tension, covers, humidity and pests, plus a restart checklist.',
            badge: 'Storage',
            url: '/how-to-store-a-treadmill/',
          },
          {
            title: 'Can You Keep a Treadmill in a Garage?',
            description:
              'Cold, condensation, dust, GFCI outlets and concrete floors, and the warranty clause to check first.',
            badge: 'Garage',
            url: '/treadmill-in-garage/',
          },
          {
            title: 'How to Disassemble a Treadmill',
            description:
              'Taking one apart for a move or disposal: tools, the order to work in, the console harness and reassembly.',
            badge: 'Disassembly',
            url: '/how-to-disassemble-a-treadmill/',
          },
          {
            title: 'How to Take Apart a NordicTrack Treadmill',
            description:
              'Incline, power and latch first, then console and uprights, from NordicTrack\'s own manuals.',
            badge: 'NordicTrack',
            url: '/how-to-take-apart-a-nordictrack-treadmill/',
          },
          {
            title: 'How to Pack a Treadmill',
            description:
              'Packing for a move, storage or a return: securing the deck, labelling hardware, and carrier limits.',
            badge: 'Packing',
            url: '/how-to-pack-a-treadmill/',
          },
        ],
      },
    ],
  },
  {
    slug: 'training',
    name: 'Workouts & Training',
    icon: '🏃',
    tagline: 'What to actually do once the machine is in the room.',
    title: 'Treadmill Workouts & Training Guides (2026)',
    metaDescription:
      'How to structure treadmill training — the four session types, interval workouts, pace conversions, heart rate zones, and beginner progressions that people finish.',
    heading: 'What to do once the',
    highlight: 'machine is in the room',
    standfirst:
      'Buying the treadmill is the easy part. These guides cover what to do on it — and the two errors, making every session the same and making every session hard, that end most treadmill habits.',
    intro: [
      'Almost every abandoned treadmill was abandoned for a training reason rather than an equipment one. The two failure patterns look like opposites and share a cause: doing the same moderate session every time until it stops working, or doing hard sessions so often that fatigue accumulates faster than fitness. Both come from having one setting.',
      'The guides here are built around four session types — easy steady, intervals, incline and long — and one rule about how to combine them: most of your week should be genuinely easy, and the hard sessions should be genuinely hard and genuinely rare. That distribution feels wrong to most people, which is precisely why it is worth stating.',
      'Where a topic is health-adjacent, these pages say what they are not. Our author is an exercise physiologist and certified strength and conditioning specialist, not a physician or dietitian, and these guides are general rather than individual coaching. Training guidance here is about how to use a machine consistently, and anything involving a medical condition, medication that affects heart rate, or a history of disordered eating belongs with a professional rather than a review site.',
    ],
    groups: [
      {
        name: 'Start here',
        pages: [
          {
            title: 'Walking Pad Workouts: 6 Sessions You Can Do at a Desk',
            description:
              'Six walking pad workouts for the usual 0.6 to 4 mph range: a desk walk, intervals, a step builder, incline hills, a 10-minute post-meal walk and a long walk.',
            badge: 'Guide',
            url: '/walking-pad-workouts/',
          },
          {
            title: 'How Many Miles Should I Walk on a Treadmill a Day? By Goal',
            description:
              'Most adults need about 1.5 to 3 treadmill miles a day: 30 to 60 minutes at 3 mph meets the 150 to 300 weekly minutes. Step targets equal 2.5 to 4 miles.',
            badge: 'Guide',
            url: '/how-many-miles-should-i-walk-on-a-treadmill-a-day/',
          },
          {
            title: 'Treadmill Walking When Overweight: A Gentle 8-Week Start Plan',
            description:
              'Start with 5-minute walks at an easy pace, build to 10 minutes three times a day, then 150 minutes a week. Slower speed plus incline eases knee load.',
            badge: 'Guide',
            url: '/treadmill-walking-when-overweight/',
          },
          {
            title: 'Treadmill Workouts',
            description:
              'The four session types, how to build a week from them, and how to progress without breaking the habit.',
            badge: 'Pillar guide',
            url: '/treadmill-workouts/',
          },
          {
            title: 'Treadmill With Plantar Fasciitis: Walk, Run or Rest?',
            description:
              'Short, flat, easy treadmill walks are often tolerated with plantar fasciitis; pause running and steep incline, and see a doctor if pain lasts 2 weeks.',
            badge: 'Training guide',
            url: '/treadmill-with-plantar-fasciitis/',
          },
          {
            title: 'Japanese Interval Walking on a Treadmill: The 3-Minute Method',
            description:
              'Japanese interval walking alternates 3 minutes fast and 3 minutes slow, 5 or more times, 4 days a week. Treadmill speeds, an incline version and the research.',
            badge: 'Training guide',
            url: '/japanese-interval-walking-on-a-treadmill/',
          },
          {
            title: 'Should You Run at 1% Incline on a Treadmill? Setting and Science',
            description:
              'Yes for steady and fast runs: a 1% grade (0.6 degrees) matched outdoor running cost at 6.5 to 11.2 mph in a 1996 study. Easy runs and walks do not need it.',
            badge: 'Training guide',
            url: '/should-you-run-at-1-percent-incline/',
          },
          {
            title: 'Walking Pad vs Walking Outside: Steps, Calories and Effort',
            description:
              'At the same speed, a walking pad burns about the same calories as a flat outdoor walk. Most desk walking is 1 to 2 mph, which is light effort, not brisk.',
            badge: 'Training guide',
            url: '/walking-pad-vs-walking-outside/',
          },
          {
            title: 'What Does Incline Mean on a Treadmill? Percent, Levels, Effort',
            description:
              'Treadmill incline is the deck\'s uphill tilt, shown as percent grade: 5 means 5 feet of rise per 100 feet, or 2.9 degrees. Levels, decline and effort explained.',
            badge: 'Training guide',
            url: '/what-does-incline-mean-on-a-treadmill/',
          },
          {
            title: 'How to Use a Walking Pad: 9 Steps, Speeds and Your First Week',
            description:
              'To use a walking pad, clip on the safety key, start at 0.5 to 1 mph, and walk 20 to 30 minutes on day one, building to about an hour a day by day 7.',
            badge: 'Training guide',
            url: '/how-to-use-a-walking-pad/',
          },
          {
            title: 'How Long to Walk on a Walking Pad: 30 Min a Day, 1-Hour Blocks',
            description:
              'Walk 30 to 45 minutes a day at about 2.5 mph or faster to meet the 150-minute weekly target. Desk walking adds more, in blocks of 1 to 2 hours at most.',
            badge: 'Training guide',
            url: '/how-long-to-walk-on-a-walking-pad/',
          },
          {
            title: 'What Incline Should I Run on a Treadmill? 1% to 8% by Run Type',
            description:
              'Most runs belong at 1% incline (0 to 1% is fine for easy jogs); save 4 to 8% for hill repeats. Each 1% of grade adds about 4.5% to the effort of a run.',
            badge: 'Training guide',
            url: '/what-incline-should-i-run-on-a-treadmill/',
          },
          {
            title: 'What Is 15 Incline on a Treadmill? 8.5 Degrees, Levels and Effort',
            description:
              'A 15% treadmill incline is 8.53 degrees: 15 feet of rise per 100 feet, about 783 feet per mile walked. What level 15 means, how hard it is, and 15% vs 12-3-30.',
            badge: 'Training guide',
            url: '/what-is-15-incline-on-a-treadmill/',
          },
          {
            title: 'What Is 10 Incline on a Treadmill? 5.71 Degrees, Rise and Effort',
            description:
              'A 10% treadmill incline is 5.71 degrees: 10 feet of rise per 100 feet, or about 525 feet per mile walked. How hard it is, plus 1%, 12% and 15% compared.',
            badge: 'Training guide',
            url: '/what-is-10-incline-on-a-treadmill/',
          },
          {
            title: 'Treadmill Incline Chart: 0 to 40% in Degrees, Inches and Feet',
            description:
              'Treadmill incline chart, 0 to 40%: 10% is 5.7 degrees, 15% is 8.5 and 40% is 21.8, with deck rise in inches, feet climbed per mile and how to measure yours.',
            badge: 'Training guide',
            url: '/treadmill-incline-chart/',
          },
          {
            title: 'How to Use a Treadmill',
            description:
              'Safety key, straddling the belt, stepping off safely, running form and a first-week plan.',
            badge: 'Beginner',
            url: '/how-to-use-a-treadmill/',
          },
          {
            title: 'How to Start Running on a Treadmill',
            description: 'Walk-run intervals, starting speeds, form on the belt and an eight-week progression.',
            badge: 'Beginner',
            url: '/how-to-start-running-on-a-treadmill/',
          },
          {
            title: 'Warm Up and Cool Down',
            description:
              'How long to warm up and cool down, drills off the belt, and what to do if you feel dizzy.',
            badge: 'Safety',
            url: '/treadmill-warm-up-and-cool-down/',
          },
          {
            title: 'Treadmill Running Form',
            description:
              'Cadence, overstriding, posture, arm swing, where to stand on the belt, and the belt-pulling myth.',
            badge: 'Technique',
            url: '/treadmill-running-form/',
          },
          {
            title: 'Treadmill Workouts for Beginners',
            description:
              'A first four weeks, walking-first then walk-run, with the progression rules and the beginner errors to avoid.',
            badge: 'Beginner',
            url: '/treadmill-workout-for-beginners/',
          },
          {
            title: 'Treadmill Workout Plan',
            description:
              'A 12-week plan in three tracks — walker, beginner runner, runner — with week-by-week speed, incline, minutes and RPE, deloads and strength days.',
            badge: 'Plan',
            url: '/treadmill-workout-plan/',
          },
          {
            title: 'How to Use a Manual Treadmill',
            description:
              'Starting the belt, posture on flat and curved machines, resistance, and stopping safely.',
            badge: 'Manual',
            url: '/how-to-use-a-manual-treadmill/',
          },
        ],
      },
      {
        name: 'Session types',
        pages: [
          {
            title: 'Treadmill Interval Workouts',
            description:
              'Five structures from beginner to hard, and why the belt not slowing when you tire changes how you set the pace.',
            badge: 'Intervals',
            url: '/treadmill-interval-workouts/',
          },
          {
            title: 'The 12-3-30 Treadmill Workout',
            description:
              'What the incline-walking protocol demands, a four-week build-up, and which machines reach 12%.',
            badge: 'Incline',
            url: '/12-3-30-treadmill-workout/',
          },
          {
            title: 'What Is 12 Incline on a Treadmill?',
            description:
              '12% is 6.8 degrees and about 630 feet of climb per mile: what it looks like, how hard it is, and 10% vs 15%.',
            badge: 'Incline',
            url: '/what-is-12-incline-on-a-treadmill/',
          },
          {
            title: 'What Incline Should I Walk On?',
            description:
              '3–6% for most walks, 8–12% for hard sessions, and how to progress without sore calves.',
            badge: 'Incline',
            url: '/what-incline-should-i-walk-on-a-treadmill/',
          },
          {
            title: 'Calf Pain After Incline Walking: Causes and What to Change',
            description:
              'Calf pain after incline walking is usually overload: one study found calf activity up 175% at a 9 degree grade. What to change, and 5 signs to see a doctor.',
            badge: 'Training guide',
            url: '/calf-pain-after-incline-walking/',
          },
          {
            title: 'Walking Backwards on a Treadmill',
            description:
              'Backward walking works quads and calves and tests balance. How to start safely.',
            badge: 'Retro walking',
            url: '/walking-backwards-on-a-treadmill/',
          },
          {
            title: 'Treadmill Hill Workout',
            description:
              'Hill repeats, rolling hills, a progressive climb and a long incline walk, with effort guidance.',
            badge: 'Incline',
            url: '/treadmill-hill-workout/',
          },
          {
            title: 'Treadmill Walking Workouts',
            description:
              'Six structured walking sessions, from steady brisk to hill climb, with speeds, inclines and a six-week plan.',
            badge: 'Walking',
            url: '/treadmill-walking-workouts/',
          },
          {
            title: 'Zone 2 Training on a Treadmill',
            description:
              'Find your zone 2 with the talk test and incline walking, then track drift and progress safely.',
            badge: 'Zone 2',
            url: '/zone-2-training-on-a-treadmill/',
          },
          {
            title: 'Treadmill HIIT Workout',
            description:
              'What HIIT really means, handling the belt lag, five session structures, and what a treadmill needs to do it well.',
            badge: 'HIIT',
            url: '/treadmill-hiit-workout/',
          },
          {
            title: 'Treadmill Sprint Workout',
            description:
              'Mounting at speed safely, why incline sprints suit home machines, session structures and full-recovery rest.',
            badge: 'Sprints',
            url: '/treadmill-sprint-workout/',
          },
          {
            title: 'Incline Walking vs. Running',
            description:
              'Energy cost, impact, muscle emphasis and weight loss compared honestly, and the rail-holding problem.',
            badge: 'Incline',
            url: '/incline-walking-vs-running/',
          },
          {
            title: 'Curved Treadmill Workouts',
            description:
              'Sprint repeats, tempo, resisted pushes and walking intervals built for a self-powered curved belt.',
            badge: 'Curved',
            url: '/curved-treadmill-workouts/',
          },
          {
            title: 'What Is Treadmill Decline Good For?',
            description:
              'Downhill race and hiking prep, eccentric quad loading, how much decline and how to introduce it.',
            badge: 'Decline',
            url: '/what-is-treadmill-decline-good-for/',
          },
        ],
      },
      {
        name: 'By goal',
        pages: [
          {
            title: 'Couch to 5K on a Treadmill',
            description:
              'The nine-week walk-to-run progression, the speeds to set, and what to do when a week is too hard.',
            badge: 'Beginner',
            url: '/couch-to-5k-treadmill/',
          },
          {
            title: 'Treadmill Workouts for Weight Loss',
            description:
              'The honest version — why consistency beats intensity, and why the console calorie count misleads.',
            badge: 'Weight',
            url: '/treadmill-workout-for-weight-loss/',
          },
          {
            title: 'Does a Treadmill Burn Belly Fat?',
            description:
              'No exercise targets belly or thigh fat, but treadmill work helps whole-body and visceral fat loss.',
            badge: 'Myth vs. fact',
            url: '/does-treadmill-burn-belly-fat/',
          },
          {
            title: 'How Long Should I Walk on a Treadmill?',
            description:
              'About 30 minutes on most days for health, more for weight loss, with a beginner plan.',
            badge: 'Duration',
            url: '/how-long-should-i-walk-on-a-treadmill/',
          },
          {
            title: 'Walking on a Treadmill After Eating: How Soon, How Long',
            description:
              'An easy 10 to 15-minute treadmill walk can start soon after a meal and lowers the blood sugar rise. Wait about 2 hours before hard or fast running.',
            badge: 'Training guide',
            url: '/walking-on-treadmill-after-eating/',
          },
          {
            title: 'Marathon Training on a Treadmill',
            description:
              'Long runs indoors: the 1% convention, fuel, heat, the downhill gap and whether your motor can cope.',
            badge: 'Long runs',
            url: '/treadmill-marathon-training/',
          },
          {
            title: 'Benefits of Treadmill Exercise',
            description:
              'The benefits that hold up, from heart fitness to weight-bearing exercise, plus the honest downsides.',
            badge: 'Benefits',
            url: '/benefits-of-treadmill-exercise/',
          },
          {
            title: 'Treadmill Before or After Weights?',
            description:
              'Order by goal, the interference effect kept honest, and sample weekly layouts for strength, running and general fitness.',
            badge: 'Order',
            url: '/treadmill-before-or-after-weights/',
          },
          {
            title: 'Best Treadmill Settings for Fat Loss',
            description:
              'Speed and incline starting points by fitness level, the calorie arithmetic, and how to progress.',
            badge: 'Settings',
            url: '/best-treadmill-settings-for-fat-loss/',
          },
          {
            title: 'Best Weighted Vests for Walking',
            description:
              'Vests for incline walking and rucking on a treadmill, with the capacity and posture rules first.',
            badge: 'Weighted vest',
            url: '/best-weighted-vests-for-walking/',
          },
        ],
      },
      {
        name: 'Reference',
        pages: [
          {
            title: 'Treadmill Pace & Speed Chart',
            description:
              'mph to minutes per mile to km/h, and what each incline grade is worth in flat-running effort.',
            badge: 'Conversions',
            url: '/treadmill-pace-and-speed-chart/',
          },
          {
            title: 'What Does Speed 10 Mean on a Treadmill? 6:00 or 9:39 a Mile',
            description:
              'Speed 10 on a US treadmill is 10 mph, a 6:00 mile. On a km/h console it is 10 km/h: 6.2 mph, a 9:39 mile. Chart of speeds 1 to 12 in both units.',
            badge: 'Training guide',
            url: '/what-does-speed-10-mean-on-a-treadmill/',
          },
          {
            title: 'What Is a Good Mile Time on a Treadmill? By Age and Level',
            description:
              'A good treadmill mile for a 20 to 30 year old is about 7:35 for men and 8:26 for women (50% age grade). Mile times and mph settings by age from 20 to 80.',
            badge: 'Training guide',
            url: '/good-mile-time-on-a-treadmill/',
          },
          {
            title: 'Treadmill Pace Chart With Incline: Flat-Pace Equivalents, 0-15%',
            description:
              'By the ACSM equation, each 1% incline equals about 4.5% more flat speed: 6 mph at 5% feels like an 8:10 flat mile, at 10% a 6:54. Chart for 3-10 mph.',
            badge: 'Training guide',
            url: '/treadmill-pace-chart-with-incline/',
          },
          {
            title: 'Treadmill Speed Chart km/h: Pace per km, mph and 5K Times',
            description:
              'Treadmill speed chart in km/h: 6 km/h is a 10:00 km (3.7 mph), 10 km/h a 6:00 km and 30-minute 5K, 12 km/h a 5:00 km. Every speed from 3 to 20 km/h.',
            badge: 'Training guide',
            url: '/treadmill-speed-chart-km-h/',
          },
          {
            title: 'What Speed Is a 10-Minute Mile?',
            description:
              '6.0 mph, plus 8-, 9- and 12-minute miles, km/h settings and 5K/10K times.',
            badge: 'Running pace',
            url: '/what-speed-is-a-10-minute-mile-on-a-treadmill/',
          },
          {
            title: 'Treadmill Heart Rate Zones',
            description:
              'How the five zones work, why 220-minus-age misleads, and why grip sensors are the wrong instrument.',
            badge: 'Zones',
            url: '/treadmill-heart-rate-zones/',
          },
          {
            title: 'Treadmill Stress Test Explained',
            description:
              'What the exercise ECG looks for, how the Bruce protocol runs, how long it takes and how to prepare.',
            badge: 'Explainer',
            url: '/treadmill-stress-test/',
          },
          {
            title: 'Positive Treadmill Stress Test: What It Means and What Comes Next',
            description:
              'A positive treadmill stress test usually means 1 mm or more of flat or downsloping ST depression during exercise: what it shows, its accuracy, and next steps.',
            badge: 'Training guide',
            url: '/positive-treadmill-stress-test/',
          },
          {
            title: 'How Much Does a Treadmill Stress Test Cost?',
            description:
              'Cash prices, Medicare\'s 2026 rate and insurance, for exercise, echo and nuclear stress tests.',
            badge: 'Cost',
            url: '/how-much-does-a-treadmill-stress-test-cost/',
          },
          {
            title: 'Stress Test Time by Age',
            description:
              'Average Bruce protocol times and METs by age and sex, and how the Duke Treadmill Score is calculated.',
            badge: 'Norms',
            url: '/average-time-on-treadmill-stress-test-by-age/',
          },
          {
            title: 'Duke Treadmill Score Calculator',
            description: 'Calculate the Duke score from Bruce minutes, ST change and angina, with risk groups, worked examples and lookup tables.',
            badge: 'Calculator',
            url: '/duke-treadmill-score/',
          },
          {
            title: 'Buffalo Concussion Treadmill Test',
            description:
              'The BCTT protocol minute by minute, the heart rate threshold, 80-90% exercise targets, the bike test, and why home treadmills can\'t run it.',
            badge: 'Concussion',
            url: '/buffalo-concussion-treadmill-test/',
          },
          {
            title: 'Are Treadmill Calories Accurate?',
            description:
              'Why console calorie counts run high, plus realistic burns per 30 minutes at 150 and 200 lb.',
            badge: 'Calories',
            url: '/are-treadmill-calories-accurate/',
          },
          {
            title: 'Are Treadmills Bad for Your Knees?',
            description:
              'What research says about running and knees, and the treadmill habits that actually cause pain.',
            badge: 'Knees',
            url: '/are-treadmills-bad-for-your-knees/',
          },
          {
            title: 'What Speed Should I Walk On?',
            description:
              'Typical easy, brisk and fast walking speeds, and how to find yours with the talk test.',
            badge: 'Speed',
            url: '/what-speed-should-i-walk-on-a-treadmill/',
          },
          {
            title: 'Why Is My Heart Rate So High on the Treadmill? 9 Common Causes',
            description:
              'Heart rate too high on a treadmill? Usually pace or incline is too hard, the room is hot, or the sensor is off. 9 causes, zones by age and when to slow down.',
            badge: 'Guide',
            url: '/heart-rate-too-high-on-treadmill/',
          },
          {
            title: 'Average Jogging Speed by Age on a Treadmill: 5.1 to 7.3 mph',
            description:
              'Recreational 10K runners averaged 7.3 mph (men) and 6.1 mph (women) at 18-23, falling to 5.8 and 5.1 mph at 65+. Easy treadmill jogs sit slower than that.',
            badge: 'Guide',
            url: '/average-jogging-speed-by-age/',
          },
          {
            title: 'Average Walking Speed on a Treadmill: mph and km/h by Age and Sex',
            description:
              'The average adult walks at about 2.5 to 3 mph (4 to 4.8 km/h), and a brisk treadmill walk is 3 to 3.5 mph. Speeds by age and for women, from gait research.',
            badge: 'Training guide',
            url: '/average-walking-speed-on-a-treadmill/',
          },
          {
            title: 'What Speed Should I Run on a Treadmill? 4 to 10 mph by Level',
            description:
              'Most beginners run 4 to 5.5 mph, regular runners do easy runs at 5 to 6.5 mph and fast runners 7 mph plus. Speeds by level, goal and race time.',
            badge: 'Training guide',
            url: '/what-speed-should-i-run-on-a-treadmill/',
          },
          {
            title: 'Steps in a Mile on a Treadmill',
            description:
              'Steps per mile walking vs. running, with the stride arithmetic and a two-minute way to count your own.',
            badge: 'Steps',
            url: '/how-many-steps-in-a-mile-on-a-treadmill/',
          },
          {
            title: 'How Many Steps in 30 Minutes?',
            description:
              'About 2,900 steps at 2 mph to 3,900 at 4 mph, by speed and height, from walking-cadence research.',
            badge: 'Steps',
            url: '/how-many-steps-on-a-treadmill-in-30-minutes/',
          },
          {
            title: 'Make Treadmill Running Less Boring',
            description:
              'Why treadmill runs drag, and nine fixes: structure, chunking, entertainment, games, a fan and more.',
            badge: 'Motivation',
            url: '/how-to-make-treadmill-running-less-boring/',
          },
          {
            title: 'How to Use a Treadmill Desk',
            description:
              'Desk and monitor height, typing at about 1-2 mph, building up daily minutes, and which tasks work.',
            badge: 'Desk setup',
            url: '/treadmill-desk-guide/',
          },
          {
            title: 'Treadmill Calories Burned',
            description:
              'Estimate tables by speed, incline and body weight, the MET arithmetic behind them, and why the console runs high.',
            badge: 'Calories',
            url: '/treadmill-calories-burned/',
          },
          {
            title: 'How Long Is a Mile on a Treadmill?',
            description:
              'Time per mile at every speed, 5K and 10K times, 10,000 steps in miles and minutes, and distance per 30 minutes.',
            badge: 'Distance',
            url: '/how-long-is-a-mile-on-a-treadmill/',
          },
          {
            title: 'Best Heart Rate Monitors for Treadmill',
            description:
              'Chest straps and arm bands that pair with treadmill consoles and apps, and why they beat the grip sensors.',
            badge: 'Heart rate',
            url: '/best-heart-rate-monitors-for-treadmill/',
          },
          {
            title: 'How to Stay Cool on a Treadmill',
            description:
              'Why indoor sessions run hot, fan placement, room conditions and the warning signs to stop.',
            badge: 'Heat',
            url: '/how-to-stay-cool-on-a-treadmill/',
          },
          {
            title: 'Chest Strap vs. Wrist Heart Rate',
            description:
              'Electrical versus optical sensing, why wrists lag in intervals, and which to trust for zones.',
            badge: 'Heart rate',
            url: '/chest-strap-vs-wrist-heart-rate/',
          },
          {
            title: 'Treadmill Foot Pod Guide',
            description:
              'How a foot pod measures pace, calibrating it against the belt, and when you need one for Zwift.',
            badge: 'Foot pod',
            url: '/treadmill-foot-pod-guide/',
          },
          {
            title: 'How Often to Replace Running Shoes',
            description:
              'The mileage convention, why treadmill wear differs, and the signs a pair is finished.',
            badge: 'Shoes',
            url: '/how-often-to-replace-running-shoes/',
          },
          {
            title: 'Best Running Watches for Treadmill',
            description:
              'Watches with treadmill modes, post-run calibration and foot-pod support, checked model by model.',
            badge: 'Watches',
            url: '/best-running-watches-for-treadmill/',
          },
          {
            title: 'Best Treadmill Workout Apps',
            description:
              'iFIT, Peloton, Zwift, Kinomap and the free options: what each does on a treadmill and what it controls.',
            badge: 'Apps',
            url: '/best-treadmill-workout-apps/',
          },
          {
            title: 'Best Fitness Trackers for a Walking Pad',
            description:
              'Why wrist trackers under-count at a desk, and the trackers and placements that count properly.',
            badge: 'Steps',
            url: '/best-fitness-trackers-for-walking-pad/',
          },
        ],
      },
      {
        name: 'Walking for older adults',
        pages: [
          {
            title: "Is a Treadmill Good for Seniors?",
            description: "Benefits and real risks for older walkers, who should check with a doctor, and the alternatives.",
            badge: 'Seniors',
            url: '/is-a-treadmill-good-for-seniors/',
          },
          {
            title: "What Speed Should a Senior Walk On?",
            description: "Typical walking speeds by age, a safe starting speed and the talk test for older walkers.",
            badge: 'Seniors',
            url: '/treadmill-speed-for-seniors/',
          },
          {
            title: "How Long Should Seniors Walk?",
            description: "Building from 5\u201310 minutes to the 150-minute weekly guideline, with step counts for older adults.",
            badge: 'Seniors',
            url: '/how-long-should-seniors-walk-on-a-treadmill/',
          },
          {
            title: "Treadmill Workout for Seniors",
            description: "A 6-week walking plan with speeds, incline and effort, plus balance work beside the treadmill.",
            badge: 'Seniors',
            url: '/treadmill-workout-for-seniors/',
          },
          {
            title: "Getting On and Off a Treadmill Safely",
            description: "Step-by-step mounting, stopping and stumble recovery, with clearance and step-up height advice.",
            badge: 'Seniors',
            url: '/how-to-get-on-and-off-a-treadmill-safely/',
          },
          {
            title: 'Walking Pad or Treadmill for Seniors?',
            description:
              'Why full-length rails usually beat a low step, and when a walking pad with a handlebar is the better fit.',
            badge: 'Seniors',
            url: '/walking-pad-vs-treadmill-for-seniors/',
          },
          {
            title: "Treadmill Walking With Arthritis",
            description: "Pain rules, speed, incline and session length for knee and hip arthritis, from current guidelines.",
            badge: 'Seniors',
            url: '/treadmill-walking-with-arthritis/',
          },
          {
            title: 'Treadmill Walking for Back Pain: Does It Help, and How Much?',
            description:
              'Usually yes: trials find walking works about as well as other exercise for chronic low back pain, and a 2024 trial delayed relapse from 112 to 208 days.',
            badge: 'Training guide',
            url: '/treadmill-walking-for-back-pain/',
          },
          {
            title: "Treadmill After Knee Replacement",
            description: "When treadmill walking usually starts, first sessions, swelling checks and warning signs.",
            badge: 'Seniors',
            url: '/treadmill-after-knee-replacement/',
          },
          {
            title: "Treadmill After Hip Replacement",
            description: "A typical timeline, hip precautions on the belt, and stepping on and off after surgery.",
            badge: 'Seniors',
            url: '/treadmill-after-hip-replacement/',
          },
        ],
      },
      {
        name: 'Walking for health',
        pages: [
          {
            title: "Treadmill Walking for Diabetes",
            description: "When to walk after meals, how fast and how long, and how to avoid lows on insulin.",
            badge: 'Health',
            url: '/treadmill-walking-for-diabetes/',
          },
          {
            title: 'Treadmill Walking for High Blood Pressure: Pace, Time, Safety',
            description:
              'Yes: regular walking lowers systolic blood pressure by about 4 mm Hg on average. Aim for 150 minutes a week at a brisk pace of 2.5 mph or more, most days.',
            badge: 'Training guide',
            url: '/treadmill-walking-for-high-blood-pressure/',
          },
        ],
      },
      {
        name: 'Common questions, answered',
        pages: [
          {
            title: 'What Muscles Does a Treadmill Work?',
            description:
              'Walking, running, incline and backwards compared — what each loads, and what a treadmill does not train.',
            badge: 'Muscles',
            url: '/what-muscles-does-a-treadmill-work/',
          },
          {
            title: 'What Does Incline Walking Do?',
            description:
              'Heart rate, calories, muscle and joint load at a grade, and the fat-loss question answered honestly.',
            badge: 'Incline',
            url: '/what-does-incline-walking-do/',
          },
          {
            title: 'Does Incline Walking Build Glutes?',
            description:
              'What incline changes for the glutes, where it stops helping, and why strength work still matters.',
            badge: 'Glutes',
            url: '/does-incline-walking-build-glutes/',
          },
          {
            title: 'Walking on a Treadmill With a Weighted Vest: How Heavy to Start',
            description:
              'Start a weighted vest at about 3–5% of body weight (1–3% if new or frail), add 1–2% at a time and stop near 10%. Speed, incline and treadmill limit rules.',
            badge: 'Guide',
            url: '/walking-on-a-treadmill-with-a-weighted-vest/',
          },
          {
            title: 'Is Running on a Treadmill Bad for You?',
            description:
              'The real downsides — heat, monotony, falls, sudden mileage jumps — and the myths that are not.',
            badge: 'Running',
            url: '/is-running-on-a-treadmill-bad-for-you/',
          },
          {
            title: 'Why Do My Feet Go Numb on the Treadmill? 7 Causes and Fixes',
            description:
              'Feet going numb on a treadmill is most often tight laces or snug shoes pressing on a nerve. 7 causes, the fixes to try first and when to see a doctor.',
            badge: 'Training guide',
            url: '/numb-feet-on-treadmill/',
          },
          {
            title: 'Why Do I Feel Sick After Running on a Treadmill? 7 Causes',
            description:
              'Feeling sick after a treadmill run usually comes from stopping too fast, hard efforts, food timing, heat, fluids or low sugar. Walk 5-10 minutes to cool down.',
            badge: 'Training guide',
            url: '/nausea-after-treadmill/',
          },
          {
            title: 'Dizzy After Getting Off a Treadmill? 6 Causes and What to Do',
            description:
              'Usually one of 6 causes: a harmless "floor is moving" after-effect, or a blood pressure dip from stopping suddenly, heat, dehydration, low sugar or medicine.',
            badge: 'Training guide',
            url: '/dizzy-after-treadmill/',
          },
          {
            title: 'Shin Splints From the Treadmill: 6 Causes and How to Recover',
            description:
              'Treadmill shin splints usually come from doing too much too soon, not the belt. Expect 2 to 4 weeks off running, then a slow return; see a doctor if it worsens.',
            badge: 'Training guide',
            url: '/shin-splints-from-treadmill/',
          },
          {
            title: 'Is Treadmill Walking the Same as Outside?',
            description:
              'Where belt walking matches the pavement and where it does not: surface, stride, balance and tracking.',
            badge: 'Walking',
            url: '/is-walking-on-a-treadmill-the-same-as-walking-outside/',
          },
          {
            title: 'How Long Should I Run on a Treadmill?',
            description:
              'Session lengths by goal and experience, the weekly guideline figures, and how to build up safely.',
            badge: 'Duration',
            url: '/how-long-should-i-run-on-a-treadmill/',
          },
          {
            title: 'Can You Use a Treadmill Every Day?',
            description:
              'Daily walking versus daily running, rest and easy days, warning signs, and what daily use does to the machine.',
            badge: 'Frequency',
            url: '/can-you-use-a-treadmill-every-day/',
          },
          {
            title: 'Should You Hold the Handrails?',
            description:
              'When holding on is the right call, what habitual gripping costs, and how to wean off it.',
            badge: 'Handrails',
            url: '/should-you-hold-the-handrails-on-a-treadmill/',
          },
          {
            title: 'Can You Walk Barefoot on a Treadmill?',
            description:
              'Friction, heat, toes near the hood and hygiene — the risks, and what to wear instead.',
            badge: 'Footwear',
            url: '/can-you-walk-barefoot-on-a-treadmill/',
          },
          {
            title: 'What Are METs on a Treadmill?',
            description:
              'What the console MET figure means, the standard equations behind it, and turning METs into calories.',
            badge: 'METs',
            url: '/what-are-mets-on-a-treadmill/',
          },
          {
            title: 'Does a Tracker Count Steps on a Treadmill?',
            description:
              'Why wrist trackers usually do, why holding the rails stops them, and why watch and console distance disagree.',
            badge: 'Trackers',
            url: '/does-a-fitness-tracker-count-steps-on-a-treadmill/',
          },
          {
            title: 'Do Walking Pads Help You Lose Weight?',
            description:
              'What slow all-day walking adds in calories, why it is a modest lever, and how to make it count.',
            badge: 'Walking pad',
            url: '/do-walking-pads-help-you-lose-weight/',
          },
        ],
      },
    ],
  },
  {
    slug: 'home-gym',
    name: 'Home Gym',
    icon: '🏋️',
    tagline: 'The rest of the room: racks, weights, cardio machines and recovery.',
    title: 'Home Gym Equipment Reviews and Buying Guides (2026)',
    metaDescription:
      'Home gym equipment reviews: cardio machines, ellipticals, squat racks, lifting platforms, cable machines, dumbbells, recovery tools and accessories, checked product by product.',
    heading: 'Home gym equipment,',
    highlight: 'checked before it is recommended',
    standfirst:
      'A treadmill is often the first machine in a home gym, rarely the last. These guides cover the rest of the room with the same rules: products confirmed as on sale, figures cross-checked, and nothing claimed that was not checked.',
    intro: [
      'Most home gyms are built in the wrong order. The expensive machine arrives first, and the cheap things that decide whether it gets used — flooring, a bench, somewhere to put the weights — arrive later or never. The pillar guide sets out a buying order that starts with what you will use most and leaves the specialist kit for when the habit is established.',
      'Strength equipment carries different risks from cardio machines. A rack has to be anchored the way its maker specifies, safeties have to be set at the right height, and a heavy rack or platform in an upstairs room is a floor-loading question as much as a fitness one. Every strength guide here covers those points before it recommends anything.',
      'The product rules are the same as on our treadmill roundups. Each product was confirmed as currently sold, each printed figure was checked against the maker or a major retailer and an independent source, any figure the sources disagreed on was left out, and every brand was checked against the CPSC recall database. We have not tested these products, and the pages say so.',
    ],
    groups: [
      {
        name: 'Start here',
        pages: [
          {
            title: 'Home Workout Equipment Reviews',
            description:
              'The best pick in each core category, the equipment types explained, and how to read an equipment review honestly.',
            badge: 'Pillar',
            url: '/home-workout-equipment-reviews/',
          },
          {
            title: 'Commercial Gym Equipment',
            description:
              'What commercial-grade really means, quote-only pricing, power and warranty terms, and when it is worth it at home.',
            badge: 'Commercial',
            url: '/commercial-gym-equipment/',
          },
        ],
      },
      {
        name: 'Cardio machines',
        pages: [
          {
            title: 'Best Cardio Machines for Home',
            description:
              'Treadmill, bike, rower, elliptical, air bike and stepper picks, and which gym machines translate to a home.',
            badge: 'Cardio',
            url: '/best-cardio-machines-for-home/',
          },
          {
            title: 'Stepper Buying Guide',
            description:
              'Mini, twist, handlebar and full-size steppers: what each costs and suits, hydraulic time limits, calories and recalls.',
            badge: 'Steppers',
            url: '/stepper-buying-guide/',
          },
          {
            title: 'Best Elliptical Machines for Home',
            description:
              'Stride length, drive position, ceiling height and noise, with picks across price points.',
            badge: 'Elliptical',
            url: '/best-elliptical-machines-for-home/',
          },
          {
            title: 'Best Exercise Bikes',
            description: 'Five upright and indoor cycling bikes: magnetic vs friction, fit, apps and recalls.',
            badge: 'Bikes',
            url: '/best-exercise-bikes/',
          },
          {
            title: 'Best Peloton Alternatives',
            description: 'Bikes that replace a Peloton, and what Peloton App+ costs on them versus All-Access.',
            badge: 'Bikes',
            url: '/best-peloton-alternatives/',
          },
          {
            title: 'Best Smart Bike Trainers',
            description: 'Direct-drive and wheel-on trainers for your own bike: axles, cassettes, ERG and FTMS.',
            badge: 'Trainers',
            url: '/best-smart-bike-trainers/',
          },
          {
            title: 'Best Recumbent Bikes',
            description: 'Five recumbents compared on step-through access, seat travel, capacity and footprint.',
            badge: 'Bikes',
            url: '/best-recumbent-bikes/',
          },
          {
            title: 'Best Rowing Machines',
            description: 'Air, water, magnetic and hydraulic rowers, inseam fit, storage and the RW900 recall.',
            badge: 'Rowers',
            url: '/best-rowing-machines/',
          },
          {
            title: 'Best Under-Desk Ellipticals',
            description: 'Seated ellipticals and desk bikes, knee clearance, chair rolling and what calories mean.',
            badge: 'Desk',
            url: '/best-under-desk-ellipticals/',
          },
          {
            title: 'Best Rebounders',
            description: 'Six rebounders: bungee vs springs, frame size, weight limits, handlebars, ceiling height.',
            badge: 'Rebounders',
            url: '/best-rebounders/',
          },
          {
            title: 'Best Vibration Plates',
            description: 'Five plates by motion type: oscillating vs lineal, Hz, weight limits, who should not use one.',
            badge: 'Vibration',
            url: '/best-vibration-plates/',
          },
          {
            title: 'Shocking Exercise Equipment Reviews',
            description: 'EMS ab belts, TENS/EMS stimulators and a vibration plate: what each does and who should skip them.',
            badge: 'EMS',
            url: '/shock-exercise-equipment-reviews/',
          },
          {
            title: 'Best Exercise Bikes for Seniors',
            description: 'Step-through recumbents, an upright and a pedal exerciser chosen for easy, safe access.',
            badge: 'Seniors',
            url: '/best-exercise-bikes-for-seniors/',
          },
          {
            title: 'Best Ellipticals for Seniors',
            description: 'Low step-up standing ellipticals and seated cross trainers for older users.',
            badge: 'Seniors',
            url: '/best-ellipticals-for-seniors/',
          },
          {
            title: 'Best Recumbent Ellipticals',
            description: 'Seated cross trainers compared: stepping motion, arm handles, swivel seats and footprint.',
            badge: 'Seated',
            url: '/best-recumbent-ellipticals/',
          },
          {
            title: 'Best Air Bikes',
            description: 'Seven fan bikes, from AirDyne to AssaultBike and Rogue Echo: belt vs chain, noise, size.',
            badge: 'Air bike',
            url: '/best-air-bikes/',
          },
          {
            title: 'Best Compact Ellipticals',
            description: 'Five ellipticals 37 to 58 in. long: the stride trade-off and ceiling sums for tall users.',
            badge: 'Compact',
            url: '/best-compact-ellipticals/',
          },
          {
            title: 'Best Folding Exercise Bikes',
            description: 'Five X-frame folding bikes: folded size, weight-limit claims, seats and stability.',
            badge: 'Folding',
            url: '/best-folding-exercise-bikes/',
          },
          {
            title: 'Best Vertical Climbers',
            description: 'Five vertical climbers from $170 to $6,900, with ceiling height checks explained.',
            badge: 'Climber',
            url: '/best-vertical-climbers/',
          },
        ],
      },
      {
        name: 'Strength',
        pages: [
          {
            title: 'Best Squat Racks for a Home Gym',
            description:
              'Folding, half and full racks, 2x3 versus 3x3 uprights, ceiling height and anchoring.',
            badge: 'Racks',
            url: '/best-squat-racks-for-home-gym/',
          },
          {
            title: 'Best Lifting Platforms',
            description:
              'Platforms, drop pads and the stall-mat route, and what each does for floors and noise.',
            badge: 'Platform',
            url: '/best-lifting-platforms/',
          },
          {
            title: 'Best Cable Machines for a Home Gym',
            description:
              'Functional trainers, rack attachments and digital machines, and what a 2:1 pulley ratio means.',
            badge: 'Cable',
            url: '/best-cable-machines-for-home-gym/',
          },
          {
            title: 'Best Converging Chest Press Machines',
            description:
              'Converging versus parallel paths, plate-loaded versus selectorized, and the space they need.',
            badge: 'Chest press',
            url: '/best-converging-chest-press-machines/',
          },
          {
            title: 'Best Adjustable Dumbbells',
            description:
              'Dial, pin, twist and plate-loaded designs, the honest pros and cons, and adjustable versus fixed.',
            badge: 'Dumbbells',
            url: '/best-adjustable-dumbbells/',
          },
          {
            title: 'Best Home Gym Machines',
            description: 'Stack, rod and bodyweight all-in-one gyms, with real resistance, ceiling and floor checks.',
            badge: 'All-in-one',
            url: '/best-home-gym-machines/',
          },
          {
            title: 'Best Smart Home Gyms',
            description: 'Tonal, Speediance, Voltra and Tempo: wall needs, digital resistance and membership costs.',
            badge: 'Smart',
            url: '/best-smart-home-gyms/',
          },
          {
            title: 'Best Weight Benches',
            description: 'FID, flat, stowable and folding benches: capacity claims, pad height, pad gap, rack fit.',
            badge: 'Benches',
            url: '/best-weight-benches/',
          },
          {
            title: 'Best Power Towers',
            description: 'Freestanding pull-up and dip stations: ratings vs reality, bar height, tipping, assembly.',
            badge: 'Towers',
            url: '/best-power-towers/',
          },
          {
            title: 'Best Pull-Up Bars',
            description: 'Doorway, wall and ceiling bars: door frame and trim fit, studs, weight limits, safety.',
            badge: 'Pull-up',
            url: '/best-pull-up-bars/',
          },
          {
            title: 'Best Resistance Bands',
            description: 'Six bands by type: tube sets, power loops, mini, fabric hip and latex-free therapy bands.',
            badge: 'Bands',
            url: '/best-resistance-bands/',
          },
          {
            title: 'Best Folding Squat Racks',
            description: 'Wall-mounted folding racks: studs, stringers, folded depth, ceiling, safeties, pull-ups.',
            badge: 'Folding rack',
            url: '/best-folding-squat-racks/',
          },
          {
            title: 'Best Barbells',
            description: 'Seven Olympic bars by tensile strength, sleeves, knurl, 15 kg options and rack fit.',
            badge: 'Barbell',
            url: '/best-barbells/',
          },
          {
            title: 'Best Bumper Plates',
            description: 'Six bumper sets by bounce, plate width, weight tolerance and price per pound.',
            badge: 'Plates',
            url: '/best-bumper-plates/',
          },
          {
            title: 'Best Weight Plates',
            description: 'Iron and coated Olympic plates by tolerance, grip handles and price per pound.',
            badge: 'Plates',
            url: '/best-weight-plates/',
          },
          {
            title: 'Best Trap Bars',
            description: 'Open vs closed hex bars, handle height, sleeve length, rack fit and the room they need.',
            badge: 'Bar',
            url: '/best-trap-bars/',
          },
          {
            title: 'Best Safety Squat Bars',
            description: 'Camber, pads, handles, bar weight and whether the SSB actually sits in your J-cups.',
            badge: 'Bar',
            url: '/best-safety-squat-bars/',
          },
          {
            title: 'Best Smith Machines',
            description: 'Standalone, all-in-one and rack-attachment Smith machines, and what bar path means.',
            badge: 'Machine',
            url: '/best-smith-machines/',
          },
          {
            title: 'Best Leg Press Machines',
            description: '45-degree, vertical, lever and combo leg presses, with sled weight and floor checks.',
            badge: 'Legs',
            url: '/best-leg-press-machines/',
          },
          {
            title: 'Best Hack Squat Machines',
            description: 'Dedicated, combo, pendulum and lever hack squats, with angle and shoulder-pad fit.',
            badge: 'Legs',
            url: '/best-hack-squat-machines/',
          },
          {
            title: 'Best Leg Extension Machines',
            description: 'Six leg extension machines and attachments, with knee alignment and fit explained.',
            badge: 'Legs',
            url: '/best-leg-extension-machines/',
          },
          {
            title: 'Best Hip Thrust Machines',
            description: 'Plate-loaded, band and bench hip thrust picks, with band vs plate and footprint explained.',
            badge: 'Glutes',
            url: '/best-hip-thrust-machines/',
          },
          {
            title: 'Best Adjustable Kettlebells',
            description: 'Dial, pin and plate-loaded kettlebells on Amazon, with weight steps, rattle and recalls.',
            badge: 'Kettlebell',
            url: '/best-adjustable-kettlebells/',
          },
          {
            title: 'Best Dumbbell Sets',
            description: 'Five fixed sets with racks: rubber vs urethane, price per pound and floor loading.',
            badge: 'Dumbbells',
            url: '/best-dumbbell-sets/',
          },
          {
            title: 'Best Plyo Boxes',
            description: 'Soft, wood, steel and stackable foam boxes: heights, stability and shin safety.',
            badge: 'Plyo',
            url: '/best-plyo-boxes/',
          },
        ],
      },
      {
        name: 'Recovery, boxing & accessories',
        pages: [
          {
            title: 'Best Knee Braces for Walking',
            description:
              'Six sleeves, hinged braces and straps matched to knee problems, from a $12 strap to the $80 GenuTrain.',
            badge: 'Knees',
            url: '/best-knee-braces-for-walking/',
          },
          {
            title: 'Best Recovery Tools for Weightlifters',
            description:
              'Massage guns, rollers, balls and compression, and the plain evidence picture behind them.',
            badge: 'Recovery',
            url: '/best-recovery-tools-for-weightlifters/',
          },
          {
            title: 'Best Boxing Equipment for Home',
            description:
              'Bags, stands, gloves and wraps, plus mounting and apartment noise.',
            badge: 'Boxing',
            url: '/best-boxing-equipment-for-home/',
          },
          {
            title: 'Best Home Gym Accessories',
            description:
              'The accessories worth buying, and the ones that are commonly oversold.',
            badge: 'Accessories',
            url: '/best-home-gym-accessories/',
          },
          {
            title: 'Best Massage Guns',
            description: 'Six massage guns compared on stroke depth, noise, battery and safety, from $80 to $330.',
            badge: 'Recovery',
            url: '/best-massage-guns/',
          },
          {
            title: 'Best Foam Rollers',
            description: 'Six foam rollers by firmness, texture and length, plus two vibrating rollers.',
            badge: 'Recovery',
            url: '/best-foam-rollers/',
          },
          {
            title: 'Best Inversion Tables',
            description: 'Five tables on Amazon, their ankle locks and angle stops, and who must not invert.',
            badge: 'Recovery',
            url: '/best-inversion-tables/',
          },
          {
            title: 'Best Yoga Mats',
            description: 'Seven yoga and exercise mats by material, thickness, grip and weight, all on Amazon.',
            badge: 'Mats',
            url: '/best-yoga-mats/',
          },
          {
            title: 'Best Balance Boards',
            description: 'Wobble, rocker, roller and standing-desk boards, with difficulty, weight limits and safety.',
            badge: 'Balance',
            url: '/best-balance-boards/',
          },
          {
            title: 'Best Jump Ropes',
            description: 'Speed, weighted, smart and cordless ropes, plus sizing, floors and calorie estimates.',
            badge: 'Cardio',
            url: '/best-jump-ropes/',
          },
          {
            title: 'Best Gym Flooring',
            description: 'Rubber tiles, sheets, rolls and foam by use, plus stall mats, smell, damp and cost.',
            badge: 'Flooring',
            url: '/best-gym-flooring/',
          },
          {
            title: 'Best Compression Boots',
            description: 'Normatec, JetBoots and a $100 leg massager: chambers, sizing and who should not use them.',
            badge: 'Recovery',
            url: '/best-compression-boots/',
          },
          {
            title: 'Best Zero Gravity Massage Chairs',
            description: 'Five chairs by track, height and weight limits, wall clearance, delivery and warranty.',
            badge: 'Recovery',
            url: '/best-zero-gravity-massage-chairs/',
          },
          {
            title: 'Best Punching Bags',
            description: 'Hanging heavy bags and freestanding bags, with mounting, base fill and noise.',
            badge: 'Boxing',
            url: '/best-punching-bags/',
          },
          {
            title: 'Best Home Saunas',
            description: 'Five indoor infrared saunas: 120V circuits, footprint, wood, heaters, EMF claims, safety.',
            badge: 'Sauna',
            url: '/best-home-saunas/',
          },
          {
            title: 'Best Outdoor Saunas',
            description: 'Barrel and cabin saunas: foundations, 240V wiring, permits, wood vs electric heat.',
            badge: 'Sauna',
            url: '/best-outdoor-saunas/',
          },
          {
            title: 'Best Cold Plunges',
            description: 'Ice baths and chilled tubs: GFCI power, water care, floor loads and cold-shock safety.',
            badge: 'Cold plunge',
            url: '/best-cold-plunges/',
          },
        ],
      },
      {
        name: 'Fitness tech',
        pages: [
          {
            title: 'Best Fitness Trackers',
            description: 'Seven bands, watches and rings on Amazon, with subscriptions, battery and accuracy explained.',
            badge: 'Trackers',
            url: '/best-fitness-trackers/',
          },
          {
            title: 'Best Smart Scales',
            description: 'Five body fat scales on Amazon, what bioimpedance can tell you, and who should not use it.',
            badge: 'Scales',
            url: '/best-smart-scales/',
          },
        ],
      },
      {
        name: 'Product reviews',
        pages: [
          {
            title: 'GymProLuxe Review',
            description:
              'What we could and could not verify about the seller and its products before you buy.',
            badge: 'Review',
            url: '/gymproluxe-review/',
          },
          {
            title: 'LifePro Waver Vibration Plate Review',
            description:
              'The specifications checked, the marketing claims read carefully, and who should ask a doctor first.',
            badge: 'Review',
            url: '/lifepro-waver-vibration-plate-review/',
          },
        ],
      },
      {
        name: 'Black Friday 2026',
        pages: [
          {
            title: 'Black Friday Home Gym Deals 2026',
            description:
              'One pick per category worth watching this Black Friday, which categories really get discounted, and the recalls to avoid.',
            badge: 'Black Friday',
            url: '/black-friday-home-gym-deals/',
          },
          {
            title: 'Black Friday Elliptical Deals 2026',
            description:
              'Ellipticals worth watching across full-size, compact and seated designs, and the stride length to check before any deal.',
            badge: 'Ellipticals',
            url: '/black-friday-elliptical-deals/',
          },
          {
            title: 'Black Friday Exercise Bike Deals 2026',
            description:
              'Spin, recumbent, air and folding bikes worth watching, and how to value a bundled subscription.',
            badge: 'Bikes',
            url: '/black-friday-exercise-bike-deals/',
          },
        ],
      },
    ],
  },
  {
    slug: 'tools',
    name: 'Tools & Calculators',
    icon: '🧮',
    // No calculators are built yet, so the hub is kept out of the index until
    // it has destinations of its own rather than pointers to articles.
    noindex: true,
    tagline: 'Interactive answers to the three questions that need arithmetic.',
    title: 'Treadmill Tools & Calculators',
    metaDescription:
      'Planned Treadmill Reviews USA calculators for room fit, running cost and model selection — with the guides that answer each question in full today.',
    heading: 'Tools and',
    highlight: 'calculators',
    standfirst:
      'Three treadmill questions need arithmetic rather than prose. Until the calculators land, the guides below answer each one in full.',
    intro: [
      'Most treadmill decisions are judgement calls, but three are pure arithmetic: whether a given machine fits your room once you include the clearance behind it, what it will add to your electricity bill at your rate and usage, and which model matches your height, weight, pace and budget.',
      'Interactive versions of all three are in progress. This page is the home they will land on, and it is deliberately excluded from search until they exist — a hub that only points elsewhere is not worth indexing.',
      'In the meantime, each guide below answers its question completely, including the figures a calculator would use.',
    ],
    groups: [
      {
        name: 'Answered by a guide today',
        pages: [
          {
            title: 'Will It Fit? Dimensions & Space',
            description:
              'Footprint, the six feet of clearance behind the deck, ceiling height for incline, and the delivery route.',
            badge: 'Space calculator → guide',
            url: '/treadmill-dimensions-space-requirements/',
          },
          {
            title: 'What Will It Cost to Run?',
            description:
              'Real draw figures in watts, the monthly cost at typical rates, and the circuit advice that matters.',
            badge: 'Cost calculator → guide',
            url: '/treadmill-electricity-usage/',
          },
          {
            title: 'Which Treadmill Should I Buy?',
            description:
              'The routing guide that narrows the field by budget, room, stride and how you will actually use it.',
            badge: 'Selector → guide',
            url: '/what-treadmill-should-i-buy/',
          },
        ],
      },
    ],
  },
];

export const SECTIONS_BY_SLUG = new Map(SECTIONS.map((section) => [section.slug, section]));

export function getSection(slug: string): Section {
  const section = SECTIONS_BY_SLUG.get(slug);
  if (!section) throw new Error(`Unknown section: ${slug}`);
  return section;
}

/** Total number of articles a hub links to, used in its standfirst. */
export function pageCount(section: Section): number {
  return section.groups.reduce((total, group) => total + group.pages.length, 0);
}
