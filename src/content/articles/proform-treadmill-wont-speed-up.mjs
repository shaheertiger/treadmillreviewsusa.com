const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'proform-treadmill-wont-speed-up',
  title: "ProForm Treadmill Won't Speed Up: 8 Fixes From ProForm Manuals",
  description:
    "A ProForm that won't speed up is usually an iFIT setting, a 10 mph top speed, metric units or a tight belt. 8 checks from ProForm manuals, in order.",
  crumbLabel: "ProForm Won't Speed Up",
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-08',
  modified: '2026-12-30',
  h1: ["ProForm Treadmill Won't Speed Up:", 'iFIT Limits, Top Speed, Power, Belt and Sensor'],
  standfirst:
    "When a ProForm treadmill will not go faster, check the settings before the hardware. An iFIT workout, SmartAdjust's Max Treadmill Speed, the model's top speed or a console switched to km/h can all hold the number down. If the belt slows when you step on it, ProForm's manuals point to the surge suppressor and an over-tight belt. A speed reading that drops out points to the speed sensor.",
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'iFIT Speed Limits', href: '#ifit-control' },
  ],
  tags: [
    "proform treadmill won't speed up",
    'proform treadmill speed control not working',
    'proform treadmill slows down when walked on',
    'proform treadmill runs then stops',
    'proform treadmill not going speed set',
    'ifit max treadmill speed',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Searches such as &ldquo;pro-form treadmill won&rsquo;t speed up why?&rdquo;, &ldquo;proform treadmill speed
          control not working&rdquo; and &ldquo;proform treadmill not going speed set&rdquo; describe several different
          faults. Sometimes the number on the console will not climb. Sometimes the number climbs but the belt drags
          under your feet. Sometimes the belt reaches speed and then stops. ProForm&rsquo;s user&rsquo;s manuals treat
          these as separate symptoms with separate fixes, and several of the commonest causes are not faults at all:
          an iFIT workout in control, a speed limit set in iFIT, a console showing kilometres per hour, or a model that
          simply tops out at 10 mph. This guide goes through each one in the order that costs least to check. We did
          not test any treadmill for this page. Every procedure comes from a ProForm user&rsquo;s manual or an iFIT
          page we read on 8 December 2026, and each is named with the model number it comes from.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If your ProForm will not speed up, start a manual workout and press Speed increase. If the belt
            speeds up normally there, the hardware is fine and the limit is in the iFIT workout or iFIT&rsquo;s Max
            Treadmill Speed setting. If the belt slows when you walk on it, check the surge suppressor and loosen an
            over-tight belt, which are the two fixes in ProForm&rsquo;s manuals. If it still will not speed up, call
            iFIT Member Care.</strong>
          </p>
          <ul>
            <li><strong>Check the top speed of your model.</strong> Current Amazon listings give 0&ndash;10 mph for the
            Carbon TL and Carbon TLS, and 0&ndash;12 mph for the Carbon TLX, Carbon Pro 2000 and <a href="/proform-carbon-pro-9000-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Carbon Pro 9000</a>
            (8 Dec 2026).</li>
            <li><strong>Check the units.</strong> ProForm consoles can show speed in miles or kilometres per hour. A
            reading of 16 on a km/h console is only about 10 mph.</li>
            <li><strong>Check iFIT.</strong> iFIT says automatic adjustments stay within the Max Treadmill Speed you
            set while SmartAdjust or ActivePulse is on. You can override it at any time.</li>
            <li><strong>Belt drags under your weight?</strong> ProForm&rsquo;s fix is a surge suppressor that meets the
            manual&rsquo;s specification and a belt you can lift 2 to 3 inches at each edge. Never add lubricant
            yourself.</li>
          </ul>
          <p>
            This page goes deeper on one fault from our main
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide. For the same symptom on any brand, see
            <a href="/treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">treadmill won&rsquo;t speed up</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">Most likely reason</th>
                <th class="${th}">First thing to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Speed stops climbing during an iFIT class</td><td class="${td}">The workout, SmartAdjust or the Max Treadmill Speed setting</td><td class="${td}">Override with the Speed buttons; check Settings &gt; In Workout</td></tr>
              <tr><td class="${td}">Your change is undone a minute later</td><td class="${td}">The next workout segment set a new speed</td><td class="${td}">Use a manual workout for a fixed speed</td></tr>
              <tr><td class="${td}">Console will not go past 10 or 12</td><td class="${td}">The model&rsquo;s top speed</td><td class="${td}">Check the listed range for your model</td></tr>
              <tr><td class="${td}">Top speed looks low, distance looks high</td><td class="${td}">Console set to metric (KPH)</td><td class="${td}">Switch the unit setting to standard</td></tr>
              <tr><td class="${td}">Number goes up, belt drags under your feet</td><td class="${td}">Power quality or an over-tight belt</td><td class="${td}">Check the surge suppressor, then belt tension</td></tr>
              <tr><td class="${td}">Speed reading wrong or drops to zero</td><td class="${td}">Speed sensor (reed switch and magnet) on older models</td><td class="${td}">Check the gap on models whose manual shows it; otherwise call</td></tr>
              <tr><td class="${td}">Runs, then the power goes off</td><td class="${td}">Tripped power switch or circuit</td><td class="${td}">Wait five minutes, reset the switch, check the outlet</td></tr>
              <tr><td class="${td}">Nothing helps</td><td class="${td}">Controller, drive motor, motor belt or wiring</td><td class="${td}">Contact Member Care with the model number</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'which-kind',
      heading: "First, Work Out Which Kind of “Won’t Speed Up” You Have",
      html: `          <p>
            The phrase covers four different problems, and the fixes do not overlap much. Spend two minutes sorting out
            which one you have before you pick up a hex key. Stand on the foot rails, clip the key to your clothes, and
            watch both the console and the belt.
           If yours is an XP 550s or XP 550e, our <a href="/proform-xp-550-treadmill-troubleshooting/">ProForm XP 550 treadmill troubleshooting</a> guide has the full manual steps, part key numbers and the demo-mode fix.
           If your XP 542 is stuck on incline or rushes to maximum when you switch it on, our <a href="/proform-xp-542-treadmill-troubleshooting/">ProForm XP 542 troubleshooting</a> guide walks through the manual's key-pull recalibration step by step.
           If yours is the folding PFTL96008 model, our <a href="/proform-680-lt-treadmill-troubleshooting/">ProForm 680 LT troubleshooting</a> guide has the manual's exact belt, breaker and incline steps.
           If your belt gets faster without you touching anything, our guide to a <a href="/proform-treadmill-speeds-up-on-its-own/">ProForm treadmill that speeds up on its own</a> sorts the cause by console type.
           Seeing a letter or code on the console? Our guide to <a href="/proform-treadmill-error-codes/" class="text-[#0F62FE] font-medium">ProForm treadmill error codes</a> shows that ProForm manuals print no numbered codes, and what d, E, CAL and DON actually mean. Own the Sears-era 735 CS? Our <a href="/proform-735-cs-treadmill/" class="text-[#0F62FE] font-medium">ProForm 735CS troubleshooting</a> guide gives that manual's 3 to 4 inch belt lift, two-bolt tracking turns and key-pull incline recalibration. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls.</p>
          <ol>
            <li><strong>The number will not go up.</strong> You press Speed increase and the speed setting stays where it
            is, or stops at a particular figure. This is almost always a setting, a workout or the model&rsquo;s top
            speed. Go to the iFIT and top-speed sections.</li>
            <li><strong>The number goes up, the belt does not follow.</strong> The display says 6 mph and the belt
            plainly is not doing 6 mph, or it slows each time a foot lands. ProForm&rsquo;s manuals call this
            &ldquo;the walking belt slows when walked on&rdquo;. Go to the power and belt sections.</li>
            <li><strong>The belt runs, then stops.</strong> The belt reaches speed, then the power goes off or the belt
            coasts to a stop. That is a separate entry in the manuals, &ldquo;the power turns off during use&rdquo;.
            See the runs-then-stops section and our page on a
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="text-[#0F62FE] font-medium">ProForm treadmill that stops after a few minutes</a>.</li>
            <li><strong>The speed reading is wrong.</strong> The belt seems right but the speed or distance on the
            console is jumpy, zero or clearly off. That points at the speed sensor. See the sensor section.</li>
          </ol>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The two-minute manual-mode test</h3>
          <p>
            The quickest way to split setting problems from hardware problems is a manual workout, where nothing but
            your own button presses changes the speed. On a touchscreen ProForm, the PFTL16925.1 manual says to touch
            <strong>Manual Start</strong> or press <strong>Start</strong>; the belt starts at a low speed and a warm-up
            begins. On an LCD ProForm such as the PFTL59721.0, press the <strong>Manual</strong> button if manual mode is
            not already selected, then <strong>Start</strong>; the belt starts at 1 mph.
          </p>
          <p>
            Now press Speed increase a step at a time. On the PFTL59721.0 each press adds 0.1 mph and holding the button
            moves it in 0.5 mph steps. That manual adds a note worth knowing: &ldquo;After you press the button, it may
            take a moment for the walking belt to reach the selected speed setting.&rdquo; The belt eases up to speed on
            purpose. A gap of a second or two is normal. A belt that never gets there is not.
          </p>
          <ul>
            <li><strong>Belt reaches each speed in manual mode:</strong> the motor, controller and belt are doing their
            job. The limit is in a workout, an iFIT setting or the units.</li>
            <li><strong>Belt reaches speed empty but drags when you walk:</strong> load problem. Power and belt
            tension.</li>
            <li><strong>Belt will not reach speed even with nobody on it:</strong> stop testing and go to the section on
            calling Member Care. Do not keep running it.</li>
          </ul>`,
    },
    {
      id: 'ifit-control',
      heading: 'iFIT Workouts, SmartAdjust and the Max Treadmill Speed Setting',
      html: `          <p>
            On any ProForm that runs iFIT, the workout is allowed to drive the treadmill. The PFTL16925.1 manual says
            that during an iFIT workout &ldquo;the speed and incline of the treadmill will change automatically
            according to the settings of the workout.&rdquo; That is the whole point of the classes, and it is also the
            most common reason a ProForm seems to refuse to go faster. Three iFIT behaviours cause it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">1. The next segment resets your speed</h3>
          <p>
            Older ProForm workouts run in segments. The PFTL99909.0 manual describes its built-in iFit workouts as 30
            one-minute segments and says that if a segment&rsquo;s speed is too high or too low you can override it
            with the Speed buttons, &ldquo;however, when the current segment of the workout ends, the treadmill will
            automatically adjust to the speed and incline settings for the next segment.&rdquo; If you speed up and the
            treadmill drops back a minute later, that is the workout, not a fault. If the belt instead gets faster when you have not asked it to, our page on a <a href="/treadmill-speeds-up-on-its-own/" class="text-[#0F62FE] font-medium">treadmill speeding up on its own</a> covers that symptom.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">2. You overrode the trainer, or SmartAdjust scaled you</h3>
          <p>
            On newer touchscreens a manual change hands control to you. The PFTL16925.1 manual says that to return to the
            programmed settings you touch <strong>Follow Workout</strong>. iFIT&rsquo;s SmartAdjust page (read
            8 Dec 2026) says SmartAdjust &ldquo;automatically scales your workout as you make adjustments to speed or
            incline&rdquo;, and that since August 2026 it also uses your recent workout history to set the starting level
            before the class begins. So a class can open slower than the trainer&rsquo;s plan, and stay that way, because
            of how you ran the last few. iFIT shows a pre-workout screen comparing your personalised settings with the
            trainer&rsquo;s. Check it before you press start.
          </p>
          <p>
            To switch SmartAdjust off during a workout, iFIT says to tap the screen and turn it off in the bottom right
            corner; you then follow the trainer-led workout. The PFTL16925.1 manual describes the same switch as the
            smart adjust toggle that appears when you touch an open part of the screen.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">3. A Max Treadmill Speed is set</h3>
          <p>
            This is the setting most owners do not know exists. iFIT&rsquo;s instructions, word for word in substance:
          </p>
          <ol>
            <li>Tap the three horizontal lines in the top left corner of the screen to open the side menu.</li>
            <li>Tap <strong>Settings</strong>, then <strong>In Workout</strong>.</li>
            <li>In the <strong>Personalized Training</strong> section, the toggle sets whether SmartAdjust starts on or
            off for your next workout.</li>
            <li>The same section lets you set a <strong>Max Treadmill Speed</strong>.</li>
          </ol>
          <p>
            iFIT says automatic adjustments &ldquo;will now consistently stay within this limit while SmartAdjust or
            ActivePulse are enabled, so your speed won&rsquo;t climb above the number you&rsquo;ve set.&rdquo; It adds that
            you can override it at any time during a workout. If a class always tops out at the same figure, look here
            first. Someone else in the household may have set it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">ActivePulse holds the speed down on purpose</h3>
          <p>
            The PFTL16925.1 manual says that with active pulse enabled, the console scales the intensity of the workout
            from your heart rate when you use a compatible heart rate monitor. Current ProForm Amazon listings describe
            ActivePulse as adjusting both speed and incline. If your heart rate is already in the target zone, the
            treadmill has no reason to go faster. Turn ActivePulse off, or use a manual workout, if you want to choose the
            speed yourself.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">iFIT behaviour</th>
                <th class="${th}">What it does to speed</th>
                <th class="${th}">How to take control back</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Workout segments (older iFit consoles)</td><td class="${td}">Each new segment sets its own speed</td><td class="${td}">Use a manual workout</td></tr>
              <tr><td class="${td}">Trainer-led class</td><td class="${td}">Trainer changes the speed for you</td><td class="${td}">Press Speed buttons to override</td></tr>
              <tr><td class="${td}">SmartAdjust</td><td class="${td}">Scales the class from your changes and recent history</td><td class="${td}">Toggle it off on screen or in Settings &gt; In Workout</td></tr>
              <tr><td class="${td}">Max Treadmill Speed</td><td class="${td}">Automatic changes stay at or under the limit</td><td class="${td}">Raise it, or override with the Speed buttons</td></tr>
              <tr><td class="${td}">ActivePulse</td><td class="${td}">Adjusts intensity to your heart rate</td><td class="${td}">Turn it off, or use a manual workout</td></tr>
            </tbody>
          </table></div>
          <p>
            iFIT notes that SmartAdjust is not available for manual workouts, which is why the manual-mode test above is
            such a clean check. If the membership is not worth it for you, our guide on
            <a href="/can-you-use-proform-without-ifit/" class="text-[#0F62FE] font-medium">using a ProForm without iFIT</a>
            explains what the console does on its own. For other iFIT screen problems, see
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a>.
          </p>`,
    },
    {
      id: 'top-speed',
      heading: 'Top Speed, km/h and Other Console Settings That Look Like Faults',
      html: `          <p>
            A ProForm that stops at 10 is not broken if 10 is its top speed. Here are the speed ranges on current ProForm
            Amazon listings, read on 8 December 2026:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Speed range (per listing)</th>
                <th class="${th}">Incline range (per listing)</th>
                <th class="${th}">Price (Amazon, 8 Dec 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">ProForm Carbon TL</td><td class="${td}">0&ndash;10 mph</td><td class="${td}">0&ndash;10%</td><td class="${td}">$599.00</td></tr>
              <tr><td class="${td}">ProForm Carbon TLS</td><td class="${td}">0&ndash;10 mph</td><td class="${td}">0&ndash;12%</td><td class="${td}">$754.97</td></tr>
              <tr><td class="${td}">ProForm Carbon T7</td><td class="${td}">0&ndash;10 mph</td><td class="${td}">0&ndash;10%</td><td class="${td}">$1,399.99</td></tr>
              <tr><td class="${td}">ProForm Carbon TLX</td><td class="${td}">0&ndash;12 mph</td><td class="${td}">0&ndash;12%</td><td class="${td}">$999.00</td></tr>
              <tr><td class="${td}">ProForm Carbon Pro 2000</td><td class="${td}">0&ndash;12 mph</td><td class="${td}">0&ndash;12%</td><td class="${td}">$1,299.00</td></tr>
              <tr><td class="${td}">ProForm Carbon Pro 9000</td><td class="${td}">0&ndash;12 mph</td><td class="${td}">0&ndash;12%</td><td class="${td}">$1,599.00</td></tr>
              <tr><td class="${td}">ProForm Pro 2000</td><td class="${td}">0&ndash;12 mph</td><td class="${td}">&minus;3% to 12%</td><td class="${td}">$1,264.59</td></tr>
              <tr><td class="${td}">ProForm Pro 9000</td><td class="${td}">0&ndash;12 mph</td><td class="${td}">&minus;3% to 12%</td><td class="${td}">$1,776.05</td></tr>
            </tbody>
          </table></div>
          <p>
            Older ProForms vary more. The manual for the PFTL30012.0, sold as the Boston <a href="/best-treadmills-for-marathon-training/" class="text-[#0F62FE] font-medium" data-autolink>Marathon treadmill</a>, advertises a
            15.0 mph top speed on a standard 120-volt, 15-amp plug. If you own an older or a store-exclusive model, find the
            model number on the serial number decal on the frame and check its own manual or listing. The name on the
            console is not enough. Our <a href="/best-proform-treadmills/" class="text-[#0F62FE] font-medium">best ProForm treadmills</a>
            guide compares the current line.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Kilometres per hour</h3>
          <p>
            Every ProForm manual we read says the console can show speed and distance in standard or metric units. On
            LCD consoles such as the PFTL59721.0, PFTL67723.2 and PFTL79925.1 the setting is a screen in the settings mode
            labelled with the unit: select <strong>Std</strong> for miles or <strong>Met</strong> for kilometres. On the
            PFTL59721.0 you open settings with the gear button, press Stop repeatedly to reach the unit screen, and
            press Speed increase to change it. The PFTL79925.1 also has an <strong>St/M</strong> button for switching the
            units of the workout displays. On touchscreens such as the PFTL16925.1, the unit is under Equipment Info or
            Equipment Settings in the settings menu.
          </p>
          <p>
            A console left in metric shows a bigger number for the same belt speed, so 16 km/h is about 10 mph and
            19.3 km/h about 12 mph. If your treadmill seems to cap out at a strange figure, or the distance seems too
            high for your pace, check the unit. Our <a href="/treadmill-speed-chart-km-h/" class="text-[#0F62FE] font-medium">treadmill speed chart in km/h</a>
            converts every setting.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Numbered speed buttons in metric</h3>
          <p>
            LCD ProForms let you pick a decimal speed by pressing two numbered buttons in a row, for example 3 then 5 for
            3.5 mph. The PFTL59721.0, PFTL67723.2 and PFTL12820.8 manuals all add the same note: this
            &ldquo;will not function&rdquo; when the console is set to metric units. A numbered button that seems to do
            nothing may be a metric console, not a faulty keypad.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Demo mode</h3>
          <p>
            Several ProForm consoles have a store display demo mode. The PFTL59721.0 manual says that with it on, the
            console will not turn off and the display will not reset when you finish. If your displays stay lit after
            the key comes out, the manuals say demo mode is on. Turn it off in the settings mode (<strong>Doff</strong> on
            the PFTL59721.0) before you troubleshoot anything else, because a console in demo mode does not behave
            normally. On the older PFTL99909.0, holding Stop for a few seconds turns it off. For a console that is blank, dim or showing the wrong numbers, see <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">our ProForm display troubleshooting guide</a>.
          </p>`,
    },
    {
      id: 'power',
      heading: 'The Surge Suppressor and the Circuit',
      html: `          <p>
            When the belt slows under you, the first fix in every current ProForm manual we read is the same:
            &ldquo;Use only a surge suppressor that meets all of the specifications&rdquo; in the manual. That is unusual
            advice, and owners tend to skip it because the treadmill runs fine without one. The manuals explain why it
            matters. The PFTL16925.1 manual says voltage surges, spikes and noise interference can come from weather or
            from other appliances switching on and off, and that &ldquo;failure to use a properly functioning surge
            suppressor could result in damage to the control system of the treadmill and serious injury to users.&rdquo; The same suppressor is one of the first checks in our guide to a <a href="/proform-treadmill-wont-turn-on/" class="text-[#0F62FE] font-medium">ProForm treadmill that won’t turn on</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Requirement (PFTL16925.1 manual)</th>
                <th class="${th}">What it means in practice</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">UL 1449 listed as a transient voltage surge suppressor (TVSS)</td><td class="${td}">Look for the UL 1449 listing on the box, not just &ldquo;surge protector&rdquo;</td></tr>
              <tr><td class="${td}">UL suppressed voltage rating of 400 volts or less</td><td class="${td}">Lower is better; above 400 does not meet the spec</td></tr>
              <tr><td class="${td}">Minimum surge dissipation of 450 joules</td><td class="${td}">450 joules or more</td></tr>
              <tr><td class="${td}">Electrically rated for 120 volts AC and 15 amps</td><td class="${td}">A light-duty strip may not qualify</td></tr>
              <tr><td class="${td}">A monitoring light</td><td class="${td}">The light shows whether it is still protecting</td></tr>
              <tr><td class="${td}">Grounded outlet, nominal 120-volt circuit, 15 amps or more</td><td class="${td}">Nothing else on the circuit except low-power devices such as phone chargers</td></tr>
            </tbody>
          </table></div>
          <p>
            The older PFTL99909.0 manual specifies a <em>single-outlet</em> surge suppressor in its fix for a belt that
            slows. Our <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector guide</a>
            explains the ratings and how to read a label.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Shared circuits, AFCI and GFCI outlets</h3>
          <p>
            A treadmill on the same circuit as a space heater, a freezer or a window air conditioner is sharing the
            current it needs at speed. The manuals ask for a circuit with nothing else on it but low-power devices. If
            your belt drags only at certain times of day, or when something else switches on, suspect the circuit.
          </p>
          <p>
            Two outlet types get special mention. The PFTL59721.0 and PFTL16925.1 manuals say that if the treadmill is on
            an AFCI-equipped outlet and the breaker trips repeatedly, you should see the front cover of the manual to buy
            an arc filter. The PFTL30012.0 manual says that treadmill &ldquo;is not compatible with GFCI-equipped outlets
            and may not be compatible with AFCI-equipped outlets.&rdquo; See our guides to a
            <a href="/treadmill-gfci-outlet/" class="text-[#0F62FE] font-medium">treadmill on a GFCI outlet</a> and a
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>,
            and do not use an extension cord as a fix; our
            <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">treadmill extension cord</a> page
            explains why.
          </p>`,
    },
    {
      id: 'belt-tension',
      heading: 'The Belt Slows When You Walk on It: Tension and Lubricant',
      html: `          <p>
            After the surge suppressor, ProForm&rsquo;s second fix for &ldquo;the walking belt slows when walked on&rdquo;
            is belt tension, and the direction surprises people. The manuals do not tell you to tighten the belt. They
            tell you to loosen it. The PFTL59721.0 manual says: &ldquo;If the walking belt is overtightened, treadmill
            performance may decrease and the walking belt may become damaged.&rdquo; An over-tight belt adds drag at the
            rollers on every stride, and the motor has to fight it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How ProForm says to check and loosen it</h3>
          <ol>
            <li>Remove the key and <strong>unplug the power cord</strong>.</li>
            <li>Lift each edge of the walking belt at the middle of the deck. On most current models the manuals say a
            properly tightened belt lifts <strong>2 to 3 inches (5 to 7 cm)</strong> off the walking platform.</li>
            <li>If it is tighter than that, use the hex key to turn <strong>both</strong> idler roller screws at the rear
            of the treadmill <strong>counterclockwise, 1/4 of a turn</strong>.</li>
            <li>Keep the belt centred. Turn both screws by the same amount.</li>
            <li>Plug in, insert the key, and walk on the treadmill for a few minutes. Repeat until the belt is properly
            tightened.</li>
          </ol>
          <p>
            One older manual is different. The PFTL30012.0 (Boston Marathon) tells you to raise the incline to 20 percent
            first, then unplug, and says a correctly tightened belt lifts <strong>3 to 4 inches (8 to 10 cm)</strong>. That
            is why you need your own model&rsquo;s manual: a figure from another ProForm can leave your belt too tight or
            too loose.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual (model no.)</th>
                <th class="${th}">Belt lift at each edge</th>
                <th class="${th}">Fix for a belt that slows</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">PFTL16925.1</td><td class="${td}">2&ndash;3 in. (5&ndash;7 cm)</td><td class="${td}">Surge suppressor, loosen 1/4 turn, no added lubricant, then Member Care</td></tr>
              <tr><td class="${td}">PFTL59721.0</td><td class="${td}">2&ndash;3 in. (5&ndash;7 cm)</td><td class="${td}">Same four steps</td></tr>
              <tr><td class="${td}">PFTL79925.1, PFTL67723.2, PFTL12820.8</td><td class="${td}">2&ndash;3 in. (5&ndash;7 cm)</td><td class="${td}">Same four steps</td></tr>
              <tr><td class="${td}">PFTL99909.0 (older)</td><td class="${td}">2&ndash;3 in. (5&ndash;7 cm)</td><td class="${td}">Single-outlet surge suppressor, loosen 1/4 turn, then customer care</td></tr>
              <tr><td class="${td}">PFTL30012.0 (Boston Marathon)</td><td class="${td}">3&ndash;4 in. (8&ndash;10 cm), incline at 20% first</td><td class="${td}">Surge suppressor, loosen 1/4 turn, no added lubricant, then customer care</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Slowing versus slipping</h3>
          <p>
            ProForm&rsquo;s manuals keep two belt symptoms apart. A belt that <strong>slows</strong> when walked on gets
            loosened. A belt that <strong>slips</strong>, where the motor and front roller keep turning but the belt
            hesitates or jerks under your foot, gets tightened: both idler roller screws clockwise 1/4 turn, to the same 2
            to 3 inch lift. Doing the wrong one makes the problem worse. If you cannot tell which you have, see our guides
            to a <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">treadmill belt that slows when you step on it</a>
            and <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Do not lubricate it yourself</h3>
          <p>
            This is where ProForm differs from most other brands. The PFTL59721.0 manual says the treadmill has a walking
            belt coated with high-performance lubricant and warns: &ldquo;Never apply silicone spray or other substances to
            the walking belt or the walking platform unless instructed to do so by an authorized service
            representative. Such substances may deteriorate the walking belt and cause excessive wear.&rdquo; If you
            suspect the belt needs more lubricant, the manual sends you to customer care. Generic advice to lubricate a
            dragging deck, including on our
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a>
            page, does not override your ProForm manual.
          </p>`,
    },
    {
      id: 'speed-sensor',
      heading: 'Speed Reading Wrong or Dropping to Zero: The Reed Switch and Magnet',
      html: `          <p>
            ProForm treadmills measure belt speed at the front of the machine. On older models the parts list names the
            pieces: the PFTL99909.0 and PFTL30012.0 parts lists include a <strong>Reed Switch</strong> and a
            <strong>Magnet</strong>. The magnet sits on the drive pulley and passes the reed switch once a turn, and the
            console counts the pulses. If the magnet moves or the gap opens up, the console gets bad pulses, and the
            speed display goes wrong.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The procedure in the PFTL99909.0 manual</h3>
          <p>
            The PFTL99909.0 manual lists this under &ldquo;The displays of the console do not function properly&rdquo;.
            It is the only speed sensor procedure in the ProForm manuals we read, and it is written for that model:
          </p>
          <ol>
            <li>Set the incline to 5 percent. Remove the key and unplug the power cord.</li>
            <li>With a helper, carefully tip down the uprights. Remove the two screws in the bottom of the belly pan if
            there are any (the manual says you need a Phillips screwdriver with a shaft at least 5 inches long), then
            raise the uprights.</li>
            <li>Remove the three #8 x 3/4&Prime; screws and carefully pivot the motor hood off.</li>
            <li>Find the reed switch and the magnet on the left side of the pulley. Turn the pulley until the magnet lines
            up with the reed switch.</li>
            <li>Check that the gap between them is about <strong>1/8 inch (3 mm)</strong>. If not, loosen the screw, move
            the reed switch slightly and retighten.</li>
            <li>Refit the motor hood and screws, then run the treadmill for a few minutes to check for a correct speed
            reading.</li>
          </ol>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Newer ProForms: leave the hood on</h3>
          <p>
            The current manuals we read (PFTL16925.1, PFTL59721.0, PFTL79925.1) do not name a reed switch in their parts
            lists and have no speed sensor procedure. They also say, in their safety precautions, &ldquo;Never remove the
            motor hood unless instructed to do so by an authorized service representative.&rdquo; On those models, a
            speed reading that drops to zero or jumps around is a Member Care call, not a screwdriver job. Note what the
            console shows and film it. Our general
            <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium">treadmill speed sensor</a> guide explains
            the symptoms, and our guide to
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">whether your treadmill speed is accurate</a>
            shows how to time the belt yourself with the power on and you off the deck.
          </p>`,
    },
    {
      id: 'runs-then-stops',
      heading: 'ProForm Treadmill Runs Then Stops',
      html: `          <p>
            &ldquo;Proform treadmill runs then stops&rdquo; is one of the searches on our main troubleshooting page, and it
            is a different fault from a treadmill that will not speed up. ProForm&rsquo;s manuals file it under
            &ldquo;The power turns off during use&rdquo;, and the steps in the PFTL59721.0 manual are:
          </p>
          <ol>
            <li>Check the power switch on the frame near the cord. If it has tripped, wait <strong>five minutes</strong> and
            then press it back in.</li>
            <li>Make sure the power cord is plugged in. If it is, unplug it, wait five minutes, and plug it back in.</li>
            <li>Remove the key from the console and reinsert it.</li>
            <li>If it still will not run, contact customer care.</li>
          </ol>
          <p>
            Three non-faults stop a ProForm too. The key and clip stop the belt whenever the key is pulled from the
            console, which is the point of it. A built-in or iFIT workout ends and the belt slows to a stop when the last
            segment ends. And older iFit consoles stop the workout when you press Stop; the PFTL99909.0 manual says
            pressing Start or Speed increase restarts the belt at 1 mph. Our page on a
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="text-[#0F62FE] font-medium">ProForm treadmill that stops after a few minutes</a>
            goes through power switches, outlets and overheating in detail.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What about error codes?</h3>
          <p>
            One search asks about a ProForm that &ldquo;starts and stops&rdquo; with &ldquo;code 4&rdquo;. None of the
            ProForm user&rsquo;s manuals we read lists a numbered error code for speed or the drive motor. We will not
            print a code list from unofficial sources: ProForm has made many consoles, and the same code does not mean the
            same thing on all of them. Write down the code exactly, note when it appears (at power-up, on start, or at
            speed), and give it to Member Care with your model number.
          </p>`,
    },
    {
      id: 'firmware-weight',
      heading: 'Firmware, User Weight and Other Things to Rule Out',
      html: `          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Update the console</h3>
          <p>
            ProForm&rsquo;s touchscreens check for firmware updates when you first set them up, and the PFTL16925.1
            manual says new settings or features may not be described in the manual as a result. It tells you to check
            regularly under <strong>Maintenance &gt; Update</strong>, and warns: &ldquo;do not press the power switch or
            unplug the power cord while the firmware is being updated.&rdquo; iFIT also tells owners to run the latest
            software before using SmartAdjust. On the older PFTL30012.0, the fix for &ldquo;The iFit mode does not
            function correctly&rdquo; is to make sure the treadmill has the most current firmware. If speed changes from
            iFIT are erratic but manual mode is fine, update first.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">User weight</h3>
          <p>
            Every manual gives a maximum user weight, and it varies by model more than people expect. A machine run near
            or over its limit has to work harder at every footstrike, and that load shows up first as a belt that drags at
            speed.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual (model no.)</th>
                <th class="${th}">Maximum user weight (per manual)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">PFTL99909.0</td><td class="${td}">275 lbs. (125 kg)</td></tr>
              <tr><td class="${td}">PFTL59721.0, PFTL79925.1, PFTL12820.8</td><td class="${td}">300 lbs. (136 kg)</td></tr>
              <tr><td class="${td}">PFTL67723.2</td><td class="${td}">300 lbs. (135 kg)</td></tr>
              <tr><td class="${td}">PFTL16925.1</td><td class="${td}">350 lbs. (159 kg)</td></tr>
              <tr><td class="${td}">PFTL30012.0 (Boston Marathon)</td><td class="${td}">400 lbs. (181 kg)</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Speed up in small steps</h3>
          <p>
            The PFTL16925.1 precautions say: &ldquo;The treadmill is capable of high speeds. Adjust the speed in small
            increments to avoid sudden jumps in speed.&rdquo; The PFTL59721.0 and PFTL16925.1 manuals both say the quick or
            numbered speed buttons change the belt speed gradually until it reaches the setting, not instantly. That short ramp is by design and protects you as much as the
            motor.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The incline is part of the same system</h3>
          <p>
            If the incline is also misbehaving, the shared parts (the console, the upright wire and the controller) are
            more likely than the drive motor. Calibrate the incline first, as described in our
            <a href="/proform-incline-not-working/" class="text-[#0F62FE] font-medium">ProForm incline not working</a>
            guide, and note whether speed and incline failed together when you call. A full power cycle is in our guide to
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">resetting a ProForm treadmill</a>.
          </p>`,
    },
    {
      id: 'member-care',
      heading: 'When It Is the Controller or Motor: Member Care and Warranty',
      html: `          <p>
            Every ProForm troubleshooting entry for a belt that still slows ends the same way: contact customer care. The
            manuals stop there because the remaining causes are inside the motor hood. The parts lists in the current
            manuals name the parts involved:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Part (as named in the parts list)</th>
                <th class="${th}">What it does</th>
                <th class="${th}">Signs it may be involved</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Controller</td><td class="${td}">Powers the drive and incline motors from the console&rsquo;s commands</td><td class="${td}">Belt will not reach speed with nobody on it; speed and incline faults together</td></tr>
              <tr><td class="${td}">Drive Motor</td><td class="${td}">Turns the belt</td><td class="${td}">Labours, smells hot or hums at speed after the belt and power checks</td></tr>
              <tr><td class="${td}">Motor Belt</td><td class="${td}">Links the motor to the front roller pulley</td><td class="${td}">Motor sound rises but the walking belt lags</td></tr>
              <tr><td class="${td}">Upright Wire</td><td class="${td}">Carries signals between console and base</td><td class="${td}">Faults started after a move or fold; several functions fail</td></tr>
              <tr><td class="${td}">Reed Switch and Magnet (older models)</td><td class="${td}">Speed sensing</td><td class="${td}">Speed display wrong or zero</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Check the warranty first.</strong> The PFTL16925.1 manual warrants the frame for ten years, parts for two
            years, and the tablet and labor for one year. The PFTL59721.0 manual gives ten years on the frame and one year
            on parts and labor. Both run only to the original purchaser, and the PFTL16925.1 says warranty repairs must be
            preauthorized by iFIT.
          </p>
          <p>
            <strong>How to reach Member Care.</strong> The PFTL16925.1 manual sends owners to my.iFIT.com or
            1-833-680-IFIT (1-833-680-4348). Older manuals list other numbers, and the website is the safer route. Have
            this ready:
          </p>
          <ul>
            <li>the model and serial numbers from the serial number decal on the frame;</li>
            <li>proof of purchase with the date;</li>
            <li>what you have ruled out: manual mode, Max Treadmill Speed, units, surge suppressor, belt lift;</li>
            <li>a short phone video of the console and belt as you press Speed increase, with and without someone on it.</li>
          </ul>
          <p>
            Out of warranty, our <a href="/proform-treadmill-repair/" class="text-[#0F62FE] font-medium">ProForm treadmill repair</a>
            guide covers your options, and our guides to the
            <a href="/treadmill-motor-control-board/" class="text-[#0F62FE] font-medium">treadmill motor control board</a>
            and <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a>
            help you judge whether a repair is worth it.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Where This Guide Comes From',
      html: `          <p>
            We did not test any treadmill for this guide. Every procedure comes from a ProForm user&rsquo;s manual or an
            iFIT page, read on 8 December 2026:
          </p>
          <ul>
            <li>ProForm user&rsquo;s manuals for model numbers PFTL16925.1, PFTL79925.1 and PFTL12820.8 (PDFs hosted by
            Lowe&rsquo;s), PFTL59721.0 and PFTL67723.2 (PDFs hosted by Costco), and the older PFTL99909.0 and
            PFTL30012.0 (PDFs in the Internet Archive).</li>
            <li>iFIT&rsquo;s article &ldquo;Introducing SmartAdjust&rdquo; on ifit.com, including the Max Treadmill Speed
            setting.</li>
            <li>Speed ranges, incline ranges and prices from Amazon listings, 8 December 2026.</li>
          </ul>
          <p>
            proform.com&rsquo;s support pages returned &ldquo;too many requests&rdquo; errors when we tried to load them.
            If ProForm publishes a newer procedure for your model there, follow it.
          </p>`,
    },
  ],
  faqs: [
    {
      q: "Pro-Form treadmill won't speed up: why?",
      a: `Usually because something other than you is setting the speed. An iFIT workout, SmartAdjust, ActivePulse or a Max Treadmill Speed set in iFIT's Settings > In Workout can all hold it down. Start a manual workout and press Speed increase: if the belt speeds up there, the hardware is fine. Also check your model's top speed and that the console is not in metric.`,
    },
    {
      q: 'Why is my ProForm treadmill speed control not working?',
      a: `If the buttons change the number but the belt does not follow, ProForm's manuals list two fixes: a surge suppressor that meets the manual's specification, and loosening an over-tight belt by turning both idler roller screws a quarter turn counterclockwise. If the buttons do nothing at all, check that demo mode is off and the key is fully in, then contact Member Care.`,
    },
    {
      q: 'Why does my ProForm treadmill slow down when I walk on it?',
      a: `ProForm's manuals blame power quality and belt tension. Use a UL 1449 surge suppressor rated 400 volts or less and at least 450 joules, on a grounded 15-amp circuit with nothing heavy on it. Then check that each belt edge lifts 2 to 3 inches off the deck on most models, and do not add lubricant unless iFIT service tells you to.`,
    },
    {
      q: 'Why does my ProForm treadmill run then stop?',
      a: `ProForm's manuals treat this as the power turning off during use. Check the power switch by the cord, and if it has tripped, wait five minutes before pressing it back in. Unplug for five minutes, reseat the key and try again. If it keeps stopping, check the outlet type and contact Member Care.`,
    },
    {
      q: "Why won't the iFIT treadmill control my speed automatically?",
      a: `Usually because you overrode the workout, which hands control to you until you tap Follow Trainer or Follow Workout. A Max Treadmill Speed set in iFIT also stops automatic changes going above that number. SmartAdjust is not available in manual workouts, and iFIT says your machine should run the latest software.`,
    },
    {
      q: 'What is the top speed of a ProForm treadmill?',
      a: `It depends on the model. Amazon listings on 8 December 2026 give 10 mph for the Carbon TL, Carbon TLS and Carbon T7, and 12 mph for the Carbon TLX, Carbon Pro 2000, Carbon Pro 9000, Pro 2000 and Pro 9000. The older Boston Marathon model (PFTL30012.0) was sold with a 15 mph top speed.`,
    },
    {
      q: 'How do I change my ProForm from km/h to mph?',
      a: `On LCD consoles, open the settings mode with the gear or settings button, press Stop until the unit screen appears, and select Std for miles or Met for kilometres. On touchscreens, open Settings and look under Equipment Info or Equipment Settings. Numbered speed buttons do not work for decimal speeds in metric on several models.`,
    },
  ],
  mistakesHeading: "Common Mistakes When a ProForm Won't Speed Up",
  mistakesIntro: 'These four turn a settings problem into a repair bill.',
  mistakes: [
    {
      title: 'Ordering a motor before trying manual mode',
      body: 'If the belt speeds up normally in a manual workout, the motor and controller are fine and the limit is in an iFIT workout, SmartAdjust or the Max Treadmill Speed setting. Run the two-minute manual test before buying any part.',
    },
    {
      title: 'Tightening a belt that slows',
      body: 'ProForm manuals say an overtightened belt decreases performance and can damage the belt. For a belt that slows when walked on, the fix is to loosen both idler roller screws a quarter turn until each edge lifts 2 to 3 inches on most models. Tightening is for a belt that slips.',
    },
    {
      title: 'Spraying silicone on the deck',
      body: 'ProForm belts come coated with lubricant, and the manuals say never to apply silicone spray or other substances unless an authorized service representative tells you to. Call Member Care if you think it needs more.',
    },
    {
      title: 'Plugging into a basic power strip or extension cord',
      body: 'ProForm asks for a UL 1449 surge suppressor rated 400 volts or less, at least 450 joules, 120 V and 15 A, with a monitoring light, on a grounded 15-amp circuit. A light-duty strip or long extension cord can leave the belt dragging at speed.',
    },
  ],
  relatedHeading: 'Related ProForm and Speed Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Safety key, resets, belt, incline and iFIT faults, in order.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'All brands',
      title: "Treadmill Won't Speed Up",
      blurb: 'Speed caps, power, belt drag, sensors and motors on any treadmill.',
      url: '/treadmill-wont-speed-up/',
    },
    {
      kicker: 'ProForm',
      title: 'ProForm Treadmill Stops After a Few Minutes',
      blurb: 'Power switch, outlets, the key and overheating.',
      url: '/proform-treadmill-stops-after-a-few-minutes/',
    },
    {
      kicker: 'Sensor',
      title: 'Treadmill Speed Sensor',
      blurb: 'Symptoms, safe checks and replacement of the speed sensor.',
      url: '/treadmill-speed-sensor/',
    },
    {
      kicker: 'ProForm',
      title: 'ProForm Incline Not Working',
      blurb: 'The three calibration methods, by console.',
      url: '/proform-incline-not-working/',
    },
    {
      kicker: 'How-to',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'Power cycle, console resets and calibration.',
      url: '/how-to-reset-proform-treadmill/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">If your ProForm will not speed up, test it in a manual workout before anything else.</strong>
            If the belt speeds up there, the limit is a setting: an iFIT workout or segment, SmartAdjust, ActivePulse, a
            Max Treadmill Speed under Settings &gt; In Workout, a console set to km/h, or a model that tops out at 10 mph.
            Fix those in a few taps.`,
    `If the number climbs but the belt drags under you, follow ProForm&rsquo;s own order: a surge suppressor that
            meets the manual&rsquo;s specification on a clean 15-amp circuit, then loosen an over-tight belt a quarter turn
            at a time, and never add lubricant yourself. If it still will not hold speed, or will not reach speed with
            nobody on it, stop using it and call Member Care with your model number. Our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm treadmill troubleshooting</a>
            guide covers the rest of the machine, and our
            <a href="/proform-treadmill-repair/" class="text-[#5AA9FF] font-bold no-underline">ProForm repair guide</a>
            explains your options when it needs a part.`,
  ],
};
