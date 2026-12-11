const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-speeds-up-on-its-own',
  title: 'Treadmill Speeds Up on Its Own? 7 Causes and How to Stop It',
  description:
    "A treadmill that speeds up on its own is usually 1 of 7 things: a workout, iFIT SmartAdjust, a stuck button, power, the speed sensor, belt slip or the control board.",
  crumbLabel: 'Treadmill Speeds Up on Its Own',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 11, 2026',
  published: '2026-12-11',
  modified: '2026-12-11',
  h1: ['Treadmill Speeds Up on Its Own?', '7 Causes, Checked in a Safe Order'],
  standfirst:
    'Most treadmills that speed up by themselves are following a workout: an iFIT class, a programme segment, the end of a warm-up or a heart-rate feature. If the belt surges in manual mode with nothing running, that is a fault in the buttons, the power supply, the speed sensor, the belt or the motor control board, and the treadmill should not be used until it is found.',
  ctas: [
    { label: 'Find Your Cause', href: '#short-answer' },
    { label: 'Stop It Safely First', href: '#stop-safely' },
  ],
  tags: [
    'treadmill speeds up on its own',
    'treadmill speeds up by itself',
    'what causes proform treadmill running on its own',
    'proform treadmill speed control not working',
    'treadmill speed changes by itself',
    'treadmill belt surges',
  ],
  stickyCta: { text: 'Find Your Cause', link: '#short-answer' },
  lead: `A belt that gets faster when you have not touched anything is one of the more unnerving things a
          treadmill can do, and it gets searched in several ways: &ldquo;treadmill speeds up on its
          own&rdquo;, &ldquo;what causes a ProForm treadmill to run on its own&rdquo;, &ldquo;speed control not
          working&rdquo;. The good news is that the most common cause is not a fault at all. Modern consoles
          are designed to change the speed for you, and the change can arrive a minute or two into a workout,
          long after you have stopped watching the screen. The bad news is that when it is a fault, it is a
          safety fault. ProForm&rsquo;s own manuals warn that a damaged control system can make the walking
          belt &ldquo;slow, accelerate, or stop unexpectedly, which may result in a fall and serious
          injury.&rdquo; This guide sorts the two apart, in the order that is safest to check. Brand-specific
          steps come only from owner&rsquo;s manuals we read on 11 December 2026; we did not test any
          treadmill for it.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If the speed changes during a class, programme or after the warm-up, the console is doing
            it on purpose; start a manual workout and the changes stop. If the belt surges in manual mode, or
            will not slow down when you press the buttons, pull the safety key, unplug the treadmill and do
            not use it again until the cause is fixed.</strong>
          </p>
          <ul>
            <li><strong>Check what is running.</strong> iFIT workouts, onboard programmes, SmartAdjust and
            heart-rate features all change the speed automatically.</li>
            <li><strong>Watch the speed number.</strong> If the display climbs too, something is sending a
            speed command (a workout, an app or a stuck button). If the display stays put while the belt
            gets faster, suspect the speed sensor or the controller.</li>
            <li><strong>Check the power.</strong> ProForm requires a surge suppressor of a stated rating; a
            poor supply can damage the control system.</li>
            <li><strong>Check the belt.</strong> A belt that slips and then grips feels like a surge but is a
            tension or lubrication problem.</li>
            <li><strong>Call support</strong> for any surge in manual mode, a belt that keeps moving after
            Stop or the key is pulled, or a burning smell.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you notice</th>
                <th class="${th}">Most likely cause</th>
                <th class="${th}">First check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Speeds up a few minutes after you press Start</td><td class="${td}">Warm-up ending, workout beginning</td><td class="${td}">Use a manual workout</td></tr>
              <tr><td class="${td}">Changes about every minute</td><td class="${td}">Programme segments</td><td class="${td}">Look at the workout profile on screen</td></tr>
              <tr><td class="${td}">Changes during an iFIT class or route</td><td class="${td}">The trainer or terrain, or SmartAdjust</td><td class="${td}">Override, or touch Follow Workout to rejoin</td></tr>
              <tr><td class="${td}">Changes while wearing a heart rate strap</td><td class="${td}">ActivePulse or a heart rate programme</td><td class="${td}">Turn the feature off</td></tr>
              <tr><td class="${td}">Display number climbs with nobody pressing anything</td><td class="${td}">Stuck or wet button, app control</td><td class="${td}">Key out, unplug, dry and inspect the keypad</td></tr>
              <tr><td class="${td}">Belt surges, display steady, manual mode</td><td class="${td}">Speed sensor, wiring, control board, power</td><td class="${td}">Stop using it; check the surge suppressor; call support</td></tr>
              <tr><td class="${td}">Lurch at each footstrike</td><td class="${td}">Belt slip or drive belt slip</td><td class="${td}">Belt tension per the manual</td></tr>
            </tbody>
          </table></div>
          <p>
            This page goes deeper on one symptom from our main
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide, and most of it applies to any brand. If your problem is the opposite, a belt that will
            not go faster, see
            <a href="/proform-treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">ProForm treadmill won&rsquo;t speed up</a>;
            if the belt stops altogether, see
            <a href="/treadmill-shuts-off-by-itself/" class="text-[#0F62FE] font-medium">treadmill shuts off by itself</a>.
          </p>`,
    },
    {
      id: 'stop-safely',
      heading: 'First, Stop It Safely: the Safety Key and the Plug',
      html: `          <p>
            Before diagnosing anything, make sure you can stop the belt reliably. Every check on this page
            assumes the safety key works, so test it first and keep it clipped on while you test anything
            else.
          </p>
          <ol>
            <li><strong>Clip the key to your clothing every time.</strong> ProForm&rsquo;s manual for model
            PFTL16925.1 says that in an emergency the key can be pulled from the console, &ldquo;causing the
            walking belt to slow to a stop&rdquo;, and tells owners to test the clip by taking a few steps
            backward. Sole&rsquo;s 2026 F80 manual says its treadmill will stop &ldquo;with a one to two step
            coast&rdquo; whenever the key is pulled. Our guide to a
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">safety key that is not working</a>
            covers a key that is ignored.</li>
            <li><strong>If the belt surges, pull the key, not the plug.</strong> The key is the designed stop.
            Step onto the side rails, hold the handrails and let the belt coast down.</li>
            <li><strong>Then switch off and unplug.</strong> ProForm&rsquo;s manual says to remove the key,
            press the power switch off and unplug the cord whenever the treadmill is not in use, and to
            unplug it before any maintenance or adjustment.</li>
            <li><strong>Do not use it again until you know why.</strong> A surge that happened once will
            happen again, and the next time you may be at a faster speed or not holding on.</li>
          </ol>
          <p>
            <strong>Stop and call the maker straight away if</strong> the belt keeps moving after you press
            Stop or pull the key, the belt starts moving with nobody pressing Start, you smell something hot
            (see our guide to a
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a>),
            or the house breaker trips as the belt speeds up. Those are not owner repairs.
          </p>
          <p>
            One more point from the ProForm manual worth knowing before you start: it says never to remove
            the motor hood unless an authorised service representative tells you to, and that servicing
            beyond the procedures in the manual should be done by an authorised technician. Several causes
            below live under that hood. On a ProForm or NordicTrack, the owner&rsquo;s part of the job is the
            checks you can do from the outside; the sensor and board are support&rsquo;s.
          </p>`,
    },
    {
      id: 'which-kind',
      heading: 'Work Out Which Kind of Speed Change You Have',
      html: `          <p>
            &ldquo;Speeds up on its own&rdquo; covers several different behaviours, and the pattern points to
            the cause faster than any part swap. Before calling anyone, note four things.
          </p>
          <ul>
            <li><strong>When it happens.</strong> At the start, after a few minutes, every minute, at random,
            or only at speed.</li>
            <li><strong>What the display does.</strong> Does the speed figure on the console change with the
            belt, or does the belt change while the figure stays the same?</li>
            <li><strong>What mode you are in.</strong> A class, a route, a built-in programme, a heart rate
            programme, or a manual workout with nothing running.</li>
            <li><strong>Whether you are on the belt.</strong> Does it happen with nobody on it, or only when
            you are walking or running?</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Pattern</th>
                <th class="${th}">Display</th>
                <th class="${th}">Points to</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Smooth change at a predictable moment</td><td class="${td}">Changes with the belt</td><td class="${td}">The workout or a feature (on purpose)</td></tr>
              <tr><td class="${td}">Number creeps up in steps with no one touching it</td><td class="${td}">Changes with the belt</td><td class="${td}">A stuck button, moisture in the keypad, or app control</td></tr>
              <tr><td class="${td}">Belt pulses or surges, worse with you on it</td><td class="${td}">Stays the same</td><td class="${td}">Speed sensor signal, wiring, controller, supply</td></tr>
              <tr><td class="${td}">Brief lurch at each footstrike</td><td class="${td}">Stays the same</td><td class="${td}">Walking belt or drive belt slipping and catching</td></tr>
              <tr><td class="${td}">Erratic only on cold, dry days</td><td class="${td}">May reset or freeze</td><td class="${td}">Static discharge, grounding</td></tr>
            </tbody>
          </table></div>
          <p>
            The display test matters because the console only shows what it has been told to do. A speed
            figure that climbs means something asked for more speed: the workout, a feature, the app, or a
            button contact that is closed when it should not be. A belt that runs faster than the figure on
            screen means the command is fine and the problem is between the console and the motor: the
            sensor that reports belt speed, the controller that powers the motor, the wiring between them or
            the power feeding all of it. If you are not sure whether the belt is actually going faster than
            the screen says, our guide to
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">checking whether your treadmill speed is accurate</a>
            shows how to time the belt with a marked spot and a stopwatch, at a slow speed and standing on the
            side rails.
          </p>
          <p>
            Write the pattern down, or take a short phone video showing both the belt and the console. Support
            teams can diagnose far more from that than from &ldquo;it speeds up sometimes&rdquo;.
          </p>`,
    },
    {
      id: 'workouts',
      heading: 'Cause 1: A Workout, iFIT or a Programme Changing It on Purpose',
      html: `          <p>
            <strong>On any treadmill with built-in programmes or a connected app, an unrequested speed change is
            most often the workout doing its job.</strong> The manuals are explicit about it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">iFIT classes and routes</h3>
          <p>
            ProForm&rsquo;s PFTL16925.1 manual says that during an iFIT workout &ldquo;the speed and incline of
            the treadmill will change automatically according to the settings of the workout.&rdquo; You can
            override a setting with the speed and incline controls, and to go back to the programmed settings
            you touch <strong>Follow Workout</strong>. NordicTrack treadmills use the same iFIT platform, so the
            same applies.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The end of the warm-up</h3>
          <p>
            This one catches people out. On the same ProForm console, touching Start Workout makes the belt
            &ldquo;start to move at a low speed and a warm-up period will begin&rdquo;. The workout proper starts
            when you touch End Warmup or when the warm-up period ends. So a belt that ambles along and then
            picks up speed a few minutes in, without you touching anything, is often just the warm-up finishing.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">SmartAdjust and ActivePulse</h3>
          <p>
            The PFTL16925.1 manual describes two iFIT features that adjust intensity for you. With smart adjust
            enabled, the console &ldquo;will scale the intensity level of the workout automatically based on your
            manual overrides of the speed and incline settings&rdquo;; it is switched on or off with a toggle
            that appears when you touch an open part of the screen. With active pulse enabled, the console
            scales the workout &ldquo;based on your heart rate when you use a compatible heart rate
            monitor&rdquo;, and it is turned on in the In Workout settings. If you wear a chest strap or arm band
            and your heart rate drops below the target, the treadmill can speed up to bring it back. Either
            feature can feel like the machine has a mind of its own. Turn them off when you want a fixed pace.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Onboard programmes on LCD consoles</h3>
          <p>
            ProForm&rsquo;s manual for the button-console model PFTL59721.0 says each onboard workout is divided
            into one-minute segments, each with its own speed and incline, and that the next segment&rsquo;s
            setting flashes on the display before &ldquo;the treadmill will then automatically adjust&rdquo;. You
            can override a segment with the buttons, but when that segment ends the treadmill adjusts to the next
            one. If your speed changes roughly every minute, you are almost certainly in a programme.
          </p>
          <p>
            Sole works the same way. The 2026 F80 manual says its Hill, Fatburn, Cardio, Strength and Interval
            programmes &ldquo;follow preset speed and incline changing patterns&rdquo;, with each segment&rsquo;s
            speed set as a percentage of the maximum speed you chose before starting. Set a max speed of 10 mph
            and a segment at 100 runs at 10 mph. If a programme felt too fast, the max speed you entered is the
            number to lower. Only the Manual programme leaves speed and incline entirely to you. Sole&rsquo;s
            Heart Rate programme, by contrast, uses incline rather than speed to hold your heart rate, so a speed
            change in that programme points elsewhere.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Feature</th>
                <th class="${th}">What changes the speed</th>
                <th class="${th}">How to take control</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">iFIT class or route</td><td class="${td}">The workout settings</td><td class="${td}">Override with the controls; manual workout</td></tr>
              <tr><td class="${td}">iFIT warm-up</td><td class="${td}">Workout starts when warm-up ends</td><td class="${td}">Know it is coming; or use manual</td></tr>
              <tr><td class="${td}">Smart adjust (iFIT)</td><td class="${td}">Scales from your overrides</td><td class="${td}">Toggle off on screen</td></tr>
              <tr><td class="${td}">Active pulse (iFIT)</td><td class="${td}">Your heart rate</td><td class="${td}">Toggle off in In Workout settings</td></tr>
              <tr><td class="${td}">Onboard programme (ProForm LCD)</td><td class="${td}">One-minute segments</td><td class="${td}">Choose manual instead of a programme</td></tr>
              <tr><td class="${td}">Sole preset programmes</td><td class="${td}">Segments as % of the max speed you set</td><td class="${td}">Lower the max speed, or use Manual</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>The clean test:</strong> start a plain manual workout, set a slow walking speed and leave the
            controls alone for ten minutes, holding the handrails with the key clipped on. If the speed stays put,
            your hardware is fine and the culprit was a workout or feature. If it still changes, carry on down
            this page. For iFIT-specific screen and setting problems, see
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a>;
            if you want to run without the app altogether, our guide to
            <a href="/can-you-use-proform-without-ifit/" class="text-[#0F62FE] font-medium">using a ProForm without iFIT</a>
            explains what manual mode gives you.
          </p>`,
    },
    {
      id: 'buttons',
      heading: 'Cause 2: A Stuck, Wet or Damaged Speed Button',
      html: `          <p>
            If the speed figure on the display climbs in steps while nobody is touching anything, and you are in
            manual mode, the console believes someone is pressing Speed up. A button that has stuck, a membrane
            keypad with a failing contact, or moisture in the keypad can all do that.
          </p>
          <p>
            Sweat and cleaning sprays are the usual route in. ProForm&rsquo;s manual says not to spray liquids
            directly onto the treadmill and, &ldquo;to avoid damage to the console, keep liquids away from the
            console.&rdquo; Sole&rsquo;s F80 manual adds a related warning: do not use excessive pressure on the
            console keys, because they &ldquo;are precision set to function properly with little finger
            pressure&rdquo;, and contact your dealer if they do not work with normal pressure. Keys that have
            been hammered for years are the ones that fail.
          </p>
          <ol>
            <li><strong>Key out, switch off, unplug.</strong></li>
            <li><strong>Look and feel.</strong> Check each speed key, the quick-speed number keys and any speed
            control on the handrail. A key that does not spring back, feels soft or looks swollen is suspect.
            Handrail controls carry sweat straight from your hands.</li>
            <li><strong>Dry, do not soak.</strong> Wipe the console with a barely damp cloth and dry it
            thoroughly. Do not spray cleaner onto the keypad, and do not pry the overlay up.</li>
            <li><strong>Let it dry and retest</strong> in manual mode at a slow speed, holding on. If the number
            still climbs on its own, the keypad or console board needs replacing; ask the maker for the right
            part for your model number.</li>
          </ol>
          <p>
            <strong>Apps and paired devices count too.</strong> A tablet or phone app that controls the treadmill
            over Bluetooth can send speed changes just as a built-in workout does. If you have recently paired an
            app, close it or turn off Bluetooth on the device and repeat the manual test. If you want to see how
            ProForm consoles reset more generally, see
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">how to reset a ProForm treadmill</a>.
          </p>`,
    },
    {
      id: 'power',
      heading: 'Cause 3: Power Quality, Surge Suppressors and Static',
      html: `          <p>
            The motor control board decides how much power to send to the motor, and it relies on a clean supply
            to do it. Both ProForm and Sole treat power as a cause of erratic behaviour.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">ProForm and NordicTrack: the surge suppressor is required</h3>
          <p>
            ProForm&rsquo;s manuals for PFTL16925.1 and the older PFTL30012.0 both say that failing to use a
            properly functioning surge suppressor &ldquo;could result in damage to the control system of the
            treadmill. If the control system is damaged, the walking belt may slow, accelerate, or stop
            unexpectedly.&rdquo; That is the clearest statement we found from any maker that power can cause a
            belt to speed up by itself.
          </p>
          <p>The PFTL16925.1 manual specifies the suppressor:</p>
          <ul>
            <li>UL 1449 listed as a transient voltage surge suppressor (TVSS).</li>
            <li>A UL suppressed voltage rating of 400 volts or less.</li>
            <li>A minimum surge dissipation of 450 joules.</li>
            <li>A monitoring light that shows it is working.</li>
            <li>Plugged into a properly grounded outlet, with no other devices plugged into the suppressor or the
            same outlet.</li>
          </ul>
          <p>
            A cheap power strip, a suppressor whose protection light has gone out, or a long extension cord does
            not meet that. If you have been running without one, the safest assumption is that the control system
            may already have been stressed; fit a correct suppressor and, if the surging continues, call Member
            Care. Our
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector guide</a>
            explains the ratings in plain terms.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Sole: built-in suppression, grounding and storms</h3>
          <p>
            Sole&rsquo;s F80 manual says its treadmills have surge suppressors built in, asks for a 120-volt,
            15-amp grounded outlet, and says not to use an extension cord unless it is 14 AWG or heavier with
            only one outlet on the end. It also tells owners to unplug the treadmill during an electrical storm,
            because surges in household power &ldquo;could damage treadmill components.&rdquo;
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Static on cold days</h3>
          <p>
            Sole&rsquo;s diagnosis guide lists a computer that &ldquo;shuts off when console is touched (on a cold
            day)&rdquo; and explains that the treadmill may not be grounded and static electricity is
            &ldquo;crashing&rdquo; the computer. A static discharge into the electronics is more likely to reset or
            freeze a console than to speed up a belt, but if your problems cluster on dry winter days and you feel
            shocks from the console, deal with the grounding first. Our guide to
            <a href="/treadmill-static-shock/" class="text-[#0F62FE] font-medium">treadmill static shock</a>
            covers grounding, humidity and anti-static mats.
          </p>`,
    },
    {
      id: 'speed-sensor',
      heading: 'Cause 4: The Speed Sensor and Magnet',
      html: `          <p>
            Most home treadmills measure belt speed with a small sensor beside a pulley or the front roller. On
            ProForm machines the part list names it: the PFTL30012.0 manual lists a <strong>reed switch</strong>,
            a reed switch clip and a <strong>magnet</strong>. The magnet passes the sensor once per turn, and the
            controller counts the pulses to work out how fast the belt is going.
          </p>
          <p>
            That feedback loop is why a sensor fault can make a belt surge. If the signal becomes weak, drops out
            for a moment or arrives irregularly, the controller may read the belt as slower than the setting and
            add power to correct it. The belt speeds up, the signal returns, and the controller pulls back. To the
            person on the belt that feels like a pulse or a lurch, often with the display showing a steady number
            or jumping around. A signal that disappears entirely tends to produce the opposite: the console shows
            zero and stops the belt a few seconds in.
          </p>
          <p>Common causes, all needing the machine unplugged to look at:</p>
          <ul>
            <li>The magnet has shifted on the pulley, or the gap to the sensor has grown.</li>
            <li>Dust, belt debris or lubricant on the sensor face.</li>
            <li>A loose or damaged wire between the sensor and the controller.</li>
            <li>A failed sensor.</li>
          </ul>
          <p>
            Our <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium">treadmill speed sensor guide</a>
            covers symptoms, the safe inspection and replacement, and its rule is the right one here: a belt that
            surges is not a fault to live with. Remember that on a ProForm or NordicTrack, reaching the sensor means
            removing the motor hood, which the manual reserves for when an authorised service representative tells
            you to. Many owners describe the symptom to Member Care, who can then talk them through the check or
            send a part.
          </p>`,
    },
    {
      id: 'belt-slip',
      heading: 'Cause 5: Belt or Drive Belt Slip That Feels Like a Surge',
      html: `          <p>
            Not every lurch is the motor speeding up. If the walking belt slips under your foot and then grips
            again, the sudden catch throws you forward and feels exactly like a surge. The same happens when the
            drive belt between the motor and the front roller slips on its pulley. The clue is timing: slip
            happens at the moment your foot lands and pushes, and it is worse uphill and at a run.
          </p>
          <p>
            ProForm&rsquo;s manuals give two opposite fixes depending on the symptom, which is why reading the
            right one matters:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom (ProForm manual wording)</th>
                <th class="${th}">Manual&rsquo;s fix</th>
                <th class="${th}">Correct tension</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Walking belt slips when walked on</td><td class="${td}">Key out, unplug; turn both idler roller screws clockwise 1/4 turn</td><td class="${td}">Each edge lifts 2 to 3 in. off the platform (PFTL16925.1)</td></tr>
              <tr><td class="${td}">Walking belt slows when walked on</td><td class="${td}">Correct surge suppressor; if over-tight, turn both screws counterclockwise 1/4 turn</td><td class="${td}">Same 2 to 3 in. test</td></tr>
              <tr><td class="${td}">Either, older PFTL30012.0</td><td class="${td}">Raise incline to 20% first, then adjust as above</td><td class="${td}">Each edge lifts 3 to 4 in.</td></tr>
            </tbody>
          </table></div>
          <p>
            After each quarter turn, the manual says to plug back in, insert the key, walk for a few minutes and
            repeat, keeping the belt centred. It also warns against over-tightening, and says
            <strong>never</strong> to apply silicone spray or anything else to the belt or platform unless an
            authorised service representative tells you to, because the belt is already coated with lubricant.
            If you think it needs more, the manual sends you to Member Care. Other brands differ: Sole&rsquo;s F80
            manual links a belt that hesitates to tension and high belt and deck friction to lubrication, and
            gives its own lubrication procedure. Follow your own manual.
          </p>
          <p>
            For the full sequence, see our guides to a
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>
            and a <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">belt that slows down when you step on it</a>.
            If the walking belt is tensioned correctly and you still feel a catch, the
            <a href="/treadmill-drive-belt/" class="text-[#0F62FE] font-medium">treadmill drive belt</a>
            guide explains how a worn or loose drive belt behaves.
          </p>`,
    },
    {
      id: 'control-board',
      heading: 'Cause 6: The Motor Control Board',
      html: `          <p>
            When the workouts are ruled out, the keypad behaves, the power is right, the belt is tensioned and the
            belt still surges in manual mode, the motor control board (also called the controller or lower board)
            is the usual suspect. It is the part that turns the console&rsquo;s speed command and the speed
            sensor&rsquo;s feedback into power for the motor. ProForm&rsquo;s warning about a damaged control
            system making the belt &ldquo;slow, accelerate, or stop unexpectedly&rdquo; is describing exactly this
            part.
          </p>
          <p>Signs that point to the board rather than the sensor:</p>
          <ul>
            <li>Surges continue after the sensor and its wiring have been checked or replaced.</li>
            <li>The belt runs at a different speed from the one shown, at every setting.</li>
            <li>The speed changes along with other faults: lights flickering, the breaker on the treadmill
            tripping, or error messages.</li>
            <li>A smell of hot electronics from the motor area.</li>
          </ul>
          <p>
            <strong>Error codes depend on the brand and model.</strong> Sole&rsquo;s 2026 F80 manual, for example,
            lists E01 as over-current protection and E02 as a &ldquo;Hall mistake&rdquo;, with motor connections, the
            motor and the controller among the remedies. Those codes are for that Sole model only; do not apply
            them to a ProForm or another brand. Look up the message in your own manual or ask the maker.
          </p>
          <p>
            A control board is not a part to swap on a hunch. It is relatively expensive, has to match your model
            number exactly, and a new one can fail the same way if the cause was a dry deck, an over-tight belt or
            poor power. Our
            <a href="/treadmill-motor-control-board/" class="text-[#0F62FE] font-medium">treadmill motor control board guide</a>
            covers the signs, what can safely be checked and what replacement involves, and our
            <a href="/proform-treadmill-repair/" class="text-[#0F62FE] font-medium">ProForm treadmill repair</a>
            guide helps you decide whether a repair is worth it on an older machine.
          </p>`,
    },
    {
      id: 'starts-by-itself',
      heading: 'Cause 7: The Belt Moves, or the Console Stays On, by Itself',
      html: `          <p>
            A smaller group of searches describe a treadmill &ldquo;running on its own&rdquo; when nobody has
            pressed Start. Treat these two cases very differently.
          </p>
          <p>
            <strong>The console stays lit with the key out.</strong> ProForm&rsquo;s PFTL59721.0 manual lists this
            exact symptom, &ldquo;the console displays remain lit when you remove the key from the console&rdquo;, and
            explains it: the console has a display demo mode meant for shop floors. Turn demo mode off in the console
            settings, as the manual describes for your model. The same feature appears in the PFTL30012.0 manual. A
            screen that will not go dark is not a sign that the belt is about to move.
          </p>
          <p>
            <strong>The belt moves with nobody pressing Start, or keeps going after Stop.</strong> That is a serious
            fault. Pull the key, unplug the treadmill and leave it unplugged. Do not try to diagnose it by plugging in
            and watching. Contact the maker with the model and serial number and a description of what happened.
            Keep children and pets away from it, and keep the key somewhere separate, until it has been repaired.
          </p>
          <p>
            <strong>The belt drifts when you stand on a stopped treadmill.</strong> On some folding treadmills, the
            belt can creep a little under your weight when the motor is off, especially with the deck inclined. That
            is the belt moving under you, not the motor running; it is still a reason to step on and off from the
            side rails with the belt stopped.
          </p>`,
    },
    {
      id: 'brand-notes',
      heading: 'Brand Notes: ProForm, NordicTrack, Sole and Horizon',
      html: `          <p>
            The causes are the same across brands; the settings and support routes differ. What we could confirm
            from manuals read on 11 December 2026:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Features that change speed</th>
                <th class="${th}">Power rule in the manual</th>
                <th class="${th}">Support</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">ProForm (iFIT)</td><td class="${td}">iFIT workouts, warm-up end, smart adjust, active pulse</td><td class="${td}">UL 1449 surge suppressor, 400 V or less, 450 J minimum</td><td class="${td}">my.iFIT.com or 1-833-680-IFIT (PFTL16925.1)</td></tr>
              <tr><td class="${td}">ProForm (LCD)</td><td class="${td}">Onboard workouts in one-minute segments</td><td class="${td}">Surge suppressor per manual</td><td class="${td}">Number on your manual&rsquo;s cover</td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Same iFIT platform as ProForm</td><td class="${td}">Check your model&rsquo;s manual</td><td class="${td}">iFIT support</td></tr>
              <tr><td class="${td}">Sole (F80, 2026)</td><td class="${td}">Preset programmes as % of max speed; HR programme uses incline</td><td class="${td}">Built-in suppression; 120 V 15 A grounded outlet</td><td class="${td}">866-780-7653 (manual)</td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">Programmes vary by console</td><td class="${td}">See your manual</td><td class="${td}">Horizon support</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>ProForm and NordicTrack.</strong> Both are iFIT brands, so the iFIT features and the
            Follow Workout behaviour are shared. Our
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack treadmill troubleshooting</a>
            guide covers the NordicTrack side, and
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="text-[#0F62FE] font-medium">ProForm treadmill stops after a few minutes</a>
            covers the stop-start version of this problem.
          </p>
          <p>
            <strong>Sole.</strong> The F80 manual makes a point worth knowing for anyone moving from another brand:
            &ldquo;changes in speed and incline do not occur immediately&rdquo;; you set the speed, release the key
            and &ldquo;the computer will obey the command gradually.&rdquo; A belt that is still accelerating a second
            or two after you let go of the button is doing what Sole designed. See our
            <a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole treadmill troubleshooting</a>
            guide for the rest.
          </p>
          <p>
            <strong>Horizon.</strong> Horizon&rsquo;s online manual pages refused our requests on 11 December 2026,
            so we have not listed Horizon-specific settings here. Our
            <a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon treadmill troubleshooting</a>
            guide covers the brand, and the general checks on this page apply.
          </p>`,
    },
    {
      id: 'call-support',
      heading: 'When to Stop Using It and What to Tell Support',
      html: `          <p>
            Stop using the treadmill, unplug it and contact the maker if any of these is true:
          </p>
          <ul>
            <li>The belt speeds up, surges or pulses in a manual workout with nothing else running.</li>
            <li>The belt does not slow when you press Speed down, or does not stop with Stop or the key.</li>
            <li>The belt moves with nobody pressing Start.</li>
            <li>The speed change comes with a burning smell, a trip of the treadmill&rsquo;s breaker or flickering
            lights.</li>
          </ul>
          <p>Before you call, gather:</p>
          <ol>
            <li><strong>Model and serial number</strong>, from the decal on the frame; parts are matched to
            these.</li>
            <li><strong>The pattern</strong> from the earlier section: when it happens, what the display does, and
            which mode you were in.</li>
            <li><strong>A short video</strong> showing the console and the belt together, recorded with nobody on the
            belt and the safety key in reach.</li>
            <li><strong>What you have already checked</strong>: manual mode, the keypad, the surge suppressor and
            outlet, belt tension.</li>
            <li><strong>Any messages</strong> on the console, written down exactly.</li>
          </ol>
          <p>
            ProForm&rsquo;s PFTL16925.1 manual directs owners to my.iFIT.com or 1-833-680-IFIT (1-833-680-4348); older
            ProForm manuals give the number on the front cover. Sole&rsquo;s F80 manual gives 866-780-7653. If the
            machine is under warranty, do not open the hood before you call; ask what the warranty requires. Our
            <a href="/treadmill-repair-guide/" class="text-[#0F62FE] font-medium">treadmill repair guide</a>
            helps if you are weighing a repair against replacement.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Where This Guide Comes From',
      html: `          <p>
            We did not test any treadmill for this guide. The brand-specific steps come from these documents, read
            on 11 December 2026:
          </p>
          <ul>
            <li>ProForm user&rsquo;s manual, model PFTL16925.1 (iFIT touchscreen), PDF hosted by Lowe&rsquo;s.</li>
            <li>ProForm user&rsquo;s manual, model PFTL59721.0 (LCD console), PDF hosted by Costco.</li>
            <li>ProForm user&rsquo;s manual, model PFTL30012.0, PDF in the Internet Archive.</li>
            <li>Sole F80 owner&rsquo;s manual, 2026 version, PDF on soletreadmills.com.</li>
          </ul>
          <p>
            iFIT&rsquo;s blog pages and Horizon&rsquo;s help pages refused our requests that day, so we relied on the
            ProForm manual&rsquo;s description of the iFIT features and have not listed Horizon settings. iFIT menus
            change between software versions; if your screen differs, follow the current on-screen labels or ask iFIT
            support. We have not listed any error code except the Sole codes quoted from its manual.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What causes a ProForm treadmill to run on its own?',
      a: `Usually an iFIT workout, the end of the warm-up, or the smart adjust or active pulse features, all of which change speed automatically. Start a manual workout to check. If it still changes speed in manual mode, ProForm's manual points to the control system, which it says can be damaged without a proper surge suppressor; stop using it and contact iFIT Member Care.`,
    },
    {
      q: 'Why does my treadmill speed up by itself?',
      a: `Most often a programme or app is changing the speed on purpose. If not, the cause is a stuck or wet speed button, poor power, a speed sensor that is giving a weak signal, a belt that slips and catches, or a motor control board fault. Watching whether the display number changes with the belt tells you which group you are in.`,
    },
    {
      q: 'Why is my ProForm treadmill speed control not working?',
      a: `If the buttons change the number but the belt does not respond properly, check the surge suppressor and belt tension, the two checks ProForm's manuals list for a belt that slows when walked on. If the speed changes without the buttons, check for a running workout, smart adjust or active pulse, then a stuck keypad. Anything left over is a job for Member Care.`,
    },
    {
      q: 'Why does my treadmill speed up after a few minutes?',
      a: `On iFIT consoles the belt starts slowly for a warm-up, and the workout itself begins when the warm-up ends, at the workout's own speed. Built-in programmes on other consoles also change speed at the end of each segment. Use a manual workout if you want the speed to stay where you set it.`,
    },
    {
      q: 'Is it safe to use a treadmill that speeds up on its own?',
      a: `Not if it happens in manual mode with nothing running. ProForm's manuals warn that a belt that accelerates unexpectedly may cause a fall and serious injury. Pull the key, unplug it and do not use it until the cause has been found and fixed. A change caused by a workout is safe once you know it is coming.`,
    },
    {
      q: 'ProForm treadmill runs then stops: why?',
      a: `ProForm's manuals treat this as the power turning off during use. Check the power switch near the cord; if it has tripped, wait five minutes and press it back in. Unplug for five minutes, plug back in, and reseat the key. If it keeps happening, check the outlet and surge suppressor and contact Member Care.`,
    },
    {
      q: 'Can static electricity make a treadmill act up?',
      a: `It can upset the electronics. Sole's F80 manual says a console that shuts off when touched on a cold day may mean the treadmill is not grounded and static is crashing the computer. Static is more likely to freeze or reset a console than to speed up a belt, but fix the grounding if your faults cluster on dry days.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When a Treadmill Speeds Up on Its Own',
  mistakesIntro: 'These four either waste money or leave a dangerous fault in place.',
  mistakes: [
    {
      title: 'Ordering parts before trying manual mode',
      body: 'A class, a programme segment, the end of the warm-up or a heart-rate feature changes speed by design. Ten minutes in a plain manual workout tells you whether there is a fault at all, before you spend anything on a sensor or board.',
    },
    {
      title: 'Carrying on with a belt that surges',
      body: 'A treadmill that surges in manual mode is a fall waiting to happen, even if it only does it now and then. Pull the key, unplug it and keep it out of use until the cause is fixed and the repair has been checked at a slow speed.',
    },
    {
      title: 'Running it from a power strip or extension cord',
      body: 'ProForm requires a UL 1449 surge suppressor of a stated rating and warns that without one the control system can be damaged and the belt may accelerate. Sole asks for a grounded 15-amp outlet. A household power strip is not a substitute.',
    },
    {
      title: 'Spraying cleaner on the console or silicone on the belt',
      body: 'Liquid in the keypad can make a speed button act on its own, and ProForm says to keep liquids away from the console. Its manuals also say never to apply silicone spray to the belt or deck unless service tells you to. Wipe with a barely damp cloth and dry it.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Reset, belt, iFIT and incline fixes from ProForm manuals.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Sensor',
      title: 'Treadmill Speed Sensor',
      blurb: 'Symptoms, safe inspection and replacement of the reed switch and magnet.',
      url: '/treadmill-speed-sensor/',
    },
    {
      kicker: 'Electronics',
      title: 'Treadmill Motor Control Board',
      blurb: 'Eight signs the board has failed, and what to rule out first.',
      url: '/treadmill-motor-control-board/',
    },
    {
      kicker: 'Speed',
      title: "ProForm Treadmill Won't Speed Up",
      blurb: 'iFIT limits, surge suppressors and belt tension, from ProForm manuals.',
      url: '/proform-treadmill-wont-speed-up/',
    },
    {
      kicker: 'Power',
      title: 'Treadmill Shuts Off by Itself',
      blurb: 'Diagnose a treadmill that stops by when it stops.',
      url: '/treadmill-shuts-off-by-itself/',
    },
    {
      kicker: 'iFIT',
      title: 'iFIT Treadmill Troubleshooting',
      blurb: 'Wi-Fi, frozen screens, maintenance mode and auto-adjust problems.',
      url: '/ifit-treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Start a manual workout before you suspect a fault.</strong> iFIT classes,
            the end of the warm-up, smart adjust, active pulse and built-in programmes all change the speed on
            purpose, and they explain most treadmills that seem to speed up on their own. If the speed figure
            climbs with nobody touching anything in manual mode, look at the keypad and any paired app next.`,
    `If the belt surges in manual mode while the display stays steady, stop using the treadmill. Check the
            surge suppressor and outlet against your manual and the belt tension, then hand the speed sensor and
            control board to the maker&rsquo;s support team with a video and your model number. Our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm troubleshooting guide</a>
            and
            <a href="/treadmill-speed-sensor/" class="text-[#5AA9FF] font-bold no-underline">speed sensor guide</a>
            cover the next steps.`,
  ],
};
