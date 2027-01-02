const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'proform-680-lt-treadmill-troubleshooting',
  title: 'ProForm 680 LT Troubleshooting: 8 Fixes From the Owner\u2019s Manual',
  description:
    'Most ProForm 680 LT faults are 1 of 5: outlet, key, reset/off breaker (wait 5 minutes), belt tension or incline calibration. Exact manual steps here.',
  crumbLabel: 'ProForm 680 LT Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-18',
  modified: '2026-12-30',
  socialProof: '1.0k',
  h1: ['ProForm 680 LT Troubleshooting:', 'Power, Display, Belt and Incline Fixes From the Manual'],
  standfirst:
    'The ProForm 680 LT is a folding, button-console treadmill from the iFit card era, model number PFTL96008.0 on its user&rsquo;s manual. That manual lists a short set of faults: no power, power cutting out, a console that stays lit or misbehaves, a wrong speed reading, an incline that does not change correctly, and a belt that slows, slips or drifts. Every fix below comes from that manual, with its exact turn amounts, gaps, wait times and part key numbers, plus the console settings that make a working 680 LT look broken.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Belt Slipping or Off-Centre', href: '#belt' },
  ],
  tags: [
    'proform 680 lt troubleshooting',
    'proform 680 lt treadmill troubleshooting',
    'proform 680 lt manual',
    'proform 680 lt belt slipping',
    'proform 680 lt incline not working',
    'pftl96008 troubleshooting',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `The 680 LT comes from the generation of ProForm treadmills made by ICON Health &amp; Fitness before
          touchscreens and Wi-Fi: a button console with numbered Quick Speed and Quick Incline keys, sixteen
          preset workouts, a slot for iFit workout cards, a handgrip pulse sensor, a three-setting fan and a
          deck that folds up and locks with a latch knob. We read its 32-page user&rsquo;s manual (model
          PFTL96008.0) on ManualsLib on 18 December 2026 and have written only what it says. Where the manual
          is silent, for example on error codes, top speed, maximum incline or part prices, we say so rather
          than fill the gap from memory.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'ProForm 680 LT Not Working? The Short Answer',
      html: `          <p>
            <strong>Plug the 680 LT into a single-outlet surge suppressor on a grounded, non-GFCI outlet, push
            the key into the console, and check the reset/off circuit breaker on the frame next to the power
            cord: if it sticks out, wait five minutes and press it back in.</strong> That is the manual&rsquo;s
            whole answer to &ldquo;the power does not turn on&rdquo;, and it fixes more dead 680 LTs than any
            part. For anything else, match your symptom in the table below. This page goes deep on one model;
            for every ProForm, old and new, start with our main guide to
            <a href="/proform-treadmill-troubleshooting/" class="${a}">proform treadmill troubleshooting</a>.
          </p>
          <ul>
            <li><strong>Dead:</strong> GFCI outlet, no surge suppressor, key not in, breaker tripped.</li>
            <li><strong>Cuts out mid-workout:</strong> breaker, then unplug for five minutes, then reseat the key.</li>
            <li><strong>Display lit with the key out:</strong> demo mode. Hold Stop for a few seconds, or switch it off in information mode.</li>
            <li><strong>Speed reading wrong:</strong> the reed switch should sit about 1/8 inch from the magnet on the drive pulley.</li>
            <li><strong>Incline wrong:</strong> press an Incline button, pull the key while it moves, reinsert it after a few seconds.</li>
            <li><strong>Belt slows, slips or drifts:</strong> quarter turns on both idler roller bolts for tension, half turns on the left bolt for centring.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom on a 680 LT</th>
                <th class="${th}">Most likely cause</th>
                <th class="${th}">Fix from the manual</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Nothing lights up</td><td class="${td}">GFCI outlet, key, tripped breaker</td><td class="${td}">Suppressor into a grounded non-GFCI outlet; key in; breaker in after 5 minutes</td></tr>
              <tr><td class="${td}">Switches off during a workout</td><td class="${td}">Breaker trip or power glitch</td><td class="${td}">Reset breaker; unplug 5 minutes; reseat key; then call service</td></tr>
              <tr><td class="${td}">Displays stay lit after the key is removed</td><td class="${td}">Demo (store display) mode</td><td class="${td}">Hold Stop a few seconds; or information mode, press Speed decrease until the &ldquo;d&rdquo; goes</td></tr>
              <tr><td class="${td}">Console displays not working properly</td><td class="${td}">Speed sensor (reed switch) out of position</td><td class="${td}">Drop the belly pan screws, remove the motor hood, set the reed switch gap to about 1/8 inch</td></tr>
              <tr><td class="${td}">Distance in kilometres</td><td class="${td}">Units set to &ldquo;M&rdquo;</td><td class="${td}">Hold Stop while inserting the key; press Speed increase</td></tr>
              <tr><td class="${td}">Incline stuck or wrong</td><td class="${td}">Lost calibration</td><td class="${td}">Key-pull recalibration: rises to maximum, returns to minimum</td></tr>
              <tr><td class="${td}">Belt slows when you step on</td><td class="${td}">No suppressor, or belt over-tight</td><td class="${td}">Both idler bolts counterclockwise 1/4 turn</td></tr>
              <tr><td class="${td}">Belt slips</td><td class="${td}">Belt too loose</td><td class="${td}">Both idler bolts clockwise 1/4 turn, to a 2 to 3 inch edge lift</td></tr>
              <tr><td class="${td}">Belt drifts left or right</td><td class="${td}">Idler roller out of square</td><td class="${td}">Left idler bolt 1/2 turn (clockwise if it drifts left)</td></tr>
            </tbody>
          </table></div>
          <p>
            If you own a different button-console ProForm from the same era, our guide to
            <a href="/old-proform-treadmill-problems/" class="${a}">old ProForm treadmill problems</a> compares
            several of those manuals side by side, and the
            <a href="/proform-xp-550-treadmill-troubleshooting/" class="${a}">ProForm XP 550 troubleshooting</a>
            page covers a close cousin. Stop using the treadmill and get help if it smells hot, the breaker trips
            the moment the belt starts, or the belt does not slow to a stop when you pull the key.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'Which 680 LT Do You Have? Model Numbers and What the Manual Says',
      html: `          <p>
            &ldquo;680 LT&rdquo; is the name on the console. The manual, the part list and any parts seller work
            from the model number printed on the serial number decal, and the manual&rsquo;s cover has a space
            to write the serial number down. The manual we read is for <strong>model PFTL96008.0</strong>.
            Replacement walking belts on Amazon are listed for the 680 LT under PFTL960080, PFTL960081,
            PFTL960082 and PFTL960083, which tells you several production revisions exist. Check that the
            number on your decal matches the manual before trusting a drawing or a part key number.
           If your XP 542 is stuck on incline or rushes to maximum when you switch it on, our <a href="/proform-xp-542-treadmill-troubleshooting/">ProForm XP 542 troubleshooting</a> guide walks through the manual's key-pull recalibration step by step.
           Seeing a letter or code on the console? Our guide to <a href="/proform-treadmill-error-codes/" class="text-[#0F62FE] font-medium">ProForm treadmill error codes</a> shows that ProForm manuals print no numbered codes, and what d, E, CAL and DON actually mean. Own the Sears-era 735 CS? Our <a href="/proform-735-cs-treadmill/" class="text-[#0F62FE] font-medium">ProForm 735CS troubleshooting</a> guide gives that manual's 3 to 4 inch belt lift, two-bolt tracking turns and key-pull incline recalibration. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What the 680 LT manual states</th>
                <th class="${th}">Figure</th>
                <th class="${th}">Why it matters when troubleshooting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Maximum user weight</td><td class="${td}">300 lb (136 kg)</td><td class="${td}">Heavier use loads the motor and belt and can trip the breaker</td></tr>
              <tr><td class="${td}">Power</td><td class="${td}">Nominal 120 V, grounded circuit rated 15 A or more, not GFCI</td><td class="${td}">Wrong outlet is the commonest &ldquo;dead treadmill&rdquo; cause</td></tr>
              <tr><td class="${td}">Surge suppressor</td><td class="${td}">Single outlet, UL 1449 TVSS, 400 V or less, 450 J minimum, 120 V AC 15 A, monitoring light</td><td class="${td}">Without one the manual warns the belt can slow, speed up or stop unexpectedly</td></tr>
              <tr><td class="${td}">Clearance</td><td class="${td}">About 8 ft (2.4 m) behind, 2 ft (0.6 m) each side</td><td class="${td}">Blocked air openings and cramped placement add heat</td></tr>
              <tr><td class="${td}">Speed buttons</td><td class="${td}">0.1 mph per press, 0.5 mph steps when held; starts at 1 mph</td><td class="${td}">Lets you check whether a speed complaint is the console or the drive</td></tr>
              <tr><td class="${td}">Incline buttons</td><td class="${td}">0.5% per press, plus numbered Quick Incline keys</td><td class="${td}">The treadmill can take a moment to reach a setting; that is normal</td></tr>
              <tr><td class="${td}">Programs</td><td class="${td}">16 presets (4 weight loss, 4 aerobic, 4 endurance, 4 performance) plus iFit cards</td><td class="${td}">Programs change speed and incline on their own each minute</td></tr>
              <tr><td class="${td}">Lift to fold or move</td><td class="${td}">You must be able to lift 45 lb (20 kg)</td><td class="${td}">Folding a raised deck is a damage risk the manual names</td></tr>
              <tr><td class="${td}">Warranty printed in the manual</td><td class="${td}">Frame lifetime; drive motor 25 years; parts and labour 1 year; original purchaser only</td><td class="${td}">Any surviving cover is for the original owner and needs ICON preauthorisation</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: ProForm 680 LT user&rsquo;s manual, model PFTL96008.0, ManualsLib, read 18 December 2026.
            The pages we read do not give a top speed, a maximum incline percentage or a motor horsepower, so we
            do not quote any. Each preset and iFit workout flashes its own maximum speed and incline when you
            select it, which is the closest the manual comes.
          </p>
          <h3 class="${h3}">How the manual is laid out</h3>
          <p>
            The manual runs to 32 pages: precautions from page 3, &ldquo;Before You Begin&rdquo; on page 5 (with a
            labelled drawing of the idler roller adjustment bolts, the reset/off circuit breaker, the key and
            clip, and the platform cushions), assembly from page 6, operation from page 13, folding on pages 20
            and 21, troubleshooting on pages 22 to 24, the part list from page 26, the exploded drawing from page
            28, and ordering parts and the warranty on page 32. If you are searching for it yourself, use the
            model number rather than &ldquo;680 LT&rdquo;, because ProForm reused similar names over the years.
          </p>`,
    },
    {
      id: 'wont-turn-on',
      heading: 'ProForm 680 LT Will Not Turn On',
      html: `          <p>
            The manual gives three checks for &ldquo;the power does not turn on&rdquo;. Work through them in
            order; the first is both the most common cause and free to fix.
          </p>
          <ol>
            <li><strong>The outlet and surge suppressor.</strong> The power cord goes into a single-outlet surge
            suppressor that meets the page 13 specification, and the suppressor goes into a properly grounded
            outlet. The manual says the treadmill is not compatible with GFCI-equipped outlets, tells you not to
            use an extension cord, and asks for a circuit rated for 15 amps or more that no other appliance
            shares. Garages, basements and bathrooms are often GFCI-protected, which is why a 680 LT that ran
            fine in one room can be dead in another. Our guide to a
            <a href="/treadmill-gfci-outlet/" class="${a}">treadmill on a GFCI outlet</a> explains the clash.</li>
            <li><strong>The key.</strong> Insert the key into the console after the power cord is plugged in.
            The key is the safety feature: with it out, the 680 LT will not run. If yours is lost, see our page
            on a <a href="/lost-treadmill-safety-key/" class="${a}">lost treadmill safety key</a>.</li>
            <li><strong>The reset/off circuit breaker.</strong> It sits on the frame near the power cord. If the
            switch sticks out, it has tripped. The manual says to wait five minutes, then press it back in.</li>
          </ol>
          <h3 class="${h3}">The reset/off breaker has an off position too</h3>
          <p>
            The 680 LT&rsquo;s breaker doubles as its <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>. The manual&rsquo;s shutdown routine ends with
            switching the reset/off circuit breaker to &ldquo;off&rdquo; and unplugging the cord, because leaving
            it energised can wear the electrical parts early. So a treadmill that &ldquo;suddenly&rdquo; will not
            start is often one whose breaker was simply left in the off position by the last person to use it.
            Before you start, check it is set to <em>reset</em>.
          </p>
          <h3 class="${h3}">Bring a cold treadmill up to room temperature</h3>
          <p>
            The first line of the manual&rsquo;s &ldquo;How to Turn On the Power&rdquo; section says that if the
            treadmill has been exposed to cold temperatures, you should let it warm to room temperature before
            switching on, to avoid damaging the console displays or other electrical parts. That matters for a
            680 LT stored folded in an unheated room over winter. The manual separately says to keep the
            treadmill indoors and out of garages and covered patios.
          </p>
          <h3 class="${h3}">The surge suppressor the manual asks for</h3>
          <p>
            The 680 LT manual is unusually specific: a single-outlet suppressor listed under UL 1449 as a
            transient voltage surge suppressor, a suppressed voltage rating of 400 volts or less, at least 450
            joules, a 120-volt AC 15-amp rating and a monitoring light that shows whether it is still working.
            It gives ProForm part number 146148 for one. A multi-outlet power strip is not the same thing. Our
            <a href="/treadmill-surge-protector/" class="${a}">treadmill surge protector</a> guide covers what to
            look for. If all three checks pass and the console still stays dark, our wider guide to a
            <a href="/proform-treadmill-wont-turn-on/" class="${a}">ProForm treadmill that won&rsquo;t turn on</a>
            covers the next steps.
          </p>`,
    },
    {
      id: 'shuts-off',
      heading: '680 LT Turns Off During a Workout',
      html: `          <p>
            For &ldquo;the power turns off during use&rdquo;, the manual lists four steps. They are cheap, so do
            all of them before assuming a failed part:
          </p>
          <ol>
            <li>Check the reset/off circuit breaker. If it has tripped, wait five minutes and press it back in.</li>
            <li>Make sure the power cord is plugged in. If it is, unplug it, wait five minutes, and plug it back in.</li>
            <li>Remove the key from the console and reinsert it.</li>
            <li>If the treadmill still will not run, the manual sends you to the customer service number on its
            front cover.</li>
          </ol>
          <p>
            Two things on this list deserve a closer look. First, the key: the clip on the key attaches to your
            waistband, and the manual has you take a few careful steps backward to test that the key pulls out
            when you drift too far back. If the clip sits loose, a normal stride can tug the key partly out and
            stop the belt, which looks exactly like a power cut. Reposition the clip rather than fixing a
            fault that is not there.
          </p>
          <p>
            Second, a breaker that trips is protecting something. The manual&rsquo;s own advice on a belt that
            slows when walked on is to make sure it is not over-tightened (see the belt section below), and an
            over-tight or worn belt dragging on the platform makes the motor work harder. A breaker that trips
            repeatedly, especially at higher speeds or with a heavier user, points at that load. Our guide to a
            <a href="/treadmill-trips-breaker/" class="${a}">treadmill that trips the breaker</a> goes through the
            likely causes, and the
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="${a}">ProForm treadmill that stops after a few minutes</a>
            page covers the timing pattern.
          </p>
          <h3 class="${h3}">Shutting it down the way the manual intends</h3>
          <p>
            The manual&rsquo;s finish routine is: step onto the foot rails, press Stop, set the incline to the
            lowest setting, remove the key and store it, switch the reset/off breaker to off, and unplug the cord.
            Doing this every time also gives you a known starting state next time something goes wrong: if the
            breaker was off, you know why it would not start.
          </p>`,
    },
    {
      id: 'display',
      heading: '680 LT Display Problems: Demo Mode, Units and Wrong Speed',
      html: `          <p>
            Three of the 680 LT&rsquo;s &ldquo;display faults&rdquo; are settings, not failures. The manual puts
            them all in the <strong>information mode</strong>, which you open by holding down Stop, inserting the
            key, and then releasing Stop. Remove the key to leave it.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">In information mode</th>
                <th class="${th}">Where it shows</th>
                <th class="${th}">Button that changes it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Hours of use</td><td class="${td}">Upper left of the lower display</td><td class="${td}">Read only</td></tr>
              <tr><td class="${td}">Odometer (miles or km the belt has moved)</td><td class="${td}">Lower right</td><td class="${td}">Read only</td></tr>
              <tr><td class="${td}">Units: &ldquo;E&rdquo; miles, &ldquo;M&rdquo; kilometres</td><td class="${td}">Upper right corner</td><td class="${td}">Speed increase</td></tr>
              <tr><td class="${td}">Volume level</td><td class="${td}">Lower left corner</td><td class="${td}">Incline increase</td></tr>
              <tr><td class="${td}">Demo mode on (&ldquo;d&rdquo; showing)</td><td class="${td}">Upper display</td><td class="${td}">Speed decrease</td></tr>
              <tr><td class="${td}">iFit trainer audio: &ldquo;P&rdquo; for detailed instructions</td><td class="${td}">Upper display</td><td class="${td}">Incline decrease</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">Displays stay lit after the key is removed</h3>
          <p>
            This is demo mode, meant for store displays. With it on, the console works normally while the cord is
            plugged in, the breaker is in reset and the key is in; with the key out, the displays stay lit but the
            buttons do nothing. The manual&rsquo;s fix is to hold Stop for a few seconds. If the displays still
            stay lit, open information mode and press Speed decrease until the &ldquo;d&rdquo; disappears. A
            second-hand 680 LT that came from a shop floor is a likely candidate.
          </p>
          <h3 class="${h3}">Distance or speed in the wrong units</h3>
          <p>
            If distance looks too high or speed reads in km/h, the units are set to &ldquo;M&rdquo;. Open
            information mode and press Speed increase until &ldquo;E&rdquo; shows. The hours and odometer readings
            on the same screen are also a quick way to judge how hard a used 680 LT has worked before you buy
            parts for it.
          </p>
          <h3 class="${h3}">Console displays do not work properly or speed reads wrong</h3>
          <p>
            For a console that does not function properly, the manual sends you to the speed sensor. Its steps,
            in order:
          </p>
          <ol>
            <li>Remove the key and unplug the power cord.</li>
            <li>With a helper, carefully tip the uprights (key numbers 77 and 79) down. If there are up to three
            #8 x 2&Prime; screws (24) in the bottom of the belly pan (70), remove them; this needs a Phillips
            screwdriver at least 5 inches (13 cm) long. Raise the uprights again.</li>
            <li>Remove the three #8 x 3/4&Prime; screws and carefully pivot the motor hood (63) off.</li>
            <li>Turn the drive pulley (47) until the magnet (48) on its left side lines up with the reed switch (68).</li>
            <li>Make sure the gap between the magnet and the reed switch is about 1/8 inch (3 mm). If it is not,
            loosen the screw holding the reed switch, move the switch, and retighten.</li>
            <li>Refit the hood, plug in, and run the treadmill for a few minutes to check the speed reading.</li>
          </ol>
          <p>
            The reed switch counts each pass of the magnet, and the console turns that count into speed and
            distance. A switch knocked out of position by vacuuming, a loose screw or a past repair gives a zero,
            jumpy or wrong reading. Our page on the
            <a href="/treadmill-speed-sensor/" class="${a}">treadmill speed sensor</a> explains how it works, and
            <a href="/proform-treadmill-display-not-working/" class="${a}">ProForm treadmill display not working</a>
            covers newer consoles.
          </p>
          <h3 class="${h3}">Resetting the displays between workouts</h3>
          <p>
            The manual&rsquo;s way to clear the time, distance and calorie readings is simple: press Stop, remove
            the key, then reinsert it. You do not need to unplug the treadmill to start a fresh workout.
          </p>`,
    },
    {
      id: 'belt',
      heading: '680 LT Belt Slows, Slips or Runs Off-Centre',
      html: `          <p>
            The 680 LT adjusts its walking belt at the rear idler roller (key 61), using two idler roller bolts
            (key 19) and the hex key supplied with the treadmill. The manual gives three separate problems, and
            the fixes go in different directions, so identify which you have first. For every adjustment: remove
            the key and unplug the power cord before you put a tool on a bolt.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Belt problem</th>
                <th class="${th}">Which bolt</th>
                <th class="${th}">Direction and amount</th>
                <th class="${th}">Stop when</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Slows when you walk on it</td><td class="${td}">Both idler bolts</td><td class="${td}">Counterclockwise 1/4 turn (only if over-tight)</td><td class="${td}">Each edge lifts 2 to 3 in (5 to 7 cm)</td></tr>
              <tr><td class="${td}">Slips under your feet</td><td class="${td}">Both idler bolts</td><td class="${td}">Clockwise 1/4 turn</td><td class="${td}">Each edge lifts 2 to 3 in (5 to 7 cm)</td></tr>
              <tr><td class="${td}">Drifted to the left</td><td class="${td}">Left idler bolt</td><td class="${td}">Clockwise 1/2 turn</td><td class="${td}">Belt runs centred</td></tr>
              <tr><td class="${td}">Drifted to the right</td><td class="${td}">Left idler bolt</td><td class="${td}">Counterclockwise 1/2 turn</td><td class="${td}">Belt runs centred</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">Belt slows when you step on it</h3>
          <p>
            The manual&rsquo;s first check is electrical, not mechanical: use only a single-outlet surge suppressor
            that meets the page 13 specification. Then, if the belt is over-tightened, unplug the cord and turn
            both idler roller bolts counterclockwise a quarter turn. The belt is correctly tensioned when you can
            lift each edge 2 to 3 inches (5 to 7 cm) off the walking platform. Keep it centred as you go, and
            repeat until it is right. If it still slows, the manual sends you to customer service.
          </p>
          <h3 class="${h3}">Belt slips</h3>
          <ol>
            <li>Remove the key and unplug the power cord.</li>
            <li>Turn both idler roller bolts clockwise a quarter turn each, by the same amount.</li>
            <li>Check the tension: you should be able to lift each edge 2 to 3 inches off the platform.</li>
            <li>Keep the belt centred while you adjust.</li>
            <li>Plug in, insert the key, and carefully walk on the treadmill for a few minutes.</li>
            <li>Repeat until the belt is properly tightened.</li>
          </ol>
          <h3 class="${h3}">Belt is off-centre</h3>
          <ol>
            <li>Remove the key and unplug the power cord.</li>
            <li>If the belt has moved to the left, turn the left idler roller bolt clockwise half a turn; if it has
            moved to the right, turn it counterclockwise half a turn. Be careful not to over-tighten the belt.</li>
            <li>Plug in, insert the key, and run the treadmill for a few minutes.</li>
            <li>Repeat until the belt is centred.</li>
          </ol>
          <p>
            The manual also tells you to check the belt&rsquo;s alignment the first time you use the treadmill,
            so a belt that drifts on a newly moved or newly bought 680 LT is normal set-up, not a fault. Our
            general guide on <a href="/how-to-center-treadmill-belt/" class="${a}">how to center a treadmill belt</a>
            has more on reading the drift, and <a href="/treadmill-belt-slipping/" class="${a}">treadmill belt slipping</a>
            covers the other causes, such as a slipping motor belt.
          </p>
          <h3 class="${h3}">Do not lubricate the 680 LT belt</h3>
          <p>
            The manual says the walking belt is pre-lubricated and that you should not apply silicone spray or
            other substances to the belt or walking platform, because they deteriorate the belt and cause
            excessive wear. That conflicts with general treadmill advice, and with some aftermarket belts that
            ship with a sachet of lube, so follow the manual for this model. If an old belt still slips at the
            correct 2 to 3 inch lift, it is more likely worn out than dry; see
            <a href="/how-to-replace-treadmill-belt/" class="${a}">how to replace a treadmill belt</a>.
          </p>`,
    },
    {
      id: 'incline',
      heading: '680 LT Incline Not Working, Stuck or Wrong',
      html: `          <p>
            The manual&rsquo;s problem is worded &ldquo;the incline of the treadmill does not change
            correctly&rdquo;, and it has a single fix, a recalibration you trigger with the key:
          </p>
          <ol>
            <li>With the key in the console, press one of the Incline buttons.</li>
            <li>While the incline is changing, remove the key.</li>
            <li>After a few seconds, reinsert the key.</li>
            <li>The treadmill automatically rises to the maximum incline and then returns to the minimum, which
            recalibrates the incline system.</li>
          </ol>
          <p>
            Keep everyone, including pets, off and away from the deck while it travels the full range. If the
            incline will not move at all during the recalibration, stops partway, or makes a grinding noise,
            stop: the manual has no further step for that, and it points to the incline drive itself, the lift
            motor (key 81). Our <a href="/proform-incline-not-working/" class="${a}">ProForm incline not working</a>
            guide covers what to check next, and <a href="/treadmill-calibration/" class="${a}">treadmill calibration</a>
            explains why calibration drifts.
          </p>
          <h3 class="${h3}">Normal incline behaviour that looks like a fault</h3>
          <ul>
            <li><strong>Slow response:</strong> each Incline button press moves 0.5%, and the manual says the
            treadmill may take a moment to reach a Quick Incline setting.</li>
            <li><strong>Incline changes on its own:</strong> in a preset or iFit card workout, every one-minute
            segment has its own speed and incline. You can override a setting, but the treadmill returns to the
            program at the next segment. A tone sounds at the end of each segment.</li>
            <li><strong>Incline flashes at the start:</strong> selecting a workout flashes its maximum speed and
            maximum incline for a few seconds. That is information, not an error.</li>
          </ul>
          <h3 class="${h3}">Always fold at the lowest incline</h3>
          <p>
            Both the finish routine and the folding instructions say to lower the incline to its lowest setting
            before folding, because folding with the incline raised can damage the treadmill. Many &ldquo;incline
            stopped working&rdquo; stories on <a href="/folding-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>folding treadmills</a> start with a fold at a raised setting.
          </p>`,
    },
    {
      id: 'console-extras',
      heading: 'Pulse Sensor, Fan, iFit Card and Speaker Problems',
      html: `          <p>
            The 680 LT&rsquo;s extras are simple, and the manual&rsquo;s operating pages answer most complaints
            about them.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Feature</th>
                <th class="${th}">Complaint</th>
                <th class="${th}">What the manual says</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Handgrip pulse sensor</td><td class="${td}">No reading, or it jumps</td><td class="${td}">Peel the clear plastic off the metal contacts, use clean hands, stand on the foot rails, hold both contacts still for at least 15 seconds</td></tr>
              <tr><td class="${td}">Fan</td><td class="${td}">Will not go to auto</td><td class="${td}">Auto can only be selected while the belt is moving</td></tr>
              <tr><td class="${td}">Fan</td><td class="${td}">Turns itself off</td><td class="${td}">With the belt stopped, the fan switches off after a few minutes</td></tr>
              <tr><td class="${td}">iFit card</td><td class="${td}">Card not recognised</td><td class="${td}">Insert metal contacts face down; the iFit logo lights when it is seated</td></tr>
              <tr><td class="${td}">iFit card</td><td class="${td}">Trainer says too little or too much</td><td class="${td}">Information mode, Incline decrease toggles the &ldquo;P&rdquo; detailed-instruction setting</td></tr>
              <tr><td class="${td}">Speakers</td><td class="${td}">No sound from a music player</td><td class="${td}">Audio wire fully into the jack by the iFit slot and the player; adjust volume on the player</td></tr>
              <tr><td class="${td}">Speakers</td><td class="${td}">CD player skips</td><td class="${td}">Put the player on the floor or a flat surface, not on the console</td></tr>
            </tbody>
          </table></div>
          <p>
            The manual also tells you to take iFit cards out of the slot when you are not using them. And it is
            clear that the pulse sensor is not a medical device: movement and other factors affect its accuracy,
            so treat it as an exercise aid for general trends. If you need an accurate heart rate for a health
            reason, talk to your doctor about what to use.
          </p>
          <p>
            Note that the 680 LT&rsquo;s iFit support is the old card system, not the app. The
            <a href="/ifit-treadmill-troubleshooting/" class="${a}">iFit treadmill troubleshooting</a> guide is for
            the touchscreen, Wi-Fi models and will not apply here.
          </p>`,
    },
    {
      id: 'folding',
      heading: '680 LT Will Not Fold, Latch or Lower',
      html: `          <p>
            The 680 LT locks in its storage position with a latch knob (key 51). The manual says you must be able
            to safely lift 45 lb (20 kg) to raise, lower or move it.
          </p>
          <h3 class="${h3}">Folding up</h3>
          <ol>
            <li>Lower the incline to its lowest position, remove the key and unplug the cord.</li>
            <li>Hold the metal frame firmly where the manual&rsquo;s drawing shows, never the plastic foot rails.
            Bend your legs, keep your back straight, and raise the frame about halfway to vertical.</li>
            <li>Keep raising it until the latch knob locks into the storage position, and check that it is fully
            locked.</li>
          </ol>
          <h3 class="${h3}">Lowering for use</h3>
          <ol>
            <li>Hold the upper end with your right hand, pull the latch knob to the left and keep holding it. You
            may need to push the frame forward slightly to release the latch.</li>
            <li>Pivot the frame down, then let go of the knob.</li>
            <li>Hold the metal frame with both hands and lower it to the floor, bending your legs. Do not grip only
            the foot rails or drop the frame.</li>
          </ol>
          <p>
            A latch that will not release is usually under load: the &ldquo;push the frame forward&rdquo; step
            takes the weight off it. To move the folded treadmill, hold a handrail, put a foot against a wheel,
            tilt it back until it rolls, and avoid uneven floors. The manual also says not to leave it folded in
            temperatures above 85&deg;F (30&deg;C), to keep it out of direct sunlight and to put a mat under it.
          </p>`,
    },
    {
      id: 'parts',
      heading: '680 LT Parts: Key Numbers, Belt Prices and How to Order',
      html: `          <p>
            The manual&rsquo;s part list identifies each part by a <strong>key number</strong>, which matches the
            exploded drawing. ICON&rsquo;s parts process asks for the model number, serial number, product name,
            and the key number and description of each part you need. These are the key numbers for the parts
            most often involved in the faults above (part list, model PFTL96008.0):
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Part</th>
                <th class="${th}">Key no.</th>
                <th class="${th}">Linked fault</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Walking belt</td><td class="${td}">42</td><td class="${td}">Slipping at correct tension, worn or frayed</td></tr>
              <tr><td class="${td}">Walking platform</td><td class="${td}">41</td><td class="${td}">Drag, belt slowing under load</td></tr>
              <tr><td class="${td}">Platform cushion (2)</td><td class="${td}">40</td><td class="${td}">Deck noise or harsh feel</td></tr>
              <tr><td class="${td}">Drive roller/pulley</td><td class="${td}">47</td><td class="${td}">Carries the speed magnet</td></tr>
              <tr><td class="${td}">Magnet</td><td class="${td}">48</td><td class="${td}">Speed reading</td></tr>
              <tr><td class="${td}">Reed switch (clamp is 69)</td><td class="${td}">68</td><td class="${td}">Speed reading, display problems</td></tr>
              <tr><td class="${td}">Idler roller</td><td class="${td}">61</td><td class="${td}">Belt tension and tracking</td></tr>
              <tr><td class="${td}">Idler roller bolt (2)</td><td class="${td}">19</td><td class="${td}">Belt tension and tracking</td></tr>
              <tr><td class="${td}">Drive motor</td><td class="${td}">67</td><td class="${td}">Belt will not move, breaker trips</td></tr>
              <tr><td class="${td}">Drive motor belt</td><td class="${td}">66</td><td class="${td}">Motor runs, walking belt hesitates</td></tr>
              <tr><td class="${td}">Controller</td><td class="${td}">74</td><td class="${td}">No drive, erratic speed</td></tr>
              <tr><td class="${td}">Lift motor</td><td class="${td}">81</td><td class="${td}">Incline will not move</td></tr>
              <tr><td class="${td}">Reset/off circuit breaker</td><td class="${td}">71</td><td class="${td}">No power, will not reset</td></tr>
              <tr><td class="${td}">Power cord</td><td class="${td}">73</td><td class="${td}">No power, damaged cord</td></tr>
              <tr><td class="${td}">Console (base is 96)</td><td class="${td}">97</td><td class="${td}">Dead or faulty buttons</td></tr>
              <tr><td class="${td}">Motor hood</td><td class="${td}">63</td><td class="${td}">Removed for reed switch access</td></tr>
              <tr><td class="${td}">Belly pan</td><td class="${td}">70</td><td class="${td}">Screws removed for display fix</td></tr>
              <tr><td class="${td}">Latch knob</td><td class="${td}">51</td><td class="${td}">Will not lock or release</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">Replacement walking belt prices on Amazon</h3>
          <p>
            The walking belt is the one 680 LT part with several aftermarket listings that name the model. Prices
            from Amazon on 18 December 2026:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Listing</th>
                <th class="${th}">Models named in the listing</th>
                <th class="${th}">Price (Amazon, 18 Dec 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">TreadLife Fitness walking belt, part no. 262854</td><td class="${td}">PFTL960080, PFTL960082, PFTL960083</td><td class="${td}">$109.95</td></tr>
              <tr><td class="${td}">FitnessPartsLLC walking belt</td><td class="${td}">PFTL960081</td><td class="${td}">$129.99</td></tr>
              <tr><td class="${td}">WalkingBeltsLLC 1-ply sand blast walking belt</td><td class="${td}">PFTL960082</td><td class="${td}">$139.99</td></tr>
            </tbody>
          </table></div>
          <p>
            Match the PFTL number in the listing to your decal, and note that these are third-party belts, not
            ICON originals. We did not find model-specific listings for the motor, controller or lift motor that
            we could confirm, so we give no prices for them. For typical costs, see
            <a href="/treadmill-belt-replacement-cost/" class="${a}">treadmill belt replacement cost</a> and
            <a href="/treadmill-motor-control-board/" class="${a}">treadmill motor control board</a>.
          </p>`,
    },
    {
      id: 'when-to-call',
      heading: 'When to Stop and Get Help, and Whether a 680 LT Is Worth Fixing',
      html: `          <p>
            The manual ends several of its troubleshooting entries with &ldquo;see the front cover of this
            manual&rdquo;, which is where its customer care details are printed. On our copy the cover lists a
            toll-free number, 1-888-533-1333, and the website www.proformservice.com, and says not to contact the
            store. That is the number printed in an older manual; ProForm&rsquo;s support arrangements may have
            changed since, so check the current details on ProForm&rsquo;s own website before you rely on it.
            Have the model number, serial number and the key numbers of any parts ready.
          </p>
          <h3 class="${h3}">Stop and do not keep resetting it if</h3>
          <ul>
            <li>The breaker trips the instant the belt starts, every time.</li>
            <li>You smell hot electrics or see scorching near the motor hood.</li>
            <li>The belt does not slow to a stop when the key is pulled.</li>
            <li>The power cord or plug is damaged. The manual says not to operate the treadmill if either is
            damaged or if it is not working properly.</li>
            <li>The motor hums but the belt does not move; see
            <a href="/proform-treadmill-humming-but-wont-move/" class="${a}">ProForm treadmill humming but won&rsquo;t move</a>
            and <a href="/how-to-tell-if-treadmill-motor-is-bad/" class="${a}">how to tell if a treadmill motor is bad</a>.</li>
          </ul>
          <h3 class="${h3}">The warranty</h3>
          <p>
            The manual&rsquo;s limited warranty covers the frame for life, the drive motor for 25 years and parts
            and labour for one year from purchase, for the original purchaser only. Repairs must be preauthorised
            by ICON, the owner pays freight, and parts and in-home service carry handling and trip charges.
            Commercial or rental use, store display models and repairs by non-authorised service centres are
            excluded. If you bought your 680 LT second-hand, assume none of it applies to you.
          </p>
          <h3 class="${h3}">Is it worth fixing?</h3>
          <p>
            Most of the faults on this page cost nothing: an outlet, a key, a breaker, a recalibration, a few
            quarter turns. A worn walking belt is a known cost (see the prices above). A failed controller, drive
            motor or lift motor on a treadmill this old is a bigger decision, and parts for older ICON models can
            be hard to source. Our <a href="/proform-treadmill-repair/" class="${a}">ProForm treadmill repair</a>
            guide covers service routes, and <a href="/how-to-reset-proform-treadmill/" class="${a}">how to reset a ProForm treadmill</a>
            walks through a full reset before you spend anything.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do I troubleshoot a ProForm 680 LT treadmill?',
      a: `Start with power: plug it into a single-outlet surge suppressor on a grounded, non-GFCI outlet, insert the key, and if the reset/off breaker by the power cord sticks out, wait five minutes and press it in. Then match the symptom: demo mode for a console that stays lit, the reed switch gap for wrong readings, the idler roller bolts for the belt, and the key-pull recalibration for the incline.`,
    },
    {
      q: 'Where is the reset button on a ProForm 680 LT?',
      a: `It is the reset/off circuit breaker on the frame near where the power cord enters. If it sticks out, it has tripped; the manual says wait five minutes and press it back in. It also has an off position, which the manual's shutdown routine uses, so make sure it is set to reset before you start.`,
    },
    {
      q: 'How do I recalibrate the incline on a ProForm 680 LT?',
      a: `With the key in the console, press an Incline button, remove the key while the incline is moving, and reinsert it after a few seconds. The treadmill rises to its maximum incline and returns to the minimum, which recalibrates the incline system. Keep everyone off the deck while it runs.`,
    },
    {
      q: 'Why does my ProForm 680 LT display stay on when the key is out?',
      a: `It is in demo mode, a store-display setting in which the displays stay lit but the buttons do not work with the key removed. Hold Stop for a few seconds. If it stays lit, hold Stop while inserting the key to open information mode, press Speed decrease until the "d" disappears, then remove the key.`,
    },
    {
      q: 'How tight should the belt be on a ProForm 680 LT?',
      a: `The manual says you should be able to lift each edge of the walking belt 2 to 3 inches (5 to 7 cm) off the walking platform. Adjust both idler roller bolts by the same quarter turn, with the key out and the cord unplugged, and test between turns.`,
    },
    {
      q: 'Should I lubricate my ProForm 680 LT treadmill belt?',
      a: `No. The 680 LT manual says the belt is pre-lubricated and not to apply silicone spray or any other substance to the belt or platform, because they deteriorate the belt and cause excessive wear. If the belt still slips at the correct tension, it is probably worn.`,
    },
    {
      q: 'What is the weight limit on a ProForm 680 LT?',
      a: `The manual says only people weighing 300 lb (136 kg) or less should use the treadmill, and only one person at a time.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Fixing a ProForm 680 LT',
  mistakesIntro: 'The 680 LT is simple to troubleshoot. These four mistakes make it harder or cause new damage.',
  mistakes: [
    {
      title: 'Plugging it into a GFCI outlet, power strip or extension cord',
      body: 'The manual says the 680 LT is not compatible with GFCI outlets and asks for a single-outlet UL 1449 surge suppressor on a grounded 15-amp circuit, with no extension cord. Get that right before blaming the controller.',
    },
    {
      title: 'Leaving the breaker on off and calling it dead',
      body: 'The reset/off breaker is also the power switch, and the manual tells you to set it to off after every workout. Check it is in reset before you start pulling covers off.',
    },
    {
      title: 'Cranking the belt tight to stop slipping',
      body: 'The manual answers "belt slows when walked on" by loosening an over-tight belt. Work in quarter turns on both bolts and stop at a 2 to 3 inch lift; an over-tight belt loads the motor and can trip the breaker.',
    },
    {
      title: 'Folding it with the incline raised',
      body: 'The manual warns that folding with the incline above its lowest setting can damage the treadmill. Lower the incline, pull the key and unplug before you fold, every time.',
    },
  ],
  relatedHeading: 'Related ProForm Fault Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Every ProForm, old and new: power, belt, incline and iFIT fixes.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Older models',
      title: 'Old ProForm Treadmill Problems',
      blurb: 'Button-console ProForm manuals compared, model by model.',
      url: '/old-proform-treadmill-problems/',
    },
    {
      kicker: 'Close cousin',
      title: 'ProForm XP 550 Troubleshooting',
      blurb: 'The same-era XP 550s and XP 550e, fixed from their manuals.',
      url: '/proform-xp-550-treadmill-troubleshooting/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'The breaker, the key and a clean power cycle, in order.',
      url: '/how-to-reset-proform-treadmill/',
    },
    {
      kicker: 'Incline',
      title: 'ProForm Incline Not Working',
      blurb: 'Calibration and what to check when the incline will not move.',
      url: '/proform-incline-not-working/',
    },
    {
      kicker: 'Repair',
      title: 'ProForm Treadmill Repair',
      blurb: 'Service routes, parts and what to have ready before you call.',
      url: '/proform-treadmill-repair/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Most ProForm 680 LT faults are fixed with the manual&rsquo;s own steps: the
            right outlet and surge suppressor, the key in the console, and the reset/off breaker pressed in after
            five minutes.</strong> A console that stays lit with dead buttons is demo mode, wrong speed readings
            usually mean the reed switch has moved from its 1/8 inch gap, and an incline that misbehaves needs the
            key-pull recalibration.`,
    `For the belt, work in quarter turns on both idler roller bolts to a 2 to 3 inch lift, centre it with
            half turns on the left bolt, and never add silicone. Always fold at the lowest incline. Past those
            steps, the manual says call service; our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm troubleshooting guide</a>
            and
            <a href="/proform-treadmill-repair/" class="text-[#5AA9FF] font-bold no-underline">ProForm repair guide</a>
            cover the next steps.`,
  ],
};
