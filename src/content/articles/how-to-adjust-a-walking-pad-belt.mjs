const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';

export default {
  slug: 'how-to-adjust-a-walking-pad-belt',
  title: 'How to Adjust a Walking Pad Belt: Center It and Tighten It',
  description:
    'Adjust a walking pad belt at the 2 rear roller bolts: a 1/4 turn clockwise on the side it drifts toward to center it, equal turns on both to tighten it.',
  crumbLabel: 'How to Adjust a Walking Pad Belt',
  breadcrumb: { name: 'Maintenance', url: '/maintenance/' },
  kicker: 'How-To',
  updated: 'December 2026',
  updatedLong: 'December 27, 2026',
  published: '2026-12-23',
  modified: '2026-12-27',
  socialProof: '1.1k',
  h1: ['How to Adjust a Walking Pad Belt:', 'Center It and Tighten It'],
  standfirst:
    'Every walking pad manual we read adjusts the belt at the same two places: the bolts at each end of the rear roller. To center a belt that drifts, turn the bolt on the side it has moved toward a quarter turn clockwise. To tighten a belt that slips, turn both bolts clockwise by the same amount. The step size, test speed and tension check differ by brand, and this page sets them out side by side.',
  ctas: [
    { label: 'Brand-by-Brand Table', href: '#brand-by-brand' },
    { label: 'Center a Drifting Belt', href: '#center-steps' },
  ],
  tags: [
    'how to adjust walking pad belt',
    'walking pad belt off center',
    'how to tighten walking pad belt',
    'walking pad belt drifting left',
    'walking pad belt drifting right',
    'walking pad belt adjustment',
    'walking pad belt tension',
  ],
  stickyCta: { text: 'See the Brand Table', link: '#brand-by-brand' },
  lead: `A walking pad has no frame or side rails to work around, which makes belt adjustment simpler than on
          a full-size treadmill, but also less forgiving. The belt is short, the rollers are small and the deck
          sits close to the floor, so a quarter turn of a bolt moves the belt more than you might expect, and an
          over-tightened belt shows up quickly as strain on the motor. This guide is built from the makers' own
          instructions, all read on 23 December 2026: three UREVO user manuals published on urevo.com (SpaceWalk 3S,
          SpaceWalk E1L and CyberPad for Home), the KingSmith WalkingPad manual for the A1 and P1 family and its X21
          manual (both read on ManualsLib), WalkingPad's own repair article, and the WELLFIT TM037 manual linked from
          wellfittreadmill.com. We have not adjusted these pads ourselves. Where the manuals disagree, we say so, and
          the manual that came with your pad is always the final word.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Unplug the pad, then use the hex key that came with it on the two bolts at the back of the deck,
            one at each end of the rear roller. If the belt has drifted to one side, turn the bolt on that side a
            quarter turn clockwise and run the pad empty for 1 to 2 minutes before you judge. If the belt slips, turn
            both bolts clockwise by the same amount (a half turn in UREVO and WalkingPad manuals) and test at a slow
            walk.</strong>
          </p>
          <ul>
            <li><strong>Which bolts:</strong> the left and right rear roller bolts, reached through the end caps at the back of the pad.</li>
            <li><strong>Centering:</strong> one bolt only, on the side the belt has moved toward, 1/4 turn clockwise (WalkingPad's A1 and P1 manual says 1/2 turn).</li>
            <li><strong>Tightening:</strong> both bolts, equal turns, clockwise; stop as soon as the slip stops.</li>
            <li><strong>Test:</strong> run 1 to 2 minutes after each change. UREVO tests a slip fix at under 1.0 mph or 2 to 3 mph depending on the model; <a href="/wellfit-tm037-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>WELLFIT</a> checks drift at 2.0 to 3.6 mph.</li>
            <li><strong>How tight:</strong> WELLFIT says the belt should pull 0.2 to 0.3 inch off the deck; <a href="/urevo-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>UREVO</a> and WalkingPad warn against over-tightening.</li>
          </ul>
          <p>
            A belt that slips is often dry before it is loose, so check the lubrication first. Our guide to
            <a href="/how-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how to lubricate a walking pad</a>
            covers that job, including how to put the tension back afterwards. This page covers the adjustment itself,
            brand by brand.
          </p>`,
    },
    {
      id: 'which-adjustment',
      heading: 'Off-Center, Loose or Both? Pick the Right Adjustment',
      html: `          <p>
            The same two bolts do two different jobs, and mixing them up causes most belt trouble. Turning
            <em>one</em> bolt changes the angle of the rear roller, which steers the belt sideways. That is centering,
            also called tracking or alignment. Turning <em>both</em> bolts by the same amount moves the whole rear
            roller backward or forward, which changes how tight the belt is. That is tensioning. If you turn both bolts
            to fix a drift, you make the belt tighter without steering it. If you turn only one bolt to fix a slip, you
            push the belt off center and the slip stays.
           For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>. If the smell is coming from a walking pad rather than a full treadmill, our guide to a <a href="/walking-pad-burning-smell/" class="text-[#0F62FE] font-medium">walking pad burning smell</a> covers the dry-belt, under-desk and new-pad causes specific to pads.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">What it is</th>
                <th class="${th}">Which bolts</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Belt creeps toward the left or right edge and stays there</td><td class="${td}">Off-center (tracking)</td><td class="${td}">One bolt: the side it moved toward</td></tr>
              <tr><td class="${td}">Belt edge rubs a side cover or makes a swishing sound</td><td class="${td}">Off-center, already touching</td><td class="${td}">Stop the pad; then one bolt as above</td></tr>
              <tr><td class="${td}">Belt pauses or slides when your foot lands, motor keeps running</td><td class="${td}">Slipping (tension or a dry deck)</td><td class="${td}">Both bolts, equal turns, after checking lubrication</td></tr>
              <tr><td class="${td}">Belt centered when empty, drifts only while you walk</td><td class="${td}">Footfall or floor, not the bolts</td><td class="${td}">None yet: level the pad and walk in the middle</td></tr>
              <tr><td class="${td}">Belt hard to lift at all, pad runs hot or shows an over-current code</td><td class="${td}">Too tight</td><td class="${td}">Both bolts, equal turns counterclockwise</td></tr>
            </tbody>
          </table></div>
          <p>
            The last row matters more than it looks. UREVO's SpaceWalk 3S and CyberPad manuals both list an
            over-tightened belt, or a lack of lubricant, as one of the causes of the E04 over-current error. In other
            words, cranking the bolts to cure a slip can trade one fault for another. The WELLFIT TM037 manual makes
            the same point in plainer words: a belt that is too tight reduces the motor's performance and adds friction
            between the roller and the belt.
          </p>
          <p>
            The manuals also agree on where drift comes from before you blame the bolts. WELLFIT lists three causes for
            a belt that moves to one side: the pad is not placed evenly, your feet are not centered while you walk, and
            uneven force from your feet. WalkingPad's repair article names uneven roller tension or an uneven floor.
            So the right order is: check the floor, check how you walk, then adjust. For slipping, the order is check
            lubrication, then tension. Our full diagnosis of slip versus drift versus hesitation is in the
            <a href="/walking-pad-belt-slipping/" class="${a}">walking pad belt slipping</a> guide.
          </p>`,
    },
    {
      id: 'brand-by-brand',
      heading: 'What Each Walking Pad Manual Says, Brand by Brand',
      html: `          <p>
            Here is what each maker's own instructions say, read on 23 December 2026. &ldquo;Not stated&rdquo; means the
            document we read does not give that detail; it does not mean the detail does not matter.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[720px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Pad (source)</th>
                <th class="${th}">Tool</th>
                <th class="${th}">To center</th>
                <th class="${th}">To tighten</th>
                <th class="${th}">Test run</th>
                <th class="${th}">Tension check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">UREVO SpaceWalk 3S and SpaceWalk E1L (user manuals, urevo.com)</td><td class="${td}">Supplied hex tool; size not stated</td><td class="${td}">1/4 turn clockwise on the side the belt shifted to</td><td class="${td}">Both screws 1/2 turn clockwise</td><td class="${td}">Centering: run 1&ndash;2 min. Slip: walk 1&ndash;2 min under 1.0 mph</td><td class="${td}">&ldquo;Until the walk belt is properly tightened&rdquo;; no measurement</td></tr>
              <tr><td class="${td}">UREVO CyberPad for Home (user manual, urevo.com)</td><td class="${td}">Supplied hex tool; size not stated</td><td class="${td}">1/4 turn clockwise on the side the belt shifted to</td><td class="${td}">Both screws 1/2 turn clockwise (its troubleshooting table says 1/4)</td><td class="${td}">Centering: run 1&ndash;2 min. Slip: walk 1&ndash;2 min at 2&ndash;3 mph</td><td class="${td}">&ldquo;Should not be adjusted too tightly, otherwise it will be damaged&rdquo;</td></tr>
              <tr><td class="${td}">WalkingPad A1 / A1 Pro / P1 (WPA1F, WPP1F manual, ManualsLib)</td><td class="${td}">Not stated</td><td class="${td}">Enter CALI mode, then 1/2 turn clockwise on the drifting side</td><td class="${td}">Both screws 1/2 turn clockwise at the same time</td><td class="${td}">CALI runs at 4 km/h (2.5 mph); run 1&ndash;2 min, re-check</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">WalkingPad X21 folding treadmill (TRX21F manual, ManualsLib)</td><td class="${td}">Not stated</td><td class="${td}">1/4 turn clockwise on the drifting side</td><td class="${td}">Both screws 1/2 turn clockwise at the same time</td><td class="${td}">Run 1&ndash;2 min after each adjustment</td><td class="${td}">&ldquo;Do not overtighten&rdquo;; keep the original factory tension</td></tr>
              <tr><td class="${td}">WalkingPad repair article (walkingpad.com, June 2026)</td><td class="${td}">Rear roller adjustment bolts</td><td class="${td}">Small turns clockwise on the drifting side; a quarter turn can make a noticeable difference</td><td class="${td}">Both bolts clockwise, usually a quarter turn at a time, equal on both sides</td><td class="${td}">Low speed, standing beside the pad; 1&ndash;2 min per change</td><td class="${td}">Unplugged, you should usually be able to lift the belt slightly at the deck center</td></tr>
              <tr><td class="${td}">WELLFIT TM037 (user manual, wellfittreadmill.com)</td><td class="${td}">5 mm Allen wrench, in the box</td><td class="${td}">1/4 turn clockwise on the drifting side, then 1/4 turn counterclockwise on the other side</td><td class="${td}">Both bolts one full turn clockwise, check, repeat</td><td class="${td}">Check drift at 2.0&ndash;3.6 mph on level ground</td><td class="${td}">Belt pulls 0.2&ndash;0.3 in. (two fingers' height) off the running board</td></tr>
              <tr><td class="${td}">DeerRun (deerruntreadmill.com FAQ)</td><td class="${td}">Not published online</td><td class="${td}">Not published online</td><td class="${td}">Not published online</td><td class="${td}">&mdash;</td><td class="${td}">Paper manual in the box; email support for a PDF</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">What they all agree on</h3>
          <ul>
            <li><strong>The rear roller bolts are the adjustment point.</strong> No manual we read adjusts the belt from the front.</li>
            <li><strong>Clockwise on the side the belt has moved toward</strong> brings it back. UREVO, WalkingPad and WELLFIT all use that rule.</li>
            <li><strong>Equal turns on both sides</strong> for tension, so the belt stays centered.</li>
            <li><strong>Run and wait between changes.</strong> One to two minutes is the common figure.</li>
            <li><strong>Do not over-tighten.</strong> UREVO, WalkingPad and WELLFIT all warn about it.</li>
          </ul>
          <h3 class="${h3}">Where they differ</h3>
          <p>
            The step size is the biggest difference. UREVO and the WalkingPad X21 use a quarter turn to center and a half
            turn to tighten. The WalkingPad A1 and P1 manual uses a half turn for both. WELLFIT centers in quarter turns
            but tightens in full turns. UREVO's CyberPad for Home also contradicts itself: the maintenance page says a
            half turn on both screws, while the troubleshooting table says a quarter turn. When a manual is unclear, take
            the smaller step. You can always add another quarter turn, but you cannot see how much tension you have
            added until something goes wrong.
          </p>
          <p>
            WELLFIT is also the only maker here that turns the opposite bolt the other way when centering. Tightening one
            side and loosening the other by the same amount steers the belt while keeping the overall tension about the
            same. UREVO and WalkingPad turn only one bolt, which adds a little tension each time you correct a drift. On a
            belt that you have centered several times, that adds up, which is one reason to check tension after any long
            centering session.
          </p>
          <p>
            Model-specific detail for two of these brands is in our
            <a href="/urevo-walking-pad-troubleshooting/" class="${a}">UREVO walking pad troubleshooting</a> guide and our
            <a href="/walkingpad-troubleshooting/" class="${a}">WalkingPad troubleshooting</a> guide, which also cover the
            error codes that a badly tensioned belt can trigger.
          </p>`,
    },
    {
      id: 'before-you-start',
      heading: 'Before You Start: Tool, Floor and Safety',
      html: `          <p>
            Belt adjustment takes ten minutes if you prepare and an hour if you do not. Most of the preparation is about
            making sure you are fixing the belt and not something else.
          </p>
          <h3 class="${h3}">The tool</h3>
          <p>
            Use the hex key that came with the pad. UREVO's manuals say you must use the associated hex tool; WELLFIT
            packs a 5 mm Allen wrench with the TM037. The other makers we checked do not print a size, so if you have <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium" data-autolink>lost
            the key</a>, try metric hex keys in the bolt head until one fits snugly with no play. A key that is slightly too
            small rounds the bolt head, and a rounded bolt on a walking pad usually means a call to support. Avoid power
            drivers: the job is measured in quarter turns, and a driver cannot do that.
          </p>
          <h3 class="${h3}">The floor</h3>
          <p>
            Put the pad where it will live, on a firm, level floor. WELLFIT tells you to check drift on level ground, and
            WalkingPad's article names an uneven floor as a cause of drift. A pad on a thick rug can sink at one corner as
            you walk and drift no matter what you do with the bolts. UREVO's SpaceWalk 3S and E1L manuals also say not to
            place the pad on thick and soft cushioning. If the pad has adjustable feet, level it before you touch the
            bolts.
          </p>
          <h3 class="${h3}">Safety</h3>
          <ul>
            <li><strong>Unplug before turning a bolt.</strong> Every UREVO procedure starts with &ldquo;power off and unplug&rdquo;, and WalkingPad's article says to unplug before checking the belt or rollers.</li>
            <li><strong>Watch from beside the pad, never on it,</strong> when you run it empty to check centering. WalkingPad's article says this directly.</li>
            <li><strong>Keep fingers, hair, cords and loose clothing away from the rear roller.</strong> UREVO's manuals warn not to pinch fingers and to clear debris away first.</li>
            <li><strong>Keep the safety key or remote within reach</strong> while the belt runs, so you can stop it at once.</li>
          </ul>
          <h3 class="${h3}">Mark the bolts</h3>
          <p>
            Put a pencil line or a small piece of tape on each bolt head, lined up with something fixed on the end cap.
            It costs nothing and means you always know how far you have turned each side. UREVO's lubrication steps ask
            you to note the number of turns when you loosen the belt for the same reason: so you can put the tension back
            exactly where it was.
          </p>`,
    },
    {
      id: 'center-steps',
      heading: 'How to Center a Walking Pad Belt, Step by Step',
      html: `          <p>
            This is the method the UREVO, WalkingPad and WELLFIT instructions share, with the step sizes from the table
            above. Use your own manual's numbers where it has them.
          </p>
          <ol>
            <li><strong>Run the pad empty at a slow walking speed</strong> and stand beside it. WELLFIT uses 2.0 to 3.6 mph
            for this check. Watch the gap between each belt edge and the side cover.</li>
            <li><strong>Give a user-caused drift a chance to clear.</strong> WELLFIT says a drift caused by the way you walk
            can be resolved by running the pad with nobody on it for a few minutes. If the belt drifts back to the middle
            by itself, do not adjust anything.</li>
            <li><strong>Stop and unplug</strong> if the belt stays off to one side. UREVO's centering steps start with the pad
            powered off and unplugged.</li>
            <li><strong>Turn the bolt on the side the belt has moved toward, a quarter turn clockwise.</strong> Belt moved
            left: left bolt. Belt moved right: right bolt. On a WELLFIT TM037, follow it with a quarter turn
            counterclockwise on the other bolt. On a WalkingPad A1 or P1, the manual's step is a half turn, done in CALI
            mode (see below).</li>
            <li><strong>Run it again for 1 to 2 minutes.</strong> UREVO says the pad must run for 1 to 2 minutes after each
            adjustment; WalkingPad says the same. A short belt reacts faster than a long one, but not instantly.</li>
            <li><strong>Repeat in the same small steps</strong> until the belt runs with roughly equal gaps on both sides.
            If it overshoots to the other side, you have gone too far: take back half of your last turn.</li>
            <li><strong>Walk on it for a few minutes</strong> at a slow pace to confirm it holds under load, as WalkingPad's
            article suggests.</li>
          </ol>
          <h3 class="${h3}">WalkingPad's CALI mode</h3>
          <p>
            The KingSmith manual for the A1, <a href="/walkingpad-a1-pro-review/" class="text-[#0F62FE] font-medium" data-autolink>A1 Pro</a> and P1 adds a step other brands do not have. Press and hold the Mode
            Switch button and the Acceleration button on the remote together for more than 3 seconds. The front panel
            shows &ldquo;CALI&rdquo; and the belt runs at 4 km/h (2.5 mph). You then turn the screw on the side the belt
            has drifted toward a half turn clockwise, keep the pad running for 1 to 2 minutes, and check whether it needs
            another adjustment. Because the belt is running in CALI mode while you work, keep the key well
            clear of the roller and your other hand on nothing but the pad's frame. If you are not comfortable adjusting a
            running belt, unplug between steps instead and accept that it takes a little longer.
          </p>
          <h3 class="${h3}">Which way is clockwise?</h3>
          <p>
            Clockwise as you look at the bolt head with the key in it. In the UREVO diagrams the hex key goes into the
            rear end caps, and every manual here treats clockwise as tightening that side of the belt. If your pad's bolts
            sit somewhere else, or your manual's diagram shows a different direction, follow the diagram: it is the only
            reliable guide for your model.
          </p>
          <p>
            A belt that only drifts when someone is walking on it is a different problem. If it runs straight with
            nobody on it, look at where you stand. At a desk, most people walk slightly to one side to reach the keyboard,
            and that steady push can steer the belt. Move the pad so the middle of the belt sits under the middle of your
            work area before you start chasing the drift with the bolts.
          </p>`,
    },
    {
      id: 'tighten-steps',
      heading: 'How to Tighten a Walking Pad Belt, Step by Step',
      html: `          <p>
            Tighten only after you have ruled out a dry deck. A belt that hesitates under your foot can be short of
            lubricant rather than loose, and tightening a dry belt only adds load. WELLFIT's lubrication check is simple:
            reach under the middle of the belt. If your hand comes away slightly damp or with a silicone residue, there is
            enough lubricant. If it is dry, lubricate first and test again before touching the tension.
          </p>
          <ol>
            <li><strong>Power off and unplug.</strong> UREVO's slip procedure starts here.</li>
            <li><strong>Mark both bolt heads</strong> so you can count turns exactly.</li>
            <li><strong>Turn both bolts clockwise by the same amount.</strong> UREVO and WalkingPad use a half turn; WalkingPad's
            repair article says a quarter turn at a time. Starting with a quarter turn on each side is the safer choice
            on any brand.</li>
            <li><strong>Test at a slow walk.</strong> The SpaceWalk 3S and E1L manuals say to walk for 1 to 2 minutes under
            1.0 mph; the CyberPad for Home manual says 1 to 2 minutes at 2 to 3 mph. Plant a foot firmly as you would at
            your normal pace.</li>
            <li><strong>Repeat only if it still slips,</strong> another equal step on both sides. Stop as soon as the slip
            stops.</li>
            <li><strong>Check the tension</strong> with your manual's test, or WELLFIT's 0.2 to 0.3 inch lift (next
            section).</li>
            <li><strong>Check centering</strong> afterwards. Even equal turns can nudge the belt sideways if the bolts were
            not equal to begin with.</li>
          </ol>
          <p>
            WELLFIT's TM037 manual uses a full turn on each side per step. That is the largest step of any manual here,
            and on a short belt it is easy to overshoot. If you own a TM037, you can still follow WELLFIT's method, which
            is to turn, check the tension and repeat, but check after each half turn rather than each full one. That is
            our suggestion, not WELLFIT's.
          </p>
          <h3 class="${h3}">How many turns is too many?</h3>
          <p>
            None of the manuals sets a maximum. The practical limit is that a belt which needs turn after turn to stop
            slipping is telling you something else is wrong: the deck is still dry, there is too much lubricant on it,
            the belt has stretched past its adjustment range, or the drive side is slipping. UREVO's lubrication pages
            warn that spraying too much lubricant causes <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium" data-autolink>belt slip</a>, so a slip that began right after you lubricated is
            more likely too much oil than too little tension. Walk the lubricant in for a few minutes before you reach for
            the hex key.
          </p>`,
    },
    {
      id: 'how-tight',
      heading: 'How Tight Should a Walking Pad Belt Be?',
      html: `          <p>
            Just tight enough not to slip under a firm step, and no tighter. Only one manual we read puts a number on it.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Source</th>
                <th class="${th}">How it describes correct tension</th>
                <th class="${th}">What it says about too tight</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">WELLFIT TM037 manual</td><td class="${td}">Belt pulls out 0.2&ndash;0.3 inch (two fingers' height) from the running board</td><td class="${td}">Reduces motor performance and adds roller-to-belt friction</td></tr>
              <tr><td class="${td}">WalkingPad repair article</td><td class="${td}">With the pad unplugged, you can usually lift the belt slightly at the deck center; the exact amount depends on the model</td><td class="${td}">Can stop the belt moving or strain the motor; over-tightening can damage the motor and rollers</td></tr>
              <tr><td class="${td}">WalkingPad X21 manual</td><td class="${td}">Keep the original factory belt tension</td><td class="${td}">&ldquo;Do not overtighten the belt&rdquo;</td></tr>
              <tr><td class="${td}">UREVO CyberPad for Home manual</td><td class="${td}">Tighten until the belt no longer slips</td><td class="${td}">The belt should not be adjusted too tightly, otherwise it will be damaged</td></tr>
              <tr><td class="${td}">UREVO SpaceWalk 3S and CyberPad manuals (error table)</td><td class="${td}">&mdash;</td><td class="${td}">An over-tightened belt is one listed cause of the E04 over-current error</td></tr>
            </tbody>
          </table></div>
          <p>
            To do WELLFIT's check, unplug the pad, take hold of one edge of the belt at the middle of the deck and pull it
            straight up. Do not lift the belt from the end, near the rollers, where it is naturally tighter. If it rises
            about two fingers' height, a quarter of an inch or so, the TM037 is where WELLFIT wants it. If you cannot lift
            it at all, it is too tight. If it lifts well clear of the deck with little effort, it is probably loose.
          </p>
          <p>
            WELLFIT's figure is for the TM037; other pads have different belts and rollers, and their makers do not
            publish a lift figure. Use it as a rough guide on other brands, and give more weight to the walking test: the
            right tension is the lowest one at which a firm foot plant does not make the belt slip.
          </p>
          <h3 class="${h3}">Signs you have gone too far</h3>
          <ul>
            <li>The belt is hard to lift at all at the middle of the deck.</li>
            <li>The motor sounds strained, or the pad feels warmer than usual after a normal session.</li>
            <li>An over-current or overload code appears that you did not see before (E04 on the UREVO models above).</li>
            <li>The belt feels as if it drags, or slows more than it used to under each step.</li>
          </ul>
          <p>
            If you see these after adjusting, turn both bolts back counterclockwise by equal quarter turns until they go.
          </p>`,
    },
    {
      id: 'vs-treadmill',
      heading: 'Walking Pad vs Full-Size Treadmill: What Changes',
      html: `          <p>
            The principle is the same on any treadmill: two rear bolts, one bolt to steer, both bolts to tension. Three
            things are different on a <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pad</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Difference</th>
                <th class="${th}">Walking pad</th>
                <th class="${th}">Full-size treadmill</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Access to the bolts</td><td class="${td}">Through the rear end caps, close to the floor</td><td class="${td}">Usually at the end of the frame rails, with more room</td></tr>
              <tr><td class="${td}">Belt length</td><td class="${td}">Short, so each turn has a quicker, larger effect</td><td class="${td}">Longer, slower to respond</td></tr>
              <tr><td class="${td}">Test speed</td><td class="${td}">Slow: under 1.0 mph to 3.6 mph in the manuals above</td><td class="${td}">Often a few mph higher, per the manual</td></tr>
              <tr><td class="${td}">Watching the belt</td><td class="${td}">Stand beside the pad; no side rails to stand on</td><td class="${td}">Often from behind or the side rails</td></tr>
              <tr><td class="${td}">Typical use</td><td class="${td}">Long, slow desk sessions, often off-center</td><td class="${td}">Shorter, faster sessions, usually centered</td></tr>
            </tbody>
          </table></div>
          <p>
            The short belt is why small steps matter. A quarter turn on a long treadmill belt might take several minutes
            to show; on a walking pad, the same turn shows within a minute or two, and a half turn can overshoot. The desk
            use is why drift caused by footfall is so common: hours at a slow pace, standing a little to one side, push the
            belt steadily in one direction.
          </p>
          <p>
            If you are adjusting a full-size treadmill rather than a walking pad, our guide to
            <a href="/how-to-adjust-treadmill-belt/" class="${a}">how to adjust a treadmill belt</a> covers the lift test in
            inches and centimeters, finding the bolts under the hood and rails, and what over-tightening does on a
            larger motor.
          </p>`,
    },
    {
      id: 'after-lubricating',
      heading: 'Adjusting the Belt After You Lubricate',
      html: `          <p>
            The most common reason to adjust a walking pad belt is that you have just loosened it to lubricate the deck.
            UREVO's manuals describe the whole sequence: turn both idler roller screws counterclockwise until the belt is
            loose enough to lift, note the number of turns, apply 5 to 10 mL of lubricant at the center of the deck, then
            turn both screws clockwise by the same number of turns. UREVO's manuals recommend lubricating about every 125
            miles on the SpaceWalk 3S and E1L, and every 100 miles on the CyberPad for Home.
          </p>
          <p>
            If you counted the turns, the tension should come back to where it was. Then:
          </p>
          <ol>
            <li><strong>Walk the lubricant in</strong> as your manual says before judging anything. UREVO says to run the pad
            for a few minutes to spread it; WELLFIT runs the TM037 at 0.6 mph and steps lightly across the belt from left
            to right.</li>
            <li><strong>Check for slip.</strong> A slight slip straight after lubricating often fades as the silicone spreads.
            Give it a few minutes before adding tension.</li>
            <li><strong>Check centering</strong> with the pad running empty. If the two bolts went back unequally, the belt
            will drift, and one quarter turn on that side usually fixes it.</li>
          </ol>
          <p>
            If you did not count the turns, tighten both bolts equally in quarter turns, testing after each, until the
            belt stops slipping under a firm step, then do the lift check from the section above. The full lubrication
            method, with what to use and how often, is in our parent guide linked at the top of this page.
          </p>`,
    },
    {
      id: 'when-it-wont-hold',
      heading: 'When Adjusting the Belt Will Not Fix It',
      html: `          <p>
            A new pad may need one or two small adjustments in its first weeks as the belt beds in. WELLFIT's manual says
            that even after factory alignment, a belt can drift over time. What is not normal is a belt that needs
            adjusting every few days, or one that will not center however carefully you work.
          </p>
          <ul>
            <li><strong>Drifts back within a day, on a level floor, with you walking in the middle:</strong> the belt, a roller
            or the frame may be at fault. Contact the seller or maker, especially inside the return window.</li>
            <li><strong>Slips even after lubricating and several equal turns:</strong> the belt may have stretched, the belt
            underside may be glazed, or the drive belt under the motor cover may be slipping. Stop adding tension.</li>
            <li><strong>Edge frayed or curled:</strong> the belt has been rubbing the side cover. Re-center it before use, and
            check whether it needs replacing.</li>
            <li><strong>Bolt will not turn, or turns with no effect:</strong> stop. A seized or stripped bolt is a support
            job.</li>
            <li><strong>Burning smell, repeated over-current codes, or the belt does not stop with the key out:</strong> unplug
            and contact support before using it again.</li>
          </ul>
          <p>
            Warranty terms matter here. UREVO's manuals give 1 year on the structural frame and 90 days on other
            components for home use, and exclude damage caused by improper operation, handling or neglect. Adjusting the
            belt as the manual describes is normal maintenance, but a belt edge worn down by weeks of drifting may count as
            wear. Fix drift promptly, and take a photo or short video of any fault you report: UREVO says photos or videos
            help when you order replacement parts.
          </p>
          <p>
            DeerRun does not publish a belt adjustment procedure on its website; its FAQ says the paper manual is in the
            box and that you can email support@deerruntreadmill.com for an electronic copy. Our
            <a href="/deerrun-walking-pad-troubleshooting/" class="${a}">DeerRun walking pad troubleshooting</a> guide works
            through belt slip, drift and the other common faults on those pads.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do you adjust a walking pad belt?',
      a: `Unplug the pad and use the supplied hex key on the two bolts at the back of the deck. To center a belt that has drifted, turn the bolt on the side it moved toward a quarter turn clockwise and run the pad empty for 1 to 2 minutes. To tighten a slipping belt, turn both bolts clockwise by the same amount and test at a slow walk.`,
    },
    {
      q: 'Why is my walking pad belt off center?',
      a: `The usual causes are a pad that is not level, walking to one side of the belt (common at a desk), or uneven tension between the two rear bolts. WELLFIT says drift caused by the way you walk often clears if you run the pad empty for a few minutes. If it does not, adjust the bolt on the side the belt has moved toward.`,
    },
    {
      q: 'Which way do I turn the bolt if my walking pad belt drifts left?',
      a: `Turn the left rear bolt clockwise. UREVO and the WalkingPad X21 manual use a quarter turn; the WalkingPad A1 and P1 manual uses a half turn. WELLFIT adds a quarter turn counterclockwise on the right bolt. For a belt drifting right, do the same on the right side.`,
    },
    {
      q: 'How do you tighten a walking pad belt?',
      a: `Check the deck is lubricated first, then unplug and turn both rear bolts clockwise by the same amount. UREVO and WalkingPad manuals use a half turn per step; starting with a quarter turn on each side is safer. Walk for 1 to 2 minutes at a slow speed and repeat only if the belt still slips.`,
    },
    {
      q: 'How tight should a walking pad belt be?',
      a: `Just tight enough not to slip under a firm step. The WELLFIT TM037 manual says the belt should pull 0.2 to 0.3 inch, about two fingers' height, off the deck. WalkingPad says you should usually be able to lift it slightly at the center. If you cannot lift it at all, it is too tight.`,
    },
    {
      q: 'What size Allen key does a walking pad use?',
      a: `Use the key that came with the pad. WELLFIT supplies a 5 mm Allen wrench with the TM037; the UREVO and WalkingPad documents we read do not state a size. If you have lost the key, find a metric hex key that fits the bolt head snugly with no play, so you do not round it.`,
    },
    {
      q: 'Can you over-tighten a walking pad belt?',
      a: `Yes, and every maker here warns against it. WELLFIT says a belt that is too tight reduces motor performance and adds friction, WalkingPad says it can damage the motor and rollers, and UREVO lists an over-tightened belt as one cause of its E04 over-current error. Loosen both bolts by equal quarter turns if you go too far.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Adjusting a Walking Pad Belt',
  mistakesIntro: 'The adjustment is simple. These four mistakes are what turn it into a support call.',
  mistakes: [
    {
      title: 'Turning both bolts to fix a drift',
      body: 'Equal turns on both bolts change tension, not direction. The belt gets tighter and stays off center. Turn only the bolt on the side the belt has moved toward.',
    },
    {
      title: 'Tightening a belt that is really dry or over-oiled',
      body: 'A slip can come from too little lubricant or, just after lubricating, too much. Check the underside of the belt and walk fresh lubricant in before adding tension, or you end up with a tight belt that still slips.',
    },
    {
      title: 'Judging the result straight away',
      body: 'The manuals say to run the pad 1 to 2 minutes after each change. Adding another turn before the belt has settled is how it ends up swinging from one side to the other.',
    },
    {
      title: 'Adjusting on a soft rug or uneven floor',
      body: 'If the pad is not level, the belt drifts whatever you do with the bolts. Move it to a firm, level floor and level it before you adjust anything.',
    },
  ],
  relatedHeading: 'Related Walking Pad Maintenance Guides',
  related: [
    {
      kicker: 'Maintenance',
      title: 'How to Lubricate a Walking Pad',
      blurb: 'Loosen, lubricate, re-tension and re-center: the full job, with timing and what to use.',
      url: '/how-to-lubricate-a-walking-pad/',
    },
    {
      kicker: 'Fix',
      title: 'Walking Pad Belt Slipping or Off-Center',
      blurb: 'Tell slip from drift from hesitation, then fix them in the right order.',
      url: '/walking-pad-belt-slipping/',
    },
    {
      kicker: 'Fix',
      title: 'WELLFIT Walking Pad Troubleshooting',
      blurb: 'TM037 belt, error codes, remote and app fixes from WELLFIT’s manuals.',
      url: '/wellfit-walking-pad-troubleshooting/',
    },
    {
      kicker: 'Belt',
      title: 'How to Center a Treadmill Belt',
      blurb: 'The quarter-turn tracking method in full, with how to read a drift.',
      url: '/how-to-center-treadmill-belt/',
    },
    {
      kicker: 'Cost',
      title: 'Walking Pad Belt Replacement Cost',
      blurb: 'What a new belt costs when adjustment will no longer hold.',
      url: '/walking-pad-belt-replacement-cost/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Adjust a walking pad belt at the two rear roller bolts, unplugged, with the key that
            came in the box.</strong> One bolt, a quarter turn clockwise on the side the belt has moved toward, centers it.
            Both bolts, equal turns clockwise, tighten it. Run the pad for 1 to 2 minutes after every change before you
            judge.`,
    `Check the floor and the lubrication before you touch a bolt, take the smaller step when a manual is unclear, and
            stop at the lowest tension that does not slip; WELLFIT's 0.2 to 0.3 inch lift is a useful guide. A belt that
            will not stay centered or keeps slipping after careful adjustment is a support or warranty question, not a
            reason to keep turning.`,
  ],
};
