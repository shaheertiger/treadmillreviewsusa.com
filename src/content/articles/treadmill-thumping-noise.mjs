const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-thumping-noise',
  title: 'Treadmill Thumping Noise: Time the Thump to Find It',
  description:
    'Time a treadmill thumping noise before fixing it: once per belt lap is the belt, once per step is the deck or frame. Causes, fixes, and parts from about $6 to $300.',
  crumbLabel: 'Treadmill Thumping Noise',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-10-06',
  modified: '2026-12-07',
  socialProof: '2.1k',
  h1: ['Treadmill Thumping,', 'Knocking or Clunking?'],
  standfirst:
    'A thump has a rhythm, and the rhythm is the diagnosis. Work out whether it keeps time with the belt, with your feet, or with neither, and the list of suspects shrinks from a dozen to two.',
  ctas: [
    { label: 'Time the Thump', href: '#timing-the-thump' },
    { label: 'Thump on Every Step', href: '#footstrike-thump' },
  ],
  tags: ['treadmill thumping noise', 'treadmill knocking noise', 'treadmill clunking', 'treadmill belt seam', 'treadmill troubleshooting'],
  stickyCta: { text: 'Time the Thump', link: '#timing-the-thump' },
  lead: `A squeak tells you two surfaces are rubbing. A thump tells you something is hitting
          something, on a schedule — and that schedule is the most useful piece of evidence you
          will get. Most thumping treadmills can be diagnosed in ten minutes with a strip of tape
          and a watch, before a single bolt is turned.`,
  sections: [
    {
      id: 'thump-vs-squeak',
      heading: 'A Thump Is Not a Squeak',
      html: `          <p>
            It is worth separating the two at the start, because the fixes barely overlap. A
            squeak or a creak is friction: metal on metal at a loose joint, a dry belt on a dry
            deck, a bearing running short of grease. Our
            <a href="/treadmill-squeaking-noise/" class="text-[#0F62FE] font-medium">squeaking noise guide</a>
            covers that family, and if what you hear is high-pitched and continuous, start there.
          </p>
          <p>
            A thump, knock or clunk is an impact. Something with mass is moving and then stopping
            against something else — a raised seam hitting a roller, a deck dropping onto a
            hardened cushion, a frame rocking onto a short foot, an incline motor taking up slack in
            its mounting. Impacts are periodic. They happen once per revolution of whatever is
            causing them, or once per footstrike, or once per incline change, and that periodicity
            is what makes them easier to locate than a squeak, not harder. Clicks can be timed the same way, as our guide to <a href="/treadmill-clicking-noise/" class="text-[#0F62FE] font-medium">a treadmill clicking noise</a> shows: once per belt lap points to the belt or a roller, once per step to a loose bolt or the deck.
          </p>
          <p>
            The working vocabulary in this guide is loose but useful. A <strong>thump</strong> is
            soft and low, usually from rubber or a belt. A <strong>knock</strong> is sharper and
            usually metallic, from something with play in it. A <strong>clunk</strong> is a single
            heavier event, often from the incline system or a frame shifting. Do not get attached to
            the label you chose; get attached to the timing.
          </p>`,
    },
    {
      id: 'timing-the-thump',
      heading: 'Time It Against the Belt and Your Stride',
      html: `          <p>
            Every thump on a treadmill keeps one of three tempos, and telling them apart is the
            whole technique.
          </p>
          <p>
            <strong>Slow and steady, with nobody on the machine.</strong> A thump every few seconds
            at walking speed is almost always the running belt itself, because the belt is the
            slowest-rotating part of the machine. On a typical home treadmill one full revolution of
            the belt at 2 mph takes roughly three to four seconds. Double the speed and the thump
            comes twice as often.
          </p>
          <p>
            <strong>At your stride rate, only when you are on it.</strong> A thump that lands each
            time a foot lands, and vanishes when you step off and let the belt run empty, is
            structural. The belt and rollers are not the cause; the deck, its mounts, the frame or
            the floor are.
          </p>
          <p>
            <strong>Fast, closer to a rumble or a beat.</strong> Rollers and the motor turn many
            times per second, so a defect there rarely produces a distinct thump. It produces a
            wobble, a throb or a rhythmic knock that blurs into a hum as speed rises.
          </p>
          <p>
            To confirm the first case, unplug the machine and put a short strip of painter's tape
            across the top of the belt near one edge, or mark the edge with chalk. Plug back in,
            stand on the side rails rather than the belt, start it at the lowest speed, and watch
            the mark come round. If the thump arrives each time the mark reaches the same point —
            usually as it passes over the front or rear roller — the cause is on the belt, and you
            now know roughly where. Move the tape until it sits on the thump and you have found it.
            Keep hands and loose clothing well clear of the rollers while the belt is moving, and
            stop it before you reach for anything.
          </p>
          <p>
            Then the second test: walk slowly on the machine and count. If the thump lands with
            your feet rather than with the tape, you are in structural territory. If it does both
            — a once-per-revolution thump that gets louder under your weight — the belt is still the
            cause and your weight is simply pressing it harder into the deck.
          </p>`,
    },
    {
      id: 'thump-timing-chart',
      heading: 'The Thump Timing Chart',
      html: `          <p>
            The three tempos above become much easier to tell apart once you know roughly how often
            each part of the machine comes round. The numbers below are arithmetic rather than
            measurements of any one treadmill, so treat them as a guide to the order of magnitude.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How often each part comes round</h3>
          <p>
            <strong>The running belt.</strong> A belt is a loop, so its length is roughly twice the
            deck plus the bit wrapped round each roller. On a home treadmill with a 55- to 60-inch
            running surface that loop is commonly somewhere around 115 to 125 inches. One mile per
            hour is 17.6 inches per second, so at 2 mph the belt moves about 35 inches a second and
            a 120-inch loop takes about 3.4 seconds to come round. At 4 mph that halves to about 1.7
            seconds, and at 6 mph it is just over a second. On a walking pad, whose running surface
            is commonly 34 to 48 inches, the loop is shorter and the lap time drops to roughly 2 to 3
            seconds at 2 mph.
          </p>
          <p>
            <strong>The rollers.</strong> A roller about 2 inches across has a circumference of a
            little over 6 inches, so at 2 mph it turns five or six times a second and at 6 mph well
            over fifteen. That is why roller faults rarely sound like separate thumps. They sound
            like a throb or a beat that climbs in pitch as you speed up.
          </p>
          <p>
            <strong>Your feet.</strong> Most people walk at somewhere around 100 to 120 steps a
            minute, so a footstrike thump arrives roughly every half second at a walk, and faster
            again when running. Crucially, it does not follow the belt speed in a straight line, and
            it stops completely when nobody is on the machine.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Match the pattern to the part</h3>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you hear</th>
                <th class="${th}">With nobody on it?</th>
                <th class="${th}">Rough interval at 2 mph</th>
                <th class="${th}">Most likely source</th>
                <th class="${th}">Quick confirmation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Soft thump, strictly regular</td><td class="${td}">Yes</td><td class="${td}">About 3 to 4 s (2 to 3 s on a walking pad)</td><td class="${td}">Belt seam, bulge or a lump stuck underneath</td><td class="${td}">Tape on the belt lands on the thump every lap</td></tr>
              <tr><td class="${td}">Knock that comes and goes</td><td class="${td}">Yes</td><td class="${td}">Lap-timed, but skips laps</td><td class="${td}">Loose debris under the belt</td><td class="${td}">Lift the belt edge and look along the deck with a torch</td></tr>
              <tr><td class="${td}">Dull thump with each step</td><td class="${td}">No, stops</td><td class="${td}">About every half second at a walk</td><td class="${td}">Deck bolts, cushions, frame, a levelling foot or the floor</td><td class="${td}">Press each corner; check the cushions from the side</td></tr>
              <tr><td class="${td}">Knock with each step, only at a grade</td><td class="${td}">No, stops</td><td class="${td}">Every step</td><td class="${td}">Play in the incline lift mechanism</td><td class="${td}">Repeat at 0% incline; the knock should vanish</td></tr>
              <tr><td class="${td}">Fast throb rising with speed</td><td class="${td}">Yes</td><td class="${td}">Five or more a second</td><td class="${td}">Roller bearing, bent roller or loose pulley</td><td class="${td}">Screwdriver stethoscope at each roller bracket</td></tr>
              <tr><td class="${td}">Beat from under the motor hood</td><td class="${td}">Yes</td><td class="${td}">Faster than the belt, slower than a hum</td><td class="${td}">Drive belt, motor mounting or flywheel</td><td class="${td}">Hood off, unplugged, turn the front roller by hand</td></tr>
              <tr><td class="${td}">One clunk as the incline moves</td><td class="${td}">Yes</td><td class="${td}">Once per incline change</td><td class="${td}">Incline motor mount or a pivot bushing</td><td class="${td}">Change incline with the belt stopped</td></tr>
            </tbody>
          </table></div>
          <p>
            A simple way to use the chart: run the belt empty at 2 mph, then at 4 mph, and count.
            If the gap between thumps halves when the speed doubles, the thump is tied to a rotating
            part, and the length of the gap tells you which one. If the gap barely changes, or the
            noise only appears when you walk, it is tied to your feet, and the rest of the
            machine's rotating parts are off the hook.
          </p>`,
    },
    {
      id: 'belt-seam',
      heading: 'Once Per Revolution: The Belt Seam',
      html: `          <p>
            Every treadmill belt is a flat strip joined into a loop, and the joint is the seam.
            On a good belt it is nearly invisible and makes no noise. On an old, poorly made or
            heat-damaged belt it lifts, stiffens or thickens, and a stiff seam bending over a
            two-inch roller makes a soft thud every time it goes round.
          </p>
          <p>
            Unplug the machine, find the seam with your hand, and inspect it in raking light. You
            are looking for a ridge you can feel with a fingertip, a corner of the joint that has
            started to peel, or a seam that has gone hard and glassy compared with the rest of the
            belt. Check the underside too: some seams are fine on top and lifting on the fabric
            side.
          </p>
          <p>
            A brand-new belt often has a slightly noticeable seam for its first few hours, which
            usually settles as the belt beds in. A seam that thumps on an old belt does not settle;
            it gets worse, and a seam that is visibly separating is a belt to replace rather than
            to nurse. Our guide on
            <a href="/how-often-should-a-treadmill-belt-be-replaced/" class="text-[#0F62FE] font-medium">when a treadmill belt is due</a>
            covers the other signs, and
            <a href="/how-to-replace-treadmill-belt/" class="text-[#0F62FE] font-medium">how to replace a treadmill belt</a>
            covers the job itself. What the job costs, from a generic belt to OEM parts and labour, is in our <a href="/treadmill-belt-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill belt replacement cost</a> guide.
          </p>
          <p>
            One complication worth knowing: a seam noise that appeared shortly after someone
            over-tightened the belt is sometimes the tension, not the seam. A belt pulled too tight
            bends the joint harder over the rollers. Check the lift test in our
            <a href="/how-to-adjust-treadmill-belt/" class="text-[#0F62FE] font-medium">belt tension guide</a>
            before ordering anything.
          </p>`,
    },
    {
      id: 'damaged-belt',
      heading: 'Once Per Revolution: A Lump, Bulge or Damaged Belt',
      html: `          <p>
            If the seam is clean but the tape still lands on the thump somewhere else, look at that
            section of belt closely, both sides.
          </p>
          <p>
            <strong>Delamination.</strong> The running surface separating from the fabric backing
            produces a bubble or a soft lump, and a bubble passing over a roller thumps. This is the
            one belt fault that means stop using the machine rather than plan a repair, because a
            delaminating belt can tear or bunch suddenly underfoot.
          </p>
          <p>
            <strong>Something stuck to the underside.</strong> A blob of hardened lubricant, a
            piece of tape, chewing gum carried in on a shoe, or a wad of compacted carpet fibre
            all form a lump that hits the rollers once per revolution. Cleaning it off with the
            belt slackened usually ends the noise completely, and it is the most satisfying fix on
            this page.
          </p>
          <p>
            <strong>A crease or a set.</strong> Belts on machines stored folded, or left with
            heavy weight on them for long periods, can take a kink that thumps until it relaxes.
            Some do relax after a few sessions; a hard crease that cracks the surface does not.
          </p>
          <p>
            <strong>A curled or frayed edge.</strong> An edge that has been rubbing on the frame
            because the belt ran off centre can curl up and slap the side rail or the roller end
            once per revolution. That is a tracking problem first; our guide to
            <a href="/how-to-center-treadmill-belt/" class="text-[#0F62FE] font-medium">centring a treadmill belt</a>
            covers the adjustment, and a badly damaged edge usually means the belt is on borrowed
            time. For the causes of edge damage and how to stop it spreading, see <a href="/treadmill-belt-fraying/" class="text-[#0F62FE] font-medium">treadmill belt fraying</a>.
          </p>`,
    },
    {
      id: 'debris',
      heading: 'Debris Under the Belt or Around a Roller',
      html: `          <p>
            Treadmills are low to the floor and the gap between belt and deck is an excellent trap.
            Coins, hair ties, small toys, pen lids, pet hair and the occasional screw from the
            machine itself all end up underneath, and a hard object carried round by the belt
            knocks each time it reaches a roller.
          </p>
          <p>
            Debris can produce a thump that is not perfectly regular, because the object moves
            around: it may knock for a few revolutions, go quiet, then return. That irregularity is
            itself a clue, since a belt defect is fixed in place and keeps strict time.
          </p>
          <p>
            Unplug, loosen the rear roller bolts a turn or two each — counting, so you can restore
            the setting — and lift the belt edge to look along the deck with a torch. Check both
            roller ends too, because hair and fibre wind tightly round the roller shafts and build
            into a lump that knocks against the frame. Our guide to
            <a href="/how-to-clean-under-treadmill-belt/" class="text-[#0F62FE] font-medium">cleaning under a treadmill belt</a>
            walks through the access safely.
          </p>
          <p>
            If what you find is a screw or a washer, do not just throw it away. Find out where it
            came from. A fastener on the floor of a treadmill is a fastener missing from somewhere
            that is now loose, and that somewhere is often the source of the next noise.
          </p>`,
    },
    {
      id: 'footstrike-thump',
      heading: 'With Every Footstrike: Deck Bolts and Cushions',
      html: `          <p>
            If the thump keeps time with your feet and disappears with the belt running empty, the
            deck is moving when it should not be, or it is landing on something it should not land
            on.
          </p>
          <p>
            <strong>Deck mounting bolts.</strong> The deck is bolted to the frame, usually at four
            or more points along the side rails. When one works loose, the deck can lift and drop a
            fraction of an inch with each step, and a board dropping onto a steel frame makes a
            dull, solid thump. Unplug the machine, find the deck bolts — often under the side rails
            or visible from the side — and check each is snug. Do not force them; many thread into
            nuts held in the frame or into inserts in the deck board, and over-tightening can crush
            the board or strip the insert. If you find a split in the board itself, see our guide to <a href="/treadmill-cracked-deck/" class="text-[#0F62FE] font-medium">a cracked treadmill deck</a> before running on it again.
          </p>
          <p>
            <strong>Cushions and isolators.</strong> Most home treadmills sit the deck on rubber or
            elastomer cushions to soften footstrike. Those cushions harden, crack, compress
            permanently or fall out of position with age. When one fails, that corner of the deck
            has less support and bottoms out against the frame under load. Look along the
            underside of the deck from the side with a torch: missing, split or flattened cushions
            are usually visible, and they are typically inexpensive parts for mainstream models.
          </p>
          <p>
            Some machines have adjustable cushioning with a selector or a set of interchangeable
            elastomers. If yours does, check that both sides are set the same. A deck that is soft
            on one side and firm on the other twists under load and can knock.
          </p>
          <p>
            <strong>A deck that has been flipped or replaced.</strong> If the thump started after
            someone worked on the deck, assume the hardware went back differently — a missing
            washer, a cushion left out, or a bolt that went into the wrong hole. Comparing against
            the exploded diagram in the manual is the quickest check.
          </p>`,
    },
    {
      id: 'frame-and-floor',
      heading: 'Loose Frame, Uneven Floor and Levelling Feet',
      html: `          <p>
            The next ring out from the deck is the frame, and beyond that the floor. Both produce
            footstrike-timed thumps, and the floor is the one people forget.
          </p>
          <p>
            <strong>Levelling feet.</strong> A treadmill that rests on three feet with the fourth
            just clear of the floor rocks diagonally each time you land, and the fourth foot
            thumping down is exactly the noise you are hearing. Press down on each corner in turn
            with the machine off. Any corner that moves needs its foot wound down until the frame
            sits solidly. Then put a spirit level across the frame: rocking and tracking problems
            have the same root cause, which is why levelling also helps a belt that drifts.
          </p>
          <p>
            <strong>Frame and upright bolts.</strong> The joints where the uprights meet the base,
            the folding hinge on folding machines, and the handrail fixings all take load every
            stride. A loose one can knock rather than squeak if there is enough play. Go round
            every accessible bolt with the machine unplugged, snug rather than forced. A folding
            latch that is not fully engaged deserves particular attention, because it can clunk
            with each step and it is also a safety item.
          </p>
          <p>
            <strong>The floor itself.</strong> On a suspended timber floor — most upstairs rooms —
            the floor flexes under a running user and booms like a drum, and the thump you hear
            may be the joists rather than the machine. On thick carpet, the feet sink unevenly and
            the frame works against itself. A firm equipment mat helps in both cases, and our guide
            to
            <a href="/treadmill-on-carpet/" class="text-[#0F62FE] font-medium">using a treadmill on carpet</a>
            covers what to put underneath. If the thump is much louder downstairs than in the room
            itself, it is mostly transmitted noise, and the fix is isolation rather than repair.
          </p>`,
    },
    {
      id: 'rollers',
      heading: 'Rollers, Bearings and the Front Pulley',
      html: `          <p>
            Rollers turn fast enough that their faults usually sound like a rhythmic knock or a
            throb rather than a slow thump, and the rhythm rises sharply with speed. Run the machine
            empty and listen at each end; a long screwdriver held handle to ear with the tip on the
            frame near each roller bracket is a surprisingly good stethoscope. Keep it away from
            anything moving.
          </p>
          <p>
            <strong>A roller loose in its bracket.</strong> The rear roller is held by the tension
            bolts on each side. If they have been backed off too far, or one side has come loose,
            the roller can shift slightly with every footstrike and knock against its mounting.
            This is a footstrike-timed knock from the back of the machine, and correcting tension
            evenly usually fixes it.
          </p>
          <p>
            <strong>A failing bearing.</strong> A worn bearing with play in it knocks under load
            and rumbles when empty, loudest at the end with the bad roller. As the squeaking guide
            explains, consumer rollers usually have pressed-in sealed bearings, so the repair is a
            replacement roller rather than a bearing. The most common avoidable cause is a belt
            tensioned well past correct.
          </p>
          <p>
            <strong>A bent roller or a loose pulley.</strong> The front roller carries a pulley for
            the <a href="/treadmill-drive-belt/" class="text-[#0F62FE] font-medium" data-autolink>motor drive belt</a>. A pulley loose on its shaft, or a roller bent by a dropped weight
            or rough transport, wobbles once per roller revolution. You may be able to see the wobble
            at the roller end with the belt running empty at low speed. Both mean a replacement
            part, and both are worth doing promptly because the wobble loads the bearings and the
            drive belt with every turn.
          </p>`,
    },
    {
      id: 'motor-and-drive',
      heading: 'The Motor, Flywheel and Drive Belt',
      html: `          <p>
            Under the motor hood, the drive motor turns a flywheel and a pulley, and a short ribbed
            drive belt connects it to the front roller. All three can knock, and all three are
            accessible only with the machine unplugged and the hood removed.
          </p>
          <p>
            <strong>Drive belt.</strong> A ribbed drive belt with a damaged section — a missing
            chunk, a lump, or a split — thumps once per drive-belt revolution, which is quicker
            than the running belt but slow enough to hear as individual beats at low speed. Turn
            the front roller slowly by hand with the machine unplugged and look along the full
            length of the drive belt. Cracks across the ribs are age; a missing section is a
            replacement. A drive belt that is too slack can also slap against the motor housing
            under load. Our guide to <a href="/treadmill-drive-belt-replacement-cost/" class="text-[#0F62FE] font-medium">drive belt replacement cost</a> covers the price of a new one.
          </p>
          <p>
            <strong>Motor mounting.</strong> Motors sit on brackets with bolts that can loosen, and
            a motor rocking on its mount knocks when the load changes — exactly when you plant your
            foot. Check the mounting bolts while the hood is off. Many machines tension the drive
            belt by the motor position, so note where things sit before loosening anything.
          </p>
          <p>
            <strong>Flywheel.</strong> A flywheel that has picked up damage or debris, or has come
            loose on the motor shaft, produces a heavy, fast, rhythmic throb that is present with
            the belt running empty. This is not something to run on. If you can see the flywheel
            moving on the shaft or wobbling, stop and have the motor assessed.
          </p>
          <p>
            While the hood is off, look at the general condition of the compartment. A layer of
            dust and belt debris is common and worth clearing — our guide to
            <a href="/how-to-vacuum-treadmill-motor-compartment/" class="text-[#0F62FE] font-medium">vacuuming the motor compartment</a>
            covers doing it without damaging anything. Do not touch the controller board, and if
            anything looks scorched or melted, stop there.
          </p>`,
    },
    {
      id: 'incline-clunk',
      heading: 'The Incline Motor Clunk',
      html: `          <p>
            Some clunks have nothing to do with the belt at all and happen only when the incline
            changes or when the machine is set at a grade. Changing the incline with nobody on the
            machine and the belt stopped isolates this system cleanly.
          </p>
          <p>
            A whirr while the deck is rising or lowering is normal. A single clunk at the start
            or end of travel, or a knock that repeats while the deck is moving, usually means play
            somewhere in the lift mechanism: a loose mounting bolt on the incline motor, a worn
            bushing at a pivot, or slack where the lift screw meets the frame. On some machines a
            clunk at the very bottom of travel is simply the frame settling onto its stops and is
            normal; if it has always done it, it probably is.
          </p>
          <p>
            A clunk that happens with each footstrike only when the machine is inclined is usually
            the same play being taken up by your weight. The frame is supported partly by the lift
            mechanism at a grade, and any looseness there shows up as a knock on landing. Check the
            incline motor mounting bolts and the pivot hardware with the machine unplugged and
            lowered fully.
          </p>
          <p>
            If the incline also behaves badly — stops at one grade, moves one way only, or throws
            an error — the noise is a symptom of a wider fault. Our guide to a
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline that is not working</a>
            covers that separately. Never put hands or feet under the deck while the incline is
            moving; the lift mechanism closes with considerable force.
          </p>`,
    },
    {
      id: 'walking-pad-thump',
      heading: 'Thumping on a Walking Pad or Folding Treadmill',
      html: `          <p>
            The timing method works on every machine, but walking pads and folding treadmills have
            a few habits of their own that are worth knowing before you start.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Walking pads</h3>
          <p>
            A walking pad has a short belt, small rollers and very little between the deck and the
            floor. The short belt means a seam or lump comes round more often, so a belt thump on a
            pad can sound faster than you would expect from the chart for a full treadmill. The thin
            deck means footstrike passes almost straight into the floor, so a pad on a suspended
            timber floor often thumps downstairs even when nothing on it is wrong. And because many
            pads are stored on their side or slid under furniture, a crease or a set in the belt is
            more common than on a machine that stays put.
          </p>
          <p>
            Pads are also more sensitive to belt tension and lubrication than their size suggests,
            because the motor is small. A pad whose belt hesitates with a thump on each step is
            usually slipping rather than knocking, and our guide to a
            <a href="/walking-pad-belt-slipping/" class="text-[#0F62FE] font-medium">walking pad belt slipping</a>
            covers that fault. For the other noises a pad makes, from a whine to a rattle, see our
            guide to a <a href="/walking-pad-making-noise/" class="text-[#0F62FE] font-medium">walking pad making noise</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Folding treadmills</h3>
          <p>
            On a folding machine the deck pivots at the front and locks down with a latch or a
            gas-strut assembly. A latch that is not fully engaged, a worn pivot bushing or a loose
            pivot bolt lets the deck shift slightly on each landing, and the result is a clunk timed
            to your feet that seems to come from the front of the machine. Fold and unfold the deck
            a couple of times with the machine unplugged, watch the latch seat, and listen for any
            play at the pivot when you lift the rear of the deck slightly by hand.
          </p>
          <p>
            Folding machines also take knocks when they are moved, and a frame that has been
            dropped onto one corner can end up very slightly twisted. If the footstrike thump began
            after a house move, check the levelling feet first and then the frame joints, in that
            order. If the whole machine shakes rather than thumps, our guide to a
            <a href="/treadmill-shaking-or-wobbling/" class="text-[#0F62FE] font-medium">treadmill shaking or wobbling</a>
            is the better starting point.
          </p>`,
    },
    {
      id: 'fix-at-a-glance',
      heading: 'Symptom, Cause, Fix and Cost at a Glance',
      html: `          <p>
            Once the timing test has narrowed it down, this is the shortest route from the noise to
            the repair. The cost column is the usual outlay for a home owner doing the work, using
            the part prices in the next section and in our maintenance cost guide; your model's
            parts may cost more or less.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Usual cause</th>
                <th class="${th}">Fix</th>
                <th class="${th}">Typical DIY cost</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Lap-timed thump, ridge at the seam</td><td class="${td}">Stiff or lifting belt seam</td><td class="${td}">Check tension first; replace the belt if the seam is separating</td><td class="${td}">$0 if tension; about $90 to $300 for a belt</td></tr>
              <tr><td class="${td}">Lap-timed thump, bubble in the surface</td><td class="${td}">Delaminating belt</td><td class="${td}">Stop using it; replace the belt</td><td class="${td}">About $90 to $300</td></tr>
              <tr><td class="${td}">Lap-timed thump, lump on the underside</td><td class="${td}">Hardened lubricant, tape, gum or fibre</td><td class="${td}">Slacken the belt by counted turns and clean it off</td><td class="${td}">$0</td></tr>
              <tr><td class="${td}">Irregular knock</td><td class="${td}">Coin, toy or screw under the belt</td><td class="${td}">Remove it; find where any screw came from</td><td class="${td}">$0</td></tr>
              <tr><td class="${td}">Thump on each step, corner rocks</td><td class="${td}">Levelling foot clear of the floor</td><td class="${td}">Wind the foot down; level the frame</td><td class="${td}">$0</td></tr>
              <tr><td class="${td}">Thump on each step, deck lifts</td><td class="${td}">Loose deck bolt</td><td class="${td}">Snug the bolts evenly; do not force them</td><td class="${td}">$0</td></tr>
              <tr><td class="${td}">Thump on each step, one corner bottoms out</td><td class="${td}">Split, flattened or missing cushion</td><td class="${td}">Replace the cushions as a set, both sides</td><td class="${td}">From about $6 each for a spring isolator; varies by model</td></tr>
              <tr><td class="${td}">Booming heard mostly downstairs</td><td class="${td}">Floor transmitting footfall</td><td class="${td}">Dense mat, firmer spot on the floor</td><td class="${td}">About $40 to $90 for a mat</td></tr>
              <tr><td class="${td}">Throb rising with speed, rumble when empty</td><td class="${td}">Worn roller bearing</td><td class="${td}">Replace the roller; correct the tension</td><td class="${td}">About $80 to $130 for the rollers we priced</td></tr>
              <tr><td class="${td}">Beat from the motor hood</td><td class="${td}">Damaged or slack drive belt</td><td class="${td}">Replace the drive belt</td><td class="${td}">About $20 to $80</td></tr>
              <tr><td class="${td}">Heavy throb, flywheel wobbles</td><td class="${td}">Flywheel loose or damaged</td><td class="${td}">Stop; have the motor assessed</td><td class="${td}">Technician job</td></tr>
              <tr><td class="${td}">Clunk at a grade or as incline moves</td><td class="${td}">Loose incline motor mount or worn pivot</td><td class="${td}">Tighten mounts; replace worn bushings</td><td class="${td}">$0 for bolts; parts vary by model</td></tr>
            </tbody>
          </table></div>
          <p>
            Notice how many of the rows cost nothing. That is the main argument for doing the timing
            test before anything else: on most machines the thump is a setting, a bolt or a piece of
            debris, and only a minority of cases end in a part.
          </p>`,
    },
    {
      id: 'not-a-fault',
      heading: 'Thumps That Are Not a Fault',
      html: `          <p>
            Before anyone orders a part, it is worth ruling out the noises that come from use
            rather than from the machine.
          </p>
          <p>
            <strong>Your own footstrike.</strong> A runner who lands heavily on the heel, or who
            runs close to the front of the deck, makes a thump that no amount of maintenance will
            remove. Have someone else walk on the machine while you listen; if the thump changes
            character with the user, part of it is technique. Running nearer the middle of the deck
            and with a slightly quicker cadence usually quietens it.
          </p>
          <p>
            <strong>Loose items.</strong> A phone, a water bottle, a tablet holder or the safety
            key clip rattling on the console makes a convincing knock that seems to come from deep
            inside the frame, because steel carries sound. Clear the console and the cup holders and
            listen again.
          </p>
          <p>
            <strong>A cushioned deck doing its job.</strong> Decks that are designed to flex make
            some noise as they move. If the machine is new, the noise has been there since day one,
            it is not changing, and every bolt is tight, it may simply be the design. The question
            to ask is whether it has changed; a new or worsening thump is a fault until shown
            otherwise.
          </p>`,
    },
    {
      id: 'when-to-stop',
      heading: 'When a Thump Means Stop',
      html: `          <p>
            Most thumps are worth fixing within the week rather than within the hour. A few are
            not, and they deserve stating plainly.
          </p>
          <ul>
            <li>A belt that is visibly delaminating, bulging, or tearing at the seam.</li>
            <li>A thump accompanied by the belt hesitating, jerking or slipping under your foot.</li>
            <li>A deck that moves visibly when you step on it, or a folding latch that is not secure.</li>
            <li>A heavy throb from the motor compartment, a flywheel that wobbles, or any burning smell — see our <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">burning smell guide</a>.</li>
          </ul>
          <p>
            Any of those means stop using the machine until it is fixed. The others — a stiff seam,
            a loose foot, a tired cushion — are worth fixing promptly because impacts load
            everything around them, but they are not emergencies.
          </p>
          <p>
            There is a middle category worth naming too: a thump that is getting louder week by
            week. Impacts do not stay still. A loose deck bolt lets the board move, the moving board
            wears its cushions faster, and the worn cushions let the board move more. A lifting seam
            catches a little more each lap until it starts to tear. If the noise you timed a month
            ago is now louder or more frequent, bring the repair forward even if it is not on the
            stop list.
          </p>`,
    },
    {
      id: 'repair-costs',
      heading: 'What Thump Repairs Cost: Parts Prices',
      html: `          <p>
            Most of the fixes on this page are free: tightening, levelling, clearing debris and
            correcting tension. The parts that do cost money vary widely by brand and model, so the
            table below shows what we found when we checked parts retailers on 30 November 2026,
            alongside the typical ranges in our
            <a href="/treadmill-maintenance-cost/" class="text-[#0F62FE] font-medium">maintenance cost guide</a>.
            Treat every figure as a starting point, not a quote; always order by your model and
            serial number.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Part</th>
                <th class="${th}">Price found</th>
                <th class="${th}">Source and date</th>
                <th class="${th}">Thump it fixes</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Deck isolator spring (Matrix T4/T5 family)</td><td class="${td}">$5.81 each</td><td class="${td}">Fitness Repair Parts, 30 Nov 2026</td><td class="${td}">Footstrike thump from a failed cushion</td></tr>
              <tr><td class="${td}">Motor drive belt</td><td class="${td}">About $20 to $80</td><td class="${td}">Treadmill Doctor belt guide, checked 30 Nov 2026</td><td class="${td}">Beat from under the motor hood</td></tr>
              <tr><td class="${td}">Front roller (Tempo, Merit, Triumph, Fitness Gear models)</td><td class="${td}">$82.45</td><td class="${td}">Fitness Repair Parts, 30 Nov 2026</td><td class="${td}">Bearing throb, bent roller</td></tr>
              <tr><td class="${td}">Front roller with pulley (several NordicTrack, ProForm, Epic models)</td><td class="${td}">$130.04</td><td class="${td}">Fitness Repair Parts, 30 Nov 2026</td><td class="${td}">Bearing throb, loose pulley</td></tr>
              <tr><td class="${td}">Running belt, residential</td><td class="${td}">About $90 to $300</td><td class="${td}">Treadmill Doctor belt guide, checked 30 Nov 2026</td><td class="${td}">Seam thump, delamination, crease</td></tr>
              <tr><td class="${td}">Deck board</td><td class="${td}">$100 to $300</td><td class="${td}">Our maintenance cost guide</td><td class="${td}">Cracked or crushed deck</td></tr>
              <tr><td class="${td}">Incline motor</td><td class="${td}">$100 to $300</td><td class="${td}">Our maintenance cost guide</td><td class="${td}">Incline clunk from a failing motor, not a loose mount</td></tr>
              <tr><td class="${td}">Technician call-out</td><td class="${td}">$80 to $150, before labour</td><td class="${td}">Our maintenance cost guide</td><td class="${td}">Anything you would rather not open yourself</td></tr>
            </tbody>
          </table></div>
          <p>
            Two notes on reading those numbers. First, the cheapest parts on the list are the ones
            most often behind a footstrike thump, so a structural noise is rarely an expensive
            repair unless the deck itself is damaged. Second, the same guide that gives the drive
            belt range recommends changing the drive belt at the same time as the running belt,
            because the access work is the same and doing both at once avoids paying for it twice.
          </p>
          <p>
            For the running belt in particular, the generic-versus-OEM choice and the labour side
            are covered in our
            <a href="/treadmill-belt-replacement-cost/" class="text-[#0F62FE] font-medium">belt replacement cost guide</a>,
            and our guide to
            <a href="/treadmill-deck-replacement/" class="text-[#0F62FE] font-medium">treadmill deck replacement</a>
            covers the board. If the parts for your machine add up to a large share of what a
            comparable new treadmill costs, our maintenance cost guide covers when a repair stops
            making sense.
          </p>`,
    },
    {
      id: 'tell-a-technician',
      heading: 'If You Call a Technician: What to Have Ready',
      html: `          <p>
            Some thumps end with a call to the manufacturer or an <a href="/treadmill-repair-near-me/" class="text-[#0F62FE] font-medium" data-autolink>independent technician</a>, usually
            the motor, flywheel and incline cases, or a belt on a machine still under warranty. The
            timing work you have already done is exactly what shortens that call.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Record the noise properly</h3>
          <p>
            Film a short clip on your phone with the belt running empty at a low speed, then a
            second clip while someone walks on it. Hold the phone near the end of the machine the
            noise comes from, and say the speed out loud at the start of each clip. A technician who
            can hear the interval and see whether it follows the belt or the feet can often name the
            part before visiting, and a warranty team may ask for exactly this footage.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Write down the numbers</h3>
          <ul>
            <li>The model and serial number, usually on a label near the front of the frame or on the motor hood.</li>
            <li>The interval you counted at two speeds, and whether it changed with the speed.</li>
            <li>Whether it happens with nobody on the machine, only under load, or only at a grade.</li>
            <li>When it started, and anything that happened around then: a move, a belt adjustment, a lubrication, a new floor.</li>
            <li>What you have already checked: tension, levelling feet, deck bolts, debris.</li>
          </ul>
          <p>
            That list stops a call-out being spent rediscovering what you already know, and it
            protects you if the fault is a warranty matter: a clear record of when a noise began is
            useful if there is any question about whether the part failed early. Check your
            warranty terms before opening the motor hood, because some manufacturers expect certain
            repairs to be done by an authorised technician. If you are still not sure where the
            noise is coming from, the wider
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">troubleshooting guide</a>
            sorts faults by symptom.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my treadmill make a thumping noise every few seconds?',
      a: `A slow, regular thump with nobody on the machine is almost always the running belt — usually a stiff or lifting seam, a bulge from delamination, or something stuck to the underside — because the belt is the slowest-turning part. Mark the belt with tape, run it at low speed, and see whether the thump arrives each time the mark passes a roller.`,
    },
    {
      q: 'Why does my treadmill thump when I walk on it but not when it runs empty?',
      a: `A thump that keeps time with your footstrike and disappears with the belt running empty is structural. The usual causes are loose deck mounting bolts, hardened or missing deck cushions, a loose frame or folding joint, or a levelling foot that is not touching the floor so the frame rocks on every step.`,
    },
    {
      q: 'Is a treadmill belt seam supposed to make noise?',
      a: `A new belt can have a slightly noticeable seam for its first few hours, which usually settles. On an older belt, a seam that thumps has usually stiffened or started to lift, and it tends to get worse rather than better. A seam that is visibly separating means the belt should be replaced. Over-tension can also make a seam noisier, so check tension first.`,
    },
    {
      q: 'Can debris under the belt cause a knocking noise?',
      a: `Yes, and it is common. Coins, hair ties, small toys and stray screws get carried round under the belt and knock as they reach a roller. Debris often gives a slightly irregular knock because the object moves. Unplug the machine, slacken the belt by counted turns, look along the deck with a torch, and check the roller ends for wound-on hair and fibre.`,
    },
    {
      q: 'Why does my treadmill clunk when the incline changes?',
      a: `A whirr during incline travel is normal. A clunk at the start or end of travel, or a knock while the deck moves, usually means play in the lift mechanism — a loose incline motor mounting bolt, a worn pivot bushing, or slack at the lift screw. If the incline also stops at one level or throws an error, treat it as an incline fault rather than a noise.`,
    },
    {
      q: 'Is it safe to keep using a treadmill that is thumping?',
      a: `Often for a short while, but not always. Stop if the belt is delaminating or tearing, the belt hesitates or jerks under your foot, the deck visibly moves when you step on it, a folding latch is not secure, or there is a heavy throb from the motor or any burning smell. Other thumps should still be fixed promptly because impacts load the surrounding parts.`,
    },
    {
      q: 'How much does it cost to fix a thumping treadmill?',
      a: `Often nothing: most thumps come from belt tension, a levelling foot, a loose deck bolt or debris under the belt. When a part is needed, prices we found on 30 November 2026 ran from $5.81 for a deck isolator spring and about $20 to $80 for a drive belt, to $82 to $130 for a front roller and about $90 to $300 for a running belt, plus labour if a technician fits it.`,
    },
    {
      q: 'Why does the thump get faster when I speed up the treadmill?',
      a: `Because it is tied to a rotating part. If the gap between thumps halves when you double the speed, something on the belt or a roller is causing it. A gap of a few seconds at 2 mph points to the running belt, which takes roughly three to four seconds to come round on a typical home treadmill; a fast throb of several beats a second points to a roller or the drive.`,
    },
    {
      q: 'Why does my walking pad thump?',
      a: `The same causes apply, in a smaller package. A walking pad's short belt brings a seam or lump round more often, its thin deck passes footstrike straight into the floor, and pads stored on their side can take a crease in the belt. A thump with each step that comes with the belt hesitating is usually slipping, which needs tension and lubrication rather than new parts.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Chasing a Thump',
  mistakesIntro:
    'Most wasted money on treadmill noises comes from skipping the timing test and going straight to a part. These four are the usual ways it happens.',
  mistakes: [
    {
      title: 'Treating a thump like a squeak',
      body: `Lubricating the deck is the right answer to a dry, rubbing belt and the wrong answer to an impact. A thump is something hitting something on a schedule; silicone will not quieten a lifting seam, a loose deck bolt or a rocking foot, and too much of it can make a belt slip.`,
    },
    {
      title: 'Ordering a belt before checking tension',
      body: `A belt tightened well past correct bends its seam harder over the rollers, loads the bearings and can create the very thump that makes people think the belt is finished. The lift test takes thirty seconds and costs nothing. Do it before buying anything.`,
    },
    {
      title: 'Ignoring the floor',
      body: `A levelling foot clear of the floor makes the frame rock and thump on every step, and an upstairs timber floor can boom like a drum under a running user. Press each corner, level the frame and consider a firm mat before taking the machine apart.`,
    },
    {
      title: 'Over-tightening deck bolts',
      body: `When a deck thumps, the instinct is to crank its bolts down hard. Many thread into inserts in the board or into captive nuts, and forcing them crushes the deck or strips the thread — turning a loose bolt into a deck repair. Snug, evenly, and check the cushions instead.`,
    },
  ],
  relatedHeading: 'Related Diagnosis Guides',
  related: [
    {
      kicker: 'Cost Guide',
      title: 'Treadmill Roller Replacement Cost',
      blurb: 'Front and rear roller prices across 1,665 listings, plus labour and warranty.',
      url: '/treadmill-roller-replacement-cost/',
    },
    {
      kicker: 'Diagnosis',
      title: 'Treadmill Making a Squeaking Noise',
      blurb: 'The friction family: bolts, bearings, dry decks and the incline motor.',
      url: '/treadmill-squeaking-noise/',
    },
    {
      kicker: 'Troubleshooting',
      title: 'Treadmill Troubleshooting Guide',
      blurb: 'Every common fault sorted by symptom, with what you can fix yourself.',
      url: '/treadmill-troubleshooting/',
    },
    {
      kicker: 'Maintenance',
      title: 'How to Replace a Treadmill Belt',
      blurb: 'Measuring, ordering and fitting a new belt when the seam is finished.',
      url: '/how-to-replace-treadmill-belt/',
    },
    {
      kicker: 'Noise',
      title: 'Treadmill Grinding Noise',
      blurb: 'Rollers, bearings or motor? Find it by timing.',
      url: '/treadmill-grinding-noise/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Time it before you touch it.</strong> A slow thump every few
            seconds with the belt running empty is the belt — usually the seam, a bulge or something
            stuck underneath. A thump on every footstrike is the deck, its cushions, the frame or
            the floor. A fast knock or throb is a roller, the drive belt or the motor.`,
    `Start with the free fixes: tension, levelling, debris and bolts. Stop using the machine if
            the belt is delaminating or the deck moves underfoot, and if the noise is a high-pitched
            rub rather than an impact, the
            <a href="/treadmill-squeaking-noise/" class="text-[#5AA9FF] font-bold no-underline">squeaking noise guide</a>
            is the better place to start.`,
  ],
};
