const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-static-shock',
  title: 'Treadmill Static Shock: Why It Happens and How to Stop It',
  description:
    "Treadmill static shock comes from belt friction, made worse by 3 things: dry air, carpet and poor grounding. How to stop it, and when it is not static.",
  crumbLabel: 'Treadmill Static Shock',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'November 2026',
  updatedLong: 'November 30, 2026',
  published: '2026-10-06',
  modified: '2026-11-30',
  socialProof: '1.6k',
  h1: ['Treadmill', 'Static Shock?'],
  standfirst:
    'A sharp zap from the console or handrail a few minutes into a session is almost always static electricity, built up by the belt and your shoes and released through your fingertip. It is fixable. A shock that feels different is not static, and that one means stop.',
  ctas: [
    { label: 'How to Stop It', href: '#how-to-stop-it' },
    { label: 'When It Is Not Static', href: '#not-static' },
  ],
  tags: ['treadmill static shock', 'why does my treadmill shock me', 'treadmill grounding', 'anti static mat treadmill', 'treadmill troubleshooting'],
  stickyCta: { text: 'How to Stop It', link: '#how-to-stop-it' },
  lead: `Treadmills are very good static generators. A wide synthetic belt running continuously
          under rubber-soled shoes, in a heated room in winter, often on carpet, is close to a
          textbook setup for building charge on your body. The good news is that the causes are
          few and the fixes are cheap. The important caveat is knowing the difference between a
          static zap and an electrical fault.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'Why Does My Treadmill Shock Me? The Short Answer',
      html: `          <p>
            <strong>Your treadmill shocks you because you are carrying a static charge and the
            machine's metal parts give it somewhere to go.</strong> The belt and your shoes rub
            against each other thousands of times a session, and friction between two different
            materials moves electrical charge from one to the other. Rubber soles insulate you from
            the floor, so the charge has nowhere to drain and builds up on your body. When your
            fingertip approaches the console, a heart-rate grip or a metal handrail, it jumps the
            gap as a small spark — the snap you feel.
          </p>
          <p>
            Three things make it much worse: <strong>dry air</strong>, which is why it is a winter
            complaint; <strong>carpet</strong>, particularly synthetic carpet; and a machine that is
            <strong>not properly grounded</strong>, so the frame cannot bleed charge away to earth.
            Fixing those three — usually by raising humidity, putting a mat between the machine
            and the carpet, and making sure it is plugged into a properly grounded outlet — stops
            the shocks in most homes.
          </p>
          <p>
            Static is unpleasant rather than dangerous to you, but it is not harmless to the
            machine. Repeated discharges into a console can make it glitch, reset mid-workout or,
            over time, damage the electronics. And a shock that does not behave like static is a
            different problem entirely, which is covered further down and is the one section of
            this page worth reading even if you skip the rest.
          </p>`,
    },
    {
      id: 'causes-and-fixes',
      heading: 'Causes and Fixes at a Glance',
      html: `          <p>
            Each cause of treadmill static leaves a recognisable sign, and each has a fix that
            costs anything from nothing to a visit from an electrician. The costs here come from
            the retailer and cost-guide pages listed in the grounding comparison further down,
            checked on 30 November 2026.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[640px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Cause</th>
                <th class="${th}">The sign</th>
                <th class="${th}">Fix</th>
                <th class="${th}">Typical cost</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Dry indoor air</td><td class="${td}">Shocks start when the heating comes on and stop in spring</td><td class="${td}">Humidifier; keep the room in the 30% to 50% band</td><td class="${td}">About $17 for a hygrometer, plus a humidifier</td></tr>
              <tr><td class="${td}">Synthetic carpet under the machine</td><td class="${td}">Worse on carpet than on a hard floor; zaps stepping off too</td><td class="${td}">Equipment mat under the treadmill</td><td class="${td}">About $40 to $90</td></tr>
              <tr><td class="${td}">Ungrounded outlet</td><td class="${td}">Plug-in tester shows an open ground; older home or two-slot outlet</td><td class="${td}">Electrician grounds the outlet</td><td class="${td}">About $100 to $300 per outlet</td></tr>
              <tr><td class="${td}">Three-to-two adapter in use</td><td class="${td}">The adapter itself</td><td class="${td}">Remove it; use a grounded outlet</td><td class="${td}">$0, or the outlet fix above</td></tr>
              <tr><td class="${td}">Shoes and clothing</td><td class="${td}">One pair of trainers or one top always comes with shocks</td><td class="${td}">Try other shoes; cotton instead of synthetics</td><td class="${td}">$0 to try</td></tr>
              <tr><td class="${td}">Dry, high-friction belt and deck</td><td class="${td}">Belt feels rough or drags; lubrication overdue</td><td class="${td}">Lubricate to the manual's schedule</td><td class="${td}">About $10 to $18 a bottle</td></tr>
              <tr><td class="${td}">Console takes the discharge</td><td class="${td}">Console resets or freezes when touched in dry weather</td><td class="${td}">Fix humidity and grounding; discharge on the frame first</td><td class="${td}">$0 beyond the fixes above</td></tr>
              <tr><td class="${td}">Not static at all</td><td class="${td}">Continuous tingle, shock without walking, burning smell</td><td class="${td}">Unplug and have it checked</td><td class="${td}">Technician or electrician</td></tr>
            </tbody>
          </table></div>
          <p>
            The first three rows solve most cases, and they are worth doing in that order: measure
            the air, protect the floor, then confirm the outlet. The last row is the exception to
            everything else on this page, and it has its own section below.
          </p>`,
    },
    {
      id: 'how-static-builds',
      heading: 'How a Treadmill Builds Static Charge',
      html: `          <p>
            The physics is the triboelectric effect, which is the formal name for what happens when
            you rub a balloon on a jumper. When two different materials touch and separate, one
            tends to give up electrons and the other tends to collect them. Do it repeatedly and
            quickly, and the charge accumulates faster than it can leak away.
          </p>
          <p>
            A treadmill does this in two places at once. The first is between the soles of your
            shoes and the top surface of the belt, which make and break contact with every
            footstrike. The second is inside the machine, between the underside of the belt and
            the deck, and between the belt and the rollers — a large area of material sliding
            continuously. Running belts are typically PVC or similar synthetic surfaces, and the
            materials involved sit far enough apart in their tendency to gain or lose charge that
            the effect is significant.
          </p>
          <p>
            The charge that builds on you has three possible exits. It can leak into the air,
            which happens readily when the air is humid and barely at all when it is dry. It can
            drain through your shoes into the floor, which rubber soles and a carpet largely
            prevent. Or it can jump to the nearest conductive object connected to earth, which on
            a treadmill means the metal frame, the handrails, the console fittings and the
            heart-rate grips. When the first two exits are closed, the third is the only one left,
            and you feel it.
          </p>
          <p>
            That is also why the shock tends to arrive a few minutes into a session rather than
            immediately, and why it is often stronger at running pace than at a slow walk. The
            longer and faster you go, the more charge you carry before you reach for the console.
          </p>`,
    },
    {
      id: 'dry-air',
      heading: 'Dry Air: The Biggest Single Factor',
      html: `          <p>
            Humidity matters more than anything else on this page. Moisture in the air forms a
            very thin conductive film on surfaces, including you, and that film lets charge leak
            away gradually instead of accumulating. In humid summer air the same treadmill, the
            same shoes and the same floor often produce no shocks at all.
          </p>
          <p>
            Winter heating does the opposite. Warming cold outdoor air without adding moisture
            drives indoor relative humidity down, and in many heated homes it falls well below the
            level where static becomes a regular nuisance. If your shocks started when the heating
            came on and stop in spring, humidity is your main cause.
          </p>
          <p>
            <strong>On the figures here:</strong> there is no treadmill-specific humidity standard,
            so the useful numbers come from two places. The US Environmental Protection Agency's
            guide to mould and moisture says to keep indoor humidity below 60%, "ideally between
            30 and 50 percent" (checked 30 November 2026). SOLE, the treadmill maker, gives the same
            30% to 50% band in its own article on treadmill shocks, and says static becomes more
            aggressive when indoor humidity drops below about 30% (also checked 30 November 2026).
            A cheap hygrometer will tell you where your room actually sits, which is better than
            guessing.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Humidity and shocks: what to expect</h3>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Indoor relative humidity</th>
                <th class="${th}">What to expect from static</th>
                <th class="${th}">What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Below about 30%</td><td class="${td}">The most likely range for regular shocks; SOLE says static becomes more aggressive here</td><td class="${td}">Run a humidifier; this is a winter-heating reading</td></tr>
              <tr><td class="${td}">30% to 40%</td><td class="${td}">Inside the EPA's ideal band; shocks become less frequent, though carpet and poor grounding can still cause them</td><td class="${td}">Keep the humidifier going; fix the floor and outlet if shocks continue</td></tr>
              <tr><td class="${td}">40% to 50%</td><td class="${td}">Upper end of the ideal band; static is usually a rare nuisance</td><td class="${td}">A good winter target for a treadmill room</td></tr>
              <tr><td class="${td}">50% to 60%</td><td class="${td}">Static is uncommon</td><td class="${td}">No need to humidify; watch for condensation on cold windows</td></tr>
              <tr><td class="${td}">Above 60%</td><td class="${td}">Static is rarely the problem</td><td class="${td}">The EPA advises keeping indoor humidity below 60%; damp is worse for the electronics than static</td></tr>
            </tbody>
          </table></div>
          <p>
            The middle column is a general pattern rather than a measurement: two rooms at the same
            humidity can behave differently because of the carpet, the shoes and the outlet. Use
            the hygrometer reading to rule humidity in or out. If you are above 40% and still being
            zapped regularly, the floor and the grounding are the next places to look.
          </p>
          <p>
            A humidifier in the room is the most effective single fix for most people. Keep it a
            sensible distance from the treadmill rather than pointed at it — you want the room's
            humidity raised, not mist settling on the console or drifting toward the <a href="/how-to-vacuum-treadmill-motor-compartment/" class="text-[#0F62FE] font-medium" data-autolink>motor
            compartment</a> — and do not push humidity so high that windows stream with condensation.
            A garage or basement gym brings its own moisture problems, which matter more for the
            electronics than static does.
          </p>`,
    },
    {
      id: 'carpet',
      heading: 'Carpet, Mats and the Floor',
      html: `          <p>
            Carpet contributes in two ways. Synthetic fibres charge readily by themselves as
            anything moves across them, and carpet is a poor path to earth, so it does nothing to
            drain the charge you carry. A treadmill on synthetic carpet in a dry room is the
            classic static setup.
          </p>
          <p>
            A treadmill mat helps by separating the machine from the carpet and giving you a
            different surface to step onto when you get on and off. Our guide to whether
            <a href="/do-you-need-a-treadmill-mat/" class="text-[#0F62FE] font-medium">you need a treadmill mat</a>
            covers the other reasons to have one — dust, floor protection and stability on deep
            pile — and the static benefit is a side effect rather than the main event. It is not a
            complete fix on its own, because belt friction and humidity are still the bigger
            factors.
          </p>
          <p>
            Purpose-made anti-static floor mats, the kind sold for computer workstations, are
            designed to drain charge to earth through a grounding lead. Some owners use them under
            or beside a treadmill. If you try one, follow the mat maker's grounding instructions
            exactly, use only the grounding method they supply, and check that it does not
            interfere with how the treadmill sits or with airflow to the motor compartment.
          </p>
          <p>
            If the machine is on carpet anyway, our page on
            <a href="/treadmill-on-carpet/" class="text-[#0F62FE] font-medium">using a treadmill on carpet</a>
            covers the dust and cooling side, which matters more for the machine's lifespan than
            the occasional zap does.
          </p>`,
    },
    {
      id: 'shoes-and-clothing',
      heading: 'Shoes, Socks and Clothing',
      html: `          <p>
            Your shoes are half of the charge-generating pair, and they are also the insulator
            that keeps the charge on you. Thick rubber and foam soles are very effective
            insulators. You will not and should not run in leather-soled shoes to solve this, but
            it explains why some pairs of trainers seem worse than others.
          </p>
          <p>
            Clothing plays a smaller part. Synthetic technical fabrics can add to the charge as
            they rub against each other and against you, and fleece is a notorious offender in
            winter. Cotton tends to be less troublesome. This is a minor lever, but if one
            particular top always seems to come with shocks, it is not your imagination.
          </p>
          <p>
            There is also a small technique that takes the sting out while you work on the real
            causes. Before touching the console or rails, touch a metal part of the frame with
            something metal held in your hand — a key is the usual suggestion — or with the back
            of your knuckle rather than a fingertip. The discharge still happens, but it happens at
            the key or over a less sensitive patch of skin. Only do this when it is safe to: at a
            walking pace or when stepping on and off, never by reaching awkwardly while running.
          </p>`,
    },
    {
      id: 'grounding',
      heading: 'Grounding: Why the Outlet Matters',
      html: `          <p>
            A treadmill's metal frame is designed to be connected to earth through the third,
            round pin on its plug. That connection is primarily a safety feature: if a live wire
            ever touches the frame, the fault current has a path to earth that trips the breaker
            instead of passing through you. A side benefit is that a grounded frame gives static a
            reliable place to go, and many manufacturers specifically mention static in their
            grounding instructions.
          </p>
          <p>
            <strong>Check the outlet is properly grounded.</strong> In older homes it is common to
            find three-hole outlets that are not actually connected to ground, or two-slot outlets
            with no ground at all. A plug-in outlet tester, available cheaply from hardware stores,
            will show whether the outlet is wired correctly and grounded. If it is not, that is
            electrician work — and it is worth doing for safety reasons regardless of static.
          </p>
          <p>
            <strong>Never use a three-to-two adapter or cut off the ground pin.</strong> Doing
            either removes the ground connection completely. That makes static worse, but far more
            importantly it removes the protection that keeps a wiring fault in the machine from
            electrifying the frame you are holding. No static problem is worth that trade.
          </p>
          <p>
            <strong>Plug in directly.</strong> Manufacturers generally specify that the treadmill
            plugs straight into a grounded wall outlet, without an extension cord. Our page on
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmills tripping the breaker</a>
            covers circuits, GFCI outlets and what manuals ask for, and the
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">surge protector guide</a>
            covers whether to put anything between the plug and the wall.
          </p>
          <p>
            Some machines also have an internal grounding wire or contact somewhere in the frame
            or near the rollers, intended to bleed charge from the belt. Designs vary, so the
            parts diagram in your manual is the place to check. If yours has one and it has come
            loose or been disconnected after a move or a repair, refitting it is worth doing — but
            unplug the machine first, and leave anything inside the motor compartment to the
            manual or a technician.
          </p>`,
    },
    {
      id: 'grounding-options',
      heading: 'Grounding and Static Options Compared, With Costs',
      html: `          <p>
            "Grounding" gets used loosely in advice about treadmill static, and the options do very
            different jobs. Some protect you from an electrical fault, some drain static, and one
            popular shortcut does neither. Prices below were checked on 30 November 2026 at the
            sources named; they are examples, not quotes.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[680px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Option</th>
                <th class="${th}">What it does for static</th>
                <th class="${th}">Cost found</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Plug-in receptacle tester</td><td class="${td}">Nothing directly; tells you whether the outlet has a working ground</td><td class="${td}">$11.79 (Klein RT110)</td><td class="${td}">Elliott Electric, 30 Nov 2026</td></tr>
              <tr><td class="${td}">Ground an ungrounded outlet (electrician)</td><td class="${td}">Gives the frame a real path to earth, which also drains static</td><td class="${td}">About $100 to $300 per outlet</td><td class="${td}">Bluetti and Inch Calculator cost guides, checked 30 Nov 2026</td></tr>
              <tr><td class="${td}">GFCI outlet on an ungrounded circuit</td><td class="${td}">Little: it protects people from ground faults but adds no ground path</td><td class="${td}">About $90 to $200 installed</td><td class="${td}">Bluetti cost guide, checked 30 Nov 2026</td></tr>
              <tr><td class="${td}">Anti-static mat with grounding cord, 2 x 3 ft</td><td class="${td}">Drains charge from you as you step on and off</td><td class="${td}">$50</td><td class="${td}">Uline, 30 Nov 2026</td></tr>
              <tr><td class="${td}">Anti-static mat with grounding cord, 3 x 10 ft</td><td class="${td}">The same, over an area long enough to sit beside a treadmill</td><td class="${td}">$199</td><td class="${td}">Uline, 30 Nov 2026</td></tr>
              <tr><td class="${td}">Rubber or vinyl equipment mat under the machine</td><td class="${td}">Separates the machine from carpet; reduces carpet-borne static</td><td class="${td}">About $40 to $90</td><td class="${td}">Our maintenance cost guide</td></tr>
              <tr><td class="${td}">Digital hygrometer</td><td class="${td}">Nothing directly; tells you whether humidity is the cause</td><td class="${td}">From $17.08</td><td class="${td}">Govee US store, 30 Nov 2026</td></tr>
              <tr><td class="${td}">Three-to-two adapter or cut ground pin</td><td class="${td}">Makes static worse and removes fault protection</td><td class="${td}">Never use one</td><td class="${td}">—</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Why a GFCI is not a ground</h3>
          <p>
            Replacing an old two-slot outlet with a GFCI outlet is a common, legitimate way to get
            shock protection on a circuit with no ground wire, and an electrician may suggest it
            for safety reasons. But a GFCI works by watching for current leaking away where it
            should not; it does not create a path to earth. A treadmill frame plugged into an
            ungrounded GFCI outlet is still not grounded, so it will not drain static any better
            than before. If static is the goal, the outlet needs a real ground conductor.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What the anti-static mats are for</h3>
          <p>
            The grounded mats in the table are made for electronics workstations. Uline's listing
            says the cord ships unattached, snaps on and off, and must be fastened to a grounded wall
            outlet. Used beside a treadmill, the idea is that you step onto it when you step off the
            belt and the charge drains away through the cord rather than through your fingertip.
            They are not designed to sit under a running treadmill, so if you try one, put it where
            you mount and dismount, follow the mat maker's grounding instructions exactly, and keep
            the cord away from the belt and the frame's moving parts.
          </p>
          <p>
            For most homes the cheaper route works: a tester to confirm the outlet, a hygrometer to
            confirm the air, and an ordinary equipment mat under the machine. Our pick of the
            <a href="/best-treadmill-mats/" class="text-[#0F62FE] font-medium">best treadmill mats</a>
            covers sizes and thicknesses. Spend on the electrician only if the tester shows a
            problem, and then for safety as much as for static.
          </p>`,
    },
    {
      id: 'manufacturer-advice',
      heading: 'What Treadmill Makers Recommend',
      html: `          <p>
            Treadmill makers field static complaints every winter, and their published advice is
            remarkably consistent with everything above. Two examples, both read on 30 November
            2026:
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Johnson Health Tech</h3>
          <p>
            Johnson Health Tech, the group behind Matrix and Horizon, has a support article for its
            Australian customers on why a treadmill shocks you. It groups the advice by cause. For
            added static: wear cotton clothing, use an anti-static spray if needed, try a different
            pair of shoes, and use a humidifier to raise the humidity. For grounding: check the
            power cord is plugged into the correct outlet without an adapter. For carpet: place a
            rubber mat underneath the treadmill to reduce the static carried from the carpet.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">SOLE</h3>
          <p>
            SOLE's article on treadmill shocks recommends a properly grounded three-prong outlet, a
            mat under the machine kept in place permanently, a humidifier with humidity held between
            30% and 50%, cotton or merino workout clothes, and an anti-static spray applied to
            clothing before workouts in dry winter months. It also suggests checking the outlet
            once a year with an outlet tester and tracking humidity seasonally with a basic digital
            hygrometer. Like this page, it says a burning smell or scorch marks mean unplug, stop
            using the machine and call a technician.
          </p>
          <p>
            Two details are worth drawing out. Neither maker suggests spraying anything on the
            belt; where spray is mentioned, it is on clothing or around the unit. And both put the
            outlet on the list, because grounding is a safety requirement before it is a static
            fix. Your own manual takes precedence over any general advice, so check what it says
            about sprays, mats and electrical requirements before you change anything.
          </p>`,
    },
    {
      id: 'how-to-stop-it',
      heading: 'How to Stop Treadmill Static Shock: The Fix List',
      html: `          <p>
            Work through these roughly in order. The first three solve it for most people.
          </p>
          <p>
            <strong>1. Confirm the outlet is properly grounded</strong>, with a plug-in tester, and
            that the treadmill is plugged straight into it. If it is not grounded, stop and get it
            fixed; that is a safety problem first.
          </p>
          <p>
            <strong>2. Raise the room's humidity</strong> with a humidifier in winter, aiming for a
            comfortable middle range rather than a damp one.
          </p>
          <p>
            <strong>3. Put a mat between the treadmill and any carpet</strong>, and consider a
            purpose-made anti-static mat if the problem persists.
          </p>
          <p>
            <strong>4. Look at your shoes and clothing.</strong> Try a different pair of trainers
            and swap synthetic layers for cotton for a week to see whether anything changes.
          </p>
          <p>
            <strong>5. Keep the belt and deck in good condition.</strong> A dry, high-friction
            belt-deck interface is bad for the motor regardless, and keeping it lubricated to the
            manual's schedule is part of normal care. Our
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">lubrication guide</a>
            covers the procedure and the 40-to-50-hour interval.
          </p>
          <p>
            <strong>6. Consider an anti-static spray, carefully</strong>, as described in the next
            section.
          </p>
          <p>
            <strong>7. Discharge before you touch</strong> the console, using a key or knuckle on
            the frame, while you deal with the underlying causes.
          </p>`,
    },
    {
      id: 'anti-static-spray',
      heading: 'Anti-Static Sprays: Check the Manual First',
      html: `          <p>
            Some treadmill manuals suggest an anti-static spray on the carpet around the machine
            as a remedy for static, and household anti-static products are designed for exactly
            that kind of use on carpet and upholstery. Applied to the floor covering around the
            treadmill, they can reduce how much charge the carpet contributes.
          </p>
          <p>
            The rules are strict, though. <strong>Check your manual before using any spray</strong>,
            because some manufacturers prohibit them or specify where they may be used.
            <strong>Unplug the machine first.</strong> <strong>Never spray the belt</strong>: a
            running surface with a film on it can become slippery, which is a fall risk, and
            chemicals on the belt can work their way to the underside and the deck.
            <strong>Never spray near the motor compartment, the console or any vents.</strong> The
            motor, controller board and mains wiring sit under the hood at the front, and sprays
            drift further than people expect. Let the carpet dry fully before plugging back in.
          </p>
          <p>
            The same caution applies to the general urge to spray something at a treadmill
            problem. Our page on whether you can
            <a href="/can-you-use-wd40-on-a-treadmill/" class="text-[#0F62FE] font-medium">use WD-40 on a treadmill</a>
            explains why aerosols near the motor compartment are a fire and contamination risk,
            and why a product that seems to fix one symptom often creates another.
          </p>`,
    },
    {
      id: 'console-resets',
      heading: 'Can Static Reset or Damage the Console?',
      html: `          <p>
            Yes, and this is the part of the static problem that affects the machine rather than
            you. When a charged body discharges into a console, the spark is small in energy terms
            but very sharp, and electronics are sensitive to exactly that kind of event. The
            console may freeze, blank, reset to its start screen, drop a workout, or show odd
            readings. Heart-rate grips are a common entry point because they are metal contacts
            wired straight into the electronics.
          </p>
          <p>
            Occasional glitches of this kind are a nuisance. A machine that resets repeatedly in
            dry weather is worth treating seriously, because repeated discharges can contribute to
            damage over time, and a controller board is one of the expensive parts. The fixes are
            the same — humidity, grounding, a mat — and they protect the electronics as much as
            your fingertips.
          </p>
          <p>
            If your console resets or the machine stops mid-session and it does not correlate with
            touching anything, static is probably not the cause. Our guide to a
            <a href="/treadmill-shuts-off-by-itself/" class="text-[#0F62FE] font-medium">treadmill that shuts off by itself</a>
            works through the other causes, from the safety key to thermal protection, and the
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">troubleshooting guide</a>
            sorts symptoms more broadly.
          </p>`,
    },
    {
      id: 'walking-pad-desk',
      heading: 'Static on a Walking Pad or Treadmill Desk',
      html: `          <p>
            <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>Walking pads</a> generate static exactly as full treadmills do: a synthetic belt, rubber
            soles and, very often, a carpeted home office in winter. What changes is where the
            charge goes. Most pads have no metal handrail or console, so the first metal you touch
            is usually the desk frame, a monitor arm, a laptop with a metal case or the metal
            casing of a docking station.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Why desk walkers notice it more</h3>
          <p>
            At a desk you touch things constantly, so the charge is released in lots of small zaps
            rather than one at the end of a run. Hours of slow walking also add up to a lot of belt
            contact, even at 2 mph. And the electronics on the desk are exactly the kind of thing a
            discharge can upset: a keyboard or mouse that drops its connection for a moment, or a
            screen that flickers, is a more common complaint than a painful shock.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What helps at a desk</h3>
          <p>
            The fixes are the same as for a treadmill, in the same order: check the room's
            humidity, put a mat under the pad if it sits on carpet, and plug the pad into a
            properly grounded outlet rather than a cheap extension block chained across the floor.
            A habit that helps while those fixes take effect is to rest a hand on the bare metal of
            the desk frame before reaching for the keyboard, so any discharge goes to the frame
            rather than through the electronics. Our
            <a href="/treadmill-desk-guide/" class="text-[#0F62FE] font-medium">treadmill desk guide</a>
            covers the rest of the set-up, and if the pad itself starts misbehaving, our guide to a
            <a href="/walking-pad-not-working/" class="text-[#0F62FE] font-medium">walking pad that is not working</a>
            sorts the other causes.
          </p>`,
    },
    {
      id: 'not-static',
      heading: 'When the Shock Is Not Static: Stop and Get It Checked',
      html: `          <p>
            Static has a distinctive signature, and anything that does not match it should be
            treated as a possible electrical fault until someone qualified says otherwise.
          </p>
          <p>
            <strong>Static looks like this:</strong> a single, instant snap as your hand
            approaches metal, often with a tiny visible spark in a dark room; it happens after you
            have been walking or running for a while; it is worse in dry weather; and touching the
            same spot again immediately produces nothing, because the charge has gone.
          </p>
          <p>
            <strong>A fault looks like this:</strong></p>
          <ul>
            <li>A tingle, buzz or vibration-like sensation that continues while you touch the
            frame or rails, rather than a single snap.</li>
            <li>A shock when you touch the machine without having walked on it — stepping up to it
            cold, or touching it while standing on a bare floor.</li>
            <li>Shocks that happen in humid weather just as much as dry.</li>
            <li>Shocks accompanied by a burning or hot-electrical smell, visible sparking from the
            motor area, smoke, or the breaker or a GFCI tripping.</li>
            <li>Shocks that started after the machine was moved, repaired, got wet, or had its
            plug or cord damaged.</li>
          </ul>
          <p>
            <strong>If any of those apply, stop using the treadmill, unplug it at the wall and
            leave it unplugged</strong> until it has been checked. If the outlet itself is suspect
            — warm, discoloured, loose, or failing a plug-in tester — that is an electrician
            question. If the outlet is fine, the machine needs a technician. Do not open the motor
            compartment to look for the problem yourself; the controller board can hold stored
            energy after unplugging. A burning smell alongside any of this has its own guide in
            our page on a
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a>.
          </p>`,
    },
    {
      id: 'buying-and-placement',
      heading: 'Placement Habits That Reduce Static for Good',
      html: `          <p>
            If you are setting up a treadmill or moving one, a few placement choices make static
            much less likely from the start.
          </p>
          <p>
            <strong>Choose the outlet first.</strong> Put the machine within reach of a grounded
            outlet so that it plugs straight in without an <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium" data-autolink>extension cord</a>, ideally one that meets
            the circuit requirements in the manual. Moving the treadmill to the outlet is far
            better than bringing an extension lead to the treadmill.
          </p>
          <p>
            <strong>Prefer a hard floor or a mat.</strong> A hard floor with a mat is better for
            static, dust and stability than bare carpet, and it makes the annual motor-compartment
            clean easier.
          </p>
          <p>
            <strong>Avoid the driest spot in the house.</strong> Directly beside a heating vent or
            a radiator is the worst place for static and for the console. Our page on
            <a href="/treadmill-dimensions-space-requirements/" class="text-[#0F62FE] font-medium">treadmill space requirements</a>
            covers clearances, and the same thinking applies: a little distance from heat sources
            and walls is good for the machine generally.
          </p>
          <p>
            None of this is exotic. Static is a nuisance with a known set of causes, and once the
            outlet, the air and the floor are right, most owners stop thinking about it.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my treadmill shock me?',
      a: `Almost always static electricity. Friction between the belt and your shoes, and between the belt and the deck, builds a charge on your body that rubber soles stop from draining away. When your hand nears the console or a metal rail, the charge jumps as a spark. Dry air, carpet and a poorly grounded outlet make it much worse.`,
    },
    {
      q: 'How do I stop static shock on my treadmill?',
      a: `Check the outlet is properly grounded with a plug-in tester and plug the treadmill straight into it, raise room humidity with a humidifier in winter, and put a mat between the machine and any carpet. Changing shoes or synthetic clothing can help, and an anti-static spray on the surrounding carpet is an option if your manual allows it.`,
    },
    {
      q: 'Is treadmill static shock dangerous?',
      a: `A genuine static shock is unpleasant but not dangerous to a healthy person. It can, however, make the console glitch or reset and may contribute to electronics damage over time. A tingle, buzz or shock that does not behave like a single static snap is not static and should be treated as an electrical fault: unplug the machine and have it checked.`,
    },
    {
      q: 'Can static electricity reset a treadmill console?',
      a: `Yes. A static discharge into the console or heart-rate grips can make it freeze, blank, reset or drop a workout. Occasional glitches are a nuisance, but repeated resets in dry weather are worth fixing with humidity, grounding and a mat, because repeated discharges are not good for the controller electronics.`,
    },
    {
      q: 'Can I use a three-prong to two-prong adapter for my treadmill?',
      a: `No. A three-to-two adapter, or removing the ground pin, disconnects the treadmill frame from ground. That makes static worse, but more importantly it removes the protection that stops a wiring fault from electrifying the frame. Plug the treadmill directly into a properly grounded outlet, and have an electrician fix the outlet if it is not grounded.`,
    },
    {
      q: 'Can I spray anti-static spray on my treadmill belt?',
      a: `No. A film on the running surface can make it slippery, and chemicals can work through to the deck. Some manuals suggest anti-static spray on the carpet around the machine instead; check yours first, unplug the treadmill, keep the spray well away from the console and motor compartment, and let everything dry before using it.`,
    },
    {
      q: 'What humidity stops treadmill static?',
      a: `There is no exact cut-off, but the US EPA advises keeping indoor humidity ideally between 30% and 50%, and SOLE gives the same band for treadmill rooms, saying static becomes more aggressive below about 30%. Aiming for 40% to 50% in winter usually makes shocks rare. Measure with a hygrometer rather than guessing, and stay below 60% to avoid damp.`,
    },
    {
      q: 'Does an anti-static mat work under a treadmill?',
      a: `An ordinary rubber or vinyl equipment mat helps by separating the machine from carpet, which Johnson Health Tech recommends for carpet-borne static. Grounded anti-static mats, made for electronics workstations, drain charge through a cord fastened to a grounded outlet; they work best where you step on and off rather than under the running machine. Neither replaces a properly grounded outlet.`,
    },
    {
      q: 'Why does my treadmill only shock me in winter?',
      a: `Because heating dries indoor air. Moisture in the air lets charge leak away from you gradually; when heating pushes humidity below about 30%, the charge from the belt and your shoes has nowhere to go until your hand meets metal. A humidifier that brings the room back into the 30% to 50% range is usually the single most effective fix.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Treadmill Static',
  mistakesIntro:
    'Most of these come from treating the symptom rather than the cause, and the second one is a genuine safety problem.',
  mistakes: [
    {
      title: 'Assuming every shock is static',
      body: 'Static is a single sharp snap that disappears instantly. A tingle or buzz that continues while you touch the frame, a shock without having walked on the machine, or a shock with a burning smell or tripping breaker is a possible electrical fault. Unplug and get it checked rather than reaching for a mat.',
    },
    {
      title: 'Using a three-to-two adapter or an ungrounded outlet',
      body: 'The ground pin is what keeps a wiring fault from electrifying the frame you hold. Removing it with an adapter also makes static worse. A plug-in outlet tester costs very little and tells you whether the outlet is genuinely grounded.',
    },
    {
      title: 'Spraying the belt or near the motor',
      body: 'Anti-static and other sprays on the running surface can make it slippery, and any spray near the motor compartment or console risks the electronics. If your manual allows an anti-static product at all, it belongs on the surrounding carpet, with the machine unplugged.',
    },
    {
      title: 'Ignoring repeated console resets',
      body: 'A console that resets every time you touch it in winter is telling you the electronics are taking discharges. Fixing humidity and grounding protects the controller board as well as your fingertips, and a board is one of the expensive parts to replace.',
    },
  ],
  relatedHeading: 'Related Guides',
  related: [
    {
      kicker: 'Electrical',
      title: 'Treadmill Tripping the Breaker',
      blurb: 'Circuits, GFCI outlets and what manuals actually ask for.',
      url: '/treadmill-trips-breaker/',
    },
    {
      kicker: 'Setup',
      title: 'Do You Need a Treadmill Mat?',
      blurb: 'Floors, dust, stability and the static side benefit.',
      url: '/do-you-need-a-treadmill-mat/',
    },
    {
      kicker: 'Diagnosis',
      title: 'Treadmill Shuts Off by Itself',
      blurb: 'When the machine stops mid-session and static is not the cause.',
      url: '/treadmill-shuts-off-by-itself/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">It is almost always static</strong>: charge built up by belt
            friction and rubber soles, released through your fingertip at the console. Dry air,
            carpet and a poorly grounded outlet are the usual culprits, and a humidifier, a mat
            and a properly grounded outlet fix most cases.`,
    `<strong class="text-white">Never defeat the ground pin</strong>, never spray the belt or
            near the motor, and treat any tingle, buzz or shock that does not behave like static as
            a fault — unplug it and have it checked. Our
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">troubleshooting guide</a>
            covers the other symptoms.`,
  ],
};
