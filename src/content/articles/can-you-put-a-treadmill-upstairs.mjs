const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'can-you-put-a-treadmill-upstairs',
  title: 'Can You Put a Treadmill Upstairs? Floor Load, Noise and Stairs',
  description:
    'Yes, on a sound floor. A 187-330 lb treadmill plus a 200 lb user loads about 22-27 lb per sq ft, below the 30-40 psf homes are designed for. Noise is the catch.',
  crumbLabel: 'Treadmill Upstairs?',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Setup',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-07',
  modified: '2026-12-31',
  socialProof: '1.2k',
  h1: ['Can You Put a Treadmill', 'Upstairs?'],
  standfirst:
    'Yes. On a sound, code-built floor, a home treadmill upstairs is normal: even a heavy machine with a 200 lb user spreads roughly 22 to 27 lb over each square foot it covers, below the 30 to 40 lb per square foot that residential floors are designed to carry. The real problems are noise and vibration reaching the room below, and getting a 200 to 370 lb box up the stairs.',
  ctas: [
    { label: 'Floor Load by Model', href: '#floor-load' },
    { label: 'Noise Below', href: '#noise' },
  ],
  tags: ['treadmill upstairs', 'treadmill on second floor', 'treadmill floor load', 'treadmill noise downstairs', 'treadmill in upstairs bedroom'],
  stickyCta: { text: 'See the Floor Load Table', link: '#floor-load' },
  lead: `"Can the floor take it?" is the first question people ask before putting a treadmill in a
          spare bedroom or a loft, and it is the one that is least often a problem. Building codes set
          a minimum load that every habitable floor in a house must be designed for, and a treadmill
          spread across its own footprint sits below that figure in normal use. What usually decides
          whether a treadmill works upstairs is everything else: the thud of running carried down
          through the joists, the bounce of a long floor span, a ceiling that slopes under the roof,
          and a staircase with a tight turn. This page works through each one with real machine
          weights and the load table from the residential code, so you can check your own room.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Yes, you can put a treadmill upstairs on almost any sound, code-built floor in a
            house or apartment; the structure is rarely the limit, but noise to the room below and
            access up the stairs often are.</strong>
          </p>
          <ul>
            <li><strong>Floor design load:</strong> the International Residential Code table that
            most US states adopt sets 30 lb per square foot for sleeping rooms and 40 lb per square
            foot for other rooms, applied across the whole floor.</li>
            <li><strong>What a treadmill adds:</strong> the five full-size machines checked for this
            page weigh 187 to 330 lb. With a 200 lb user that works out to about 22 to 27 lb per
            square foot of footprint, and 29 to 36 lb even at each machine's maximum user weight.</li>
            <li><strong>Running adds impact, briefly:</strong> peak foot forces rise from about 1.2
            times body weight walking to about 2.5 times when running fast (Keller et al., 1996).
            That shows up as vibration and noise more than as a structural risk.</li>
            <li><strong>Get the floor checked</strong> if it already bounces or sags, the house is
            old or altered, the room is an attic conversion, or the machine is a 300 lb-plus
            commercial-style unit on a long span.</li>
            <li><strong>Plan the stairs:</strong> boxed treadmills run about 77 to 83 inches long and
            203 to 367 lb, per Sole and Horizon. Measure turns and landings first.</li>
          </ul>
          <p>
            This page goes deeper on the upstairs question from our main guide to
            <a href="/treadmill-dimensions-space-requirements/" class="text-[#0F62FE] font-medium">treadmill dimensions</a>,
            which covers footprints, clearance behind the deck and ceiling height in every room. If
            the room below is someone else's home, read the noise section before you buy anything;
            our <a href="/best-treadmills-for-apartments/" class="text-[#0F62FE] font-medium">best treadmills for apartments</a>
            guide picks machines with that problem in mind.
          </p>`,
    },
    {
      id: 'floor-design-load',
      heading: 'How Much Weight Can an Upstairs Floor Hold?',
      html: `          <p>
            Houses in the US are built to a residential code, usually a state's adopted edition of
            the International Residential Code (IRC). Section R301.5 sets the minimum
            "uniformly distributed live load" each part of a house must be designed to carry. Live
            load means people, furniture and everything else that is not part of the building
            itself. Washington's adoption of the code (WAC 51-51-0301) and Minnesota's (Rule
            1309.0301) both reproduce the table, and the figures that matter for a treadmill are
            the same in each.
           If the breaker that trips has a test button and sits on a bedroom or living-room circuit, our guide to why a <a href="/treadmill-trips-afci-breaker/" class="text-[#0F62FE] font-medium">treadmill trips an AFCI breaker</a> explains the arc-fault side and the fixes that keep the protection in place.</p>
          <div class="not-prose overflow-x-auto my-6">
            <table class="w-full min-w-[520px] text-sm">
              <thead>
                <tr><th class="${th}">Area (IRC Table R301.5)</th><th class="${th}">Minimum live load</th><th class="${th}">Treadmill?</th></tr>
              </thead>
              <tbody>
                <tr><td class="${td}">Rooms other than sleeping rooms</td><td class="${td}">40 lb per sq ft</td><td class="${td}">Living rooms, lofts, home offices: the most generous figure</td></tr>
                <tr><td class="${td}">Sleeping rooms</td><td class="${td}">30 lb per sq ft</td><td class="${td}">Spare bedrooms: the usual upstairs location, and the lower figure</td></tr>
                <tr><td class="${td}">Habitable attics and attics served by fixed stairs</td><td class="${td}">30 lb per sq ft</td><td class="${td}">Finished attic rooms, same as a bedroom</td></tr>
                <tr><td class="${td}">Uninhabitable attics with limited storage</td><td class="${td}">20 lb per sq ft</td><td class="${td}">No: not designed for occupied use</td></tr>
                <tr><td class="${td}">Uninhabitable attics without storage</td><td class="${td}">10 lb per sq ft</td><td class="${td}">No</td></tr>
                <tr><td class="${td}">Stairs</td><td class="${td}">40 lb per sq ft</td><td class="${td}">Relevant to carrying the box up, not to use</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Two things about this table are easy to misread. First, the figure is per square foot
            across the whole floor at once. A 12 by 12 foot bedroom designed for 30 lb per square
            foot is designed for 4,320 lb of people and contents spread over its 144 square feet. A
            treadmill and its user are a fraction of that, concentrated in one area. Second, these
            are minimums. A local code can require more, and a floor that meets the strength
            requirement can still feel bouncy underfoot, because stiffness and strength are not
            the same thing.
          </p>
          <p>
            Note the attic rows. A finished, permitted attic room with a fixed staircase is designed
            like a bedroom. An unfinished attic, or a space reached by a pull-down ladder, may have
            been designed for 10 or 20 lb per square foot, which is far below what a treadmill and
            runner put on the floor. That is the one upstairs location where the structural answer
            can genuinely be no.
          </p>
          <p>
            None of this tells you what your particular floor can do. The code sets what new
            construction must meet; an older house may have been built to earlier rules, and joists
            can be notched for plumbing, damaged or cut during a remodel. The code table is a
            sensible yardstick for a typical floor, not a guarantee for yours.
          </p>`,
    },
    {
      id: 'floor-load',
      heading: 'Treadmill Floor Load by Model',
      html: `          <p>
            To compare a real treadmill with those figures, divide the machine's weight plus the
            user's weight by the area of its footprint. The table uses five full-size treadmills
            whose makers publish unit weight, maximum user weight and assembled dimensions. Weights,
            dimensions and prices are from soletreadmills.com and horizonfitness.com, checked 7
            December 2026. The footprint is the assembled length times width, which includes the
            console and rails, so the real area under the frame is a little smaller and the load
            per square foot a little higher than an exact calculation would give.
          </p>
          <div class="not-prose overflow-x-auto my-6">
            <table class="w-full min-w-[520px] text-sm">
              <thead>
                <tr><th class="${th}">Treadmill (maker price, 7 Dec 2026)</th><th class="${th}">Machine weight</th><th class="${th}">Footprint</th><th class="${th}">With 200 lb user</th><th class="${th}">At max user weight</th></tr>
              </thead>
              <tbody>
                <tr><td class="${td}">Sole F63 ($1,199.99)</td><td class="${td}">187 lb</td><td class="${td}">75 x 34 in (17.7 sq ft)</td><td class="${td}">387 lb, about 22 psf</td><td class="${td}">512 lb (325 lb user), about 29 psf</td></tr>
                <tr><td class="${td}">Sole F80 ($1,599.99)</td><td class="${td}">223 lb</td><td class="${td}">77 x 36 in (19.3 sq ft)</td><td class="${td}">423 lb, about 22 psf</td><td class="${td}">573 lb (350 lb user), about 30 psf</td></tr>
                <tr><td class="${td}">Horizon 7.0 AT ($1,099)</td><td class="${td}">277 lb</td><td class="${td}">76 x 35 in (18.5 sq ft)</td><td class="${td}">477 lb, about 26 psf</td><td class="${td}">602 lb (325 lb user), about 33 psf</td></tr>
                <tr><td class="${td}">Horizon 7.8 AT ($1,999)</td><td class="${td}">330 lb</td><td class="${td}">76 x 37 in (19.5 sq ft)</td><td class="${td}">530 lb, about 27 psf</td><td class="${td}">705 lb (375 lb user), about 36 psf</td></tr>
                <tr><td class="${td}">Sole TT8 ($2,899.99)</td><td class="${td}">319 lb</td><td class="${td}">81 x 38 in (21.4 sq ft)</td><td class="${td}">519 lb, about 24 psf</td><td class="${td}">719 lb (400 lb user), about 34 psf</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Read across the middle column first. With an ordinary 200 lb user, every machine here
            loads its patch of floor at 22 to 27 lb per square foot, which is under even the 30 lb
            bedroom figure. Only at each machine's maximum rated user weight does the footprint load
            reach 29 to 36 lb per square foot, which is around the bedroom design figure and under
            the 40 lb figure for other rooms.
          </p>
          <p>
            That comparison is deliberately harsh, because it treats the code figure as if it applied
            to the treadmill's patch alone. It does not: the floor is designed for that load over the
            entire room at once, while the treadmill loads one patch and leaves the rest of the room
            nearly empty. The joists under the machine also run past it and share the load with the
            floor around it. This is why a heavy treadmill in a spare bedroom is routine, and why a
            structural check is only worth paying for in the specific cases listed further down.
          </p>
          <p>
            Walking pads are a different scale entirely. The WalkingPad Z1 weighs 50 lb and supports
            up to 242 lb, and the <a href="/walkingpad-c2-review/" class="text-[#0F62FE] font-medium" data-autolink>WalkingPad C2</a> weighs 55 lb and supports up to 220 lb, per their
            Amazon listings ($329 and $399 on Amazon, 7 Dec 2026). The listings do not give a full
            footprint, but at a few hundred pounds in total, the floor load question does not
            really arise. Our
            <a href="/treadmill-weight-capacity-guide/" class="text-[#0F62FE] font-medium">treadmill weight capacity guide</a>
            explains how the user weight rating differs from the machine's own weight.
          </p>`,
    },
    {
      id: 'running-impact',
      heading: 'Does Running Put More Force on the Floor?',
      html: `          <p>
            Yes, but only for a fraction of each stride. When your foot lands, the force between
            foot and surface briefly exceeds your body weight. Keller and colleagues measured this
            on a force platform in 13 male and 10 female recreational athletes (<em>Clinical
            Biomechanics</em>, 1996). Peak vertical force rose roughly in line with speed, from
            about 1.2 times body weight when walking to about 2.5 times body weight at 6 metres per
            second, which is about 13.4 mph. They also found that slow jogging produced peak forces
            more than 50% higher than walking or fast running, because joggers bounce with a
            higher, less fixed centre of gravity.
          </p>
          <ul>
            <li><strong>Walking:</strong> a 200 lb walker peaks around 240 lb per footstep.</li>
            <li><strong>Running fast:</strong> the same person peaks around 500 lb per footstep at
            the top of the measured range.</li>
            <li><strong>Slow jogging:</strong> can be harder on the surface than either, by the
            study's figures.</li>
          </ul>
          <p>
            Those peaks last a fraction of a second, and a treadmill does not pass them straight to
            the floor. The deck flexes on its cushioning, the frame spreads the load across its feet
            and rails, and the floor sees a series of short pulses rather than a steady extra weight.
            Floors are routinely subjected to similar pulses from people walking briskly, children
            jumping off a bed or someone dropping onto a sofa.
          </p>
          <p>
            The practical consequence of those pulses is not usually strength; it is vibration. A
            rhythmic impact at two or three footfalls per second is exactly the kind of input that
            makes a joisted floor hum and carries a thud into the ceiling below. That is why the
            noise section of this page matters more than the load table for most people, and why
            the same machine can be fine for a walker and a problem for a heel-striking jogger.
          </p>`,
    },
    {
      id: 'when-to-check',
      heading: 'When to Have the Floor Checked First',
      html: `          <p>
            For a typical folding treadmill in a typical upstairs bedroom, you do not need an
            engineer. There are situations where a contractor or structural engineer's visit is
            cheap insurance, and they are worth recognising before the machine arrives rather than
            after.
          </p>
          <div class="not-prose overflow-x-auto my-6">
            <table class="w-full min-w-[520px] text-sm">
              <thead>
                <tr><th class="${th}">Situation</th><th class="${th}">Why it matters</th><th class="${th}">What to do</th></tr>
              </thead>
              <tbody>
                <tr><td class="${td}">The floor already bounces or sags when you walk across it</td><td class="${td}">A floor that deflects under footsteps will move more under running</td><td class="${td}">Ask a contractor to look at joist size, span and bracing</td></tr>
                <tr><td class="${td}">Attic room, or a space reached by a ladder</td><td class="${td}">Unfinished attics may be designed for 10 to 20 lb per sq ft, not 30</td><td class="${td}">Confirm the room was permitted as habitable before using it</td></tr>
                <tr><td class="${td}">Older house, or joists cut for plumbing or ducts</td><td class="${td}">Earlier rules and later alterations can reduce capacity</td><td class="${td}">Check from below if the ceiling is open, or ask a professional</td></tr>
                <tr><td class="${td}">A 300 lb-plus machine and a user near its maximum rating</td><td class="${td}">The footprint load reaches the mid-30s psf in the table above</td><td class="${td}">Place it near a bearing wall and consider a check</td></tr>
                <tr><td class="${td}">A treadmill alongside other heavy kit (rack, plates, a second machine)</td><td class="${td}">Loads add up in one room</td><td class="${td}">Total the weights and get advice for a full home gym</td></tr>
                <tr><td class="${td}">Visible cracks in the ceiling below, or doors that stick</td><td class="${td}">May indicate existing movement</td><td class="${td}">Investigate before adding a machine</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            If you rent, the building is not yours to assess, so the conversation is with the
            landlord or building manager. Many leases and condo rules say nothing about treadmills
            specifically but do cover noise, and a written yes before delivery avoids an awkward
            argument later. In a purpose-built apartment block with concrete floors the structural
            question largely disappears, but impact noise can still travel through the structure.
          </p>`,
    },
    {
      id: 'best-spot',
      heading: 'Where to Put a Treadmill in an Upstairs Room',
      html: `          <p>
            Where in the room the machine goes affects how stiff the floor feels underfoot and how
            much vibration reaches the floor below. These steps cost nothing and are worth doing
            before the treadmill is assembled, because moving an assembled 250 lb machine is a job.
          </p>
          <ol>
            <li><strong>Find the joist direction.</strong> Floorboards in older houses usually run
            across the joists; a stud finder on the floor or the nail lines in subfloor will show
            them. In a newer house, the joists usually run between the two walls that the floor
            spans the shortest distance across.</li>
            <li><strong>Favour a spot near a load-bearing wall.</strong> Floors deflect least near
            their supports and most in the middle of the span. A treadmill along an exterior wall
            or a wall that sits over a wall below will feel more solid than one in the middle of the
            room.</li>
            <li><strong>Turn the deck across the joists if the room allows.</strong> A treadmill
            running perpendicular to the joists spreads its feet over more of them than one lined
            up between two joists.</li>
            <li><strong>Keep the clearance zone.</strong> Leave the safety space behind and beside
            the deck that your manual asks for; our <a href="/treadmill-dimensions-space-requirements/" class="text-[#0F62FE] font-medium">treadmill space requirements guide</a>
            compares the figures makers give. Upstairs, this matters more: never position a treadmill so the zone
            behind it includes a stair opening or a landing.</li>
            <li><strong>Avoid the room over a bedroom</strong> if you have a choice. Placing it over
            a garage, a kitchen or a utility room reduces the impact of the inevitable noise.</li>
            <li><strong>Level it.</strong> Upstairs floors are often less level than ground floors.
            Use the adjustable feet so the frame sits firmly on every foot; a frame that rocks will
            knock on every stride.</li>
          </ol>
          <p>
            Carpet upstairs is common, and a treadmill can sit on it, but deep pile lets the frame
            sink and move, and the motor draws in fibres. A firm mat under the machine gives it a
            stable base; our guide to the
            <a href="/best-treadmill-mats-for-carpet/" class="text-[#0F62FE] font-medium">best treadmill mats for carpet</a>
            covers the options.
          </p>`,
    },
    {
      id: 'noise',
      heading: 'Treadmill Noise and Vibration Downstairs',
      html: `          <p>
            This is the part that most often decides whether an upstairs treadmill works. There are
            three distinct noises, and they need different fixes.
          </p>
          <div class="not-prose overflow-x-auto my-6">
            <table class="w-full min-w-[520px] text-sm">
              <thead>
                <tr><th class="${th}">Noise</th><th class="${th}">Where it comes from</th><th class="${th}">What helps most</th></tr>
              </thead>
              <tbody>
                <tr><td class="${td}">Footfall thud</td><td class="${td}">Each landing pushes the deck, the frame and the floor</td><td class="${td}">Lighter, quicker steps; walking rather than jogging; a dense mat; a well-cushioned deck</td></tr>
                <tr><td class="${td}">Motor and belt hum</td><td class="${td}">A steady vibration carried through the frame feet into the floor</td><td class="${td}">Dense rubber under the feet or the whole frame; a level frame; belt kept lubricated and tensioned</td></tr>
                <tr><td class="${td}">Rattles and knocks</td><td class="${td}">A rocking foot, loose bolts, or the frame touching a wall or furniture</td><td class="${td}">Level the feet, tighten bolts, keep the frame clear of walls</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            The footfall thud is the hardest to stop, because it is the floor itself moving. A mat
            reduces it but does not remove it. The biggest single change is usually what you do on
            the machine: walking produces lower peak forces than jogging, and the Keller study found
            slow jogging was the hardest on the surface of all the gaits it measured. Running with a
            shorter, quicker stride rather than a long, bouncing one is also kinder to the floor.
          </p>
          <p>
            Mats and pads work on the hum better than on the thud. A dense rubber mat across the
            whole footprint spreads the load and damps vibration along the frame; small pads under
            each foot add a second layer. Soft foam is the wrong material: it lets the frame rock,
            which adds noise. Our guides to
            <a href="/best-treadmill-anti-vibration-pads/" class="text-[#0F62FE] font-medium">treadmill anti-vibration pads</a>
            and <a href="/how-thick-should-a-treadmill-mat-be/" class="text-[#0F62FE] font-medium">how thick a treadmill mat should be</a>
            go into the materials.
          </p>
          <p>
            Timing helps too. If someone lives or sleeps below, agree hours with them and stick to
            them, and ask them how it sounds after the first week rather than guessing. Noise from
            above is easier to accept when it is predictable.
          </p>
          <p>
            Finally, the machine itself matters. Heavier, stiffer frames with good deck cushioning
            transmit less, and walking pads, which only walk, produce far less impact. Our
            <a href="/quiet-treadmills/" class="text-[#0F62FE] font-medium">quiet treadmills</a> page
            compares machines on that basis. If the thud seems to come from the machine rather than
            from your stride, our
            <a href="/treadmill-thumping-noise/" class="text-[#0F62FE] font-medium">treadmill thumping noise</a>
            guide covers mechanical causes such as a belt seam or a worn roller.
          </p>`,
    },
    {
      id: 'stairs',
      heading: 'Will a Treadmill Fit Up the Stairs?',
      html: `          <p>
            The floor may be fine, and the staircase may still be the obstacle. Most full-size
            treadmills arrive in a single long, flat box, and the box is the size you need to plan
            around. These figures are the makers' own, checked 7 December 2026.
          </p>
          <div class="not-prose overflow-x-auto my-6">
            <table class="w-full min-w-[520px] text-sm">
              <thead>
                <tr><th class="${th}">Treadmill</th><th class="${th}">Box size (L x W x H)</th><th class="${th}">Shipping weight</th><th class="${th}">Folded size (L x W x H)</th></tr>
              </thead>
              <tbody>
                <tr><td class="${td}">Sole F63</td><td class="${td}">77.6 x 31 x 13 in</td><td class="${td}">203 lb</td><td class="${td}">42 x 34 x 71 in</td></tr>
                <tr><td class="${td}">Sole F80</td><td class="${td}">81 x 31 x 13 in</td><td class="${td}">244 lb</td><td class="${td}">48 x 36 x 66 in</td></tr>
                <tr><td class="${td}">Horizon 7.0 AT</td><td class="${td}">79.5 x 30 x 13.4 in</td><td class="${td}">332 lb (estimated)</td><td class="${td}">44 x 35 x 68 in</td></tr>
                <tr><td class="${td}">Horizon 7.8 AT</td><td class="${td}">78 x 40 x 13.5 in</td><td class="${td}">391 lb (estimated)</td><td class="${td}">42 x 37 x 71 in</td></tr>
                <tr><td class="${td}">Sole TT8</td><td class="${td}">83 x 37 x 17 in</td><td class="${td}">367 lb</td><td class="${td}">Does not fold</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            A box around 80 inches long and 30 inches wide will usually go up a straight staircase
            with two or three strong people. Trouble starts at a quarter-turn or a winder, where the
            box has to pivot, and at the top, where it has to turn into a hallway and then through a
            bedroom door. Measure the narrowest width, the headroom above the stairs where the box
            will be tilted, and the length available at each landing. A 40-inch-wide box such as the
            <a href="/horizon-7-8-at-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Horizon 7.8 AT</a>'s will not pass through a standard interior door flat, so it has to go
            on edge.
          </p>
          <p>
            Delivery terms matter. Sole's product pages, for example, say machines ship by LTL
            freight to the curb, with optional "Room of Choice" or "Room of Choice with assembly"
            upgrades at checkout. Curbside delivery leaves you to carry the box up yourself; a
            room-of-choice upgrade puts that job on the delivery crew. For a 300 lb-plus box going to
            a second floor, the upgrade is usually worth it.
          </p>
          <p>
            If you are carrying it yourself, assembling the machine upstairs from the box is far
            easier than carrying an assembled treadmill up a staircase. Some people also take the
            box apart at the bottom and carry the frame, deck and motor cover up in pieces. Our
            <a href="/how-to-move-a-treadmill/" class="text-[#0F62FE] font-medium">how to move a treadmill</a>
            guide covers the dolly technique, who goes above and below, and how to move a machine
            that is already assembled.
          </p>`,
    },
    {
      id: 'ceiling-power',
      heading: 'Ceiling Height and Power Upstairs',
      html: `          <p>
            Upstairs rooms are more likely than ground floors to have a sloping ceiling under the
            roof, a dormer or a low beam, and you stand higher on a treadmill than you think. The
            rule of thumb from our main space guide is your height plus the deck height plus at
            least 12 inches of head clearance. Horizon lists a step-on height of 8 5/8 inches for the
            7.0 AT and 8 3/4 inches for the <a href="/horizon-7-4-at-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>7.4 AT</a> and 7.8 AT.
          </p>
          <ul>
            <li><strong>A 6 ft user on the Horizon 7.0 AT at flat:</strong> 72 + 8.6 + 12 = about
            92.6 inches, or roughly 7 ft 9 in of clear height above the belt.</li>
            <li><strong>On incline:</strong> the front of the deck rises, and you stand near the
            front, so allow more height again for steep settings.</li>
            <li><strong>Under a sloped ceiling:</strong> measure the height over the spot where you
            stand on the belt, not at the room's highest point. Turning the machine so you face the
            high side of a slope gives you the most headroom where your head actually is.</li>
          </ul>
          <p>
            Power is the other check. A motorised treadmill is a heavy electrical load, and
            some makers are specific about the outlet. Horizon, for example, lists
            the 7.0 AT, 7.4 AT and 7.8 AT as 60 Hz, 120 V and "not compatible with GFCI outlets".
            Read your manual's electrical section before you choose the room, avoid extension cords
            unless the manual allows one, and if the outlet is on a circuit shared with a space
            heater or other heavy loads, expect tripped breakers. If the right outlet is not where
            the treadmill needs to go, that is a job for an electrician rather than a power strip.
          </p>`,
    },
    {
      id: 'walking-pads',
      heading: 'Is a Walking Pad Better Upstairs?',
      html: `          <p>
            If you mainly walk, a walking pad is often the better choice for an upstairs room. It
            weighs a fraction of a full treadmill (50 to 55 lb for the <a href="/walkingpad-z1-review/" class="text-[#0F62FE] font-medium" data-autolink>WalkingPad Z1</a> and C2, per
            their Amazon listings), so floor load, stairs and moving it around all stop being
            questions. One person can carry it up in its box. It slides under a bed or a sofa when
            you are not using it.
          </p>
          <p>
            The trade-offs are real. Walking pads have short decks, little or no incline and low top
            speeds (the WalkingPad Z1 and C2 listings give maximum user weights of 242 and 220 lb).
            They are built for walking, not running, and that is partly why they are quieter
            upstairs: walking peaks at around 1.2 times body weight by the Keller figures, against
            about 2.5 times for fast running. A thin deck sits close to the floor, though, so a
            walking pad still benefits from a firm mat on a wooden floor.
          </p>
          <p>
            Our <a href="/best-quiet-walking-pads/" class="text-[#0F62FE] font-medium">quiet walking pads</a>
            roundup compares models chosen for low noise, and our page on using a
            <a href="/walking-pad-on-hardwood-floor/" class="text-[#0F62FE] font-medium">walking pad on a hardwood floor</a>
            covers protecting the floor itself.
          </p>`,
    },
    {
      id: 'checklist',
      heading: 'Upstairs Treadmill Checklist',
      html: `          <p>
            Run through this before you order, and again before the machine is assembled in place.
          </p>
          <ol>
            <li><strong>Room type:</strong> a bedroom, loft or finished attic with fixed stairs.
            Not an unfinished attic.</li>
            <li><strong>Floor feel:</strong> walk and jump lightly in the spot. If it bounces
            noticeably now, get it looked at.</li>
            <li><strong>Machine weight plus your weight,</strong> divided by its footprint in square
            feet, gives the floor load. Under 30 lb per square foot is comfortably normal for a
            bedroom.</li>
            <li><strong>Location:</strong> near a load-bearing wall, across the joists, not over
            someone's bedroom if possible.</li>
            <li><strong>Clearance:</strong> the manual's safety zone behind and beside the deck,
            and no stair opening in it.</li>
            <li><strong>Ceiling:</strong> your height plus the step-on height plus 12 inches,
            measured where you stand.</li>
            <li><strong>Power:</strong> an outlet that meets the manual's requirements, within
            reach without an extension cord.</li>
            <li><strong>Route:</strong> box length and width against every turn and door on the
            way up, and a delivery option that covers stairs.</li>
            <li><strong>Base:</strong> a dense mat under the machine, levelled feet.</li>
            <li><strong>Neighbours:</strong> agreed hours if anyone lives or sleeps below.</li>
          </ol>`,
    },
  ],
  faqs: [
    {
      q: 'Can you put a treadmill on the second floor?',
      a: `Yes. On a sound, code-built floor, a home treadmill on the second floor is normal. The residential code designs bedroom floors for at least 30 lb per square foot and other rooms for 40, and a full-size treadmill with a 200 lb user loads its footprint at roughly 22 to 27 lb per square foot. Noise to the room below is the more common problem.`,
    },
    {
      q: 'Is a treadmill too heavy for an upstairs bedroom?',
      a: `Usually not. The five full-size machines checked for this page weigh 187 to 330 lb, and the bedroom design load for a 12 by 12 foot room is 4,320 lb spread over the floor. Get the floor checked if it already bounces, the house has been altered, or you plan a 300 lb-plus machine plus other heavy gym equipment in the same room.`,
    },
    {
      q: 'Will a treadmill upstairs damage the floor or the ceiling below?',
      a: `On a sound floor, normal use should not damage the structure. The more realistic risks are marks or dents in the floor covering under the feet and vibration that rattles fittings below. A dense mat protects the floor surface and reduces vibration. If cracks appear in the ceiling below, stop and have the floor checked.`,
    },
    {
      q: 'How do I stop treadmill vibration going downstairs?',
      a: `Put a dense rubber mat under the whole machine, level the feet so the frame does not rock, keep the frame clear of walls, and place it near a load-bearing wall rather than mid-room. Walking or running with a shorter, quicker stride also reduces the impact. Pads and mats help most with motor hum; the footfall thud is harder to remove.`,
    },
    {
      q: 'How much ceiling clearance does an upstairs treadmill need for running?',
      a: `Use your height plus the deck's step-on height plus at least 12 inches. For a 6 ft runner on a treadmill with an 8 5/8 inch step-on height, that is about 7 ft 9 in. Measure where you stand on the belt, because sloped upstairs ceilings lose height quickly, and allow extra for incline.`,
    },
    {
      q: 'Will a treadmill fit up the stairs?',
      a: `Most boxed treadmills are 77 to 83 inches long and 30 to 40 inches wide, per Sole and Horizon, and go up a straight staircase with enough people. Tight turns, winders and narrow landings are where they stick. Measure the route first, assemble upstairs rather than carrying an assembled machine, and consider a room-of-choice delivery upgrade.`,
    },
    {
      q: 'Can you put a treadmill in an attic?',
      a: `Only if the attic is a finished, habitable room served by a fixed staircase, which the code designs for 30 lb per square foot like a bedroom. Unfinished attics may be designed for just 10 or 20 lb per square foot, which a treadmill and runner exceed. Low, sloped ceilings are the other attic problem.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With an Upstairs Treadmill',
  mistakesIntro:
    'None of these are about the floor collapsing. They are the ways an upstairs treadmill turns into a noise complaint, a stuck box on a landing or a machine that never feels solid.',
  mistakes: [
    {
      title: 'Putting it in the middle of the room',
      body: 'The middle of a floor span deflects most, so the machine feels bouncy and transmits more vibration. Move it near a load-bearing wall and, if the room allows, turn the deck across the joists. It costs nothing if you decide before assembly.',
    },
    {
      title: 'Using an unfinished attic as a gym',
      body: 'An attic reached by a pull-down ladder may be designed for 10 or 20 lb per square foot, not the 30 of a bedroom. Use a finished, permitted room with fixed stairs, or have the attic floor assessed before anything heavy goes up there.',
    },
    {
      title: 'Ordering curbside delivery for a 300 lb box',
      body: 'Freight delivery to the curb leaves you to get a 200 to 390 lb box up the stairs. Measure the route before ordering, pick a room-of-choice option where the retailer offers one, and assemble the machine in the room rather than carrying it up built.',
    },
    {
      title: 'Expecting a mat to make running silent',
      body: 'A dense mat damps motor hum and protects the floor, but the footfall thud is the floor itself moving. Agree hours with whoever lives below, run with a shorter, quicker stride, and consider a walking pad if you mostly walk.',
    },
  ],
  relatedHeading: 'Related Setup Guides',
  related: [
    {
      kicker: 'Main Guide',
      title: 'Treadmill Dimensions and Space',
      blurb: 'Footprints in feet and mm, clearance behind the deck and ceiling height.',
      url: '/treadmill-dimensions-space-requirements/',
    },
    {
      kicker: 'Setup',
      title: 'How to Move a Treadmill',
      blurb: 'Upstairs, downstairs and across town, with the dolly technique.',
      url: '/how-to-move-a-treadmill/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Treadmills for Apartments',
      blurb: 'Machines picked for neighbours below, small rooms and stairs.',
      url: '/best-treadmills-for-apartments/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Treadmill Anti-Vibration Pads',
      blurb: 'Pads and mats that cut motor hum and protect the floor.',
      url: '/best-treadmill-anti-vibration-pads/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Quiet Treadmills',
      blurb: 'Treadmills that transmit less noise to the room below.',
      url: '/quiet-treadmills/',
    },
    {
      kicker: 'Guide',
      title: 'Treadmill Weight Capacity Guide',
      blurb: 'User weight ratings, machine weight and what they mean.',
      url: '/treadmill-weight-capacity-guide/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">You can put a treadmill upstairs on almost any sound, code-built
            floor.</strong> Bedroom floors are designed for at least 30 lb per square foot and other
            rooms for 40, while a full-size treadmill with a 200 lb user loads its footprint at about
            22 to 27 lb per square foot. Running adds short impact peaks of up to about 2.5 times
            body weight, which show up mainly as vibration and noise. Have the floor checked if it
            already bounces, the house is old or altered, or the room is an unfinished attic.`,
    `The decisions that make an upstairs treadmill work are practical: put it near a
            load-bearing wall and across the joists, use a dense mat and level the feet, measure the
            stairs before you order, and agree hours with anyone below. If you mostly walk, a
            walking pad avoids most of the problems. For footprints and clearance in any room, see our
            <a href="/treadmill-dimensions-space-requirements/" class="text-[#5AA9FF] font-bold no-underline">treadmill dimensions and space guide</a>.`,
  ],
};
