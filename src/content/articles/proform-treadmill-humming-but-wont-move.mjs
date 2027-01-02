const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'proform-treadmill-humming-but-wont-move',
  title: "ProForm Treadmill Humming but Won't Move: 7 Causes and Fixes",
  description:
    "A ProForm that hums but won't move is usually 1 of 7 things: the key, a jam, an over-tight belt, the drive belt, the incline motor, the controller or the motor.",
  crumbLabel: "ProForm Humming but Won't Move",
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-14',
  modified: '2026-12-30',
  socialProof: '1.1k',
  h1: ["ProForm Treadmill Humming but Won't Move:", 'What the Hum Means and What to Check'],
  standfirst:
    'If your ProForm hums but the belt stays still, pull the key and unplug it first: a motor that is powered but cannot turn heats up fast. Then work out when it hums. A hum at switch-on with no start pressed is usually the incline motor or the electronics; a hum after you press start is a jam, an over-tight belt, the drive belt, the motor controller or the drive motor, roughly in that order of likelihood.',
  ctas: [
    { label: 'Match Your Hum', href: '#short-answer' },
    { label: 'The Hand-Turn Test', href: '#hand-turn' },
  ],
  tags: [
    'proform treadmill humming but wont move',
    'proform treadmill hums when turned on',
    'proform treadmill makes noise but wont start',
    'proform treadmill belt not moving',
    'proform treadmill motor hums',
  ],
  stickyCta: { text: 'Match Your Hum', link: '#short-answer' },
  lead: `Owners search for this in their own words: &ldquo;my ProForm treadmill just hums when I turn it
          on&rdquo;, &ldquo;ProForm treadmill only makes noise but won&rsquo;t start&rdquo;. It is one of the
          more worrying sounds a treadmill makes, because it means something has power and nothing is
          moving. On a ProForm, built by iFIT Health and Fitness alongside NordicTrack, the possible
          sources are the drive motor, the incline motor, the motor controller board and, at the quiet end,
          the console and its power supply. This page is the ProForm-specific version of our general
          guides. It uses what ProForm&rsquo;s own owner&rsquo;s manuals say about the key, the power
          switch, outlets, belt tension and lubrication, and it is careful to say where a step depends on
          your model number. We have not tested any of this on a machine; it is a diagnostic order built
          from the manuals and from how these drive systems work.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A ProForm that hums but will not move is either being stopped (the key, a jam, an
            over-tight or dry belt) or cannot drive (a broken or slipped drive belt, a motor controller that
            is not delivering power, or a worn motor), and the first job is to pull the key and unplug it so
            the motor does not overheat while you find out which.</strong> This page goes deeper on one
            symptom from our main <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a> guide.
          </p>
          <ul>
            <li><strong>Hums at switch-on, before you press start:</strong> often the incline motor or normal
            electronics noise. Check whether the deck is rising or falling, and whether the console booted.</li>
            <li><strong>Hums after you press start, belt still:</strong> unplug, then do the hand-turn test
            below. A belt you can barely move points to a jam, an over-tight belt or a seized roller.</li>
            <li><strong>Belt moves easily by hand but not under power:</strong> the drive belt, the motor
            controller or the drive motor. That means opening the motor hood, which on a ProForm in warranty
            is a call to support first.</li>
            <li><strong>Hums and the belt creeps or stalls when you step on:</strong> belt tension and the
            walking platform. Newer ProForm manuals say do not add lubricant unless told to.</li>
            <li><strong>Burning smell, scorch marks or a tripping power switch:</strong> stop using it and
            contact support or a technician.</li>
          </ul>
          <p>
            For the brand-neutral version of this fault, with the AC capacitor case included, see our guide
            to a <a href="/treadmill-turns-on-but-belt-wont-move/" class="text-[#0F62FE] font-medium">treadmill that turns on but the belt won&rsquo;t move</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">When it hums</th>
                <th class="${th}">Most likely source</th>
                <th class="${th}">First check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">At switch-on, deck moving</td><td class="${td}">Incline motor finding its position</td><td class="${td}">Let it finish; then press start</td></tr>
              <tr><td class="${td}">At switch-on, deck still, console dark</td><td class="${td}">Power reaching the base but not the console</td><td class="${td}">Key, power cycle, then the display guide</td></tr>
              <tr><td class="${td}">After start, belt hard to move by hand</td><td class="${td}">Jam, over-tight belt, seized roller</td><td class="${td}">Unplug, look under the belt, back off tension</td></tr>
              <tr><td class="${td}">After start, belt free by hand</td><td class="${td}">Drive belt, motor controller, drive motor</td><td class="${td}">Motor hood off (warranty permitting)</td></tr>
              <tr><td class="${td}">Only when you step on</td><td class="${td}">Over-tight belt, worn belt or platform, power supply</td><td class="${td}">Tension per your manual, outlet check</td></tr>
              <tr><td class="${td}">With a burning smell</td><td class="${td}">Motor or controller overheating</td><td class="${td}">Stop; call support</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'stop-first',
      heading: 'Stop First: Why You Should Not Keep Pressing Start',
      html: `          <p>
            The instinct when a treadmill hums and does nothing is to press start again, then again, perhaps
            with a foot on the belt to &ldquo;help it&rdquo;. Do not. A motor that is being sent power but cannot
            turn is close to a stalled motor, and a stalled motor draws heavy current and turns most of it into
            heat. The motor controller board that is supplying that current is under the same strain. Every
            extra attempt makes it more likely that a cheap problem, such as a sock under the belt or a drive
            belt off its pulley, becomes an expensive one, such as a burnt controller.
           If yours is an XP 550s or XP 550e, our <a href="/proform-xp-550-treadmill-troubleshooting/">ProForm XP 550 treadmill troubleshooting</a> guide has the full manual steps, part key numbers and the demo-mode fix.
           If your XP 542 is stuck on incline or rushes to maximum when you switch it on, our <a href="/proform-xp-542-treadmill-troubleshooting/">ProForm XP 542 troubleshooting</a> guide walks through the manual's key-pull recalibration step by step.
           If yours is the folding PFTL96008 model, our <a href="/proform-680-lt-treadmill-troubleshooting/">ProForm 680 LT troubleshooting</a> guide has the manual's exact belt, breaker and incline steps.
           If your belt gets faster without you touching anything, our guide to a <a href="/proform-treadmill-speeds-up-on-its-own/">ProForm treadmill that speeds up on its own</a> sorts the cause by console type.
           Seeing a letter or code on the console? Our guide to <a href="/proform-treadmill-error-codes/" class="text-[#0F62FE] font-medium">ProForm treadmill error codes</a> shows that ProForm manuals print no numbered codes, and what d, E, CAL and DON actually mean. Own the Sears-era 735 CS? Our <a href="/proform-735-cs-treadmill/" class="text-[#0F62FE] font-medium">ProForm 735CS troubleshooting</a> guide gives that manual's 3 to 4 inch belt lift, two-bolt tracking turns and key-pull incline recalibration. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls.</p>
          <p>
            So: remove the key, switch off at the power switch on the front of the base near the power cord,
            and unplug the treadmill. ProForm&rsquo;s manuals tell you to remove the key and unplug the power
            cord before any belt adjustment or before taking the motor hood off, and the checks below assume
            the machine is dead. Give the motor a few minutes to cool if it has been humming for a while; if it
            is hot to the touch through the hood, that is itself useful information for later.
          </p>
          <p>
            While it cools, note exactly what happened. When did the hum start: at switch-on, when you pressed
            start, or when you stepped on? Did the belt twitch or creep? Did the incline move? Did the console
            show a message? Did the power switch on the base trip? Those answers decide which of the sections
            below you need, and they are what ProForm support will ask you if it comes to a call. A short phone
            video with the sound on is worth more than a description.
          </p>`,
    },
    {
      id: 'which-hum',
      heading: 'Which Hum Is It? Switch-On, Start or Step-On',
      html: `          <p>
            The phrase &ldquo;it just hums when I turn it on&rdquo; covers several different situations on a
            ProForm, and they have different causes.
          </p>
          <p>
            <strong>A hum the moment you switch on, before you touch start.</strong> At switch-on the drive
            motor should be silent: it is not asked to turn until a workout starts. What can make noise at
            switch-on is the incline motor, if the machine is moving the deck to its starting position, and
            the electronics: the controller board and the console&rsquo;s power supply can give a faint
            electrical hum. A faint, steady hum with the console booting normally is not a fault. A loud hum
            with no console at all suggests power is reaching the base but the console is not starting, which
            is the territory of our <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm treadmill display not working</a> guide.
          </p>
          <p>
            <strong>A hum after you press start, with the belt still.</strong> This is the classic version and
            the one most of this page is about. The console has asked the controller for speed, the controller
            is sending power to the drive motor, and either the motor cannot turn the belt or the motor is
            turning and the power is not reaching the belt.
          </p>
          <p>
            <strong>A hum when you step on, with the belt slowing or stalling.</strong> The motor can turn the
            belt empty but not under your weight. That points at friction and tension: an over-tight walking
            belt, a worn belt or walking platform, or a power supply that sags under load. ProForm&rsquo;s
            manuals have a symptom for exactly this, &ldquo;the walking belt slows when walked on&rdquo;,
            covered further down.
          </p>
          <p>
            <strong>A hum from the front with the deck stuck.</strong> If the noise is at the front of the base,
            the console asks for an incline change and the deck does not move, it is the incline motor rather
            than the drive motor. That is a separate fault with its own guide, linked in the incline section.
          </p>`,
    },
    {
      id: 'key-and-power',
      heading: 'The Key, the Power Switch and the Outlet: What ProForm Manuals Say',
      html: `          <p>
            Before suspecting parts, rule out the checks ProForm itself lists first. They catch more
            &ldquo;dead&rdquo; and &ldquo;half-working&rdquo; treadmills than any repair.
          </p>
          <p>
            <strong>The key.</strong> On ProForm treadmills the key is not only a safety cut-off; it is what
            powers the console. The manual for the <a href="/proform-power-995i-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>ProForm Power 995i</a> (model PFTL99513.0, viewed on ManualsLib,
            14 Dec 2026) tells you to insert the key into the console to start, and lists removing and
            reinserting the key as a step when the power turns off during use. An older ProForm manual, for the
            785EX (PFTL78580), says the key must be fully inserted &ldquo;as far as it will go&rdquo;. A key
            that is part-seated can leave a console lit and a belt that will not start. If your key is cracked
            or lost, our <a href="/lost-treadmill-safety-key/" class="text-[#0F62FE] font-medium">lost treadmill safety key</a> guide explains how to replace it without guessing.
          </p>
          <p>
            One ProForm-specific twist: the Power 995i manual notes that if the displays stay lit after the key
            is removed, the console may be in a display demo mode meant for shops, which it says you turn off by
            holding the Stop button for a few seconds. A console in demo mode looks alive but is not running a
            workout, which can be mistaken for a belt fault.
          </p>
          <p>
            <strong>The power switch.</strong> <a href="/proform-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>ProForm treadmills</a> have a power switch on the frame near the power
            cord that doubles as a circuit breaker. Both manuals above describe the same check: if the switch
            protrudes, it has tripped; wait five minutes and press it back in. A switch that trips each time the
            motor tries to start is a strong sign the motor is stalling and drawing too much current, so treat
            repeated tripping as a symptom, not a nuisance. Our guide to a <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a> covers the house-side version.
          </p>
          <p>
            <strong>The outlet and surge suppressor.</strong> This matters for a hum because a motor fed through
            the wrong cord can struggle to start. The Power 995i manual says the treadmill is not compatible with
            GFCI-equipped outlets and may not work with AFCI-equipped ones, and that the cord should go into a
            surge suppressor meeting the manual&rsquo;s specifications, plugged into a properly grounded outlet.
            The 785EX manual specifies a UL-listed surge protector rated at 15 amps with a 14-gauge cord of five
            feet or less. The Pro 2000 manual (PFTL13011.0) asks for a dedicated nominal 120-volt circuit rated
            for 15 amps or more, and advises against plugging other devices into the same surge suppressor or
            circuit apart from low-power ones. A thin household extension lead or a power strip shared with a
            space heater is a common reason a ProForm motor labours. See our guides to
            <a href="/treadmill-gfci-outlet/" class="text-[#0F62FE] font-medium">treadmills and GFCI outlets</a>
            and <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protectors</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">ProForm manual (viewed 14 Dec 2026)</th>
                <th class="${th}">What it says that matters here</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Power 995i, PFTL99513.0</td><td class="${td}">Key powers the console; tripped power switch protrudes, wait 5 minutes; not compatible with GFCI, may not work with AFCI; display demo mode; never apply silicone or other substances to the belt or platform unless told to by an authorised service representative</td></tr>
              <tr><td class="${td}">785EX, PFTL78580 (older)</td><td class="${td}">Key fully inserted; circuit breaker near the cord, wait 5 minutes; UL-listed 15-amp surge protector, 14-gauge cord of 5 ft or less; never apply silicone spray to the walking belt</td></tr>
              <tr><td class="${td}">Pro 2000, PFTL13011.0</td><td class="${td}">Dedicated 120-volt, 15-amp-or-more circuit; surge suppressor recommended, nothing high-draw on the same circuit; motor hood removal described in troubleshooting</td></tr>
            </tbody>
          </table></div>
          <p>
            These are three manuals, not every ProForm. Your own manual, found by the model number on the frame
            decal, is the one to follow where it differs.
          </p>`,
    },
    {
      id: 'hand-turn',
      heading: 'The Hand-Turn Test: Is Something Stopping the Belt?',
      html: `          <p>
            With the key out and the treadmill unplugged, this one test splits the problem in half. It needs no
            tools and does not involve opening anything.
          </p>
          <ol>
            <li>Look under the belt edges and around the rear roller for anything caught: a sock, a towel, a
            phone charger cable, a child&rsquo;s toy, a build-up of carpet fibre or pet hair. On a folding
            ProForm, also check nothing has dropped into the gap at the front when the deck was folded.</li>
            <li>Stand to the side and push the walking belt along the deck with the flat of your hand. It
            should move with steady, moderate effort and keep moving smoothly through a full revolution.</li>
            <li>Note how it feels. Normal effort, smooth all the way round: the belt and rollers are fine.
            Very hard to move, or stiff in one spot: something is stopping it. Easy but with a scrape or
            catch once per revolution: a damaged belt or a roller problem.</li>
          </ol>
          <p>
            <strong>If the belt is hard to move,</strong> the motor is humming because it is being asked to
            turn against too much resistance. The usual ProForm causes are, in order: an object jammed under
            the belt; a walking belt that has been over-tightened, often after an owner tried to cure slipping;
            a seized rear or front roller bearing; and a belt and platform with high friction because of wear.
            The next section covers tension.
          </p>
          <p>
            <strong>If the belt moves freely by hand</strong> but not under power, the resistance is not the
            problem. Power is not getting from the motor to the belt, or the motor is not producing it. That
            is the drive belt, the motor controller or the drive motor, all under the motor hood, and covered
            from the drive-belt section on.
          </p>
          <p>
            Our general guide to <a href="/how-to-clean-under-treadmill-belt/" class="text-[#0F62FE] font-medium">cleaning under a treadmill belt</a> shows how to clear the edges without lifting the belt.
          </p>`,
    },
    {
      id: 'tension',
      heading: 'Belt Too Tight: The ProForm Tension Check',
      html: `          <p>
            An over-tight walking belt is the ProForm fault that owners most often cause themselves. A belt
            slips, the owner tightens the rear bolts, it still slips or starts to hesitate, they tighten more,
            and eventually the motor cannot overcome the friction at start and simply hums. ProForm&rsquo;s
            current manuals are blunt about it: the Power 995i manual says that if the walking belt is
            overtightened, treadmill performance may decrease, and it treats overtightening as a cause of
            &ldquo;the walking belt slows when walked on&rdquo;.
          </p>
          <p>
            <strong>How ProForm says to check it.</strong> With the power cord unplugged and the key removed,
            the Power 995i manual has you turn both idler roller screws counterclockwise a quarter turn at a
            time with the supplied hex key, until you can lift each edge of the walking belt about 2 to 3 inches
            (5 to 7 cm) off the walking platform, keeping the belt centred, then run the treadmill briefly and
            repeat if needed. The older 785EX manual uses the same quarter-turn method with the rear roller
            adjustment bolts but a lift of about 3 to 4 inches. The difference is a reminder to use the figure in
            your own manual.
          </p>
          <ul>
            <li>Always turn both bolts the same amount, or the belt will start to drift to one side.</li>
            <li>Mark the bolt heads with a pen before you start so you can count quarter turns.</li>
            <li>Stop backing off as soon as the belt lifts the amount your manual gives. A belt that is too
            loose will slip under your foot, which is a different problem.</li>
            <li>After adjusting, test empty at a slow speed before you step on.</li>
          </ul>
          <p>
            <strong>Lubrication on a ProForm: check before you add anything.</strong> On many treadmills a dry
            deck is the classic cause of a motor straining under load. ProForm is different on current models.
            The Power 995i manual says the walking belt comes coated with a high-performance lubricant and that
            you should never apply silicone spray or other substances to the walking belt or the walking
            platform unless instructed by an authorised service representative, because they can cause
            excessive wear. It says to contact ProForm if you think more lubricant is needed. The older 785EX
            manual also warns never to apply silicone spray to the walking belt. Our parent guide notes that
            some other ProForm models do specify lubrication; follow the instruction for your model number, and
            see <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a>
            only if your manual calls for it.
          </p>
          <p>
            If backing off the tension makes the belt move freely by hand and the hum goes once it is under
            power, you have found it. If the belt is still very stiff with the tension relaxed, suspect a
            seized roller bearing or a worn belt and platform, which are parts jobs.
          </p>`,
    },
    {
      id: 'drive-belt',
      heading: 'Motor Runs, Belt Still: The Drive Belt Under the Hood',
      html: `          <p>
            If the walking belt moves freely by hand but stays still under power while the motor hums or whirs,
            the most common culprit is the drive belt (ProForm part lists call it the motor belt). It is the short
            ribbed belt that links the drive motor&rsquo;s pulley to the front roller&rsquo;s pulley. When it has
            snapped, jumped off a pulley or glazed so smooth it slips, the motor can spin with a hum or whine
            while the walking belt does nothing.
          </p>
          <p>
            <strong>Opening the motor hood.</strong> ProForm&rsquo;s troubleshooting sections describe removing
            the motor hood for specific checks, but the screw count varies by model: the Power 995i manual
            describes five #8 x 3/4&Prime; Tek screws, the Pro 2000 manual three. Remove the key and unplug
            first, follow your own manual&rsquo;s drawing, and keep the screws together. Our main ProForm
            troubleshooting page notes that ProForm&rsquo;s manuals say not to remove the motor hood unless an
            authorised service representative tells you to; on a treadmill still in warranty, call before
            opening it, so the inspection does not become an argument about the cover.
          </p>
          <p>
            <strong>What to look for:</strong>
          </p>
          <ul>
            <li>A drive belt lying loose, off one pulley, or in pieces: replace it with the part for your model
            number.</li>
            <li>A belt that is on but cracked, frayed or shiny on its ribs: likely slipping under load.</li>
            <li>Black dust around the pulleys: belt wear, sometimes from misalignment.</li>
            <li>A pulley that wobbles on the motor shaft or roller: a loose set screw or worn pulley.</li>
            <li>The speed sensor magnet and <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium" data-autolink>reed switch</a> on the front pulley. ProForm manuals use this as the fix
            for a wrong speed reading, with a gap of about 1/8 inch (3 mm) in the Power 995i manual. It is not
            a cause of a hum, but note whether it is in place while you are there.</li>
          </ul>
          <p>
            Drive belts are among the cheaper parts on a treadmill; our <a href="/treadmill-drive-belt/" class="text-[#0F62FE] font-medium">treadmill drive belt</a> guide covers how replacement usually goes and how to get the
            right one. If the drive belt is intact and tight and the motor pulley does not turn at all when you
            press start, the problem is electrical.
          </p>`,
    },
    {
      id: 'controller-motor',
      heading: 'Motor Controller or Drive Motor: The Electrical Causes',
      html: `          <p>
            When nothing is stopping the belt and the drive belt is fine, a hum with no movement comes from the
            electrical side. Most folding home treadmills use a DC drive motor fed by a motor controller board
            in the base, under the hood; check your model&rsquo;s part list for its motor. That gives three suspects.
          </p>
          <p>
            <strong>The motor controller board.</strong> The controller takes commands from the console and
            sends power to the motor. A board with a failed component can deliver too little power to turn the
            motor, which can sound like a hum or buzz with no movement, or nothing at all. Signs that point to the
            board: scorch marks, a burnt smell, swollen components, loose or blackened connectors, or a problem
            that began right after a power cut or storm. A loose wire between the board and the motor can do the
            same, which is why a careful look at the connectors comes before any purchase. Our guide to the
            <a href="/treadmill-motor-control-board/" class="text-[#0F62FE] font-medium">treadmill motor control board</a>
            covers the failure signs in more depth.
          </p>
          <p>
            <strong>Worn motor brushes.</strong> Brushed DC motors carry power to the spinning part through
            carbon brushes that wear down. Worn brushes can leave a motor unable to start under load, sometimes
            with a hum, a crackle or a smell, and they tend to show up first as surging or weakness when you step
            on. Brushes are a relatively small repair where the motor allows it. See
            <a href="/treadmill-motor-brushes/" class="text-[#0F62FE] font-medium">treadmill motor brushes</a>.
          </p>
          <p>
            <strong>The drive motor itself.</strong> Least common but most expensive: failed windings or seized
            bearings. A useful home test, with the machine unplugged and the drive belt off, is to turn the motor
            pulley by hand. It should turn smoothly, with some resistance from the magnets. A motor that will not
            turn by hand, or grinds, has a mechanical failure. A motor that turns freely but hums without moving
            under power is an electrical question for a technician.
          </p>
          <p>
            Telling the controller from the motor reliably needs a technician with a meter, which is why our
            <a href="/how-to-tell-if-treadmill-motor-is-bad/" class="text-[#0F62FE] font-medium">how to tell if a treadmill motor is bad</a>
            guide focuses on what you can safely see and hear rather than live testing. Do not run a ProForm with
            the motor hood off and the power on to watch what happens; the hood is there for a reason.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Sign</th>
                <th class="${th}">Points towards</th>
                <th class="${th}">Owner job or technician?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Motor whirs, pulley spins, belt still</td><td class="${td}">Drive belt broken or slipping</td><td class="${td}">Owner, if the manual and warranty allow</td></tr>
              <tr><td class="${td}">Hum, motor pulley does not move, belt free</td><td class="${td}">Controller, wiring or motor</td><td class="${td}">Inspect connectors; then technician</td></tr>
              <tr><td class="${td}">Burnt smell, scorch marks on the board</td><td class="${td}">Controller failure</td><td class="${td}">Technician or support</td></tr>
              <tr><td class="${td}">Surging, crackle, weak when stepped on</td><td class="${td}">Motor brushes</td><td class="${td}">Often owner or technician</td></tr>
              <tr><td class="${td}">Motor will not turn by hand, belt off</td><td class="${td}">Seized motor</td><td class="${td}">Technician; motor replacement</td></tr>
              <tr><td class="${td}">Power switch trips on every start</td><td class="${td}">Stalled motor or short</td><td class="${td}">Stop; support or technician</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'incline-hum',
      heading: 'The Incline Motor: Humming at Switch-On or With the Deck Stuck',
      html: `          <p>
            Many &ldquo;it hums when I turn it on&rdquo; reports turn out to be the incline motor, not the drive
            motor. ProForm incline treadmills move the deck with a separate motor at the front of the base. It
            can run when the machine starts up or when a workout changes the incline, and it makes a lower, more
            grinding hum than the drive motor.
          </p>
          <p>
            <strong>Normal:</strong> a hum for a few seconds while the deck visibly rises or lowers, then
            silence. Wait for it to finish before you decide anything is wrong.
          </p>
          <p>
            <strong>Not normal:</strong> the incline motor hums but the deck does not move; the deck goes all
            the way to maximum on its own; or the incline display disagrees with what the deck is doing. Those
            usually mean the incline system has lost its calibration, something is blocking the lift mechanism,
            or the incline motor is failing.
          </p>
          <p>
            Recalibration is the first fix, and ProForm&rsquo;s sequence differs by console. As one example, the
            Power 995i manual has you hold the Stop and Speed increase buttons, insert the key, release both
            buttons, then press Stop and an incline button; the treadmill rises to its maximum incline and returns
            to its minimum, recalibrating the system, after which you remove the key. Do this with nobody on the
            deck and nothing under it. iFIT touchscreen models use a different route through the console settings,
            so use the steps in your manual. Our <a href="/proform-incline-not-working/" class="text-[#0F62FE] font-medium">ProForm incline not working</a>
            guide covers the incline faults in full.
          </p>
          <p>
            If the drive belt works normally in a manual workout at zero incline, the hum is the incline side, and
            the walking belt is not the problem at all.
          </p>`,
    },
    {
      id: 'ifit-console',
      heading: 'When the Console Is the Real Problem',
      html: `          <p>
            Some ProForm &ldquo;won&rsquo;t move&rdquo; reports have nothing to do with the drive. The base is
            powered, which is the faint hum you hear, but the console is not ready to start a workout. On iFIT
            touchscreen models that can mean the console is still booting, waiting on a software update, stuck on a
            login or &ldquo;retry&rdquo; screen, or waiting for a Wi-Fi connection before it offers a workout.
          </p>
          <p>
            The fix is the clean restart in our guide on <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">how to reset a ProForm treadmill</a>: key out, switch off at the base, unplug for several minutes, then power up and let the
            console boot completely before you press anything. Do not cut the power while an update is installing.
            If the console boots and offers a manual workout but the belt still hums and stays still, you are back
            to the drive checks above; if it never gets to a usable screen, the console is the fault.
          </p>
          <p>
            Owners also ask whether a ProForm will run at all without iFIT. Our guide to
            <a href="/can-you-use-proform-without-ifit/" class="text-[#0F62FE] font-medium">using a ProForm without iFIT</a>
            covers the manual modes, which are the cleanest way to test the drive with no class adjusting anything.
          </p>`,
    },
    {
      id: 'step-on',
      heading: 'Moves Empty, Hums and Stalls When You Step On',
      html: `          <p>
            If the belt runs with nobody on it but slows, stalls or hums hard as soon as you step on, the motor
            is close to its limit and your weight tips it over. ProForm&rsquo;s manuals file this under
            &ldquo;the walking belt slows when walked on&rdquo;, and their remedies are, in order:
          </p>
          <ol>
            <li><strong>The power supply.</strong> Use only a surge suppressor that meets the manual&rsquo;s
            specification, in a properly grounded outlet, with no high-draw devices on the same circuit.</li>
            <li><strong>Belt tension.</strong> An over-tight belt; back it off a quarter turn at a time as
            described above.</li>
            <li><strong>Lubrication.</strong> On current models, do not add anything unless an authorised service
            representative tells you to; contact ProForm instead.</li>
            <li><strong>Support.</strong> If the belt still slows, both manuals send you to customer service.</li>
          </ol>
          <p>
            Beyond those, a belt that has worn on its underside, or a walking platform that has worn rough,
            creates friction that tension will not fix. Weak motor brushes can produce the same symptom, usually
            with surging at a constant speed. And check the user is within the treadmill&rsquo;s stated maximum
            user weight; a machine run near or over it every day works its motor and controller much harder.
            Our <a href="/proform-treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">ProForm treadmill won&rsquo;t speed up</a>
            guide covers the related symptom of a belt that will not reach the speed you set.
          </p>`,
    },
    {
      id: 'checklist',
      heading: 'The Full Checklist, in Order',
      html: `          <p>
            Here is the whole sequence in one place. Do the steps in order, and stop when the hum goes.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Step</th>
                <th class="${th}">What to do</th>
                <th class="${th}">Power state</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1</td><td class="${td}">Stop pressing start; remove key; switch off; unplug</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">2</td><td class="${td}">Note when it hums and what moved; take a video next time</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">3</td><td class="${td}">Check the outlet: no GFCI, a grounded outlet, a suitable surge suppressor, no thin extension lead</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">4</td><td class="${td}">Look under the belt and around the rollers for anything caught</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">5</td><td class="${td}">Hand-turn test on the walking belt</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">6</td><td class="${td}">If stiff: back off tension a quarter turn at a time to your manual&rsquo;s lift</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">7</td><td class="${td}">Reset the power switch if tripped (wait 5 minutes), seat the key fully, clean restart</td><td class="${td}">On</td></tr>
              <tr><td class="${td}">8</td><td class="${td}">Test a manual workout at zero incline, slow speed, nobody on</td><td class="${td}">On</td></tr>
              <tr><td class="${td}">9</td><td class="${td}">If still humming: call support if in warranty; otherwise remove the motor hood per the manual</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">10</td><td class="${td}">Inspect drive belt, pulleys, connectors and the board for damage</td><td class="${td}">Off</td></tr>
              <tr><td class="${td}">11</td><td class="${td}">Book a technician for controller or motor diagnosis</td><td class="${td}">Off</td></tr>
            </tbody>
          </table></div>
          <p>
            Steps 1 to 8 need no tools beyond the hex key that came with the treadmill and cost nothing. Most
            jams, tension mistakes and power-supply problems end there.
          </p>`,
    },
    {
      id: 'support',
      heading: 'Calling ProForm Support or a Technician: What to Have Ready',
      html: `          <p>
            If the checks above have not cleared it, the remaining causes are parts: a drive belt, a controller
            board, motor brushes, a motor or an incline motor. Before you buy any of them, check your warranty.
            Warranty terms vary by model and year, and they are in the warranty section of your manual and the documents that came with the treadmill. A
            motor or controller replaced under warranty costs you far less than one you bought yourself, and opening
            the hood without being asked can complicate a claim.
          </p>
          <p>
            Have these ready for the call:
          </p>
          <ul>
            <li><strong>The model number and serial number</strong> from the decal on the frame. ProForm manuals
            print the model number on the front cover too, and it is how support finds the right parts.</li>
            <li><strong>When it hums</strong>: switch-on, start or step-on, and whether the incline moves.</li>
            <li><strong>The hand-turn result</strong>: belt stiff or free.</li>
            <li><strong>Whether the power switch trips</strong>, and the outlet and surge suppressor you use.</li>
            <li><strong>A short video with sound</strong>, ideally showing the belt and the console together.</li>
            <li><strong>Anything you have adjusted</strong>, especially belt tension.</li>
          </ul>
          <p>
            Out of warranty, a local <a href="/treadmill-repair-near-me/" class="text-[#0F62FE] font-medium" data-autolink>treadmill technician</a> can tell a controller from a motor in one visit, which
            is cheaper than replacing both on a guess. Our <a href="/proform-treadmill-repair/" class="text-[#0F62FE] font-medium">ProForm treadmill repair</a>
            guide sets out typical part and labour costs and when a repair stops being worth it on an older
            machine.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my ProForm treadmill just hum when I turn it on?',
      a: `If it hums at switch-on before you press start, it is usually the incline motor moving the deck to its start position, or normal electronics noise while the console boots. If the deck moves and then stops, that is normal. If it hums loudly with no deck movement and no console, check the key, the power switch on the base and the outlet, then follow the display and incline guides.`,
    },
    {
      q: "Why does my ProForm treadmill only make noise but won't start?",
      a: `When the motor hums after you press start but the belt stays still, either something is stopping the belt or power is not reaching it. Pull the key, unplug and push the belt by hand. If it is stiff, look for a jam or an over-tight belt. If it moves freely, suspect the drive belt, the motor controller or the motor.`,
    },
    {
      q: 'Can I keep pressing start to get it going?',
      a: `No. A motor that is powered but cannot turn draws heavy current and heats quickly, and the controller board takes the same strain. Repeated attempts can turn a jam or a loose drive belt into a burnt board. Remove the key, unplug and diagnose first.`,
    },
    {
      q: 'Should I lubricate my ProForm if it hums and will not move?',
      a: `Not without checking your manual. Current ProForm manuals, such as the Power 995i's, say the belt comes with a factory lubricant and that you should never apply silicone spray or other substances to the belt or platform unless an authorised service representative tells you to. Some other ProForm models do specify lubrication, so follow the instruction for your model number.`,
    },
    {
      q: 'How tight should a ProForm treadmill belt be?',
      a: `It depends on the model. The Power 995i manual says you should be able to lift each edge of the belt about 2 to 3 inches off the platform, while the older 785EX manual gives about 3 to 4 inches. Adjust both bolts equally a quarter turn at a time, with the key out and the cord unplugged.`,
    },
    {
      q: 'Is a humming ProForm motor covered by the warranty?',
      a: `It may be, but terms vary by model and year. Check the warranty section of your manual and contact ProForm with the model and serial number before buying parts. On a machine in warranty, ask before removing the motor hood.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a ProForm That Hums but Will Not Move',
  mistakesIntro: 'Each of these has turned a free fix into a paid repair.',
  mistakes: [
    {
      title: 'Pressing start again and again',
      body: 'A stalled motor heats fast and loads the controller board. Every retry risks a burnt board. Pull the key and unplug the moment you hear a hum with no movement, then find the cause.',
    },
    {
      title: 'Tightening the belt to fix slipping',
      body: 'Over-tightening is a common owner-made cause of a ProForm that hums at start. Back the bolts off a quarter turn at a time until the belt lifts the amount your manual gives, and test before going further.',
    },
    {
      title: 'Spraying silicone on a belt that says not to',
      body: 'Current ProForm manuals say never apply silicone or other substances to the belt or platform unless an authorised service representative tells you to. Check your model number first; contact ProForm if you think it needs lubricant.',
    },
    {
      title: 'Opening the motor hood on a warranty machine first',
      body: 'The drive belt, board and motor are under the hood, but ProForm manuals restrict removing it. If the treadmill is in warranty, call support with your model and serial number before taking the cover off.',
    },
  ],
  relatedHeading: 'Related ProForm and Fault Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Reset, belt, incline and iFIT problems, in the order to check them.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Humming Noise',
      blurb: 'Normal hum versus a fault hum, by when it happens.',
      url: '/treadmill-humming-noise/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Turns On but the Belt Won’t Move',
      blurb: 'The hand-turn test, drive belt, capacitor, motor and controller.',
      url: '/treadmill-turns-on-but-belt-wont-move/',
    },
    {
      kicker: 'Incline',
      title: 'ProForm Incline Not Working',
      blurb: 'Calibration, a stuck deck and a humming incline motor.',
      url: '/proform-incline-not-working/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'The power switch, a clean restart and the iFIT console.',
      url: '/how-to-reset-proform-treadmill/',
    },
    {
      kicker: 'Repair',
      title: 'ProForm Treadmill Repair',
      blurb: 'Part and labour costs, and when a repair is worth it.',
      url: '/proform-treadmill-repair/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A ProForm that hums but will not move is either being held back or
            cannot drive, and the hand-turn test tells you which in a minute.</strong> Pull the key and unplug
            first. A stiff belt means a jam, an over-tight belt or a seized roller; a free belt means the drive
            belt, the controller or the motor.`,
    `Use ProForm&rsquo;s own checks before buying parts: the key fully seated, the power switch reset, no
            GFCI outlet, a proper surge suppressor, and belt tension backed off to your manual&rsquo;s lift, with
            no lubricant unless your model calls for it. If it still hums, call support with the model number and
            a video. Our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm troubleshooting guide</a>
            and
            <a href="/treadmill-humming-noise/" class="text-[#5AA9FF] font-bold no-underline">treadmill humming noise</a>
            guide cover the neighbouring symptoms.`,
  ],
};
