const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'how-to-tell-if-treadmill-motor-is-bad',
  title: 'How to Tell If a Treadmill Motor Is Bad: 6 Signs and 4 Tests',
  description:
    'A bad treadmill motor hums without turning, smells hot or loses power after the deck is ruled out. 6 signs, plus 4 tests to run before buying a motor.',
  crumbLabel: 'How to Tell If a Treadmill Motor Is Bad',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-07',
  modified: '2026-12-31',
  socialProof: '1.1k',
  h1: ['How to Tell If a Treadmill Motor Is Bad:', '6 Signs and 4 Tests Before You Buy a Motor'],
  standfirst:
    'A treadmill motor is probably bad when it hums but will not turn, smells of hot electrics, grinds or whines in a way that rises with speed, or still bogs down after the belt, deck and tension have been ruled out. Most &ldquo;weak motor&rdquo; complaints turn out to be belt and deck friction, so test before you buy.',
  ctas: [
    { label: 'See the 6 Signs', href: '#short-answer' },
    { label: 'Motor or Controller?', href: '#motor-or-controller' },
  ],
  tags: [
    'how to tell if treadmill motor is bad',
    'signs of a bad treadmill motor',
    'how to test a treadmill motor',
    'treadmill motor weak under load',
    'treadmill motor hums but belt will not move',
    'treadmill motor or controller board',
  ],
  stickyCta: { text: 'See the 6 Signs', link: '#short-answer' },
  lead: `The drive motor is the part owners blame first and the part that is least often at fault. It sits
          under the hood at the front of the deck, turns the front roller through a short drive belt, and
          takes its power from a motor controller board that turns your house current into the variable DC
          voltage most home treadmills run on. When the belt slows, stalls or the machine cuts out, any of
          those parts &mdash; or the walking belt and deck the motor is pulling against &mdash; can be the
          cause. This guide sets out the six signs that genuinely point at the motor, the faults that
          imitate them, and four tests that separate a bad motor from a bad board or a dry deck. The test
          procedures and figures come from published service material: Treadmill Doctor&rsquo;s
          troubleshooting pages, a Precor service manual and a ProForm user&rsquo;s manual, all read on
          7 December 2026. Where a figure applies only to one maker&rsquo;s motor, we say so.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A treadmill motor is likely bad if, after you have ruled out the walking belt, the deck and
            the belt tension, it still shows one of six signs: it hums or tries to start but will not turn, it
            gives off a hot-electrical or burning smell from the motor housing, it grinds or whines in step
            with speed, it loses power under load, it cuts out once it gets hot, or it repeatedly trips the
            treadmill&rsquo;s own breaker.</strong> Each of those signs has cheaper causes too, so confirm with
            a test before you order a motor. ProForm owners hearing that hum can start with our guide to a <a href="/proform-treadmill-humming-but-wont-move/" class="text-[#0F62FE] font-medium">ProForm treadmill that hums but won’t move</a>.
          </p>
          <ul>
            <li><strong>Rule out friction first.</strong> Treadmill Doctor&rsquo;s troubleshooting page for a belt
            that loses power puts a worn belt or deck at 85% of cases, an over-tight belt at 8%, a motor that
            has lost torque at 5% and the controller at 2%.</li>
            <li><strong>Test 1, no tools:</strong> the coast and incline tests tell you whether friction is the
            problem.</li>
            <li><strong>Test 2, a clamp meter:</strong> amp draw at 2.5 mph, empty and loaded, separates a
            dragging deck from a struggling motor.</li>
            <li><strong>Test 3, a battery:</strong> a DC motor disconnected from the board should turn on a
            battery; if it does, the board is the stronger suspect.</li>
            <li><strong>Test 4, a meter on ohms and the brushes:</strong> an open circuit or high winding
            resistance, worn brushes or weak magnets confirm a motor fault.</li>
          </ul>
          <p>
            If you own a ProForm, start with our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide, which covers the safety key, the reset switch and the console faults that come before any
            motor test. Stop using any treadmill that smells of hot plastic, sparks, or keeps tripping a breaker. Our guide to <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">resetting a ProForm treadmill</a> covers the reset steps worth ruling out on a ProForm before blaming the motor.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Sign</th>
                <th class="${th}">Points to the motor when&hellip;</th>
                <th class="${th}">More often it is&hellip;</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Hums, will not turn</td><td class="${td}">The belt turns freely by hand and the motor stalls anyway</td><td class="${td}">An over-tight or jammed belt; the controller</td></tr>
              <tr><td class="${td}">Burning or hot-electrical smell</td><td class="${td}">It comes from the motor housing and the motor is very hot</td><td class="${td}">Belt friction (rubber smell) or the drive belt</td></tr>
              <tr><td class="${td}">Grinding or whine rising with speed</td><td class="${td}">It continues with the drive belt off and the motor spun by hand</td><td class="${td}">Roller bearings, the drive belt, a dry deck</td></tr>
              <tr><td class="${td}">Loses power when you step on</td><td class="${td}">Amp draw is normal loaded and unloaded, but it still bogs down</td><td class="${td}">A worn belt or deck (85% of cases on Treadmill Doctor&rsquo;s page)</td></tr>
              <tr><td class="${td}">Cuts out after 10&ndash;30 minutes</td><td class="${td}">It overheats even with a freshly serviced belt and deck</td><td class="${td}">Friction making the motor work too hard; a power or surge issue</td></tr>
              <tr><td class="${td}">Trips the treadmill breaker</td><td class="${td}">It trips at start-up with nobody on the belt</td><td class="${td}">A dragging deck, the house circuit, or an AFCI outlet</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'six-signs',
      heading: 'The 6 Signs of a Bad Treadmill Motor',
      html: `          <p>
            None of these signs proves the motor has failed on its own. Each one is a reason to test. Note
            when the symptom appears, at what speed, and whether someone is on the belt; those three details
            narrow the cause more than anything else.
           Home drive motors are not 12-volt parts; our guide to <a href="/treadmill-motor-voltage/" class="text-[#0F62FE] font-medium">treadmill motor voltage</a> lists the 90, 130 and 180 VDC motors makers actually use and where the 12-volt figure comes from. If you are looking at a small walking pad, our guide to <a href="/is-1-hp-enough-for-a-treadmill/" class="text-[#0F62FE] font-medium">whether a 1.0 HP motor is enough for a treadmill</a> compares real 1.0 to 1.5 HP listings by top speed, weight limit and use. The entry model of the range has its own page: our <a href="/livestrong-ls8-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS8.0T treadmill</a> guide covers its 325 lb limit, eight programs, warranty and engineering mode from Johnson's own manuals. If the breaker that trips has a test button and sits on a bedroom or living-room circuit, our guide to why a <a href="/treadmill-trips-afci-breaker/" class="text-[#0F62FE] font-medium">treadmill trips an AFCI breaker</a> explains the arc-fault side and the fixes that keep the protection in place.</p>
          <p>
            <strong>1. It hums or tries to start but the belt does not move.</strong> You press start, the
            console counts, and you hear a hum, a click or a brief strain from under the hood, but the belt
            stays still or lurches and stops. A motor with worn brushes can do this, and so can a motor that
            has seized. But the same sound comes from a walking belt so tight the motor cannot turn it, from
            something jammed under the belt, and from a controller that sends too little power. Unplug the
            machine and push the belt by hand: if it will not move, the problem is mechanical drag, not
            necessarily the motor. If the motor spins up but the belt does not move, the short drive belt
            between the motor pulley and the front roller has slipped or broken; our
            <a href="/treadmill-drive-belt/" class="text-[#0F62FE] font-medium">treadmill drive belt</a>
            guide covers that part.
          </p>
          <p>
            <strong>2. A burning or hot-electrical smell from the motor.</strong> The smell tells you a lot.
            Burning rubber along the deck is usually friction from a dry or worn belt. A smell of hot plastic,
            varnish or a sharp electrical tang from the motor end, especially with the motor too hot to touch
            after a short session, suggests the windings or brushes are overheating. Stop using it. Our
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a>
            guide sorts the smells by source and says which ones mean do not restart.
          </p>
          <p>
            <strong>3. Grinding, rumbling or a whine that rises with speed.</strong> A motor has two bearings,
            and when they wear they grind or rumble; brushes that are worn or not seating can crackle. But the
            front and rear rollers also have bearings, and the drive belt can whine. The test that isolates the
            motor is simple in principle: with the machine unplugged and the drive belt off, spin the motor
            pulley by hand. Roughness or grinding there is the motor. Smooth there but noisy in use points back
            to the rollers or the belt. Our guides to a
            <a href="/treadmill-grinding-noise/" class="text-[#0F62FE] font-medium">treadmill grinding noise</a>
            and a <a href="/treadmill-humming-noise/" class="text-[#0F62FE] font-medium">treadmill humming noise</a>
            go through the other sources.
          </p>
          <p>
            <strong>4. It loses power when you step on.</strong> The belt holds speed empty and slows, surges
            or stutters under your feet. This is the most common complaint and the least likely to be the
            motor. Treadmill Doctor lists four causes in order of frequency: a worn walking belt or deck (85%),
            belts that are too tight (8%), a motor that has lost torque (5%) and a controller dropping its
            output (2%). Test in that order. Our guide to a
            <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">belt that slows down when you step on it</a>
            covers the friction side in full.
          </p>
          <p>
            <strong>5. It cuts out once it gets hot.</strong> A treadmill that runs for ten or twenty minutes
            and then stops, and starts again after it has cooled, is usually protecting itself. The heat can
            come from the motor, but most often the motor is working too hard against a dry or worn belt and
            deck. On some machines the controller limits current to protect itself, which can feel like the
            motor giving up. If yours is a ProForm, our guide to a
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="text-[#0F62FE] font-medium">ProForm treadmill that stops after a few minutes</a>
            goes through the ProForm-specific causes.
          </p>
          <p>
            <strong>6. It keeps tripping the treadmill&rsquo;s breaker.</strong> A motor with a shorted winding
            or seized bearing draws more current than the circuit breaker on the treadmill allows. So does a
            motor pulling a dragging belt. If it trips at start-up with nobody on the belt and the belt moves
            freely by hand, the motor or the board is the suspect. If it trips only under load or after a
            while, friction is more likely. If it is the house breaker or a GFCI or AFCI outlet that trips,
            our <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill trips breaker</a>
            guide covers the circuit side.
          </p>`,
    },
    {
      id: 'not-the-motor',
      heading: 'What Looks Like a Bad Motor but Is Not',
      html: `          <p>
            Motors are expensive and they are rarely the first thing to go. Before you test the motor itself,
            rule out the parts that produce the same symptoms for a fraction of the cost. Treadmill
            Doctor&rsquo;s figures for a belt that loses power give the order:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Cause of a belt losing power</th>
                <th class="${th}">Share of cases (Treadmill Doctor)</th>
                <th class="${th}">How to check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Worn walking belt or deck</td><td class="${td}">85%</td><td class="${td}">Coast test, incline test, amp draw under load</td></tr>
              <tr><td class="${td}">Belts too tight (walking or motor belt)</td><td class="${td}">8%</td><td class="${td}">Lift the walking belt at the centre; turn the motor belt by hand</td></tr>
              <tr><td class="${td}">Motor lost torque (brushes or magnets)</td><td class="${td}">5%</td><td class="${td}">Brush drag test; winding resistance; magnet check</td></tr>
              <tr><td class="${td}">Controller dropping output</td><td class="${td}">2%</td><td class="${td}">Only once the others are ruled out</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Treadmill Doctor, &ldquo;Belt loses power when I step on it&rdquo; troubleshooting page,
            read 7 December 2026. The percentages are that repair company&rsquo;s figures for that one symptom,
            not a survey of every motor fault, but they match the advice in every treadmill manual we have
            read: deal with belt condition, lubrication and tension before looking at electrics.
          </p>
          <p>
            <strong>A dry or worn deck.</strong> The walking belt slides over a deck board. As the lubricant
            wears away, or the belt&rsquo;s underside glazes, friction rises and the motor has to push harder
            at every footstrike. That shows up as slowing under load, heat, cut-outs and tripped breakers
            &mdash; four of the six motor signs. Check your manual before adding lubricant: some ProForm belts
            come pre-lubricated and the manual for the ProForm Trainer 8.0 (model PFTL59721.0) says never to
            apply silicone spray or anything else to the belt or deck unless an authorised service
            representative tells you to. Other brands specify a silicone and an interval; our
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a>
            guide explains the difference.
          </p>
          <p>
            <strong>A belt that is too tight.</strong> Owners often tighten the belt to cure slipping, and the
            motor pays for it. Treadmill Doctor&rsquo;s check, with the treadmill unplugged: the walking belt
            should lift about 2 to 3 inches at the centre without strain, and the motor belt should turn by
            hand to almost 90 degrees from its normal position. The ProForm manual above uses a similar figure:
            each edge of the walking belt should lift 2 to 3 inches off the walking platform, and it warns that
            an over-tightened belt can reduce performance and damage the belt.
          </p>
          <p>
            <strong>Power supply problems.</strong> The same ProForm manual lists the walking belt slowing when
            walked on as a symptom whose first fix is using a surge suppressor that meets its specifications,
            and warns that a damaged control system can make the belt slow, speed up or stop unexpectedly. It
            also asks for a circuit capable of carrying 15 or more amps with no other devices on it except
            low-power ones such as phone chargers. A treadmill sharing a circuit with a space heater can look
            like a weak motor. Our <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector</a>
            guide covers what to plug into.
          </p>
          <p>
            <strong>The speed sensor.</strong> A dirty or misaligned speed sensor makes the console and the
            controller disagree about how fast the belt is going, which causes surging and erratic speed that
            feel like a failing motor. Our <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium">treadmill speed sensor</a>
            guide shows where it sits and how to clean it.
          </p>`,
    },
    {
      id: 'before-you-start',
      heading: 'Before You Open the Hood: Safety and Warranty',
      html: `          <p>
            Every test past the coast test means working near the motor, and two of them mean working on live
            or stored electricity. Read this section before you pick up a screwdriver.
          </p>
          <ul>
            <li><strong>Unplug it, and wait.</strong> Remove the safety key, switch off and unplug the power
            cord before you remove the hood. Treadmill Doctor warns that the motor area can still hold
            electricity even when the treadmill is unplugged, because the controller stores charge. Give it
            time and do not touch the board&rsquo;s components.</li>
            <li><strong>Check the warranty first.</strong> The ProForm Trainer 8.0 manual says, in its
            precautions, never to remove the motor hood unless instructed to do so by an authorised service
            representative, and that servicing other than the procedures in the manual should be performed by
            an authorised service representative only. That manual&rsquo;s limited warranty covers the frame
            for ten years and parts and labour for one year from purchase, for the original purchaser only,
            with repairs pre-authorised by ICON (now iFIT). Many <a href="/best-treadmill-brands/" class="text-[#0F62FE] font-medium" data-autolink>treadmill brands</a> also offer longer cover on
            the motor itself. If your machine is within any motor or parts warranty, call support before you
            open it; our <a href="/treadmill-warranty-guide/" class="text-[#0F62FE] font-medium">treadmill warranty guide</a>
            explains how motor, parts and labour cover differ.</li>
            <li><strong>Live tests are for people who know meters.</strong> The amp-draw test runs the
            treadmill with the hood off and a meter on the motor lead. A Precor service manual describes
            removing the hood for its own motor-voltage check as exposing the technician to shock and
            mechanical hazards and tells them to use extreme caution. If you are not comfortable around
            exposed mains-powered circuits and a spinning flywheel, stop at the coast test and call a
            technician.</li>
            <li><strong>Write down the model and serial number</strong>, from the decal near the power cord
            or under the hood, before you start. Motors, boards and brushes are matched to the model, not to
            the brand.</li>
          </ul>`,
    },
    {
      id: 'coast-test',
      heading: 'Test 1: The Coast and Incline Tests (No Tools)',
      html: `          <p>
            <strong>These two tests tell you whether friction is the problem, and they need nothing but the
            treadmill.</strong> Both come from Treadmill Doctor&rsquo;s troubleshooting page for a belt that
            loses power.
          </p>
          <p><strong>The coast test.</strong></p>
          <ol>
            <li>Set the incline to its lowest setting.</li>
            <li>Walk at 3 mph.</li>
            <li>Pull the safety key while you keep walking, holding the handrails.</li>
            <li>Count the steps the belt takes to stop. On most models it should take about 2 to 3 full
            steps. Fewer means the belt and deck have high friction.</li>
          </ol>
          <p>
            Treadmill Doctor notes that some Tunturi models stop almost immediately even with a healthy belt,
            so treat a quick stop on those as normal. If your belt stops instantly every time, compare with
            the incline test below before drawing conclusions. Hold the rails throughout.
          </p>
          <p><strong>The incline test.</strong></p>
          <ol>
            <li>Raise the incline to its maximum.</li>
            <li>Walk at 3 mph.</li>
            <li>Compare with walking at the lowest incline.</li>
          </ol>
          <p>
            If the treadmill runs normally at the top incline but bogs down at the lowest, the walking belt is
            the problem: gravity takes some of the drive load at a steep incline, so a worn belt shows its
            friction most when flat. A very worn belt can struggle at both. A motor that has genuinely lost
            torque tends to struggle at every incline.
          </p>
          <p>
            If either test points at friction, deal with the belt and deck first &mdash; lubrication where your
            manual allows it, correct tension, or a new belt and deck &mdash; and test again. Most
            &ldquo;bad motor&rdquo; cases end here.
          </p>`,
    },
    {
      id: 'amp-draw',
      heading: 'Test 2: Measure the Motor Amp Draw',
      html: `          <p>
            <strong>Amp draw is the clearest single test of whether the motor is struggling, and it is the one
            that separates a dragging deck from a motor fault.</strong> Treadmill Doctor calls an amp-draw test
            the only certain test for a worn belt and deck. You need a multimeter with a DC amp range or a
            clamp meter that reads DC current.
          </p>
          <ol>
            <li>With the treadmill unplugged, remove the motor hood and find the DC lead from the controller
            to the motor, usually red.</li>
            <li>Clamp the meter around the red wire, or put a multimeter in line on it with alligator clips
            (in-line work means disconnecting the lead, so do this unplugged).</li>
            <li>Plug in and run the treadmill at 2.5 mph with nobody on the belt. Read the current.</li>
            <li>Then have an average-size person, around 200 lb, walk at the same speed. Read the current again
            and watch the average, because loaded readings fluctuate.</li>
          </ol>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Reading at 2.5 mph</th>
                <th class="${th}">Treadmill Doctor&rsquo;s guide</th>
                <th class="${th}">What it suggests</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">No load: 2&ndash;3 amps</td><td class="${td}">Normal</td><td class="${td}">Healthy motor and drive system</td></tr>
              <tr><td class="${td}">Loaded (about 200 lb): 6&ndash;8 amps</td><td class="${td}">Normal</td><td class="${td}">Belt and deck in good condition</td></tr>
              <tr><td class="${td}">Loaded spikes above 10 amps</td><td class="${td}">A concern</td><td class="${td}">Friction or a motor working too hard</td></tr>
              <tr><td class="${td}">High with no load</td><td class="${td}">Abnormal</td><td class="${td}">High motor resistance, a bad bearing or over-tightened belts</td></tr>
              <tr><td class="${td}">Normal with no load, high with load</td><td class="${td}">Abnormal</td><td class="${td}">A worn belt and/or deck</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Treadmill Doctor, &ldquo;DC amp draw&rdquo; page, read 7 December 2026. These are general
            figures for home DC treadmills; your service manual may give different ones for your motor, and
            they take priority.
          </p>
          <p>
            Read the result like this. Normal no-load and normal loaded readings, yet the belt still bogs down:
            the motor is drawing what it should and something else, often the controller or the speed sensor,
            is limiting it. High readings only under load: friction, not the motor. High readings with nobody
            on the belt, after you have confirmed the belts are not over-tight: the motor itself (resistance or
            a bearing) moves to the top of the list, and Test 4 confirms it.
          </p>`,
    },
    {
      id: 'battery-test',
      heading: 'Test 3: Run the Motor on a Battery',
      html: `          <p>
            <strong>If the console works but the motor does nothing at all, the battery test tells you whether
            the motor can turn on its own.</strong> If it runs on a battery, the motor is at least alive and the
            controller becomes the main suspect. Treadmill Doctor describes this test for DC treadmill motors,
            and stresses one rule above all: use a DC power source. Mains AC on a DC motor can ruin it.
          </p>
          <ol>
            <li>Unplug the treadmill, wait, and remove the hood.</li>
            <li>Disconnect the two motor leads from the controller (on most treadmills, red and black; some use
            other colours). Note or photograph which goes where.</li>
            <li>Connect the motor leads to a fully charged 18-volt cordless drill battery. Treadmill Doctor
            says a good motor should run the belt at about 1 mph. If the leads are reversed the motor simply
            runs backwards, which the page says will not harm it.</li>
            <li>Disconnect the battery and reconnect the leads to the controller exactly as they were.</li>
          </ol>
          <p>
            The same page lists alternatives. A 12-volt car battery turns the motor slowly but has enough
            current for someone to walk on the belt; it warns about battery acid and says to take the treadmill
            to the battery rather than bring the battery into the house. A lantern battery should turn the motor
            slowly but cannot support someone walking. The most thorough version, which Treadmill Doctor says
            its own field technicians use, is an external DC supply with variable speed control.
          </p>
          <p>
            <strong>What the result means.</strong> The motor runs smoothly on the battery: it can turn, so a
            no-movement fault is more likely in the controller, the wiring or the safety key circuit. The motor
            does not turn, turns only if you nudge the flywheel, or turns roughly with sparking at the brushes:
            the motor (or its brushes) is the fault. Treadmill Doctor&rsquo;s page on no motor output puts a
            failed motor control as the most common reason a motor does not run, after the outlet, breakers,
            fuses, power switch and safety key have been checked, so a running motor on this test is the
            usual result.
          </p>`,
    },
    {
      id: 'resistance-brushes',
      heading: 'Test 4: Winding Resistance, Brushes and Magnets',
      html: `          <p>
            <strong>These checks confirm a motor fault and tell you whether it is a repairable one.</strong> All
            of them are done with the treadmill unplugged and the motor leads disconnected from the
            controller.
          </p>
          <p>
            <strong>Winding resistance.</strong> Set a multimeter to ohms and measure across the two motor
            leads, turning the flywheel slowly by hand between readings. Treadmill Doctor gives roughly 1 to 2
            ohms as normal for DC treadmill motors, with smaller motors reading higher and larger motors lower.
            A Precor service manual gives about 4.6 ohms for its own drive motor, which shows why your model&rsquo;s
            service data wins over any general figure. An open circuit (infinite resistance, OL on most meters)
            or a reading well above the expected value means a broken path, most often a worn brush that has
            lost contact, sometimes a failed winding. A reading at or near zero suggests a short.
          </p>
          <p>
            <strong>Brushes.</strong> Most home treadmills use brushed DC motors, and the carbon brushes are
            the motor&rsquo;s wear part. The Precor procedure says that if the motor reads open or significantly
            high, inspect both brushes for length, solid contact with the commutator and a good connection at
            the brush holder; new brushes in that motor are about three-quarters of an inch long. Replacing
            worn brushes can bring a motor back for the cost of a pair of brushes. Treadmill Doctor also
            describes a drag test: with the motor running, press a long-shafted object against the flywheel in
            the direction of rotation; if you can slow the motor easily, it typically needs new brushes. Never
            use your hand, and never push against the rotation. Our
            <a href="/treadmill-motor-brushes/" class="text-[#0F62FE] font-medium">treadmill motor brushes</a>
            guide covers inspection and replacement in detail.
          </p>
          <p>
            <strong>Magnets.</strong> A permanent-magnet DC motor can lose torque if its magnets weaken.
            Treadmill Doctor&rsquo;s check needs the motor partly dismantled: remove the retaining bolts and
            slide out the core. If the magnets pull the core hard against the housing and it is difficult to
            remove, they are good. If they do not attract it, the motor needs replacing.
          </p>
          <p>
            <strong>Bearings.</strong> With the drive belt off, spin the flywheel by hand. It should turn
            smoothly and quietly and coast for a moment. Grinding, roughness, side-to-side play or a motor that
            stops dead points at worn bearings, which some motor repair shops replace and others treat as the
            end of the motor.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Check</th>
                <th class="${th}">Healthy result</th>
                <th class="${th}">Bad result means</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Resistance across motor leads</td><td class="${td}">Roughly 1&ndash;2 ohms (Treadmill Doctor, general); your service manual&rsquo;s figure if given</td><td class="${td}">Open or high: brushes or winding. Near zero: short</td></tr>
              <tr><td class="${td}">Brush length and contact</td><td class="${td}">Long enough, seated firmly on the commutator</td><td class="${td}">Short, chipped or not touching: replace brushes</td></tr>
              <tr><td class="${td}">Brush drag test</td><td class="${td}">The motor resists being slowed</td><td class="${td}">Slows easily: brushes typically worn</td></tr>
              <tr><td class="${td}">Magnet pull on the core</td><td class="${td}">Strong pull, core hard to remove</td><td class="${td}">No attraction: replace the motor</td></tr>
              <tr><td class="${td}">Hand spin, belt off</td><td class="${td}">Smooth, quiet, coasts</td><td class="${td}">Rough, grinding or play: bearings</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'motor-or-controller',
      heading: 'Motor or Controller? Reading the Results Together',
      html: `          <p>
            <strong>The controller board and the motor fail with overlapping symptoms and cost similar amounts,
            so the point of testing is to avoid replacing the wrong one.</strong> Put the tests together:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you found</th>
                <th class="${th}">Most likely fault</th>
                <th class="${th}">Next step</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Short coast, bogs down flat but fine at full incline, high loaded amps</td><td class="${td}">Walking belt and deck</td><td class="${td}">Lubricate (if allowed) or replace belt and deck</td></tr>
              <tr><td class="${td}">Belt will not lift 2&ndash;3 in. at the centre</td><td class="${td}">Over-tight belt</td><td class="${td}">Loosen a quarter turn each side, recheck</td></tr>
              <tr><td class="${td}">Motor runs on a battery; nothing from the board</td><td class="${td}">Controller, wiring or safety key circuit</td><td class="${td}">Check board fuse and indicator lights; call support or a technician</td></tr>
              <tr><td class="${td}">Motor will not run on a battery; resistance open</td><td class="${td}">Brushes, then the motor</td><td class="${td}">Inspect brushes; replace motor if brushes are good</td></tr>
              <tr><td class="${td}">High amps with no load, belts correctly tensioned</td><td class="${td}">Motor resistance or bearing</td><td class="${td}">Resistance test and hand spin</td></tr>
              <tr><td class="${td}">Normal amps but still loses speed</td><td class="${td}">Controller limiting output, or speed sensor</td><td class="${td}">Check the sensor; then the board</td></tr>
              <tr><td class="${td}">Hot-electrical smell from the motor, motor very hot</td><td class="${td}">Motor windings or brushes</td><td class="${td}">Stop using it; have it tested</td></tr>
            </tbody>
          </table></div>
          <p>
            The Precor service procedure shows how a technician reasons about it on a machine with diagnostic
            lights: run the treadmill at 1 mph in manual mode and measure the voltage across the motor
            terminals on the board, expecting about 12 volts DC on that model. Normal voltage at the motor
            with no movement points at the motor; no voltage and a fault light on the board points at the
            board. Home treadmills rarely publish that level of detail, which is why the battery test is the
            practical home version of the same question: can the motor turn when it is given power?
          </p>
          <p>
            Two cautions. First, Treadmill Doctor notes that some DC controllers drop their output on purpose,
            through a current limiter that protects the board, so a controller that cuts power under heavy load
            may be doing its job because the motor or the deck is asking for too much. Second, the page warns
            that a controller swap often does not fix an underlying problem: a motor drawing excess current
            against a <a href="/treadmill-deck-replacement/" class="text-[#0F62FE] font-medium" data-autolink>worn deck</a> can damage a new board too. If the motor and the board are both suspect, have
            them tested together. Our
            <a href="/treadmill-turns-on-but-belt-wont-move/" class="text-[#0F62FE] font-medium">treadmill turns on but the belt won&rsquo;t move</a>
            guide works through the board side of the no-movement fault.
          </p>`,
    },
    {
      id: 'proform',
      heading: 'On a ProForm: What to Check Before Calling It a Motor',
      html: `          <p>
            ProForm owners run into motor questions often, partly because the brand sells a lot of folding
            home treadmills and partly because ProForm&rsquo;s own manuals discourage opening the hood. Here is
            what a ProForm manual actually tells you to do for motor-like symptoms. These steps come from the
            user&rsquo;s manual for the ProForm Trainer 8.0, model PFTL59721.0, read 7 December 2026; check the
            manual for your own model number, because steps differ.
          </p>
          <ul>
            <li><strong>The power turns off during use.</strong> Check the power switch: if it has tripped,
            the manual says to wait five minutes and press it back in. Then make sure the cord is plugged in;
            if it is, unplug it, wait five minutes and plug it back in. Then remove and reinsert the key. A
            switch that trips again and again is the treadmill telling you the current is too high, which
            sends you back to the coast and amp-draw tests.</li>
            <li><strong>The walking belt slows when walked on.</strong> The first fix listed is to use a surge
            suppressor that meets the manual&rsquo;s specifications. Next it covers an over-tightened belt:
            loosen both idler roller screws a quarter turn until each edge lifts 2 to 3 inches. Then it notes
            the belt is coated with a high-performance lubricant and must not be sprayed. If the belt still
            slows after that, the manual sends you to customer care.</li>
            <li><strong>The circuit.</strong> The manual asks for a properly grounded outlet on a circuit able
            to carry 15 or more amps, with nothing else on it except low-power devices, and says that if the
            treadmill is on an AFCI-equipped outlet and the breaker trips repeatedly, you should get the arc
            filter it sells.</li>
          </ul>
          <p>
            Notice what is missing: there is no step in that manual that asks you to test the motor. On a
            ProForm within its parts and labour warranty, the right move after those checks is a call to
            support, with the model number, the serial number and a short video of the symptom. Out of
            warranty, the tests on this page apply. Our
            <a href="/proform-treadmill-repair/" class="text-[#0F62FE] font-medium">ProForm treadmill repair</a>
            guide covers parts and service options once you know which part has failed.
          </p>`,
    },
    {
      id: 'brushless-ac',
      heading: 'Brushless and AC Motors Fail Differently',
      html: `          <p>
            Everything above assumes a brushed DC motor, which is what most home treadmills use. Two other
            types behave differently.
          </p>
          <p>
            <strong>Brushless DC motors</strong>, common in walking pads and some newer folding treadmills,
            have no brushes to wear and no commutator. They are driven by an electronic controller that
            switches the current, so a brushless motor cannot be run directly off a battery the way a brushed
            motor can, and the battery test on this page does not apply. Faults tend to show as error codes
            from the controller. Follow the maker&rsquo;s manual and support rather than generic tests. Our
            guide to the <a href="/best-treadmills-with-brushless-motor/" class="text-[#0F62FE] font-medium">best treadmills with a brushless motor</a>
            explains where they are used.
          </p>
          <p>
            <strong>AC motors</strong> are found on commercial and some high-end home treadmills. They run
            from a variable frequency drive rather than a DC controller, so the battery test and the DC amp
            figures above do not apply either. Diagnosis usually starts with the drive&rsquo;s fault codes in
            the service manual. Our <a href="/ac-vs-dc-treadmill-motor/" class="text-[#0F62FE] font-medium">AC vs DC treadmill motor</a>
            guide covers the difference.
          </p>
          <p>
            Whatever the motor type, the first two steps stay the same: rule out friction with the coast test,
            and check the outlet, breakers and safety key before you suspect electronics.
          </p>`,
    },
    {
      id: 'what-next',
      heading: 'Your Motor Is Bad: Repair, Replace or Retire?',
      html: `          <p>
            Once the tests point at the motor, you have three options, roughly in order of cost.
          </p>
          <ol>
            <li><strong>Brushes.</strong> If the resistance test read open and the brushes are worn, new
            brushes may be all it needs. This is the cheapest repair and the one most worth trying first on an
            otherwise healthy machine.</li>
            <li><strong>A replacement motor.</strong> Order by the part number on the motor or in the parts
            list in your manual, not by brand. Our
            <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a>
            guide lists real part prices by brand and what a technician charges to fit one. Fix the cause too:
            a new motor fitted to a worn deck will be working just as hard as the old one.</li>
            <li><strong>Retire the treadmill.</strong> If the machine is old, the deck and belt are also worn,
            and the board is suspect, the parts can add up to more than the treadmill is worth. Our guide to
            <a href="/how-long-do-treadmill-motors-last/" class="text-[#0F62FE] font-medium">how long treadmill motors last</a>
            sets out typical lifespans by motor type and when replacing the whole machine makes more sense.</li>
          </ol>
          <p>
            Whichever you choose, keep the new motor healthy the same way: correct belt tension, the
            lubrication your manual specifies, a clean motor compartment (our guide to
            <a href="/how-to-vacuum-treadmill-motor-compartment/" class="text-[#0F62FE] font-medium">vacuuming the motor compartment</a>
            covers the safe way to do it), and a circuit of its own with a suitable surge suppressor.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do I know if my treadmill motor is bad?',
      a: `Look for six signs: it hums but will not turn, a hot-electrical smell from the motor, grinding or whining that rises with speed, loss of power under load, cutting out once hot, or repeatedly tripping the treadmill's breaker. Then rule out the belt and deck with a coast test, because a worn belt or deck causes most power loss. A battery test, amp-draw reading or resistance check confirms the motor.`,
    },
    {
      q: 'How do you test a treadmill motor?',
      a: `Unplug the treadmill, disconnect the motor leads from the controller and connect them to a DC source such as a fully charged 18-volt drill battery. Treadmill Doctor says a good motor should then run at about 1 mph. Never use AC on a DC motor. A meter on ohms across the leads and a brush inspection confirm what the battery test suggests.`,
    },
    {
      q: 'Why does my treadmill motor hum but the belt will not move?',
      a: `Usually because something stops the belt, not because the motor is dead: a belt tightened too far, an object underneath, or a slipped drive belt. With the machine unplugged, push the belt by hand. If it moves freely and the motor still only hums, suspect worn brushes or the controller, and run the battery test.`,
    },
    {
      q: 'Is it the treadmill motor or the control board?',
      a: `Run the motor on a battery with the controller disconnected. If it turns smoothly, the motor works and the board, wiring or safety key circuit is the stronger suspect. If it will not turn and the resistance reads open, check the brushes and then the motor. Treadmill Doctor names a failed motor control as the most common cause of no motor output.`,
    },
    {
      q: 'Why does my ProForm treadmill motor run then stop?',
      a: `Most often the motor is overheating against a worn or dry belt and deck, or the power switch on the base is tripping. ProForm's manual says to wait five minutes before pressing a tripped switch back in, and to use a surge suppressor on a 15-amp circuit with nothing else on it. If it keeps happening, run the coast test and call support while the treadmill is under warranty.`,
    },
    {
      q: 'Is it safe to keep using a treadmill when the motor smells burnt?',
      a: `No. A hot-plastic or electrical smell from the motor housing can mean overheating windings or brushes. Stop, unplug it and let it cool before inspecting anything. A burning-rubber smell along the deck is usually belt friction, which is less urgent but still needs fixing before the motor or board is damaged.`,
    },
    {
      q: 'How many amps should a treadmill motor draw?',
      a: `Treadmill Doctor's guide for home DC treadmills is 2 to 3 amps at 2.5 mph with nobody on the belt and 6 to 8 amps with an average 200 lb person walking, with spikes above 10 amps a concern. High readings only under load point to the belt and deck; high readings with no load point to the motor or over-tight belts. Your service manual's figures take priority.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Diagnosing a Treadmill Motor',
  mistakesIntro: 'These four turn a cheap fix into an expensive one.',
  mistakes: [
    {
      title: 'Buying a motor before checking the belt and deck',
      body: 'A worn belt or deck causes most power loss. Run the coast and incline tests, and an amp-draw test if you can, before you order a motor. A new motor on an old deck keeps overheating and can take the board with it.',
    },
    {
      title: 'Testing a DC motor with AC power',
      body: 'Plugging a treadmill motor straight into a wall socket, or using any AC source, can ruin it. The battery test needs a DC source: a drill battery, car battery, lantern battery or a DC supply, with the motor disconnected from the controller.',
    },
    {
      title: 'Opening the hood on a machine still under warranty',
      body: 'ProForm’s manual says never to remove the motor hood unless an authorised service representative tells you to, and warranty repairs must be pre-authorised. Call support first with the model and serial number; a motor in warranty is a claim, not a purchase.',
    },
    {
      title: 'Cranking the belt tighter to cure slowing',
      body: 'An over-tight belt loads the motor at every footstrike and makes it run hot, which then looks like a failing motor. The belt should lift about 2 to 3 inches; loosen it a quarter turn at a time if it does not.',
    },
  ],
  relatedHeading: 'Related Motor and Fault Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Safety key, reset switch, iFIT console, belt and incline fixes in order.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Motor',
      title: 'Treadmill Motor Brushes',
      blurb: 'Signs of wear, how to inspect them and how to fit new ones.',
      url: '/treadmill-motor-brushes/',
    },
    {
      kicker: 'Cost',
      title: 'Treadmill Motor Replacement Cost',
      blurb: 'Motor prices by brand, labour, and when repair is worth it.',
      url: '/treadmill-motor-replacement-cost/',
    },
    {
      kicker: 'Lifespan',
      title: 'How Long Do Treadmill Motors Last?',
      blurb: 'Typical lifespans by motor type and what shortens them.',
      url: '/how-long-do-treadmill-motors-last/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Turns On but the Belt Won’t Move',
      blurb: 'Safety key, drive belt, controller and motor, checked in order.',
      url: '/treadmill-turns-on-but-belt-wont-move/',
    },
    {
      kicker: 'Friction',
      title: 'Belt Slows Down When I Step on It',
      blurb: 'Why a dry or worn deck imitates a weak motor, and the fix.',
      url: '/treadmill-belt-slows-down-when-i-step-on-it/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A treadmill motor is bad when it hums without turning, smells of hot
            electrics, grinds with the belt off, or still loses power once the belt, deck and tension are ruled
            out.</strong> Those last three words matter most: a worn belt or deck causes the large majority of
            power loss, so the coast test comes before any motor test.`,
    `If friction is ruled out, the battery test answers the motor-or-board question, and the resistance
            and brush checks tell you whether new brushes will do. On a ProForm or any treadmill still under
            warranty, call support before you open the hood. Our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm treadmill troubleshooting</a>
            guide and our
            <a href="/treadmill-motor-replacement-cost/" class="text-[#5AA9FF] font-bold no-underline">motor replacement cost</a>
            guide cover the next steps.`,
  ],
};
