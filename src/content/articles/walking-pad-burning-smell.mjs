const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'walking-pad-burning-smell',
  title: 'Walking Pad Burning Smell? Causes, Fixes and When to Stop',
  description:
    'A walking pad burning smell is usually a dry belt: lubricate 5-10 ml under it first. Hot plastic, smoke or a smell that keeps coming back means unplug and stop.',
  crumbLabel: 'Walking Pad Burning Smell',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 27, 2026',
  published: '2026-12-27',
  modified: '2026-12-27',
  socialProof: '1.1k',
  h1: ['Walking Pad', 'Burning Smell?'],
  standfirst:
    'A burning-rubber smell from a walking pad is most often a dry belt rubbing a dry deck, and UREVO’s own FAQ says to lubricate first. A hot-plastic or electrical smell, any smoke, or a smell that survives lubrication and cleaning is different: unplug the pad and contact the seller or brand.',
  ctas: [
    { label: 'Name the Smell', href: '#name-the-smell' },
    { label: 'Fix It Step by Step', href: '#fix-steps' },
  ],
  tags: [
    'walking pad burning smell',
    'walking pad smells like burning rubber',
    'new walking pad smell',
    'walking pad motor smell',
    'under desk treadmill burning smell',
    'walking pad troubleshooting',
  ],
  stickyCta: { text: 'Name the Smell', link: '#name-the-smell' },
  lead: `A walking pad is a treadmill with most of the margins taken out. The belt is short and thin, the
          deck sits a couple of inches off the floor, the motor lives under a low plastic cover at the front
          rather than a roomy hood, and the whole thing often runs for hours under a desk next to a computer.
          That is why a burning smell is more common on a pad than on a full treadmill, and why it needs a
          slightly different checklist. This guide sorts the smells by what they mean, then walks through the
          fixes makers actually publish, quoting UREVO, WalkingPad, VitalWalk, Sunny Health &amp; Fitness and
          WELLFIT documents we read on 27 Dec 2026. Where they disagree, we say so.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Stop the pad, switch it off and unplug it. If the smell was burning rubber and there was no smoke,
            the usual cause is friction from a dry belt and deck: once it has cooled, lubricate under the belt as your
            manual says, check the belt is centred and not over-tight, and clear dust and debris from around the motor
            cover. If the smell was hot plastic, sharp or electrical, if you saw smoke, or if the smell comes back after
            lubrication and cleaning, do not run the pad again; contact the seller or brand.</strong>
          </p>
          <ul>
            <li><strong>Burning rubber, no smoke:</strong> friction. Lubricate first (UREVO’s FAQ puts this first), then
            check tension and tracking.</li>
            <li><strong>Hot plastic, acrid, fishy or ozone:</strong> electrical. Unplug and stop for good until inspected.</li>
            <li><strong>Smoke, sparks, a hot plug or a tripped breaker:</strong> stop. UREVO says not to restart after any
            of these.</li>
            <li><strong>Faint chemical smell on a brand-new pad:</strong> usually off-gassing that should fade within the
            first few sessions; a strong or growing smell is a return-window matter.</li>
            <li><strong>Smell after long desk sessions:</strong> respect your manual’s rest rule (Sunny says 10 minutes off
            every hour, <a href="/wellfit-tm037-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>WELLFIT</a> every 2 hours, WalkingPad half an hour after 1 hour on walking models).</li>
          </ul>
          <p>
            This page covers what is specific to walking pads. For the full explanation of what each smell means on any
            machine, see our main guide to a <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a>.
          </p>`,
    },
    {
      id: 'name-the-smell',
      heading: 'Name the Smell: What Each One Usually Means on a Walking Pad',
      html: `          <p>
            People describe several different smells as &ldquo;burning&rdquo;. On a walking pad they come from a
            small number of places: the belt and deck, the short drive belt and motor under the front cover, the
            controller board under the same cover, the cord and plug, and whatever is underneath the pad. Naming the
            smell narrows it down before you pick up a hex key.
           For the intervals each maker prints, and what that means if you walk every day, see our guide on <a href="/how-often-to-lubricate-a-walking-pad/" class="text-[#0F62FE] font-medium">how often to lubricate a walking pad</a>.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">What you smell</th><th class="${th}">Most likely source</th><th class="${th}">What to do</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Hot or burning rubber along the deck, worse late in a session</td><td class="${td}">Belt dragging on a dry deck</td><td class="${td}">Cool, then lubricate per the manual; check tension</td></tr>
              <tr><td class="${td}">Rubber smell strongest at one side</td><td class="${td}">Belt off-centre, rubbing a side cover or rail</td><td class="${td}">Re-centre with quarter turns; inspect the edge</td></tr>
              <tr><td class="${td}">Rubber smell strongest at the front motor cover</td><td class="${td}">Small drive belt slipping, or something caught at the motor</td><td class="${td}">Check the motor head, drive belt and fan for debris (UREVO’s order)</td></tr>
              <tr><td class="${td}">Scorched dust, like a heater after summer</td><td class="${td}">Dust, lint or pet hair on a warm motor</td><td class="${td}">Unplug and clean, only as far as the manual allows</td></tr>
              <tr><td class="${td}">Singed fabric or hair</td><td class="${td}">Rug edge, cable, sock or pet hair touching a moving part</td><td class="${td}">Unplug and look under and behind the pad</td></tr>
              <tr><td class="${td}">Hot plastic, acrid, fishy or sharp ozone</td><td class="${td}">Motor, controller, connector or cord overheating</td><td class="${td}">Unplug; do not restart; contact the seller or brand</td></tr>
              <tr><td class="${td}">Faint plastic or chemical smell on a new pad</td><td class="${td}">New parts and factory lubricant</td><td class="${td}">Ventilate; it should fade over the first sessions</td></tr>
            </tbody>
          </table></div>
          <p>
            Two questions sharpen the picture. First, <strong>where is it strongest?</strong> The motor, drive belt
            and board are all under the cover at the front of the pad, so a smell concentrated there points under the
            cover, while a smell along the length points at the belt and deck. Second, <strong>does it happen with
            nobody on the belt?</strong> Run the pad empty at a slow speed for a minute, standing beside it. A
            friction smell usually fades or disappears without your weight pressing the belt into the deck; a smell
            that is just as strong with the belt empty, or present when the pad is switched on but not moving, is far
            more likely to be electrical, and that is a stop.
          </p>`,
    },
    {
      id: 'why-walking-pads',
      heading: 'Why Walking Pads Smell More Than Full Treadmills',
      html: `          <p>
            Nothing about a walking pad makes it dangerous by design, but several features make friction and heat
            easier to build up and easier to notice.
          </p>
          <ul>
            <li><strong>A thin belt on a flat deck.</strong> Your whole weight presses the belt onto the deck on every
            step, and there is no cushioning layer or long belt to spread the wear. When the silicone film thins out,
            friction rises quickly, and the belt’s underside and the deck heat up together.</li>
            <li><strong>A small motor doing steady work.</strong> Walking pads use compact motors sized for walking
            speeds. A dry deck makes that motor pull harder for the same speed; UREVO’s October 2026 article on <a href="/treadmill-overheating/" class="text-[#0F62FE] font-medium" data-autolink>motor
            overheating</a> puts it simply: a motor usually overheats &ldquo;because the drive system is working harder
            than it should.&rdquo;</li>
            <li><strong>A low cover instead of a roomy hood.</strong> The motor, drive belt and board share a shallow
            compartment at the front, a couple of inches above the floor. Dust, carpet fibre and pet hair from floor
            level are close to the air paths, and UREVO’s maintenance guide notes that dust, dirt or pet hair &ldquo;can
            get sucked into the motor.&rdquo;</li>
            <li><strong>Long, continuous desk sessions.</strong> A pad under a standing desk can run for hours at a
            time, far longer than a typical treadmill workout. Several makers set a rest rule for exactly this reason
            (see the table further down).</li>
            <li><strong>A crowded power strip.</strong> Under-desk pads are often plugged in next to a computer and
            monitors. VitalWalk’s Apollo 11 Elite manual says an unstable supply may overload the circuit and tells
            owners not to plug high-power devices such as a computer into an outlet on the same circuit.</li>
            <li><strong>Hours add up faster.</strong> A pad used an hour or two every working day reaches a
            lubrication interval quicker than a treadmill used three times a week, so a deck that was fine a few
            months ago can be dry now.</li>
          </ul>
          <p>
            One point in the pad’s favour: many smaller pads do not have the brushed motors that produce ozone from
            worn brushes on older treadmills. WalkingPad’s FAQ says many of its products use brushless motors. That
            does not rule out an electrical smell from the board, wiring or cord, so the stop rule still applies.
          </p>`,
    },
    {
      id: 'stop-rules',
      heading: 'When a Walking Pad Smell Means Stop for Good',
      html: `          <p>
            Every burning smell earns a stop, a switch-off and a cool-down. A smaller group of signs means do not run
            the pad again at all until the seller, brand or a technician has looked at it. The makers we read agree on
            this more than on anything else.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Source (read 27 Dec 2026)</th><th class="${th}">What it says to do about a burning smell</th></tr></thead>
            <tbody>
              <tr><td class="${td}">UREVO FAQ (US and EU sites)</td><td class="${td}">A burning smell &ldquo;could indicate the need for maintenance&rdquo;: lubricate the belt, then check the motor head, small belt and fan for foreign objects; if all looks normal and the smell persists, the motor may need replacing, so contact UREVO</td></tr>
              <tr><td class="${td}">UREVO blog, &ldquo;Why Is My Treadmill Motor Overheating?&rdquo; (Colin Mercer, 30 Oct 2026)</td><td class="${td}">Shut off for a burning smell or smoke; do not restart after smoke, sparking, a burning electrical smell, damaged wiring or a breaker trip; contact the maker or a qualified technician</td></tr>
              <tr><td class="${td}">VitalWalk Apollo 11 Elite (TM06BK) manual</td><td class="${td}">If the treadmill overheats, emits smoke or a burning smell during use, stop using it immediately and contact customer service for replacement</td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness TreadPad 100 (SF-T724064) manual</td><td class="${td}">For its E05 current-overload error: inspect moving parts, listen to the motor, check for a burning smell, and replace the motor if necessary</td></tr>
              <tr><td class="${td}">WELLFIT TM037 manual</td><td class="${td}">If malfunctioning, stop using, unplug, and get professional inspection</td></tr>
            </tbody>
          </table></div>
          <p>Put together, treat any of these as a reason not to restart:</p>
          <ul>
            <li>A hot-plastic, acrid, fishy or sharp ozone smell.</li>
            <li>Any smoke, however faint, from the motor cover, the console or the cord.</li>
            <li>Sparks, scorch marks, or a plug, cord or outlet that is hot or discoloured.</li>
            <li>A tripped breaker or GFCI that came with the smell.</li>
            <li>A smell when the pad is switched on but the belt is not moving.</li>
            <li>A smell that returns after you have lubricated, re-centred and cleaned.</li>
            <li>A smell that grows stronger week by week instead of fading.</li>
          </ul>
          <p>
            Note the difference between makers here. UREVO’s FAQ treats a burning smell as a maintenance item first,
            while VitalWalk’s manual says to stop and contact customer service straight away. The safe reading is that
            lubrication is worth trying only for a plain rubber smell with no smoke and no electrical note, and that on
            a pad inside its warranty, the manual’s instruction comes before anything on this page. If your pad stopped
            with a rest or overheat message rather than a smell, our guide to a
            <a href="/walking-pad-overheating/" class="${a}">walking pad overheating</a> covers run-time limits and
            safe cool-downs.
          </p>`,
    },
    {
      id: 'dry-belt',
      heading: 'Burning Rubber: A Dry Belt and Deck',
      html: `          <p>
            The commonest burning-rubber smell on a walking pad is the belt dragging on a deck that has lost its
            silicone film. UREVO’s FAQ puts lubrication first for a burning odour, and it gives the same first step for
            noise and for a shaking belt. The other manuals we read explain why: Sunny’s TreadPad 100 manual says the
            friction between running board and belt &ldquo;affects the life span and function of the treadmill,&rdquo;
            and WELLFIT’s TM037 manual uses almost the same words.
          </p>
          <p>Signs that dryness is behind the smell:</p>
          <ul>
            <li>The smell builds during a session and is worse with a heavier user or a brisker pace.</li>
            <li>The <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium" data-autolink>belt hesitates</a> or seems to catch as each foot lands.</li>
            <li>The pad is noisier than it used to be, often a rub or squeak in time with your steps.</li>
            <li>The pad has stopped early with an overload error. VitalWalk’s manual lists a belt that is
            &ldquo;overtightened or lack lubricants&rdquo; among the causes of its E03 and E05 errors.</li>
            <li>The underside of the belt feels dry. WELLFIT’s check is to reach under the centre of the belt: if your
            hand feels slightly damp or picks up silicone residue, no lubrication is needed; if it feels dry with no
            residue, it is.</li>
          </ul>
          <p>
            Running on through a dry-deck smell is the expensive choice. Extra friction means extra current through a
            small motor and controller, and that is the condition several makers link to overload errors and
            overheating. UREVO’s maintenance guide says lubrication &ldquo;prevents overheating.&rdquo; The smell is the
            early, cheap warning.
          </p>
          <p>
            The full procedure, with no rail to lift, is in our guide to
            <a href="/how-to-lubricate-a-walking-pad/" class="${a}">how to lubricate a walking pad</a>. The next section
            sets out what the manuals themselves specify, because the amounts and intervals vary more than most owners
            expect.
          </p>`,
    },
    {
      id: 'lube-specs',
      heading: 'What the Manuals Say About Lubricant, Amount and Interval',
      html: `          <p>
            The right amount and interval are whatever your own manual says. These are the figures in the documents we
            read on 27 Dec 2026, to show the range and to flag where even one maker’s papers disagree.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Document</th><th class="${th}">Amount</th><th class="${th}">Interval</th><th class="${th}">Other notes</th></tr></thead>
            <tbody>
              <tr><td class="${td}">VitalWalk Apollo 11 Elite (TM06BK) manual</td><td class="${td}">10 ml per session</td><td class="${td}">Every 3 months or 100 miles</td><td class="${td}">Pre-lubricated at the factory; 4 to 6 inch strips on both sides; keep it off the motor shaft; run 3 minutes to spread</td></tr>
              <tr><td class="${td}">Sunny TreadPad 100 (SF-T724064) manual</td><td class="${td}">Not stated</td><td class="${td}">Every 6 months under 3 hrs/week; every 3 months at 3 to 5 hrs; every 2 months over 5 hrs</td><td class="${td}">Lubricate before first use; do not loosen the belt while lubricating; console reminder every 188 miles</td></tr>
              <tr><td class="${td}">WELLFIT TM037 manual</td><td class="${td}">4 to 5 ml (safety list) or 5 to 10 ml (lubricant steps)</td><td class="${td}">Every 3 to 4 months (safety list) or the same 6/3/2-month table as Sunny</td><td class="${td}">Methyl silicone oil; lubricate before first use; &ldquo;excessive lubrication is not recommended&rdquo;</td></tr>
              <tr><td class="${td}">UREVO FAQ</td><td class="${td}">Not stated</td><td class="${td}">Not stated</td><td class="${td}">Lubricant under the belt on both sides, then idle 5 to 10 minutes to spread it</td></tr>
              <tr><td class="${td}">UREVO maintenance blog (22 Dec 2024)</td><td class="${td}">Follow the maker’s instructions</td><td class="${td}">Once a week</td><td class="${td}">Silicone-based lubricant made for treadmills or walking pads</td></tr>
            </tbody>
          </table></div>
          <p>
            Three things stand out. First, the WELLFIT manual contradicts itself on both amount and interval, so if you
            own that model, use the lower amount and check the belt with the hand test before adding more. Second,
            UREVO’s weekly suggestion in its 2024 blog is far more frequent than any manual above, including UREVO’s
            own model manuals as summarised on our <a href="/urevo-walking-pad-troubleshooting/" class="text-[#0F62FE] font-medium" data-autolink>UREVO walking pad troubleshooting</a> page (about
            every 100 miles); follow the manual for your model rather than the blog. Third, two manuals say to
            lubricate <em>before first use</em>, while VitalWalk says its deck ships already lubricated. A new pad
            that smells of rubber in its first week may simply not have had the first application its manual asks for.
          </p>
          <p>
            Lubricant choice matters as well: silicone made for treadmills, not <a href="/can-you-use-wd40-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>WD-40</a>, household oil or grease. Too much
            is its own problem; VitalWalk warns that lubricant reaching the motor shaft can make the belt slip, which
            brings its own friction and heat. If you need a bottle, buy one labelled 100% silicone and made for treadmills.
          </p>`,
    },
    {
      id: 'tension-tracking',
      heading: 'Belt Too Tight, Off-Centre or Slipping',
      html: `          <p>
            Lubrication fixes the deck side of the friction. Tension and tracking fix the rest. A walking pad has no
            heavy frame to hold its shape, so these drift more than on a full treadmill.
          </p>
          <p>
            <strong>Over-tightened belt.</strong> A belt cranked too tight presses harder on the rollers and the deck
            and makes the motor work harder. VitalWalk’s manual says a belt that is too tight &ldquo;can cause damage to
            the belt itself and its rollers,&rdquo; and that strange noises indicate it is too tight and must be
            loosened. Sunny’s manual gives a target: the belt is right when it can be pulled 50 to 75 mm (about 2 to 3
            inches) up from the running board, and it warns that too tight a belt hurts motor performance and adds
            friction. If someone tightened the belt to cure a slip that was really a dry deck, it may now be both too
            tight and dry, which is a reliable recipe for a rubber smell. UREVO’s overheating article makes the same
            point: &ldquo;Do not tighten the belt every time it slips.&rdquo;
          </p>
          <p>
            <strong>Off-centre belt.</strong> If the smell is strongest along one side, unplug the pad and look at that
            belt edge and the side cover next to it. Fraying, a curled or glazed edge, a polished strip on the plastic or
            a little black dust on the floor on that side all point to the belt rubbing. Both VitalWalk and Sunny
            describe the same fix: turn the rear bolt on the side the belt has drifted towards a quarter turn
            clockwise, then run the pad empty and check again. Level the pad first, because a pad on an uneven floor or a
            soft rug twists and steers its belt.
          </p>
          <p>
            <strong>Slipping drive belt.</strong> Under the front cover, a short belt connects the motor to the front
            roller. If it slips, it heats and smells of rubber at the front of the pad. UREVO’s FAQ for a belt that is
            not working says first to check whether &ldquo;the <a href="/treadmill-drive-belt/" class="text-[#0F62FE] font-medium" data-autolink>motor belt</a> has slipped or fallen off.&rdquo; Whether you
            may open the cover depends on the manual; VitalWalk’s says not to disassemble the machine without the
            maker’s guidance.
          </p>
          <p>
            Our <a href="/walking-pad-belt-slipping/" class="${a}">walking pad belt slipping</a> guide covers the
            quarter-turn method, the order (lubricate before you tighten) and the signs of a worn belt in detail.
          </p>`,
    },
    {
      id: 'debris-carpet',
      heading: 'Dust, Pet Hair, Carpet and Things Caught Underneath',
      html: `          <p>
            Floor-level machines collect floor-level debris. UREVO’s motor-overheating article says dust, carpet fibres,
            pet hair and lint &ldquo;can collect beneath the treadmill or around its vents,&rdquo; and its FAQ’s second
            step for a burning smell is to check the motor head, small belt and fan &ldquo;for any foreign objects that
            may have been sucked in.&rdquo;
          </p>
          <ul>
            <li><strong>Scorched dust.</strong> A faint, brief smell like a heater switched on after summer, most often
            after a pad has sat unused. It is a cleaning job, not a repair. Do not run the pad to &ldquo;burn it
            off&rdquo;.</li>
            <li><strong>Carpet and rugs.</strong> Pile is pulled towards the belt and the motor area, and a soft rug can
            close the gap under a low pad. VitalWalk’s manual says not to use its pad on carpet more than 0.5 inches
            thick, and Sunny’s says to place a mat under the treadmill to protect the floor or carpet.</li>
            <li><strong>Things touching the belt.</strong> A rug edge, a phone or laptop cable trailing from the desk, a
            sock, or a pet toy pulled against the rear roller produces a singed-fabric smell quickly. With the pad
            unplugged, look underneath and behind it.</li>
            <li><strong>Clearance.</strong> VitalWalk’s manual asks for 3 to 6 feet of free space around the pad, and
            UREVO’s general safety page says to keep both sides and the rear clear as your manual specifies. Boxes and
            bins pushed against a pad under a desk also block airflow.</li>
          </ul>
          <p>
            How far you can clean depends on the maker. UREVO’s 2024 maintenance guide suggests removing the motor cover
            monthly and cleaning with compressed air, while its 2026 overheating article says not to put tools or a
            vacuum nozzle into the motor compartment unless the maker allows it. Read those together as: follow your
            model’s manual, and if it does not say the cover is owner-removable, clean around the outside vents and
            under the pad only. Our guide to <a href="/how-to-clean-a-walking-pad/" class="${a}">how to clean a walking
            pad</a> sets out a safe routine.
          </p>`,
    },
    {
      id: 'desk-sessions',
      heading: 'Under-Desk Use: Long Sessions, Rest Rules and Power Strips',
      html: `          <p>
            A pad that smells only at the end of a long work session, and never on a short walk, is often telling you
            it has been run harder or longer than its maker intended. Several makers publish a rest rule.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Source (read 27 Dec 2026)</th><th class="${th}">Rest rule</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Sunny TreadPad 100 (SF-T724064) manual</td><td class="${td}">Power off for 10 minutes every 1 hour of use; fully off when not in use</td></tr>
              <tr><td class="${td}">WELLFIT TM037 manual</td><td class="${td}">Power off for 10 minutes every 2 hours; turn off after use and allow good airflow to cool</td></tr>
              <tr><td class="${td}">WalkingPad FAQ (&ldquo;rest&rdquo; on the display)</td><td class="${td}">No more than 1 hour at a time on walking machines, 2 hours on running machines, then about half an hour to cool</td></tr>
              <tr><td class="${td}">UREVO overheating article</td><td class="${td}">Follow the cooling time or reset instructions in the owner’s manual</td></tr>
            </tbody>
          </table></div>
          <p>
            These differ by a factor of two, so the number in your own manual is the one that counts. If a smell
            appears only near the end of long sessions, break the day into shorter walks with the pad switched off in
            between, and check lubrication, because a dry deck makes every hour harder on the motor.
          </p>
          <p>
            Power is the other under-desk habit worth fixing. VitalWalk’s manual says not to plug high-power devices such
            as a computer into an outlet on the same circuit, and UREVO’s overheating article says not to use an
            extension cord or power strip unless the maker specifically approves it. A pad sharing a strip with a PC,
            monitors and a heater is more likely to run warm, and a warm strip or plug is itself a stop sign. Plug the
            pad into its own wall outlet where the manual says so.
          </p>`,
    },
    {
      id: 'new-pad',
      heading: 'New Walking Pad Smell: Normal or Not?',
      html: `          <p>
            Owners often search for &ldquo;new walking pad smell&rdquo; in the first week, and it usually is normal.
            Plastic covers, a new belt and factory lubricant give off a faint chemical, plastic or rubber smell for the
            first few sessions. None of the maker documents we read gives a number of hours for it, so the useful test
            is direction: a normal new-machine smell is mild, steady and weaker each time you use the pad.
          </p>
          <p>Things that are not normal on a new pad:</p>
          <ul>
            <li>A strong, sharp, acrid or fishy smell, or one that gets stronger instead of fading.</li>
            <li>Any smoke, or a smell with an error code or a tripped breaker.</li>
            <li>A rubber smell from the first session, with the belt rubbing a side cover. Pads are shipped and stored on
            their sides, and a belt that was never checked for centring can rub from day one.</li>
            <li>A rubber smell on a pad whose manual asks for lubrication before first use (Sunny and WELLFIT both do)
            when that step was skipped.</li>
          </ul>
          <p>
            For anything in that list, stop using the pad, do not open the motor cover, and contact the seller while
            you are still inside the return window. VitalWalk’s manual goes further and says a pad that overheats,
            smokes or smells of burning should be stopped and reported to customer service for replacement. Keep the
            box until you are sure the smell has gone.
          </p>
          <p>
            One brand-specific note from our existing coverage: the CPSC has warned owners to stop using four Sperax
            walking pad and treadmill models because of overheating and fire reports. If you own a Sperax, check the
            model number on its label against our <a href="/sperax-walking-pad-recall/" class="${a}">Sperax walking pad
            recall</a> page before doing anything else.
          </p>`,
    },
    {
      id: 'fix-steps',
      heading: 'Fix a Walking Pad Burning Smell, Step by Step',
      html: `          <p>
            Use this order only for a plain rubber, dust or fabric smell with no smoke and no electrical note. Keep the
            pad unplugged for every step that touches the belt, bolts or cover.
          </p>
          <ol>
            <li><strong>Stop, switch off and unplug.</strong> Step off first, then use the power switch, then pull the
            plug at the wall.</li>
            <li><strong>Let it cool.</strong> Give it at least the rest period your manual gives; WalkingPad’s FAQ
            suggests about half an hour.</li>
            <li><strong>Look and sniff.</strong> Check under and behind the pad for anything caught, look for black dust
            on the floor beside one edge, and note whether the smell lingers at the front or along the deck.</li>
            <li><strong>Check the cord and plug.</strong> Any heat, discolouration or damage means stop; UREVO’s safety page
            says not to use equipment with a damaged cord, plug or outlet.</li>
            <li><strong>Lubricate if the deck is dry.</strong> Use the hand test under the centre of the belt, then apply
            the amount your manual gives, on the deck under the belt, keeping it away from the motor shaft and rollers.</li>
            <li><strong>Spread it.</strong> Run the pad as the manual says: UREVO idles it 5 to 10 minutes, VitalWalk runs
            it 3 minutes, WELLFIT walks it in at 0.6 mph.</li>
            <li><strong>Check tension and centring.</strong> Belt lift about 50 to 75 mm at the middle on Sunny’s guide;
            quarter turns on the rear bolts to centre.</li>
            <li><strong>Clear the motor area as far as the manual allows.</strong> Outside vents and underneath at
            least; under the cover only if your manual permits it, looking at the motor head, small belt and fan for
            debris, as UREVO’s FAQ lists.</li>
            <li><strong>Fix the setup.</strong> Hard floor or a firm mat, clearance on all sides, its own wall outlet,
            and the manual’s rest rule for long desk sessions.</li>
            <li><strong>Test empty, then lightly.</strong> Run it empty at a slow speed for a few minutes with you beside
            it, sniffing at the front and along the deck, then walk slowly for a few minutes.</li>
          </ol>
          <p>
            If the smell is gone, carry on and keep to the manual’s lubrication schedule. If it comes back, stop. That
            is the point at which UREVO’s FAQ says the motor may need replacing and to contact support, and every other
            maker we read says the same thing in different words.
          </p>`,
    },
    {
      id: 'warranty',
      heading: 'Warranty, Support and What to Tell Them',
      html: `          <p>
            A burning smell that survives lubrication, cleaning and a tension check is a support matter, and on a pad
            inside its warranty it is worth raising early rather than troubleshooting further. Opening the motor cover
            when the manual does not allow it can complicate a claim, so stop at the outside checks.
          </p>
          <p>Before you contact the seller or brand, note:</p>
          <ul>
            <li>The model and serial number from the label, the purchase date and where you bought it.</li>
            <li>What the smell was like (rubber, plastic, dust, electrical), where it was strongest, and whether it
            happened with the belt empty.</li>
            <li>How long into a session it starts, your usual speed, and your weight against the rated capacity.</li>
            <li>When you last lubricated, with what and how much.</li>
            <li>Any error code, any smoke, any tripped breaker, and whether the pad shares a power strip.</li>
            <li>A short video of the pad running empty, if it is safe to run at all.</li>
          </ul>
          <p>
            Out of warranty, the decision is the usual one for small machines: a drive belt or a running belt is
            normally worth replacing, while a motor or controller on a budget pad can cost a large share of a new one.
            Treat that as a judgment for a quote, not a rule; parts prices vary widely by brand.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my walking pad smell like burning?',
      a: `Most often because the belt is dragging on a dry deck and heating up. UREVO’s FAQ says to lubricate the belt first, then check the motor head, small drive belt and fan for anything sucked in, and to contact support if the smell persists. A hot-plastic or electrical smell, or any smoke, means unplug and stop.`,
    },
    {
      q: 'Why does my walking pad smell like burning rubber?',
      a: `Burning rubber is friction: the belt on a dry deck, a belt off-centre and rubbing a side cover, an over-tightened belt, or the small drive belt slipping under the front cover. Let the pad cool unplugged, lubricate per the manual, then check tension and centring. If the smell returns, stop using it and contact the seller or brand.`,
    },
    {
      q: 'Is a new walking pad smell normal?',
      a: `A faint plastic, rubber or chemical smell that weakens over the first few sessions is normal for new parts and factory lubricant. A strong, sharp or growing smell, any smoke, or a rubber smell from a belt rubbing the side is not. Check whether your manual asks for lubrication before first use; Sunny and WELLFIT manuals both do.`,
    },
    {
      q: 'Is it safe to keep using a walking pad that smells like burning?',
      a: `Not until you know what the smell is. Stop, switch off and unplug every time. UREVO says not to restart after smoke, sparking, a burning electrical smell, damaged wiring or a breaker trip, and VitalWalk’s manual says to stop immediately and contact customer service if the pad overheats, smokes or smells of burning.`,
    },
    {
      q: 'Can lubricating a walking pad stop a burning smell?',
      a: `Often, if the cause is a dry deck. Apply the amount your manual gives under the belt and spread it as instructed; the manuals we read range from 4 to 10 ml. Too much can make the belt slip, and lubricant on the motor shaft causes slipping too. If the smell survives lubrication, it is not a dry deck.`,
    },
    {
      q: 'Can using a walking pad under a desk for hours cause a burning smell?',
      a: `It can contribute. Long sessions keep the motor working, and makers set rest rules: Sunny says 10 minutes off every hour, WELLFIT every 2 hours, and WalkingPad no more than 1 hour on walking models before about half an hour of cooling. A shared power strip with a computer adds load; VitalWalk warns against it.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a Walking Pad Burning Smell',
  mistakesIntro:
    'The first two are safety risks. The last two turn a bottle of silicone into a new motor.',
  mistakes: [
    {
      title: 'Walking on to finish the call or the workout',
      body: 'Under a desk it is tempting to ignore a smell until the meeting ends. You cannot tell a dry deck from an overheating board while you walk, and the electrical causes get worse with every minute. Step off, switch off and unplug the moment you notice it.',
    },
    {
      title: 'Restarting it to see if the smell comes back',
      body: 'Cooling does not make an electrical fault safe. UREVO says not to restart after smoke, sparking or a burning electrical smell. Only a plain rubber smell with no smoke earns a careful empty test, and only after you have lubricated and checked tension.',
    },
    {
      title: 'Tightening the belt to stop a slip',
      body: 'A slipping, smelly belt is usually dry, not loose. Tightening it adds roller and motor load on top of the friction. Lubricate first; UREVO’s own article says not to tighten the belt every time it slips, and VitalWalk warns an over-tight belt damages belt and rollers.',
    },
    {
      title: 'Using the wrong product, or far too much of it',
      body: 'WD-40, household oil or an aerosol near a hot motor make friction and fire risk worse; WELLFIT’s manual says not to use the pad where aerosols are used. Even silicone is easy to overdo. Use the amount your manual gives and keep it off the motor shaft.',
    },
  ],
  relatedHeading: 'Related Walking Pad Fixes',
  related: [
    {
      kicker: 'Parent guide',
      title: 'Treadmill Burning Smell',
      blurb: 'What every smell means on any treadmill, and the rule for when to stop.',
      url: '/treadmill-burning-smell/',
    },
    {
      kicker: 'Maintenance',
      title: 'How to Lubricate a Walking Pad',
      blurb: 'Steps with no rail to lift, what to use, and how to restore tension.',
      url: '/how-to-lubricate-a-walking-pad/',
    },
    {
      kicker: 'Belt',
      title: 'Walking Pad Belt Slipping or Off-Center',
      blurb: 'Lubricate before you tighten, then quarter turns to tension and track.',
      url: '/walking-pad-belt-slipping/',
    },
    {
      kicker: 'Heat',
      title: 'Walking Pad Overheating',
      blurb: 'Run-time limits, rest messages and how to cool and restart safely.',
      url: '/walking-pad-overheating/',
    },
    {
      kicker: 'Noise',
      title: 'Walking Pad Making Noise',
      blurb: 'Squeaks, rubs, thumps and grinding, sorted by sound and cause.',
      url: '/walking-pad-making-noise/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Every walking pad burning smell earns a stop, a switch-off and an unplug.</strong>
            Hot plastic, acrid or electrical smells, smoke, sparks, a hot plug or a smell with a tripped breaker mean do
            not restart it; contact the seller or brand.`,
    `A plain burning-rubber smell is usually a dry belt and deck, sometimes with a belt that is too tight or rubbing
            one side. Lubricate as your manual says, check tension and centring, clear the debris, and respect the rest
            rule for long desk sessions. If the smell comes back after that, it is no longer a maintenance job; our
            <a href="/treadmill-burning-smell/" class="text-[#5AA9FF] font-bold no-underline">treadmill burning smell</a>
            guide explains what is likely failing.`,
  ],
};
