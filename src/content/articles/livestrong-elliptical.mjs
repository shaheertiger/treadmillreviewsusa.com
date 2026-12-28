const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const table = (head, rows) => `<div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>${head.map((h) => `<th class="${th}">${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
${rows.map((r) => `              <tr>${r.map((c) => `<td class="${td}">${c}</td>`).join('')}</tr>`).join('\n')}
            </tbody>
          </table></div>`;

export default {
  slug: 'livestrong-elliptical',
  title: 'LIVESTRONG Elliptical: All 7 Models, Specs, Status and Parts',
  description:
    'A LIVESTRONG elliptical is one of 7 models (LS7.9E to LS15.0E) built by Johnson Health Tech from 2009. None is sold new; see specs, weight limits and parts.',
  crumbLabel: 'LIVESTRONG Elliptical',
  breadcrumb: { name: 'Brands', url: '/brands/' },
  kicker: 'Brand Guide',
  updated: 'December 2026',
  updatedLong: 'December 28, 2026',
  published: '2026-12-17',
  modified: '2026-12-28',
  socialProof: '1.6k',
  h1: ['LIVESTRONG Elliptical:', 'The LS13.0E, Every Model, Parts and Status'],
  standfirst:
    'LIVESTRONG ellipticals were built by Johnson Health Tech, the company behind Horizon, under a licence that began in 2009. The LS13.0E and the rest of the range are no longer sold new; this guide covers which models existed, what their manuals confirm, which parts are still listed and what to buy instead.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'Every Model', href: '#models' },
  ],
  tags: [
    'livestrong elliptical',
    'livestrong ls13.0e',
    'livestrong ls13.0e discontinued',
    'livestrong elliptical parts',
    'livestrong elliptical manual',
    'used livestrong elliptical',
  ],
  stickyCta: { text: 'Read the Short Answer', link: '#short-answer' },
  lead: `People looking up a LIVESTRONG elliptical in 2026 usually have one of three questions: can I
          still buy an LS13.0E new, is the one in my basement (or on a resale listing) any good, and
          where do I get a part or a manual for it? The answers are no, probably yes for its age, and
          from the same specialist parts suppliers and manual archives that still carry the LIVESTRONG
          treadmills. Below we set out the two generations of LIVESTRONG ellipticals as Johnson's own
          manuals describe them, the 2010 pedal recall that affected the first generation, what the
          parts catalogue showed on 17 December 2026, and the current machines that come closest to
          an LS13.0E. Where a figure is not in a source we could read, we say so rather than guess.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'Is the LIVESTRONG LS13.0E Still Available? The Short Answer',
      html: `          <p>
            <strong>No. The LIVESTRONG LS13.0E is discontinued and is not sold new in the US in 2026;
            Johnson Health Tech, which built every LIVESTRONG elliptical under licence from 2009, no
            longer sells exercise equipment under the LIVESTRONG name.</strong> An LS13.0E you see
            for sale now is a used machine, and the original warranty does not pass to you. Our
            <a href="/livestrong-treadmill/" class="text-[#0F62FE] font-medium">livestrong treadmill</a>
            guide covers the same licence, the same maker and the treadmill side of the range.
          </p>
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>Two generations:</strong> the 2009 LS7.9E, LS9.9E and LS12.9E, then the
            LS8.0E, LS10.0E and LS13.0E (manual copyright 2010), joined by the LS15.0E in the 2012
            manual.</li>
            <li><strong>LS13.0E in one line:</strong> 350 lb (159 kg) maximum user weight, a powered
            incline, a fan, speakers and a USB port, with a lifetime frame warranty for the original
            owner, per Johnson's owner's manual.</li>
            <li><strong>Parts:</strong> on 17 December 2026 a large US <a href="/treadmill-parts/" class="text-[#0F62FE] font-medium" data-autolink>parts supplier</a> still listed
            about 200 parts for the 2011 LS13.0E, with 8 marked no longer available, including the
            left pedal, the left pedal arm and the flywheel set.</li>
            <li><strong>Recall:</strong> the first-generation LS7.9E, LS9.9E and LS12.9E were
            recalled in January 2010 because a foot pedal could come loose. The second generation
            was not part of that recall.</li>
            <li><strong>Buying new instead:</strong> the closest current machines to an LS13.0E are
            full-size ellipticals with a 20-inch stride, a power incline and a 350 lb rating, such as
            the SOLE E35 ($1,699.99 on Amazon, 17 Dec 2026).</li>
          </ul>
          <p>
            If you own one that works, keep it. If you are looking at a used one, check the pedals
            and pedal arms first, because that is where the parts have started to run out. Faults
            shared with the treadmills, such as a <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium" data-autolink>dead console</a> or no power, are covered in our
            <a href="/livestrong-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">LIVESTRONG treadmill troubleshooting</a>
            guide, and the elliptical-specific checks from Johnson's service manual are further down
            this page.
          </p>`,
    },
    {
      id: 'who-made-them',
      heading: 'Who Made LIVESTRONG Ellipticals?',
      html: `          <p>
            Johnson Health Tech North America, the US arm of the Taiwanese manufacturer Johnson Health
            Tech. Every LIVESTRONG elliptical manual we read carries a Johnson copyright: the
            first-generation manual says "© 2009 Johnson Health Tech North America", and the later
            ones say "© 2010 Johnson Health Tech" and "© 2012 Johnson Health Tech". Johnson took
            the LIVESTRONG licence for fitness equipment in 2009, and the first products were
            treadmills, ellipticals and an indoor cycle.
           For the size of every model, folded and taken apart, see our guide to <a href="/livestrong-treadmill-dimensions/" class="text-[#0F62FE] font-medium">LIVESTRONG treadmill dimensions</a>. For the top model of the 2012 range, with its touchscreen engineering mode and the motor-board blink codes behind sudden stops, see our <a href="/livestrong-ls15-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS15.0T treadmill</a> guide. The entry model of the range has its own page: our <a href="/livestrong-ls8-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS8.0T treadmill</a> guide covers its 325 lb limit, eight programs, warranty and engineering mode from Johnson's own manuals.</p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Where they were sold</h3>
          <p>
            The US Consumer Product Safety Commission's 2010 recall notice, as reproduced by the
            Justia recall archive, says the first ellipticals were sold at "sporting goods stores
            nationwide and online at www.livestrongfitness.com and www.dickssportinggoods.com"
            from October 2009. <a href="/dicks-sporting-goods-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Dick's Sporting Goods</a> was the launch retailer for the whole range.
            That is why most LIVESTRONG ellipticals in the US were bought from Dick's, and why
            receipts and old product pages tend to come from there.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Same factory as Horizon</h3>
          <p>
            The ellipticals were built alongside Johnson's Horizon Fitness range, and the two shared
            parts. The clearest evidence is the 2010 recall itself, which covered Horizon and
            LIVESTRONG ellipticals together, and the parts catalogue, where the LIVESTRONG LS10.0E,
            LS13.0E and LS15.0E all list the same resistance motor (part 49019131) and the same 110 V
            incline motor (49010670). Shared parts are a large part of why these machines can still
            be repaired more than a decade after they left the shops.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Why the name went away</h3>
          <p>
            We found no announcement of the licence ending, so we cannot date it. Our parent guide
            notes that independent review sites describe the LIVESTRONG equipment line as
            discontinued, with Johnson no longer selling equipment under the name. The latest
            elliptical manual we found is the 2012 edition covering the LS10.0E, LS13.0E and
            LS15.0E, and the latest elliptical versions in the parts catalogue are 2012 models. We
            have not found a LIVESTRONG elliptical dated later than that.
          </p>
          <p>
            Johnson itself is very much active. It still makes ellipticals and treadmills under
            Horizon and Matrix, and since 2024 it has owned Bowflex and Schwinn; our
            <a href="/bowflex/" class="text-[#0F62FE] font-medium">Bowflex brand page</a> covers that
            acquisition. None of Johnson's current brands will treat a LIVESTRONG elliptical as its
            own product under warranty, but the shared engineering is why a Schwinn or Horizon
            elliptical is the natural place to look for a replacement from the same maker.
          </p>`,
    },
    {
      id: 'models',
      heading: 'Every LIVESTRONG Elliptical Model',
      html: `          <p>
            ManualsLib, the public manual archive, lists eight LIVESTRONG elliptical model names:
            LS7.9E, LS8.0E, LS9.9E, LS10.0E, LS12.9E, LS13.0E, LS13.0E-02 and LS15.0E. They fall into
            two generations. The table gives what Johnson's own owner's manuals state; blank cells
            mean the manual pages we could read did not give the figure.
          </p>
          ${table(
            ['Model', 'Generation', 'Max user weight', 'Incline', 'Parts and electronics warranty', 'Labour warranty'],
            [
              ['LS7.9E', '2009', '300 lb (136 kg)', 'Not stated', 'Not stated in pages read', '1 year'],
              ['LS9.9E', '2009', '325 lb (147 kg)', 'Not stated', 'Not stated in pages read', '1 year'],
              ['LS12.9E', '2009', '350 lb (159 kg)', 'Not stated', 'Not stated in pages read', '2 years'],
              ['LS8.0E', '2010', '300 lb (136 kg)', 'Manual, by lever', '1 year', 'Not stated in pages read'],
              ['LS10.0E', '2010 / 2012', '325 lb (147 kg)', 'Powered', '3 years', '1 year'],
              ['LS13.0E', '2010 / 2012', '350 lb (159 kg)', 'Powered', '5 years', '2 years'],
              ['LS15.0E', '2012', '350 lb (159 kg)', 'Powered', '5 years', '2 years'],
            ]
          )}
          <p>
            Sources: the 2009 LS7.9E / LS9.9E / LS12.9E owner's manual for the first three rows; the
            2010 LS8.0E / LS10.0E / LS13.0E owner's manual for the LS8.0E; and the 2012 LS10.0E /
            LS13.0E / LS15.0E owner's manual for the last three. The 2012 manual gives the frame a lifetime
            warranty for the original owner only and the incline motor one year.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The first generation: LS7.9E, LS9.9E, LS12.9E</h3>
          <p>
            These were the launch ellipticals of autumn 2009, covered by a single owner's manual. The
            weight ratings climb with the model number, from 300 lb on the LS7.9E to 350 lb on the
            LS12.9E, and the LS12.9E also had the longer two-year labour warranty. Programs named in
            the manual include Manual, Intervals, Weight Loss and Constant Watts, with Reverse Train
            and incline programs on the LS9.9E and a LiveTrack fitness journal and target heart rate
            program on the LS12.9E. The manual also has a section on using a CD or MP3 player.
          </p>
          <p>
            All three were included in the January 2010 pedal recall, covered in its own section
            below. If you have one, the recall is the first thing to check.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The second generation: LS8.0E, LS10.0E, LS13.0E, LS15.0E</h3>
          <p>
            The second range replaced the first and is the one most people now find. The 2010 manual
            lists eight programs for the LS8.0E: Manual, Weight Loss, Muscle Toner, Strength Builder,
            Mellow Johnny's Trail, Lance's Ascent, Constant Watts and Custom. Muscle Toner is described
            as having "10 difficulty levels and 20 resistance levels". The LS10.0E and LS13.0E added
            LiveTrack, which stored workout data and was built to work with the LIVESTRONG.COM
            website; treat that online side as historical, as we do on the LS10.0T treadmill.
          </p>
          <p>
            The entry LS8.0E had a manual incline: the manual says you stand beside the machine and
            move a lift lever until a pin engages "in the slot at the preferred incline level". The
            LS10.0E and LS13.0E had a motorised incline, which is why both list a 110 V incline motor
            in the parts catalogue. The LS15.0E, which appears only in the 2012 manual, sat at the top
            with its own console section and an extra Rolling Hills program.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">LS13.0E or LS13.0E-02?</h3>
          <p>
            The parts catalogue lists two versions: the LS13.0E with model number EP544 (a 2011
            model) and the LS13.0E-02 with model number EP559 (a 2012 model). Their parts lists are
            not the same: the pedals and the console set, for example, carry different part numbers. Johnson
            also published a separate service manual for the LS13.0E-02. The model number is on the
            serial sticker; the owner's manual has a "Serial Number Location" page showing where.</p>`,
    },
    {
      id: 'ls13-0e',
      heading: 'The LIVESTRONG LS13.0E: What Is Confirmed',
      html: `          <p>
            The LS13.0E is the model people search for most, and it was the top of the 2010 range
            until the LS15.0E arrived. Here is what Johnson's manuals confirm, and what they do not.
          </p>
          ${table(
            ['Item', 'LS13.0E figure', 'Source'],
            [
              ['Maximum user weight', '350 lb (159 kg)', '2010 and 2012 owner\'s manuals'],
              ['Frame warranty', 'Lifetime, original owner only', '2012 owner\'s manual'],
              ['Electronics and parts warranty', '5 years', '2010 and 2012 owner\'s manuals'],
              ['Labour warranty', '2 years', '2012 owner\'s manual'],
              ['Incline motor warranty', '1 year', '2012 owner\'s manual'],
              ['Incline', 'Powered, with incline keys and quick keys', '2012 owner\'s manual'],
              ['Display', 'LCD: time, distance, speed, calories, incline, laps, heart rate', '2012 owner\'s manual'],
              ['Extras', 'Personal fan, speakers for a media player, USB port for software updates', '2012 owner\'s manual'],
              ['Power', 'Grounded 110-120 V outlet, minimum 15-amp circuit', '2012 owner\'s manual'],
              ['Stride length, flywheel weight, dimensions', 'Not stated in the pages we could read', '—'],
            ]
          )}
          <p>
            We could not confirm the LS13.0E's stride length, flywheel weight, assembled dimensions or
            total number of resistance levels from a manufacturer source, so we have left them out.
            Resale listings often quote these figures; ask the seller to measure the stride (the
            distance a pedal travels front to back) rather than trusting a number copied from an old
            advert.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The console</h3>
          <p>
            The 2012 manual describes program keys, incline keys plus incline quick keys, level keys
            plus resistance quick keys for jumping straight to a setting, a fan key, and a
            STOP key that also resets the machine when held. Elsewhere the manual says to hold STOP
            for 3 seconds to reset the console and clear a program. Resistance starts at level 1 when
            you begin. Programs named in the manual for the 2012 range include Manual, Weight Loss,
            Muscle Toner, Strength Builder, Constant Watts, Mellow Johnny's Trail, Lance's Climb and
            Custom. There is also an energy-saver standby mode.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What the warranty means now</h3>
          <p>
            Read the warranty carefully before relying on it. The manual limits cover to the original
            owner, and the parts and labour periods ran out long ago on any LS13.0E. A second-hand
            buyer should treat the machine as having no warranty at all, exactly as on the LIVESTRONG
            treadmills. Our <a href="/livestrong-ls10-0t-treadmill/" class="text-[#0F62FE] font-medium">LS10.0T review</a>
            sets out the treadmill equivalent, which had the same lifetime-frame, original-owner
            structure.
          </p>`,
    },
    {
      id: 'recall',
      heading: 'The 2010 LIVESTRONG Elliptical Recall',
      html: `          <p>
            On 21 January 2010 Johnson Health Tech North America recalled about 18,000 elliptical
            trainers, according to the CPSC notice reproduced by the Justia recall archive. The
            LIVESTRONG models were the LS7.9E, LS9.9E and LS12.9E. Horizon Fitness models in the same
            recall were the EX-58, EX-68, EX-78, GS1050E and CE5.1.
          </p>
          ${table(
            ['Detail', 'What the recall notice says'],
            [
              ['Date', '21 January 2010'],
              ['Units', 'About 18,000 (Horizon and LIVESTRONG combined)'],
              ['LIVESTRONG models', 'LS7.9E, LS9.9E, LS12.9E'],
              ['Hazard', 'The foot pedal can become disengaged, posing a fall hazard'],
              ['Reports', '58 reports of foot pedal disengagement; no injuries reported'],
              ['Sold', 'Sporting goods stores, livestrongfitness.com and dickssportinggoods.com, October to November 2009'],
              ['Remedy', 'Stop using the machine and contact Johnson for a free in-home replacement of the pedals'],
            ]
          )}
          <p>
            The second-generation LS8.0E, LS10.0E, LS13.0E and LS15.0E were not named in this recall,
            and we found no other LIVESTRONG elliptical recall. If you have a first-generation machine
            and do not know whether its pedals were replaced, contact Johnson's current customer
            support with the serial number before using it, and inspect the pedal attachment every
            time you use it until you know.
          </p>
          <p>
            Safety is not only about recalls on a machine this old. Stop using any elliptical whose
            pedal or pedal arm moves sideways, whose crank knocks, or which smells of hot electronics.
            Keep children and pets clear of the moving arms while anyone is using it.
          </p>`,
    },
    {
      id: 'parts',
      heading: 'Can You Still Get LIVESTRONG Elliptical Parts?',
      html: `          <p>
            Yes, for most of them. FitnessRepairParts.com, a large US parts supplier, still catalogues
            the LIVESTRONG ellipticals with exploded diagrams. On 17 December 2026 its pages showed the
            following.
          </p>
          ${table(
            ['Model (catalogue model number, year)', 'Parts listed', 'No longer available'],
            [
              ['LS9.9E (EP527, 2010)', '132', '4: left pedal, foam isolator, a bracket, an end cap'],
              ['LS8.0E (EP535B, 2011)', 'About 170', '8, including the left pedal arm, a link arm and the right foot pad'],
              ['LS10.0E (EP542, 2011)', '160', '5: left pedal, left pedal arm, a bracket, foam isolator, console upright'],
              ['LS13.0E (EP544, 2011)', 'About 200', '8: left pedal, left pedal arm, a bracket, foam isolator, two console covers, flywheel set, power-cord ground wire'],
              ['LS13.0E-02 (EP559, 2012)', 'About 176', '7, including the arm rest set and a link arm'],
              ['LS15.0E (EP572, 2012)', '178', '4: arm rest set, a link arm, a bracket, foam isolator'],
            ]
          )}
          <p>
            Counts are approximate where marked and will change. The pattern is what matters: the
            same small set of parts, especially the left pedal and left pedal arm on the 2010-2011
            models, has run out across several machines, while the electrical parts are mostly
            still listed.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Typical LS13.0E part prices</h3>
          ${table(
            ['Part (LS13.0E, EP544)', 'Listed price, 17 Dec 2026', 'Note'],
            [
              ['Right pedal', '$40.74', 'Left pedal no longer available'],
              ['Right pedal arm', '$307.20', 'Left pedal arm no longer available'],
              ['Drive belt', '$31.04 (10-rib) or $20.36 (8-rib)', 'Two belts listed'],
              ['Resistance motor', '$61.11', 'Same part number on LS10.0E, LS13.0E-02, LS15.0E'],
              ['Incline motor, 110 V', '$296.63', 'Shared with LS10.0E and LS15.0E'],
              ['Brake flywheel', '$277.44', 'Extended back order; flywheel set no longer available'],
              ['Console', '$531.84', 'Listed'],
              ['Crank set and sealed bearing', '$69.84 and $18.19', 'Listed'],
              ['Wheel', '$73.72', 'Listed'],
              ['Heart rate grip, sensor wire', '$18.19 and $12.13', 'Listed'],
              ['Power cord (110 V), user manual', '$19.40 and $13.10', 'Listed'],
            ]
          )}
          <p>
            The LS13.0E-02 is different in places: its left and right pedals were listed at $32.01
            and $31.04, both still available, and its console set at $619.20. Check the model number
            on your serial sticker before ordering; a part that fits the EP544 does not necessarily
            fit the EP559.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Other models, briefly</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>LS9.9E:</strong> right pedal arm $204.68, left pedal arm $319.67, console set
            $494.39, resistance motor $61.11, pulse <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium" data-autolink>grip sensor</a> $16.98.</li>
            <li><strong>LS10.0E:</strong> console set $558.72, motor controller $168.78 plus a $60
            refundable core charge, incline motor $296.63.</li>
            <li><strong>LS8.0E:</strong> console set $491.52, AC adapter $62.08, right pedal arm
            $307.20.</li>
            <li><strong>LS15.0E:</strong> pedal arms $207.36 and $285.12, console set $570.23,
            brake flywheel $277.44 on extended back order.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">When a pedal or pedal arm has gone</h3>
          <p>
            A missing left pedal arm is the part most likely to end an LS13.0E or LS10.0E's life,
            because there is no safe way to improvise one. Before giving up, ask the supplier whether
            a later-version arm fits (the 2012 LS15.0E uses different pedal-arm part numbers that are
            still listed), and look for a used machine of the same model to strip for parts. Do not
            ride an elliptical with a cracked, bent or loose pedal arm.
          </p>`,
    },
    {
      id: 'manuals-and-fixes',
      heading: 'LIVESTRONG Elliptical Manuals and Common Fixes',
      html: `          <p>
            ManualsLib holds the owner's manuals for every model above: a 40-page and a 21-page manual
            for the LS7.9E, LS9.9E and LS12.9E; 124-page and 57-page manuals for the LS8.0E, LS10.0E
            and LS13.0E; a 128-page manual for the LS10.0E, LS13.0E and LS15.0E; an 88-page LS8.0E
            manual; and service manuals for the LS9.9E and LS13.0E-02. The longer manuals include
            French and Spanish sections, so the English part is shorter than the page count suggests.
            The parts supplier also lists a printed user manual for $13.10.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What the LS13.0E-02 service manual covers</h3>
          <p>
            Johnson's 12-page service manual for the LS13.0E-02 is the most useful document for a
            fault. It covers:
          </p>
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>Engineering mode:</strong> press and hold the LEVEL UP and DOWN keys together
            for 3-5 seconds; scroll with the level keys, press Enter to open a setting, and hold STOP
            for about 3 seconds to go back.</li>
            <li><strong>No RPM shown:</strong> check the console cable connections and the speed
            sensor wire.</li>
            <li><strong>No or wrong resistance:</strong> check the speed sensor wire, the console cable
            and the ECB (resistance) motor. If the motor moves but resistance is still too heavy, the
            manual says the gap "should be within 1-2 mm of the bottom of the ECB track".</li>
            <li><strong>No power to the console:</strong> the manual lists "The power adaptor is not
            correct or is defective" as a cause, then the console cable and the console.</li>
            <li><strong>No or high heart rate:</strong> check the grip connections and wiring, then the
            heart rate board and console.</li>
            <li><strong>Knocking or creaking:</strong> tighten or replace loose hardware, check the
            incline parts, and check belt tension and cleanliness.</li>
          </ul>
          <p>
            Unplug the machine before you remove any cover. The resistance motor is one of the
            cheapest electrical parts on these machines at $61.11, so a "stuck on one level" fault is
            often worth fixing, provided the cable and sensor wire have been ruled out first.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Power and placement</h3>
          <p>
            The 2012 manual asks for a grounded three-prong outlet on a 110-120 V circuit of at least
            15 amps for the LS10.0E, LS13.0E and LS15.0E. Plug it straight into the wall. The same
            reasoning we give for treadmills in our
            <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">extension cord guide</a>
            applies to a powered-incline elliptical.
          </p>`,
    },
    {
      id: 'buying-used',
      heading: 'Should You Buy a Used LIVESTRONG Elliptical?',
      html: `          <p>
            It can be a sensible buy if it is cheap and you check it in person. The second-generation
            machines came from a large manufacturer, are rated for 300 to 350 lb, and most of their
            parts are still catalogued. The risks are age, the original-owner-only warranty, and the
            specific parts that have run out.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What it is worth</h3>
          <p>
            We do not have dated resale data for LIVESTRONG ellipticals, so we will not give a price.
            A practical ceiling is to compare it with two numbers: what a new entry-level elliptical
            from a known brand costs (the Schwinn 411 was $699.00 on Amazon on 17 December 2026), and
            what the likeliest repairs would cost (a single pedal arm for an LS13.0E was listed at
            $307.20). A machine with no warranty that is well over a decade old should cost a clear
            fraction of the first number, and less if anything on the pedal side is worn.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How to check one</h3>
          <ul class="list-disc pl-6 space-y-2">
            <li>Read the serial sticker and note the model (and, for an LS13.0E, whether it says -02).
            For an LS7.9E, LS9.9E or LS12.9E, ask whether the 2010 pedal recall repair was done.</li>
            <li>Grab each pedal and pedal arm and try to move it sideways. Any play or clunk is a red
            flag, because the left pedal and left pedal arm are the parts most often no longer
            available.</li>
            <li>Ride it for ten minutes across the resistance range. Listen for knocking or grinding
            from the crank and wheels, and check that the resistance actually changes.</li>
            <li>On an LS10.0E, LS13.0E or LS15.0E, run the incline all the way up and down. The incline
            motor is listed at about $300.</li>
            <li>Test the console keys, the heart rate grips, the fan and the reset (hold STOP for 3
            seconds).</li>
            <li>Plan the move: ellipticals are long and awkward, and our guide to
            <a href="/how-to-move-a-treadmill/" class="text-[#0F62FE] font-medium">moving a treadmill</a>
            covers the two-person lifting and route-planning that applies here too.</li>
          </ul>
          <p>
            Our <a href="/used-treadmill-buying-checklist/" class="text-[#0F62FE] font-medium">used treadmill checklist</a>
            covers the general second-hand checks (sellers, payment, collection), and our
            <a href="/where-to-buy-a-used-treadmill/" class="text-[#0F62FE] font-medium">guide to where to buy used</a>
            lists the safer places to look.
          </p>`,
    },
    {
      id: 'repair-or-replace',
      heading: 'Repair or Replace an Old LIVESTRONG Elliptical?',
      html: `          <p>
            It depends on what has failed. This is our general view, based on what the parts
            catalogue showed on 17 December 2026; it is editorial judgment, not a rule.
          </p>
          ${table(
            ['Fault', 'Part status (LS13.0E)', 'Our general view'],
            [
              ['Resistance stuck or not changing', 'Resistance motor $61.11, sensor wire $12.13', 'Repair'],
              ['Squeak, knock or creak', 'Bearings, crank set and hardware listed', 'Repair'],
              ['Worn drive belt', 'Belts $20.36-$31.04', 'Repair'],
              ['Incline not working', 'Incline motor $296.63', 'Diagnose first; repair if the rest is sound'],
              ['Dead console', 'Console $531.84', 'Usually replace the machine'],
              ['Left pedal or left pedal arm broken', 'No longer available on the EP544', 'Find a used part, or replace the machine'],
              ['Flywheel damaged', 'Brake flywheel on extended back order; set no longer available', 'Usually replace the machine'],
            ]
          )}
          <p>
            The rule we use for any old cardio machine is to stop spending once one repair approaches
            a large share of what a reliable new replacement costs. On an LS13.0E, the console and a
            pedal arm both cross that line against a new entry-level elliptical. Our
            <a href="/treadmill-repair-guide/" class="text-[#0F62FE] font-medium">repair guide</a>
            explains when calling a technician makes sense.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Getting rid of it</h3>
          <p>
            A working LIVESTRONG elliptical can go to a buyer, a charity or a friend; a broken one is
            heavy scrap. The options in our guide to
            <a href="/how-to-dispose-of-a-treadmill/" class="text-[#0F62FE] font-medium">disposing of a treadmill</a>,
            from bulk pickup to retailer haul-away, work the same way for an elliptical.
          </p>`,
    },
    {
      id: 'alternatives',
      heading: 'What to Buy Instead of a LIVESTRONG Elliptical',
      products: true,
      html: `          <p>
            No model was announced as the LS13.0E's successor, so there is no direct replacement. The
            cards below are current ellipticals on Amazon that match what the LIVESTRONG range did
            well: a 350 lb rating and power incline for LS13.0E owners, and a simpler machine for
            LS8.0E-level budgets. Two are Schwinn models, now part of Johnson Health Tech, the company
            that built the LIVESTRONG range. Prices are Amazon's on 17 December 2026; specs are from
            the listings, and we have not tested any of them.
          </p>
          ${table(
            ['Machine', 'Price (Amazon, 17 Dec 2026)', 'Stride', 'Resistance', 'Incline', 'Capacity (per listing)'],
            [
              ['SOLE E35', '$1,699.99', '20 in.', '20 levels', '20-level power incline', '350 lb'],
              ['SOLE E25', '$1,199.99', '20 in.', '20 levels', 'Power incline, 0-20', '350 lb'],
              ['Schwinn 490', '$1,499.00', '20 in.', 'Not stated in bullets', '-5% to 15% motorised', 'Not stated in bullets'],
              ['Schwinn 411 Compact', '$699.00', '18 in.', '16 levels', 'None stated', 'Not stated in bullets'],
            ]
          )}
          <p>
            If you are deciding whether to replace an elliptical with a treadmill instead, our
            <a href="/treadmill-vs-elliptical/" class="text-[#0F62FE] font-medium">treadmill vs elliptical</a>
            comparison covers the trade-offs, and
            <a href="/elliptical-vs-treadmill-calories/" class="text-[#0F62FE] font-medium">elliptical vs treadmill calories</a>
            looks at energy use. For a wider list, see our
            <a href="/best-elliptical-machines-for-home/" class="text-[#0F62FE] font-medium">best elliptical machines for home</a>
            and, for small rooms, the
            <a href="/best-compact-ellipticals/" class="text-[#0F62FE] font-medium">best compact ellipticals</a>.
            If you chose an elliptical because of joint pain or a health condition, talk to your
            doctor or physical therapist about which kind of machine suits you.
          </p>`,
    },
  ],
  products: [
    {
      id: 'sole-e35',
      name: 'SOLE E35',
      category: 'Closest to the LIVESTRONG LS13.0E',
      badge: 'Closest to the LS13.0E',
      amazonUrl: 'https://www.amazon.com/s?k=SOLE+E35+Elliptical&tag=sktiger-20',
      priceRange: 'About $1,699.99 (Amazon, 17 Dec 2026)',
      specs: '20 in. stride · 25 lb flywheel · 20 magnetic levels · 20-level power incline · 350 lb capacity · lifetime frame warranty',
      pros: [
        'The same 350 lb rating as the LS13.0E, per the Amazon listing',
        'Power incline in 20 levels, adjusted without stopping',
        'Three-position adjustable, articulating cushioned pedals',
        'Front-drive design with a 25 lb flywheel and ECB magnetic resistance',
      ],
      cons: [
        'Ships by freight with curbside delivery only',
        'A full-size machine that needs a dedicated spot',
        'The listing names only the frame warranty; check parts and labour cover with SOLE',
      ],
      bottomLine:
        'The nearest current match for an LS13.0E owner who wants the same weight rating and a powered incline.',
      description:
        'The E35 lines up with the LS13.0E on the two things its owners usually care about: a 350 lb user rating and a motorised incline. Its Amazon listing gives a 20-inch stride, a 25 lb flywheel with a front-drive layout, 20 levels of ECB (eddy-current) magnetic resistance and a 20-level power incline, plus three-position adjustable, articulating cushioned pedals, cooling fans and a lifetime frame warranty. It ships via freight with curbside service only, so plan to move it indoors and assemble it, or pay for assembly. It was $1,699.99 on Amazon on 17 December 2026.',
    },
    {
      id: 'sole-e25',
      name: 'SOLE E25',
      category: 'Lower-Priced Power Incline',
      badge: 'Lower-Priced Incline Pick',
      amazonUrl: 'https://www.amazon.com/s?k=SOLE+E25+Elliptical&tag=sktiger-20',
      priceRange: 'About $1,199.99 (Amazon, 17 Dec 2026)',
      specs: '20 in. stride · 20 lb flywheel · 20 resistance levels · power incline 0-20 · 350 lb capacity',
      pros: [
        'Keeps the 20-inch stride, power incline and 350 lb rating for $500 less than the E35',
        'Inward-sloped pedals, per the listing',
        'LED console, soundbar, phone and tablet holders and USB-C charging',
      ],
      cons: [
        'Lighter 20 lb flywheel than the E35',
        'Freight delivery to the curb only',
        'Warranty terms are not given in the listing bullets',
      ],
      bottomLine:
        'For LS10.0E or LS13.0E owners who want power incline and a 350 lb rating without paying E35 money.',
      description:
        'The E25 is the cheaper way into the same format. Its Amazon listing gives a 20-inch stride, a 20 lb flywheel, 20 resistance levels, a power incline adjustable from 0 to 20 and a 350 lb capacity frame, with inward-sloped pedals, a four-window LED console, a soundbar, phone and tablet holders and USB-C charging. Like the E35 it ships by freight with curbside delivery. It was $1,199.99 on Amazon on 17 December 2026.',
    },
    {
      id: 'schwinn-490',
      name: 'Schwinn 490 Elliptical',
      category: 'From the Maker of LIVESTRONG',
      badge: 'Same Maker Today',
      amazonUrl: 'https://www.amazon.com/s?k=Schwinn+490+Elliptical&tag=sktiger-20',
      priceRange: 'About $1,499.00 (Amazon, 17 Dec 2026)',
      specs: '20 in. stride · -5% to 15% motorised incline and decline · 7 in. colour display · Bluetooth speakers',
      pros: [
        'Schwinn is now part of Johnson Health Tech, which built the LIVESTRONG range',
        'Motorised incline and decline from -5% to 15%',
        'A 20-inch stride and a compact footprint, per the listing',
        'Two months of JRNY mobile membership included',
      ],
      cons: [
        'The listing bullets do not give a user weight limit',
        'Terrain-following resistance works with an app subscription feature (Explore the World)',
      ],
      bottomLine:
        'For an owner who wants to stay with the company that built their LIVESTRONG, with incline and decline.',
      description:
        'The 490 is the Johnson-group option. Its Amazon listing gives a 20-inch stride, a motorised incline and decline from -5% to 15%, a 7-inch colour display with built-in workouts and heart rate tracking, Bluetooth speakers and Terrain Control, which adjusts resistance during Explore the World route workouts. It comes with two months of a JRNY mobile-only membership. The bullets do not state a maximum user weight, so check that before buying if you are near the LS13.0E\'s 350 lb rating. It was $1,499.00 on Amazon on 17 December 2026.',
    },
    {
      id: 'schwinn-411',
      name: 'Schwinn 411 Compact Elliptical',
      category: 'Budget Replacement for an LS8.0E',
      badge: 'Budget Pick',
      amazonUrl: 'https://www.amazon.com/s?k=Schwinn+411+Compact+Elliptical&tag=sktiger-20',
      priceRange: 'About $699.00 (Amazon, 17 Dec 2026)',
      specs: '18 in. stride · 16 resistance levels · moving and fixed handlebars with grip heart rate · compact frame',
      pros: [
        'A new Johnson-group elliptical for under $700',
        '16 resistance levels and an 18-inch stride, per the listing',
        'Contact-grip heart rate sensors on moving and fixed handlebars',
      ],
      cons: [
        'No incline listed',
        'The listing bullets do not give a user weight limit',
        'Most Explore the World courses need a subscription; three are free',
      ],
      bottomLine:
        'A simple, smaller new machine for anyone replacing an entry LS8.0E or LS7.9E.',
      description:
        'The 411 is the price benchmark for a used LIVESTRONG: if a decade-old machine with no warranty costs close to this, buy new. Its Amazon listing gives a compact design with an 18-inch stride, 16 levels of resistance, a console showing time, speed, distance, calories and heart rate, and moving and fixed handlebars with contact-grip heart rate sensors. Three Explore the World courses are free, with more behind a subscription. It was $699.00 on Amazon on 17 December 2026.',
    },
  ],
  faqs: [
    {
      q: 'Is the LIVESTRONG LS13.0E discontinued?',
      a: `Yes. Johnson Health Tech, which built the LS13.0E under the LIVESTRONG licence, no longer sells equipment under that name, and the newest LIVESTRONG elliptical manual we found dates from 2012. In 2026 an LS13.0E is available only used, and its original-owner warranty does not transfer.`,
    },
    {
      q: 'Who makes LIVESTRONG ellipticals?',
      a: `Johnson Health Tech North America made them under licence from 2009; every LIVESTRONG elliptical manual carries a Johnson copyright. Johnson still makes ellipticals under Horizon and Matrix and has owned Schwinn and Bowflex since 2024.`,
    },
    {
      q: 'What is the weight limit on a LIVESTRONG elliptical?',
      a: `It depends on the model. Johnson's manuals give 300 lb for the LS7.9E and LS8.0E, 325 lb for the LS9.9E and LS10.0E, and 350 lb for the LS12.9E, LS13.0E and LS15.0E. On an old machine, stay comfortably under the rating.`,
    },
    {
      q: 'Were LIVESTRONG ellipticals recalled?',
      a: `Yes, the first generation. On 21 January 2010 Johnson recalled about 18,000 Horizon and LIVESTRONG ellipticals, including the LIVESTRONG LS7.9E, LS9.9E and LS12.9E, because a foot pedal could become disengaged. The remedy was a free in-home pedal replacement. The LS8.0E, LS10.0E, LS13.0E and LS15.0E were not in that recall.`,
    },
    {
      q: 'Where can I get LIVESTRONG elliptical parts?',
      a: `Specialist suppliers such as FitnessRepairParts.com still catalogue every model. On 17 December 2026 it listed about 200 parts for the 2011 LS13.0E, with 8 no longer available, including the left pedal and left pedal arm. Check whether your machine is an LS13.0E or LS13.0E-02 before ordering, because their parts differ.`,
    },
    {
      q: 'Where can I find a LIVESTRONG elliptical manual?',
      a: `ManualsLib hosts the owner's manuals for all the LIVESTRONG ellipticals, plus service manuals for the LS9.9E and LS13.0E-02. The parts supplier also sells a printed user manual for $13.10.`,
    },
    {
      q: 'How do I reset a LIVESTRONG elliptical console?',
      a: `Johnson's manuals say to hold the STOP key for 3 seconds, which resets the console and clears the current program. For deeper settings, the LS13.0E-02 service manual opens engineering mode when you hold LEVEL UP and DOWN together for 3-5 seconds.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a LIVESTRONG Elliptical',
  mistakesIntro:
    'Most problems with old LIVESTRONG ellipticals come from the pedals, from ordering the wrong version\'s parts, or from paying too much. These are the four to avoid.',
  mistakes: [
    {
      title: 'Ignoring play in a pedal or pedal arm',
      body: `The left pedal and left pedal arm are no longer available for several models, and the first generation was recalled over pedals coming loose. Check both sides for sideways movement before every ride on an old machine, and stop using it if anything shifts.`,
    },
    {
      title: 'Ordering parts for the wrong LS13.0E',
      body: `The LS13.0E (EP544) and LS13.0E-02 (EP559) have different pedals, pedal arms and console sets. Read the model number on the serial sticker and search the parts catalogue by that, not by the name on the shroud.`,
    },
    {
      title: 'Assuming the lifetime frame warranty still applies',
      body: `Johnson's manuals limit the lifetime frame cover to the original owner, and the parts and labour periods (up to 5 and 2 years on the LS13.0E) ended long ago. A used buyer has no warranty; budget for repairs yourself.`,
    },
    {
      title: 'Paying close to new-machine money for a used one',
      body: `A new Schwinn 411 was $699.00 on Amazon on 17 December 2026, with a warranty. A decade-old LIVESTRONG with no warranty, where one pedal arm costs over $300, should sell for well under that. Agree a price that leaves room for one repair.`,
    },
  ],
  relatedHeading: 'Related Guides',
  related: [
    {
      kicker: 'Brand Guide',
      title: 'LIVESTRONG Treadmill',
      blurb: 'The treadmill side of the range: LS8.0T to LS15.0T, maker, parts and used value.',
      url: '/livestrong-treadmill/',
    },
    {
      kicker: 'Fix',
      title: 'LIVESTRONG Treadmill Troubleshooting',
      blurb: 'LUBE, E1, belt and incline faults on LIVESTRONG treadmills, from Johnson\'s manuals.',
      url: '/livestrong-treadmill-troubleshooting/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Elliptical Machines for Home',
      blurb: 'Current ellipticals compared, from small to full-size.',
      url: '/best-elliptical-machines-for-home/',
    },
    {
      kicker: 'Compare',
      title: 'Treadmill vs Elliptical',
      blurb: 'Which machine suits you if you are replacing an old elliptical.',
      url: '/treadmill-vs-elliptical/',
    },
    {
      kicker: 'Review',
      title: 'LiveStrong LS10.0T Treadmill',
      blurb: 'The most common LIVESTRONG treadmill: specs, versions and parts.',
      url: '/livestrong-ls10-0t-treadmill/',
    },
    {
      kicker: 'Buying Used',
      title: 'Used Treadmill Checklist',
      blurb: 'What to check, in order, before you pay for a second-hand machine.',
      url: '/used-treadmill-buying-checklist/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">LIVESTRONG ellipticals were built by Johnson Health Tech under a
          licence that began in 2009, and the LS13.0E and the rest of the range are no longer sold
          new.</strong> Johnson's manuals rate the LS13.0E for 350 lb with a powered incline and a
          lifetime frame warranty for the original owner, and most of its parts are still catalogued
          — though the left pedal, left pedal arm and flywheel set are no longer listed.`,
    `Keep a working one maintained, check the pedals and pedal arms often, and confirm the 2010
          recall repair on any LS7.9E, LS9.9E or LS12.9E. Buy a used one only cheaply and after riding
          it, and stop spending once a repair approaches the price of a new machine. When it is time
          to replace it, start with our
          <a href="/best-elliptical-machines-for-home/" class="text-[#5AA9FF] font-bold no-underline">best elliptical machines for home</a>,
          or go back to the
          <a href="/livestrong-treadmill/" class="text-[#5AA9FF] font-bold no-underline">LIVESTRONG treadmill guide</a>
          for the rest of the brand.`,
  ],
};
