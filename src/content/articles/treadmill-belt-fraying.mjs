const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-belt-fraying',
  title: 'Treadmill Belt Fraying or Curling at the Edges: 6 Causes, Fixes',
  description:
    'A fraying treadmill belt edge almost always means the belt is rubbing the frame. Stop the rub with 1/4-turn tracking adjustments at 3 mph, then trim or replace.',
  crumbLabel: 'Treadmill Belt Fraying',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-12-07',
  modified: '2026-12-07',
  socialProof: '1.1k',
  h1: ['Treadmill Belt Fraying or Curling', 'at the Edges: Causes and Fixes'],
  standfirst:
    'A treadmill belt that is fraying or curling at the edges is almost always rubbing on something: the side rail, the frame or the motor hood, because it has drifted off centre. Stop the rub first by re-tracking the belt in quarter turns, then decide whether the edge can be tidied or the belt has to be replaced.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'Repair or Replace?', href: '#repair-or-replace' },
  ],
  tags: [
    'treadmill belt fraying',
    'treadmill belt fraying on edges',
    'treadmill belt curling at edges',
    'treadmill belt rubbing side rail',
    'frayed treadmill belt',
    'treadmill belt edge damage',
  ],
  stickyCta: { text: 'Find the Cause', link: '#causes' },
  lead: `A running belt is a woven fabric carcass with a rubber or PVC top layer, and its edges are
          the part with the least protection. As long as the belt runs in the middle of the deck, the
          edges never touch anything and they last for years. The moment the belt drifts far enough to
          touch the side rail, the frame or the plastic motor hood, the edge starts to wear on every
          rotation, and a belt turns hundreds of times in a single workout. That is why edge damage can
          appear quickly and why it keeps getting worse until the rub stops. This guide explains what
          the different kinds of edge damage mean, the six things that cause them, the tracking fix in
          the order the treadmill makers describe it, and how to tell whether you can keep running on
          the belt or need a new one. Where we quote a manufacturer, the wording comes from that
          maker&rsquo;s owner&rsquo;s manual, checked on 7 December 2026.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A treadmill belt frays or curls at the edges because it is rubbing against the frame,
            side rail or motor hood, nearly always after drifting off centre, so the fix is to centre the
            belt with quarter-turn adjustments of the rear roller bolt while it runs at about 3 mph, then
            tidy or replace the damaged edge.</strong> Light fuzz can be trimmed and lived with; a torn,
            split or badly curled edge means a new belt.
          </p>
          <ul>
            <li><strong>Stop using it and look first.</strong> Precor and True both tell owners to stop the
            belt immediately if they hear chafing or the belt appears to be getting damaged.</li>
            <li><strong>Find the contact point.</strong> Unplug, then look for a polished or scuffed
            patch on the side rail, the end caps or the underside of the motor hood on the same side as
            the frayed edge.</li>
            <li><strong>Re-centre the belt</strong> with no one on it, at 3 mph, turning the correct rear
            bolt no more than a quarter turn at a time and waiting a few minutes between turns.</li>
            <li><strong>Check the floor and the tension.</strong> An unlevel machine or rear bolts turned
            unequally will pull the belt back to the same side.</li>
            <li><strong>Trim loose threads, do not pull them,</strong> and replace the belt if the edge is
            torn, the seam is lifting or the curl stops the belt sitting flat.</li>
          </ul>
          <p>
            Edge fraying is one of the end-of-life signs our parent guide to a
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>
            lists, because the same drift that wears an edge often comes with slipping and tension
            problems. This page goes deeper on the edge itself: what caused it, how to stop it getting
            worse, and when it is safe to keep running. If the belt is drifting but not yet damaged, our
            step-by-step guide on
            <a href="/how-to-center-treadmill-belt/" class="text-[#0F62FE] font-medium">how to center a treadmill belt</a>
            is the place to start.
          </p>`,
    },
    {
      id: 'what-it-means',
      heading: 'Fuzz, Fraying, Curling or Tearing: What Your Edge Is Telling You',
      html: `          <p>
            Not every rough edge is a problem. A belt that has run for several years usually shows a
            little fuzz along its edges, the same way the hem of a pair of jeans softens over time. What
            matters is how much damage there is, whether it is spreading, and whether it changes the way
            the belt sits on the deck. Check with the treadmill unplugged and the safety key out, and
            move the belt by hand so you can see the whole length of both edges, including the seam where
            the two ends of the belt are joined.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">What it usually means</th>
                <th class="${th}">What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Light fuzz along both edges, belt sits flat</td><td class="${td}">Normal age-related wear</td><td class="${td}">Trim loose fibres; check tracking monthly</td></tr>
              <tr><td class="${td}">Fraying on one edge only</td><td class="${td}">Belt is drifting to that side and rubbing</td><td class="${td}">Find the contact point; re-track the belt</td></tr>
              <tr><td class="${td}">Loose threads or strings hanging from the edge</td><td class="${td}">The fabric carcass is exposed and unravelling</td><td class="${td}">Trim flush with scissors; fix the cause; watch for spread</td></tr>
              <tr><td class="${td}">Edge curling upward or rolling over</td><td class="${td}">Long rubbing against a rail, heat or an old belt</td><td class="${td}">Re-track; replace if the curl lifts the edge in use</td></tr>
              <tr><td class="${td}">Hardened, shiny or melted-looking edge</td><td class="${td}">Friction heat from sustained rubbing</td><td class="${td}">Find the rub; plan a replacement belt</td></tr>
              <tr><td class="${td}">Nick, tear or split running inward</td><td class="${td}">Structural damage to the belt</td><td class="${td}">Stop using it and replace the belt</td></tr>
              <tr><td class="${td}">Seam lifting, or damage at the join</td><td class="${td}">The join is failing</td><td class="${td}">Stop using it and replace the belt</td></tr>
            </tbody>
          </table></div>
          <p>
            The pattern of the damage is as useful as the damage itself. <strong>Wear on one edge</strong>
            points to drift towards that side. <strong>Wear on both edges</strong> points to a belt that is
            too wide for the gap between the rails, a frame that is pinched, or simply a very old belt.
            <strong>Wear in one spot</strong> along the length, rather than all the way round, can mean
            the belt was damaged once (by a foreign object, or during assembly) rather than by continuous
            rubbing. And a belt that is fine at the edges but polished, thin or glazed down the middle has
            a different problem: that is surface and underside wear, covered in our guide to
            <a href="/how-often-should-a-treadmill-belt-be-replaced/" class="text-[#0F62FE] font-medium">how often a treadmill belt should be replaced</a>.
          </p>
          <p>
            Take a photo of the edge before you change anything. It gives you something to compare
            against after a week of use, so you can tell whether the fraying has stopped or is still
            spreading, and it is useful if you contact the manufacturer or a technician.
          </p>`,
    },
    {
      id: 'causes',
      heading: 'The 6 Causes of a Fraying Treadmill Belt',
      html: `          <p>
            The belt does not fray on its own. Something is touching it, or it is being forced against
            something. These are the six causes, roughly in the order you are likely to find them.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Cause</th>
                <th class="${th}">Tell-tale sign</th>
                <th class="${th}">Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1. Belt tracking off centre</td><td class="${td}">Gap between belt and rail is much smaller on one side</td><td class="${td}">Quarter-turn tracking adjustment at 3 mph</td></tr>
              <tr><td class="${td}">2. Rear bolts turned unequally</td><td class="${td}">Drift started after someone tightened the belt</td><td class="${td}">Re-balance tension, then re-track</td></tr>
              <tr><td class="${td}">3. Treadmill not level</td><td class="${td}">Belt re-centres, then drifts back within a day</td><td class="${td}">Level the frame; firm, flat floor or mat</td></tr>
              <tr><td class="${td}">4. Gait or one-sided footstrike</td><td class="${td}">Belt centred when empty, drifts with one user</td><td class="${td}">Track slightly to the opposite side</td></tr>
              <tr><td class="${td}">5. Something in the belt path</td><td class="${td}">Wear in one spot; scratch marks on a rail or hood</td><td class="${td}">Remove debris; refit loose trim and screws</td></tr>
              <tr><td class="${td}">6. Worn rollers, wrong or old belt</td><td class="${td}">Will not hold centre whatever you do; both edges worn</td><td class="${td}">Inspect rollers and belt size; replace parts</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">1. The belt has drifted off centre</h3>
          <p>
            This is the cause in most cases. A belt is steered by the angle of the rear roller: if one
            end of the roller sits slightly further back than the other, the belt walks towards one side.
            On a new machine the roller is set at the factory, but shipping, assembly, use and time move
            it. Sole&rsquo;s <a href="/sole-f80-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F80</a> manual puts it plainly: proper belt tracking is an owner responsibility
            common with all treadmills. Check the gap between each edge of the belt and the side rail. If
            one side has noticeably less room, and that is the frayed side, you have found the cause.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">2. Tension was adjusted unevenly</h3>
          <p>
            The two rear bolts do both jobs: turned equally, they set tension; turned unequally, they
            steer. A common story is a belt that slipped, an owner who tightened it, and a belt that has
            drifted ever since because one bolt got more turns than the other. Over-tightening adds a
            second problem. Sole&rsquo;s manual says to tighten the rear roller only enough to prevent
            slippage at the front roller and warns that over-tightening will cause belt damage and
            premature bearing failure. Our guide to
            <a href="/how-to-adjust-treadmill-belt/" class="text-[#0F62FE] font-medium">how to adjust a treadmill belt</a>
            explains how to set tension without changing the tracking.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">3. The treadmill is not level</h3>
          <p>
            A frame that is lower on one side, or twisted because one foot sits on a thicker part of a
            rug, pulls the belt downhill. You can track it back to the centre, but it drifts again within
            a day or two. Level the machine first, using any adjustable feet and a spirit level across the
            deck, and make sure all the feet sit on a firm surface. A dense, flat mat helps on carpet;
            our guide to the
            <a href="/best-treadmill-mats/" class="text-[#0F62FE] font-medium">best treadmill mats</a>
            covers which ones stay flat.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">4. Your gait pushes the belt to one side</h3>
          <p>
            A runner who lands harder on one foot, or a walker who drifts to one side of the deck, pushes
            the belt that way. The Spirit XT285 manual notes that it is normal for some belts to drift
            near one side while in use. If the belt is perfectly centred when you watch it run empty but
            ends up against a rail after a workout, the usual answer is to track it very slightly towards
            the opposite side so it settles in the middle under your feet. Do it in the smallest steps
            the bolt allows.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">5. Something is in the belt&rsquo;s path</h3>
          <p>
            Not every frayed edge comes from drift. A side-rail screw that has backed out, a loose end
            cap, a motor hood that was refitted slightly low after a clean, a cable tie, or a sock or
            toy pulled under the belt can each nick or rub the edge. The clue is wear in one place
            rather than all the way round, or a fresh scratch on the part that did it. Unplug, run your
            hand (carefully) along the rails and under the hood edge, and refit anything that sits out of
            line.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">6. Worn rollers, the wrong belt, or an old belt</h3>
          <p>
            If you have levelled the frame, balanced the bolts and tracked the belt carefully and it still
            will not hold the centre, look at the parts. A roller with a worn bearing or a damaged surface
            can steer the belt unpredictably; our guide to
            <a href="/treadmill-roller-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill roller replacement cost</a>
            covers the signs and prices. A replacement belt that is slightly too wide for the frame will
            rub on both edges, which is why the size has to match the original exactly (see our
            <a href="/treadmill-belt-size-guide/" class="text-[#0F62FE] font-medium">treadmill belt size guide</a>).
            And a belt at the end of its life can lose its shape and wander. At that point no amount of
            adjustment will save the edge.
          </p>`,
    },
    {
      id: 'inspect',
      heading: 'How to Find What the Belt Is Rubbing On (10 Minutes)',
      html: `          <p>
            Before you adjust anything, find the contact point. It tells you which cause you are dealing
            with and confirms that your fix has worked.
          </p>
          <ol>
            <li><strong>Unplug the treadmill and remove the safety key.</strong> Never put your hands
            near the belt, rollers or rails with the machine plugged in.</li>
            <li><strong>Note which edge is damaged</strong> and how far along the belt the damage goes:
            all the way round, or in one area.</li>
            <li><strong>Measure the gap</strong> between each belt edge and the side rail or frame at
            the front, middle and rear of the deck. A tape measure is enough; you are looking for a gap
            that is clearly smaller on one side, or that closes towards the back.</li>
            <li><strong>Look for witness marks.</strong> A polished strip, black rubber transfer, fibre
            dust or a scuff on the side rail, end cap, frame or underside of the motor hood shows exactly
            where the edge has been touching.</li>
            <li><strong>Check the floor.</strong> Put a spirit level across the deck at the rear. If it
            is noticeably off, level it before tracking.</li>
            <li><strong>Check the rear bolts.</strong> Without turning them, compare how far each bolt
            head sits into its end cap. A visible difference is a clue that tension was adjusted
            unequally.</li>
            <li><strong>Look under the belt edges</strong> with a torch for debris, loose screws or
            anything sharp. Vacuum out what you find.</li>
          </ol>
          <p>
            If the witness marks are on the motor hood rather than the rails, the belt may be riding up at
            the front. That is still a tracking problem, but check that the hood is seated correctly
            before blaming the roller. If you have the hood off anyway, our guide on
            <a href="/how-to-clean-under-treadmill-belt/" class="text-[#0F62FE] font-medium">how to clean under a treadmill belt</a>
            shows how to clear the debris that collects there.
          </p>`,
    },
    {
      id: 'fix-tracking',
      heading: 'Stop the Rub: Re-Track the Belt the Way the Makers Describe',
      html: `          <p>
            Every manual we checked uses the same basic method: run the belt empty at around 3 mph, turn
            one rear bolt a quarter turn, wait, and repeat. Where they differ is <em>which</em> bolt they
            tell you to turn. Follow your own manual if you have it. The table shows what four
            makers&rsquo; manuals say.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual (checked 7 Dec 2026)</th>
                <th class="${th}">Bolt to turn</th>
                <th class="${th}">Belt speed</th>
                <th class="${th}">Turn size</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Sole F80</td><td class="${td}">Left rear bolt only (6 mm Allen wrench)</td><td class="${td}">3 mph</td><td class="${td}">1/4 turn, then wait a few minutes</td></tr>
              <tr><td class="${td}">Spirit XT285</td><td class="${td}">Left rear bolt only (6 mm Allen wrench)</td><td class="${td}">3 mph (5 kph)</td><td class="${td}">1/4 turn, then wait a few minutes</td></tr>
              <tr><td class="${td}">Precor 954i</td><td class="${td}">Right rear corner bolt</td><td class="${td}">3 mph (5 kph)</td><td class="${td}">No more than 1/4 turn at a time</td></tr>
              <tr><td class="${td}">True Z5.0</td><td class="${td}">Right adjustment bolt</td><td class="${td}">3 mph, no one on the belt</td><td class="${td}">No more than 1/4 turn; allow 2 minutes</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Single-bolt method (Sole and Spirit)</h3>
          <ul>
            <li>Belt too close to the <strong>left</strong>: turn the left bolt a quarter turn
            <strong>clockwise</strong> and wait a few minutes.</li>
            <li>Belt too close to the <strong>right</strong>: turn the left bolt
            <strong>counter-clockwise</strong>.</li>
            <li>Continue in quarter turns until the belt stabilises in the centre. Both manuals warn that
            a small adjustment can make a dramatic difference that may not be apparent right away.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Right-bolt method (Precor)</h3>
          <ul>
            <li>Belt off centre to the <strong>left</strong>: turn the right rear bolt a quarter turn
            <strong>counter-clockwise</strong>, which moves the belt to the right.</li>
            <li>Belt off centre to the <strong>right</strong>: turn it a quarter turn
            <strong>clockwise</strong>, which moves the belt to the left.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">If you have no manual</h3>
          <p>
            Most other treadmills use the common rule: tighten (clockwise) the bolt on the side the belt
            has drifted towards, or loosen the bolt on the other side, a quarter turn at a time. Pick one
            bolt and stick with it, so you do not end up changing the overall tension. Watch the belt for
            a couple of minutes between turns; a belt reacts slowly, and impatience is how people
            overshoot and push it into the opposite rail.
          </p>
          <p>
            <strong>Safety while the belt runs:</strong> stand beside the treadmill, not on it; keep
            fingers, loose clothing, hair and the wrench clear of the rear roller; and remove the wrench
            before you let go. True&rsquo;s manual also warns that over-tightening the bolt can damage the
            treadmill. If the belt still drifts after several careful corrections, go back to the floor,
            the tension balance and the rollers rather than continuing to turn the same bolt.
          </p>
          <p>
            For a deeper explanation of why a belt moves the way it does, and how to stop chasing it from
            one side to the other, see our step-by-step guide on
            <a href="/how-to-center-treadmill-belt/" class="text-[#0F62FE] font-medium">how to center a treadmill belt</a>.
            Brand pages with their own procedures include
            <a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole treadmill troubleshooting</a>
            and
            <a href="/precor-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Precor treadmill troubleshooting</a>.
          </p>`,
    },
    {
      id: 'tidy-edge',
      heading: 'Can You Repair a Frayed Treadmill Belt Edge?',
      html: `          <p>
            You cannot rebuild a worn edge, but you can stop light fraying from getting worse once the
            cause is fixed. None of the manufacturer manuals we checked describes a belt-edge repair, so
            treat the following as general good practice rather than a maker-approved procedure, and
            check with your manufacturer first if the treadmill is under warranty.
          </p>
          <ul>
            <li><strong>Trim, do not pull.</strong> With the treadmill unplugged and the key out, cut
            loose threads flush with the edge using sharp scissors. Pulling a thread can unravel more of
            the weave, which is how a small fray becomes a long one.</li>
            <li><strong>Leave the top surface alone.</strong> Do not cut into the belt itself to
            &ldquo;square up&rdquo; a damaged edge. A narrower belt changes how it tracks and leaves more
            exposed fabric.</li>
            <li><strong>Avoid tape and stick-on patches.</strong> Anything added to the edge adds
            thickness, catches on the rail or roller, and can peel into the deck or the roller.</li>
            <li><strong>Keep lubricant off the edges.</strong> Silicone that spreads onto the top surface
            or the edges makes the belt slippery underfoot and collects dirt. Wipe the edges after
            lubricating; Sole&rsquo;s manual asks owners to wipe the edge of the belt with a soft, damp
            cloth as part of monthly cleaning.</li>
            <li><strong>Watch it.</strong> Compare the edge with your photo after a week of use. If the
            fraying has stopped spreading and the belt sits flat, it can keep running. If new threads
            keep appearing, the belt is still rubbing or is near the end of its life.</li>
          </ul>
          <p>
            What you can never repair safely is a tear that runs inward from the edge, a split, or a seam
            that has started to lift. Those can catch and tear further under load, and a belt that fails
            at speed is a fall risk. Replace the belt.
          </p>`,
    },
    {
      id: 'curling',
      heading: 'Why Treadmill Belt Edges Curl (and Whether They Flatten Again)',
      html: `          <p>
            Curling is the slower cousin of fraying. Instead of threads breaking, the edge itself lifts or
            rolls. It usually shows up on belts that have rubbed a rail for a long time, on belts that
            have run hot because the deck was dry, and on old belts whose top layer has hardened.
          </p>
          <ul>
            <li><strong>Rubbing against a rail</strong> pushes the edge up and over a little on every
            rotation, and friction heat helps it set in that shape. The fix is the same as for fraying:
            stop the rub.</li>
            <li><strong>Heat from a dry deck</strong> builds up across the whole belt. If the underside
            feels rough or looks glazed as well, lubricate according to your manual; our guide to
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a>
            covers the type and amount.</li>
            <li><strong>Age</strong> stiffens the materials. A slightly curled edge on an old belt that
            is otherwise sound is often the first sign that a replacement is coming.</li>
          </ul>
          <p>
            A slight curl that has formed from rubbing sometimes relaxes once the belt is centred and has
            run for a while, because it is no longer being pushed up. A pronounced curl, or one that has
            hardened, does not reliably flatten. Do not try to heat or iron the edge flat; that can damage
            the top layer and the bond to the fabric. The practical test is whether the edge lies flat on
            the deck when you walk on it. If it lifts, catches your shoe, or touches the rail as it passes,
            replace the belt.
          </p>
          <p>
            Curling can also come with a belt that feels uneven or surges, because a distorted belt no
            longer runs smoothly over the rollers. If that sounds familiar, our guide to a
            <a href="/treadmill-belt-jerking/" class="text-[#0F62FE] font-medium">treadmill belt jerking</a>
            covers the other causes to rule out.
          </p>`,
    },
    {
      id: 'warranty',
      heading: 'Is a Frayed Belt Covered by the Warranty?',
      html: `          <p>
            Often not, which is a good reason to stop the rub early. The manuals we checked all place
            tracking with the owner, and several say plainly that edge damage from misalignment is
            excluded:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual</th>
                <th class="${th}">What it says about belt damage</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Sole F80</td><td class="${td}">Damage to the running belt from improper tracking or tension adjustments is not covered under the warranty</td></tr>
              <tr><td class="${td}">Spirit XT285</td><td class="${td}">Same exclusion: damage from improper tracking or tension adjustments is not covered</td></tr>
              <tr><td class="${td}">Precor 954i</td><td class="${td}">Failure to align the belt may cause it to tear or fray, which is not covered by the Precor Limited Warranty</td></tr>
              <tr><td class="${td}">True Z5.0</td><td class="${td}">Failure to align the belt may cause it to tear or fray, which may not be covered under the True warranty</td></tr>
            </tbody>
          </table></div>
          <p>
            That does not mean you should not ask. If the belt frayed within weeks of delivery, or the
            treadmill was assembled by the retailer or the maker&rsquo;s technician, explain that, and send
            photos of the edge and of the contact point. A roller that was out of square from the factory,
            or a part that was fitted wrongly during <a href="/how-to-assemble-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>professional assembly</a>, is a different question from
            owner maintenance. Read the warranty terms for your own model, because coverage and exclusions
            differ between makers and change over time.
          </p>`,
    },
    {
      id: 'repair-or-replace',
      heading: 'Keep Running or Replace the Belt? A Decision Table',
      html: `          <p>
            Once the cause is fixed, the remaining question is whether the belt you have is still safe and
            worth keeping. Use the condition of the edge and of the rest of the belt together.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Condition</th>
                <th class="${th}">Keep running?</th>
                <th class="${th}">Next step</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Light fuzz, belt centred, sits flat</td><td class="${td}">Yes</td><td class="${td}">Trim threads; check monthly</td></tr>
              <tr><td class="${td}">Fraying on one edge, stopped spreading after re-tracking</td><td class="${td}">Yes, with checks</td><td class="${td}">Photo and compare weekly</td></tr>
              <tr><td class="${td}">Fraying still spreading after the rub is fixed</td><td class="${td}">Short term only</td><td class="${td}">Order a replacement belt</td></tr>
              <tr><td class="${td}">Edge curled and lifting in use</td><td class="${td}">No</td><td class="${td}">Replace the belt</td></tr>
              <tr><td class="${td}">Tear, split or nick running inward</td><td class="${td}">No</td><td class="${td}">Replace the belt</td></tr>
              <tr><td class="${td}">Seam lifting or damaged</td><td class="${td}">No</td><td class="${td}">Replace the belt</td></tr>
              <tr><td class="${td}">Frayed edges plus glazed underside or thin centre</td><td class="${td}">No</td><td class="${td}">Replace belt; inspect the deck</td></tr>
            </tbody>
          </table></div>
          <p>
            When you replace the belt, fix the cause first and check the deck and rollers at the same
            time. A new belt on a machine that is still out of level, or with a roller that will not hold
            the belt straight, will fray in exactly the same place. A belt that ran dry for a long time may
            also have worn the deck; our guide to
            <a href="/treadmill-deck-replacement/" class="text-[#0F62FE] font-medium">treadmill deck replacement</a>
            explains how to check it.
          </p>
          <p>
            For what a new belt costs, generic against original parts and with or without a technician, see
            our guide to
            <a href="/treadmill-belt-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill belt replacement cost</a>.
            To fit it yourself, our
            <a href="/how-to-replace-treadmill-belt/" class="text-[#0F62FE] font-medium">how to replace a treadmill belt</a>
            guide walks through removing the rear roller and side rails, and our list of the
            <a href="/best-treadmill-replacement-belts/" class="text-[#0F62FE] font-medium">best treadmill replacement belts</a>
            covers what to look for. Measure the old belt, or better, use the part number from your
            manual: a belt even slightly too wide will rub both edges from day one.
          </p>
          <p>
            On an older machine that needs a belt plus a deck, rollers or a controller, the numbers can
            favour a replacement treadmill. Our guide to
            <a href="/how-long-do-treadmills-last/" class="text-[#0F62FE] font-medium">how long treadmills last</a>
            sets out how to weigh that.
          </p>`,
    },
    {
      id: 'prevent',
      heading: 'How to Stop the Belt Fraying Again',
      html: `          <p>
            Edge wear is one of the most preventable kinds of treadmill damage, because it only happens
            while the belt is touching something. A few minutes a month is enough.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Task</th>
                <th class="${th}">How often</th>
                <th class="${th}">Why it protects the edges</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Glance at the gap on both sides of the belt</td><td class="${td}">Every few workouts</td><td class="${td}">Catches drift before it rubs</td></tr>
              <tr><td class="${td}">Inspect and adjust tracking</td><td class="${td}">Monthly</td><td class="${td}">Corrects small drift before the edge touches</td></tr>
              <tr><td class="${td}">Wipe the belt edges with a damp cloth</td><td class="${td}">Monthly</td><td class="${td}">Sole lists this monthly; removes grit and stray lube</td></tr>
              <tr><td class="${td}">Vacuum under and around the treadmill</td><td class="${td}">Monthly</td><td class="${td}">Less debris drawn under the belt</td></tr>
              <tr><td class="${td}">Lubricate the deck as your manual specifies</td><td class="${td}">Per manual</td><td class="${td}">Less friction heat in the belt</td></tr>
              <tr><td class="${td}">Re-check level after moving or folding</td><td class="${td}">Each move</td><td class="${td}">An unlevel frame pulls the belt sideways</td></tr>
            </tbody>
          </table></div>
          <p>
            A few habits matter as much as the schedule. Adjust tension with equal turns on both bolts so
            you do not steer the belt by accident. Re-check tracking after anyone tightens the belt, after
            the treadmill is moved, and after a new user with a different stride starts using it. Keep
            socks, toys, pet hair and cables away from the rear of the deck. And if you hear a new rubbing,
            chafing or scraping sound, stop and look straight away; Precor and True both tell owners to
            stop the belt immediately if they hear chafing or the belt appears to be getting damaged. If
            the sound is a squeak rather than a rub, our guide to a
            <a href="/treadmill-squeaking-noise/" class="text-[#0F62FE] font-medium">treadmill squeaking noise</a>
            separates the likely sources.
          </p>
          <p>
            For how often to lubricate, which matters for curling and heat, see our guide on
            <a href="/how-often-to-lubricate-treadmill/" class="text-[#0F62FE] font-medium">how often to lubricate a treadmill</a>.
          </p>`,
    },
    {
      id: 'when-to-stop',
      heading: 'When to Stop Using the Treadmill',
      html: `          <p>
            A frayed edge on its own rarely makes a treadmill unsafe, but some kinds of belt damage do.
            Stop using the machine, unplug it and remove the safety key if you see any of the following:
          </p>
          <ul>
            <li>A tear, split or cut that runs inward from the edge, however short.</li>
            <li>The seam lifting, separating or showing damage.</li>
            <li>An edge that curls up enough to catch a shoe or the rail.</li>
            <li>Loose threads long enough to wrap around the rear roller.</li>
            <li>A burning smell, smoke or a hot rubber smell during use.</li>
            <li>A belt that drifts so fast it touches the rail within a single workout, even after
            tracking.</li>
          </ul>
          <p>
            In those cases the belt, the roller or the frame needs attention before anyone walks on it
            again. If the treadmill is under warranty, contact the maker before opening anything up. If
            several symptoms appear together, such as fraying, slipping and new noises, our general
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill troubleshooting</a>
            guide helps work out which part is failing first.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why is my treadmill belt fraying on the edges?',
      a: `Because it is rubbing on something, almost always the side rail, frame or motor hood after drifting off centre. Unevenly turned tension bolts, an unlevel frame, a one-sided stride or debris in the belt path are the usual reasons for the drift. Find the contact point, re-centre the belt in quarter turns at 3 mph, and level the treadmill.`,
    },
    {
      q: 'Is it safe to use a treadmill with a frayed belt?',
      a: `Light fraying on a belt that is centred and sits flat is generally fine to run on once the rub is fixed, as long as you trim loose threads and watch that it does not spread. Stop using it if there is a tear running inward, a lifting seam, or an edge that curls up enough to catch your shoe.`,
    },
    {
      q: 'Can you fix a frayed treadmill belt?',
      a: `You can stop light fraying from getting worse, but you cannot rebuild a worn edge. Fix the tracking first, then trim loose threads flush with sharp scissors rather than pulling them. Do not tape or glue the edge. A torn, split or badly curled belt needs replacing.`,
    },
    {
      q: 'Why is my treadmill belt curling at the edges?',
      a: `Usually long rubbing against a rail, friction heat from a dry deck, or an old belt whose materials have stiffened. A slight curl can relax once the belt is centred; a pronounced or hardened curl does not reliably flatten. If the edge lifts in use, replace the belt.`,
    },
    {
      q: 'Does the warranty cover a frayed treadmill belt?',
      a: `Often not. Sole and Spirit manuals say damage from improper tracking or tension adjustments is not covered, and Precor and True say fraying from a misaligned belt is not, or may not be, covered. It is still worth contacting the maker if the damage appeared soon after delivery or professional assembly.`,
    },
    {
      q: 'How do I stop my treadmill belt rubbing on the side?',
      a: `Run the belt empty at about 3 mph and turn the tracking bolt a quarter turn at a time, waiting a few minutes between turns. Sole and Spirit use the left rear bolt; Precor and True use the right. Without a manual, tighten the bolt on the side the belt has drifted towards.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a Fraying Treadmill Belt',
  mistakesIntro: 'These four turn a small, fixable edge problem into a new belt or worse.',
  mistakes: [
    {
      title: 'Trimming the threads but not fixing the rub',
      body: 'Cutting off the loose fibres makes the edge look better for a week, then it frays again because the belt is still touching the rail. Find the contact point and re-track the belt before you tidy the edge.',
    },
    {
      title: 'Turning the bolts in big steps',
      body: 'Precor and True both say no more than a quarter turn at a time, and Sole warns a small adjustment can make a dramatic difference that is not apparent right away. Big turns push the belt into the opposite rail and damage the other edge.',
    },
    {
      title: 'Tightening the belt to stop it drifting',
      body: 'Tension and tracking are different adjustments. Cranking both bolts rarely centres a belt, and Sole warns over-tightening causes belt damage and premature bearing failure. Set tension evenly, then steer with one bolt.',
    },
    {
      title: 'Fitting a new belt without fixing the cause',
      body: 'A replacement belt on an unlevel frame, with a worn roller, or in a slightly wrong width will fray in the same place. Level the machine, check the rollers and match the exact belt size before fitting it.',
    },
  ],
  relatedHeading: 'Related Belt Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'Treadmill Belt Slipping',
      blurb: 'Lubricate first, then tension in quarter turns: the full slipping fix.',
      url: '/treadmill-belt-slipping/',
    },
    {
      kicker: 'Tracking',
      title: 'How to Center a Treadmill Belt',
      blurb: 'Why a belt drifts and how to centre it without chasing it side to side.',
      url: '/how-to-center-treadmill-belt/',
    },
    {
      kicker: 'Replace',
      title: 'How Often Should a Treadmill Belt Be Replaced?',
      blurb: 'The wear signs that mean a belt is finished, and how long belts last.',
      url: '/how-often-should-a-treadmill-belt-be-replaced/',
    },
    {
      kicker: 'Cost',
      title: 'Treadmill Belt Replacement Cost',
      blurb: 'Generic and original belts, and what a technician adds.',
      url: '/treadmill-belt-replacement-cost/',
    },
    {
      kicker: 'How-to',
      title: 'How to Replace a Treadmill Belt',
      blurb: 'Removing the rear roller and rails, fitting and tracking a new belt.',
      url: '/how-to-replace-treadmill-belt/',
    },
    {
      kicker: 'Adjust',
      title: 'How to Adjust a Treadmill Belt',
      blurb: 'Setting tension and tracking without undoing one with the other.',
      url: '/how-to-adjust-treadmill-belt/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A fraying or curling treadmill belt edge is a symptom, not the
            problem.</strong> The belt is touching something, nearly always because it has drifted off
            centre, and it will keep wearing until that stops. Find the contact point with the treadmill
            unplugged, level the frame, balance the tension and re-track the belt in quarter turns at about
            3 mph, using the bolt your manual names.`,
    `Then judge the belt honestly. Light fuzz that has stopped spreading can be trimmed and lived
            with; a tear, a lifting seam or an edge that curls up in use means a new belt, fitted only after
            the cause is fixed. If the belt is slipping as well, our guide to a
            <a href="/treadmill-belt-slipping/" class="text-[#5AA9FF] font-bold no-underline">treadmill belt slipping</a>
            covers tension and lubrication, and our
            <a href="/how-to-replace-treadmill-belt/" class="text-[#5AA9FF] font-bold no-underline">belt replacement guide</a>
            covers fitting a new one.`,
  ],
};
