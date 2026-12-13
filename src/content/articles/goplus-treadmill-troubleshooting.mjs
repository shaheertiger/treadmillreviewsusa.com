const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const A = (href, text) => `<a href="${href}" class="text-[#0F62FE] font-medium">${text}</a>`;

export default {
  slug: 'goplus-treadmill-troubleshooting',
  title: 'Goplus Treadmill Troubleshooting: E01 to E07, Remote and Belt',
  description:
    'Goplus treadmill not working? Seat the safety key (E07 means it is out), re-pair the remote by holding start/stop for 3 seconds, then check the belt and fuse.',
  crumbLabel: 'Goplus Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 13, 2026',
  published: '2026-12-01',
  modified: '2026-12-13',
  socialProof: '1.0k',
  h1: ['Goplus Treadmill Troubleshooting:', 'Power, Remote Pairing, Error Codes and Belt'],
  standfirst:
    'Most Goplus and Costway walking-pad faults come down to five things: a safety key that has dropped out (the SuperFit shows E07), a remote that has lost its pairing or has no battery, a blown fuse, a belt that is loose or drifting, or a dry deck. Here is the order to check them in, what Costway&rsquo;s own SuperFit manual says each code from E01 to E07 means, and how to use the 365-day Costway Care warranty when a part has failed.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Error Codes E01 to E07', href: '#error-codes' },
  ],
  tags: [
    'goplus treadmill troubleshooting',
    'goplus treadmill',
    'goplus 2-in-1 treadmill',
    'goplus treadmill remote not working',
    'goplus treadmill not turning on',
    'goplus treadmill e07',
    'costway treadmill troubleshooting',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Goplus is a house brand of Costway, the California retailer based in Fontana, and most Goplus
          treadmills sold today are thin folding walking pads or the SuperFit 2-in-1, a pad with a handrail
          that folds up to unlock a running mode. They have no buttons on the deck: you drive them with a
          small remote, and on some versions with the Gymax app. That makes a few faults unusually common,
          above all a remote that will not start the belt. This guide is built on the US user&rsquo;s manual
          for the SuperFit SP37514, which Costway links from its own product page, on Costway&rsquo;s product,
          warranty, returns and contact pages, and on a Costway blog article about belt adjustment, all read
          on 1 December 2026. We have not tested a Goplus treadmill. Goplus sells several versions under
          near-identical names, so where a step comes from the SP37514 manual we say so, and the manual that
          came with your own machine is the final word.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Push the safety key fully onto its magnet, check the power switch beside the cord at the
            front of the base, put a fresh CR2032 battery in the remote and re-pair it, then plug the treadmill
            straight into a grounded wall outlet on its own circuit.</strong> That clears most <a href="/goplus-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Goplus treadmills</a>
            that will not start. If it does not, match your symptom below.
          </p>
          <ul>
            <li><strong>Dead, nothing on the display:</strong> plug, <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>, safety key, then the fuse beside the power switch (the SP37514 manual specifies a 125V/15A, 5 x 20 mm fuse).</li>
            <li><strong>Display lights but the remote does nothing:</strong> new CR2032 battery, then pair: pull the safety key, and within 10 seconds aim the remote at the display and hold start/stop for about 3 seconds until it beeps.</li>
            <li><strong>E07 on the display:</strong> the safety key is off. Every other code from E01 to E06 points at wiring, the controller or the motor, which is a warranty job.</li>
            <li><strong>Will not go above about 2.5 mph:</strong> on the SuperFit that is walking mode, not a fault. Raise and lock the handrail for the 7.5 mph running mode.</li>
            <li><strong>Belt slips or drifts:</strong> half a turn at a time on the rear bolts with the 6 mm Allen key, and check the deck is lubricated with silicone oil.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Most likely cause</th>
                <th class="${th}">First fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Completely dead</td><td class="${td}">Plug, power switch, safety key, fuse</td><td class="${td}">Check the switch and key; then the fuse beside the switch</td></tr>
              <tr><td class="${td}">Display on, belt will not start</td><td class="${td}">Remote battery or pairing</td><td class="${td}">New CR2032; re-pair with the key out</td></tr>
              <tr><td class="${td}">E07</td><td class="${td}">Safety key off</td><td class="${td}">Put the key back in its position under the display</td></tr>
              <tr><td class="${td}">E01 to E06</td><td class="${td}">Wiring, controller or motor</td><td class="${td}">Power cycle once; then contact Costway</td></tr>
              <tr><td class="${td}">Stops mid-walk</td><td class="${td}">Key pulled, overload, shared circuit</td><td class="${td}">Clip the key well; own 15A circuit; lubricate</td></tr>
              <tr><td class="${td}">Belt slips</td><td class="${td}">Belt loose, or too tight, or dry deck</td><td class="${td}">Half a turn on both rear bolts; check lubricant</td></tr>
              <tr><td class="${td}">Belt runs to one side</td><td class="${td}">Uneven floor or uneven footfall</td><td class="${td}">Run empty for a few minutes; then half-turn adjustments</td></tr>
              <tr><td class="${td}">Stuck at walking speed</td><td class="${td}">Handrail folded (walking mode)</td><td class="${td}">Raise and lock the riser for running mode</td></tr>
            </tbody>
          </table></div>
          <p>
            If anything smells hot, the belt keeps moving after you pull the safety key, or the power cord is
            damaged, unplug the treadmill and contact Costway. For the same checks on other brands, see our
            ${A('/walking-pad-not-working/', 'walking pad not working guide')}.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'First, Which Goplus Treadmill Do You Have?',
      html: `          <p>
            Goplus reuses almost the same listing title, &ldquo;Goplus 2 in 1 Folding Treadmill, 2.25HP
            Superfit&rdquo;, across several versions, and they do not all behave the same way. That matters for
            troubleshooting: a speed limit that is normal on one version would be a fault on another. The model
            number is printed on the manual&rsquo;s cover (the one used for this guide says &ldquo;TREADMILL
            SP37514&rdquo;) and on the label on the machine; Costway&rsquo;s own pages also use a separate
            eight-digit item number. Here is what the sources we read on 1 December 2026 state.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Version (source)</th>
                <th class="${th}">Speed, rail down / rail up</th>
                <th class="${th}">Belt, capacity</th>
                <th class="${th}">Price seen</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">SuperFit 2-in-1, SP37514 (US manual)</td><td class="${td}">0.6 to 2.5 mph / 0.6 to 7.5 mph</td><td class="${td}">40 x 16 in, 265 lb</td><td class="${td}">Not stated in the manual</td></tr>
              <tr><td class="${td}">2.25HP 2-in-1 with APP, speaker and remote (Costway product page)</td><td class="${td}">0.6 to 2.5 mph / 0.6 to 7.5 mph</td><td class="${td}">39.3 x 16 in, 265 lb</td><td class="${td}">$189.99 (Costway, 1 Dec 2026)</td></tr>
              <tr><td class="${td}">Goplus 2-in-1 SuperFit, ASIN B0C6KT2B35 (Amazon listing)</td><td class="${td}">0.6 to 2.5 mph / 0.6 to 7.5 mph</td><td class="${td}">39.3 x 16 in, 265 lb</td><td class="${td}">$189.99 (Amazon, 1 Dec 2026)</td></tr>
              <tr><td class="${td}">Goplus 2-in-1 SuperFit, ASIN B07ZRSBP5S (Amazon listing)</td><td class="${td}">1 to 4 km/h / 1 to 12 km/h</td><td class="${td}">40 x 16 in, capacity not stated in the bullets</td><td class="${td}">$119.99 (Amazon, 1 Dec 2026)</td></tr>
              <tr><td class="${td}">2.25 HP Walking Pad with LED Display and Remote (Costway product page)</td><td class="${td}">0.6 to 3.8 mph, no rail</td><td class="${td}">36.6 x 16 in, 265 lb</td><td class="${td}">$129.99, out of stock (Costway, 1 Dec 2026)</td></tr>
            </tbody>
          </table></div>
          <p>
            Two practical points follow. First, if your 2-in-1 stops accelerating at about 2.5 mph (or 4 km/h on
            the metric version), check the handrail before you suspect the motor; the speed cap is designed in,
            as the next sections explain. Second, the SP37514 manual is the most detailed Goplus manual we could
            obtain, and it is the one Costway links from its own 2-in-1 product page, so its fault table is a
            good guide for the close siblings, but a walking pad with a different controller may use different
            codes or none. If you are still choosing between versions, our
            ${A('/goplus-2-in-1-treadmill/', 'Goplus 2-in-1 treadmill review')} compares them and records the
            warranty differences by seller.
          </p>`,
    },
    {
      id: 'wont-turn-on',
      heading: 'Goplus Treadmill Will Not Turn On',
      html: `          <p>
            The SP37514 manual&rsquo;s fault table, under &ldquo;Common failures and processing method&rdquo;,
            lists five causes for &ldquo;treadmill don&rsquo;t work&rdquo;, and they are worth checking in exactly
            that order, because the first three cost nothing.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Possible cause (manual)</th>
                <th class="${th}">Maintenance method (manual)</th>
                <th class="${th}">What that means in practice</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Not connected</td><td class="${td}">Put plug to insert socket</td><td class="${td}">The cord plugs into a socket on the base as well as the wall; check both ends</td></tr>
              <tr><td class="${td}">Power is not turned on</td><td class="${td}">Put the power switch in position &ldquo;ON&rdquo;</td><td class="${td}">The switch sits beside the power socket on the base</td></tr>
              <tr><td class="${td}">Safety lock drop</td><td class="${td}">Put the safety lock in correct position</td><td class="${td}">The key clips into its position under the display / riser beam</td></tr>
              <tr><td class="${td}">Circuit signal system break</td><td class="${td}">Check the controller input terminal and signal circuit</td><td class="${td}">Wiring under the cover: a job for Costway, not the owner</td></tr>
              <tr><td class="${td}">The fuse blew out</td><td class="${td}">Replace fuse</td><td class="${td}">The fuse holder is part of the power socket; see below</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">1. Plug, switch and outlet</h3>
          <p>
            Plug a lamp into the same wall socket to prove it is live, then check the treadmill end of the cord,
            which is easy to knock half out when the pad is folded or slid under a sofa. The SP37514 manual says
            the plug must be reliably grounded and the socket must have a dedicated circuit, &ldquo;to avoid
            sharing with other electrical equipment&rdquo;, that the treadmill can only be used on a 15A circuit,
            and that it cannot be used with an adapter socket. A pad sharing a power strip with a desk, monitor
            and space heater is not what Costway designed it for. If the outlet is fine and the console is still
            dark, our guide to a ${A('/treadmill-wont-turn-on/', 'treadmill that won&rsquo;t turn on')} works
            through the cord and controller on any brand.
          </p>
          <h3 class="${h3}">2. The safety key</h3>
          <p>
            The manual&rsquo;s start instructions begin: fix the safety key in the position provided under the
            display, turn the power switch on, and the buzzer will sound before the manual mode is activated.
            If the key is off, the display shows E07 and, in the manual&rsquo;s words, &ldquo;you can&rsquo;t
            start again when the safety lock falls off.&rdquo; A key nudged off its magnet by a cleaning cloth or
            a pet looks very like a dead treadmill. If the key is seated and the console still shows E07, the
            key or its switch may be faulty; our guide to a
            ${A('/treadmill-safety-key-not-working/', 'treadmill safety key that is not working')} covers how
            to tell, and our ${A('/best-treadmill-safety-keys/', 'safety key replacement guide')} explains how to
            match a magnetic key. If the key is missing, our guide to a <a href="/lost-treadmill-safety-key/" class="text-[#0F62FE] font-medium">lost treadmill safety key</a> covers what to do first.
          </p>
          <h3 class="${h3}">3. Power-saving mode</h3>
          <p>
            The manual says the system enters power-saving mode if there is no keystroke within 10 minutes in
            standby, and the display turns off automatically; it can be woken by pressing any key. A pad left
            switched on beside a desk will go dark on its own. Press start/stop on the remote once before you
            assume it has failed.
          </p>
          <h3 class="${h3}">4. Replacing the fuse</h3>
          <p>
            The SP37514 manual has a short section titled &ldquo;Method for replacing fuse&rdquo;. In order:
          </p>
          <ol>
            <li>Pull the power plug out of the power socket on the treadmill.</li>
            <li>Lever out the fuse holder (the manual calls it the &ldquo;safety socket&rdquo;) from the power socket with a straight screwdriver.</li>
            <li>Take the fuse out in the direction shown in the manual&rsquo;s diagram, fit the new one and push the holder back in.</li>
          </ol>
          <p>
            The manual gives the fuse specification as 125V/15A, 5 x 20 mm. Fit exactly that rating. If the new
            fuse blows as soon as you switch on, stop: something downstream is drawing too much current, and the
            manual&rsquo;s advice for a treadmill that does not start or runs abnormally is to pull the plug and
            &ldquo;entrust inspection and repair&rdquo;. Opening the motor cover is not the owner&rsquo;s job on
            this machine; the manual says non-professional personnel shall not open the upper guard cover or the
            rear housings without authorisation.
          </p>`,
    },
    {
      id: 'remote',
      heading: 'Goplus Remote Not Working or Will Not Pair',
      html: `          <p>
            Because there are no buttons on the deck, a remote fault leaves a Goplus treadmill unusable even
            though the display is lit. One owner&rsquo;s question on Costway&rsquo;s SuperFit product page
            describes exactly that: the display cycles through time, distance and calories, but the remote
            will not start the belt. Work through these in order.
          </p>
          <h3 class="${h3}">1. The battery</h3>
          <p>
            Costway&rsquo;s product pages for the 2-in-1 and the <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pad</a> both say the remote needs one
            CR2032 button battery, and that it is not included. One owner&rsquo;s review on the 2-in-1 page notes
            the remote arrived without a battery. A new pad that does nothing out of the box may simply have an
            empty remote. Fit a fresh CR2032 with the positive side as marked, even if a battery came with the remote.
          </p>
          <h3 class="${h3}">2. Re-pair the remote</h3>
          <p>
            The SP37514 manual&rsquo;s &ldquo;remote control and treadmill pairing instructions&rdquo; are:
          </p>
          <ol>
            <li>Turn on the power and check the machine works normally (the display lights).</li>
            <li>Pull out the safety key.</li>
            <li>Within 10 seconds of pulling the key, aim the remote at the display window and press and hold the start/pause button for about 3 seconds.</li>
            <li>When the system sounds &ldquo;didi&rdquo;, the remote and treadmill are paired, and the remote can be used normally.</li>
            <li>Put the safety key back before you start.</li>
          </ol>
          <p>
            Costway&rsquo;s page for its replacement remote gives the same method: unplug the safety lock, point
            the remote at the display window within 10 seconds and hold start/pause for about 3 seconds until the
            system beeps. The two most common reasons it fails are taking longer than 10 seconds after pulling
            the key, and holding the button for too short a time. If it does not beep, switch off at the power
            switch, wait a minute (the manual&rsquo;s fix for an &ldquo;abnormal display&rdquo; caused by
            external disturbance) and try again.
          </p>
          <h3 class="${h3}">3. The buttons and what they do</h3>
          <p>
            The SP37514 remote has three buttons: start/stop, speed+ and speed&minus;. The manual says
            start/stop starts the motor from standby, and in the running state slows it down and stops it. After
            you press start, the time window counts down 3 seconds with a beep each second before the motor
            starts at 0.6 mph. If the countdown happens but the belt never moves, the remote is working and the
            problem lies with the motor or controller, which points to the error codes below.
          </p>
          <h3 class="${h3}">4. Replacing a lost or dead remote</h3>
          <p>
            On 1 December 2026, Costway sold a &ldquo;Convenient Remote Control for Treadmill&rdquo; for $32.99,
            listed as a replacement for its item numbers 12657830, 76841235, 18732649 and 42536719. Check your
            order or the label for your item number before you buy, because a remote for a different controller
            will not pair. If yours is not on that list, Costway&rsquo;s representative answered one owner on the
            2-in-1 page that it does not sell parts separately and asked them to email customer support with the
            order number, so do that, particularly while the treadmill is inside its warranty. Our guide to the
            ${A('/best-walking-pads-with-remote/', 'best walking pads with a remote')} explains why a pad with
            buttons on the deck as well is the safer buy next time.
          </p>
          <h3 class="${h3}">5. Using the app as a backup</h3>
          <p>
            Versions sold with app control connect to the Gymax app (iOS App Store and Google Play), according to
            Costway&rsquo;s product page, which also gives the treadmill&rsquo;s Bluetooth name as
            &ldquo;esaugaudio&rdquo; or &ldquo;eslinker&rdquo; (a Costway answer on the same page spells it
            &ldquo;esangaudio&rdquo;). One owner on that page reported that the app could run the treadmill when
            the remote would not work after pairing. That is a useful stopgap, not a fix, because the remote is
            the quickest way to stop the belt; get the remote replaced.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'Goplus Error Codes E01 to E07',
      html: `          <p>
            The SP37514 manual&rsquo;s table &ldquo;Error messages on electronic meter and elimination
            methods&rdquo; lists seven codes and an abnormal-display entry. The causes and fixes below are
            Costway&rsquo;s own wording, lightly tidied. Other Goplus walking pads may use a different
            controller, so if your manual has its own table, use that one. If your machine is sold under the GYMAX name instead, our <a href="/gymax-treadmills/" class="text-[#0F62FE] font-medium">GYMAX treadmill reviews</a> cover that range.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Possible cause (manual)</th>
                <th class="${th}">Maintenance method (manual)</th>
                <th class="${th}">Who fixes it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E01</td><td class="${td}">Poor communication</td><td class="${td}">The signal line is not plugged in; plug it in again</td><td class="${td}">Costway (inside the cover)</td></tr>
              <tr><td class="${td}">E02</td><td class="${td}">Power assault</td><td class="${td}">Power tube breakdown; replace the electronic control</td><td class="${td}">Costway</td></tr>
              <tr><td class="${td}">E03</td><td class="${td}">Non-sensing signal</td><td class="${td}">Sensing wire not plugged in properly; plug it in again correctly</td><td class="${td}">Costway (inside the cover)</td></tr>
              <tr><td class="${td}">E04</td><td class="${td}">Controller or motor abnormal</td><td class="${td}">Overload; replace controller or motor</td><td class="${td}">Costway</td></tr>
              <tr><td class="${td}">E05</td><td class="${td}">Overload protect</td><td class="${td}">Overload; replace controller</td><td class="${td}">Check load first, then Costway</td></tr>
              <tr><td class="${td}">E06</td><td class="${td}">System self-check failed</td><td class="${td}">System failure; replace controller</td><td class="${td}">Costway</td></tr>
              <tr><td class="${td}">E07</td><td class="${td}">Safety lock drop</td><td class="${td}">Put the safety lock in the correct position</td><td class="${td}">You</td></tr>
              <tr><td class="${td}">Abnormal display</td><td class="${td}">External disturbance</td><td class="${td}">Turn off the power switch; turn on after one minute</td><td class="${td}">You</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">The codes you can deal with yourself</h3>
          <p>
            <strong>E07</strong> is the safety key, full stop: the manual says that pulling the key in any state
            shows E07, sounds the buzzer three times and stops the motor immediately. Reseat it. A garbled or
            frozen display is the &ldquo;abnormal display&rdquo; entry: switch off at the power switch, wait a
            full minute and switch on again.
          </p>
          <p>
            <strong>E05</strong> (overload) deserves a look before you call, because overload has causes you can
            remove. The manual&rsquo;s safety page warns that running in overload for a long time will damage
            the motor and controller, and its maintenance section says a belt that is too tight increases the
            load on the motor. Check that the user is within the 265 lb limit printed in the manual, that the
            deck is lubricated (section below), that the belt has not been overtightened, and that the treadmill
            is on its own 15A circuit with no adapter. If E05 returns after those checks, the manual&rsquo;s fix
            is a new controller.
          </p>
          <h3 class="${h3}">The codes that need Costway</h3>
          <p>
            E01 and E03 are loose connectors and E02, E04 and E06 call for a new controller or motor. All of them
            sit under the motor cover, which the manual says only authorised people should open, and Costway&rsquo;s
            warranty page says the limited warranty does not cover failures when repairs have been made or
            attempted by anyone other than Costway. Note the code, when it appears and what you have already
            checked, and contact Costway before anyone takes a screwdriver to the hood.
          </p>`,
    },
    {
      id: 'stops',
      heading: 'Goplus Treadmill Stops Suddenly',
      html: `          <p>
            A Goplus pad that stops mid-walk is usually telling you something specific. Look at the display at
            the moment it stops, then work down this list.
          </p>
          <ul>
            <li><strong>E07 on the display:</strong> the safety key came off. The manual asks you to clip the key&rsquo;s cable to your clothes (on the lapel, it says) in case of emergency. At a standing desk the cord can catch on a chair or drawer; clip it where it hangs free.</li>
            <li><strong>E05 on the display:</strong> overload protection. See the error-code section: weight, lubrication, belt tension and the circuit.</li>
            <li><strong>The belt slowed to a stop after you pressed a button:</strong> on the SP37514, start/stop in the running state slows the belt and stops it. A pocketed remote can be pressed by accident.</li>
            <li><strong>Display dark after a pause:</strong> power-saving mode after 10 minutes without a keystroke in standby. Press any key.</li>
            <li><strong>The whole house circuit trips:</strong> the manual asks for a dedicated, grounded 15A circuit. Our guide to a ${A('/treadmill-trips-breaker/', 'treadmill that trips the breaker')} covers what an electrician will check.</li>
          </ul>
          <h3 class="${h3}">Long sessions and heat</h3>
          <p>
            The SP37514 manual says it is necessary to avoid overload operation for a long time, otherwise the
            motor and controller will be damaged, and that the bearing, belt and deck wear with use and need
            regular maintenance. It does not give a maximum run time, so we will not invent one. If a pad cuts
            out only after a long desk session and runs again once it has cooled, treat heat as the likely
            cause: lubricate, check belt tension, keep the base on a firm, level floor rather than a deep rug,
            and take breaks. Our guide to
            ${A('/walking-pad-overheating/', 'walking pad overheating')} explains the signs, and our guide to a
            ${A('/treadmill-shuts-off-by-itself/', 'treadmill that shuts off by itself')} covers causes common to
            every brand. If you own a DeerRun instead, see our <a href="/deerrun-walking-pad-troubleshooting/" class="text-[#0F62FE] font-medium">DeerRun walking pad troubleshooting</a> guide.
          </p>`,
    },
    {
      id: 'walking-running-mode',
      heading: 'Stuck at Walking Speed: The 2-in-1 Handrail Modes',
      html: `          <p>
            The single most common &ldquo;fault&rdquo; on a Goplus 2-in-1 is not a fault at all. The SP37514
            manual says the machine has a walking mode and a running mode. When the riser is folded, parallel to
            the running platform, it is in walking mode and the belt speed is 0.6 to 2.5 mph. When the riser is
            raised (&ldquo;in the expansion state&rdquo;), it is in running mode and the belt runs at 0.6 to 7.5
            mph. Pressing speed+ beyond 2.5 mph with the rail folded will do nothing, by design.
          </p>
          <ol>
            <li>Stop the belt and remove the safety key.</li>
            <li>Open the folding handle at the base of the riser, as the manual&rsquo;s installation steps show; the lower ends of the riser spread to the sides.</li>
            <li>Raise the riser to its upper limit and press the folding handle to lock it.</li>
            <li>Refit the key, start the belt and increase speed gradually.</li>
          </ol>
          <p>
            The manual also says that for walking mode you should remove the left and right handlebars and plug
            the square rubber stoppers into the riser, which is why the handlebars are bolted rather than fixed.
            If the riser rattles or bangs in either position, the next fix applies.
          </p>
          <h3 class="${h3}">Folding handle loose or stiff</h3>
          <p>
            The manual&rsquo;s &ldquo;Folding handle strength adjustment&rdquo; section says the handle was set
            at the factory but can be adjusted to suit your grip. Too loose, it says, leaves a gap between the
            riser and the base in the folded position and causes a &ldquo;jarring phenomenon&rdquo;. To adjust,
            pull out the round rubber stopper at the bottom of the left riser, combine the Allen key with the
            supplied 15 mm socket wrench as a lever, insert it into the hole at the lower end of the riser and
            turn the hex nut: clockwise tightens, the other way loosens. Small changes, then test the fold.
          </p>`,
    },
    {
      id: 'belt',
      heading: 'Belt Slipping, Loose or Drifting to One Side',
      html: `          <p>
            Goplus treadmills use two adjusting bolts at the rear of the deck and the 6 mm Allen key supplied in
            the spare-parts bag (the SP37514 manual lists it as the &ldquo;6mm internal hexagonal wrench&rdquo;
            for &ldquo;adjust running belt&rdquo;). Remove the safety key and switch off before every turn.
          </p>
          <h3 class="${h3}">Tightening a slipping belt</h3>
          <p>
            The manual says every treadmill is adjusted before delivery and after installation, but the belt can
            loosen with use, and gives &ldquo;stopping and slipping&rdquo; during exercise as the sign. Its fix:
            turn the left and right bolts clockwise together, half a turn at a time. It adds two cautions. If the
            belt is too loose your feet will slip; if it is too tight, it increases the load on the motor and can
            damage the motor, belt and rollers. Notice that the manual&rsquo;s fault table lists both
            &ldquo;running belt too loose&rdquo; and &ldquo;running belt too tight&rdquo; as causes of slipping,
            so if the belt already feels taut, do not keep cranking it.
          </p>
          <p>
            Costway&rsquo;s blog article &ldquo;Running Belt Tightness and Deviation Adjustment&rdquo; (21 January
            2025) uses the same half-turn unit for tightening, but in its short step list suggests tightening
            both bolts 3 turns clockwise and then correcting the drift. We would follow the manual: half a turn,
            test at a slow walk, repeat. Our step-by-step guide to
            ${A('/how-to-adjust-treadmill-belt/', 'adjusting a treadmill belt')} shows how to judge the tension, and
            our ${A('/walking-pad-belt-slipping/', 'walking pad belt slipping guide')} explains how to tell a
            loose belt from a dry deck.
          </p>
          <h3 class="${h3}">Centring a belt that drifts</h3>
          <p>
            The manual gives three causes of drift: the machine is not placed level, the user&rsquo;s feet are
            not in the centre of the belt, and uneven force from the user&rsquo;s feet. It says drift caused by
            the user will usually correct itself after a few minutes of running with nobody on the belt. If it
            does not, adjust with the 6 mm wrench in half-turn units:
          </p>
          <ul>
            <li><strong>Belt drifts to the left:</strong> turn the left bolt clockwise, or the right bolt counter-clockwise.</li>
            <li><strong>Belt drifts to the right:</strong> turn the right bolt clockwise, or the left bolt counter-clockwise.</li>
          </ul>
          <p>
            Before you touch a bolt, level the machine. The manual says the four rubber feet under the base can
            be adjusted for an uneven floor, and that all four feet and both front casters must be on the ground
            before use. A pad on a thick rug or a sloping floorboard will drift whatever you do to the bolts.
          </p>
          <p>
            One warning matters more than any other on this page: the SP37514 manual says belt deviation is
            <strong>not</strong> within the scope of the warranty, that it is mainly maintained by the user
            according to the manual, and that drift will seriously damage the running belt. Catch it early. Our
            guide to ${A('/how-to-center-treadmill-belt/', 'centring a treadmill belt')} has more on reading the
            drift.
          </p>
          <h3 class="${h3}">The motor belt</h3>
          <p>
            Under the cover, a short drive belt (the parts list calls it a poly V-belt) links the motor to the
            front roller. The manual says it can loosen and slip with use and describes two adjustments: turn
            the motor balance bolt half a turn counter-clockwise to square the motor, then turn the belt
            tightening bolts clockwise half a turn; it also says to clean the belt and pulley grooves regularly.
            Because this means removing the motor cover, which the same manual says non-professionals should not
            open, ask Costway first while the treadmill is under warranty. Out of warranty, our guide to <a href="/treadmill-drive-belt-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill drive belt replacement cost</a> sets out the price.
          </p>`,
    },
    {
      id: 'lubrication',
      heading: 'How Often to Lubricate a Goplus Treadmill',
      html: `          <p>
            The SP37514 ships with two bottles of methyl silicone oil in the spare-parts bag, and the manual
            says the belt must be lubricated with &ldquo;special methyl silicone oil&rdquo; after a period of use.
            Its schedule is based on weekly use:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Weekly use (manual)</th>
                <th class="${th}">Lubricate</th>
                <th class="${th}">Typical desk-walking pattern</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1 hour or less</td><td class="${td}">Once every 6 months</td><td class="${td}">Occasional use</td></tr>
              <tr><td class="${td}">Less than 3 hours</td><td class="${td}">Once every 3 months</td><td class="${td}">About 30 minutes on most weekdays</td></tr>
              <tr><td class="${td}">3 to 6 hours</td><td class="${td}">Once every 2 months</td><td class="${td}">About an hour on most weekdays</td></tr>
              <tr><td class="${td}">More than 6 hours</td><td class="${td}">Once a month</td><td class="${td}">Daily desk walking for longer stretches</td></tr>
            </tbody>
          </table></div>
          <p>
            Desk walkers clock hours quickly, so most will land in the bottom two rows. The manual also says
            &ldquo;Do not lubricate too much. It is not the more lubricants the better.&rdquo;
          </p>
          <h3 class="${h3}">How to tell whether it needs oil</h3>
          <p>
            The manual&rsquo;s check is simple: grab the side of the belt, reach as far as you can towards the
            middle of the underside, and touch the deck. If your hand comes back with silicone on it (a little
            damp), you do not need to add any. If the deck is dry and there is no silicone on your hand, it is
            time.
          </p>
          <h3 class="${h3}">How Costway says to do it</h3>
          <ol>
            <li>Stop the treadmill, switch off and unplug it. (The manual says to stop running and fold the machine; with the rail down the belt is easy to reach.)</li>
            <li>Lift the edge of the running belt from the underside of the main body.</li>
            <li>Put the nozzle of the oil bottle as far as possible towards the middle of the belt and apply methyl silicone oil inside the belt, in the middle and on both sides. Never on the top surface.</li>
            <li>Plug in, refit the key and run the belt at 1 km/h (about 0.6 mph, the slowest setting) while you walk on it from left to right to spread the oil evenly.</li>
            <li>After a few minutes, the manual says, the oil is absorbed by the belt.</li>
          </ol>
          <p>
            Keep the bottle away from children: the manual specifically warns about accidental ingestion of the
            silicone oil. When the supplied bottles run out, use 100% silicone treadmill lubricant rather than
            household oils or sprays; our guide to
            ${A('/how-to-lubricate-a-walking-pad/', 'lubricating a walking pad')} covers what to buy and how much,
            and our guide to ${A('/how-often-to-lubricate-treadmill/', 'how often to lubricate a treadmill')}
            compares other brands&rsquo; schedules.
          </p>`,
    },
    {
      id: 'noise',
      heading: 'Goplus Treadmill Making Noise',
      html: `          <p>
            The SP37514 fault table lists one noise-adjacent symptom, &ldquo;the running belt doesn&rsquo;t run
            smoothly&rdquo;, with two causes: insufficient lubrication (add silicone oil) and a belt that is too
            tight (adjust the tension). Those are the first two checks for any rubbing, squealing or juddering.
            Beyond that, match the sound to the part:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Sound</th>
                <th class="${th}">Where to look</th>
                <th class="${th}">Source for the fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Squeak or rub with every step</td><td class="${td}">Dry deck, belt too tight</td><td class="${td}">Manual fault table: lubricate, adjust tension</td></tr>
              <tr><td class="${td}">Belt edge scraping the side</td><td class="${td}">Belt drifting off-centre</td><td class="${td}">Manual: level the feet, half-turn tracking</td></tr>
              <tr><td class="${td}">Rattle or bang from the rail</td><td class="${td}">Folding handle too loose</td><td class="${td}">Manual: folding handle strength adjustment</td></tr>
              <tr><td class="${td}">Rocking or knocking on the floor</td><td class="${td}">Feet not all touching</td><td class="${td}">Manual: adjust the four rubber feet</td></tr>
              <tr><td class="${td}">Slap or slip under load</td><td class="${td}">Loose running belt or motor belt</td><td class="${td}">Manual: belt and motor-belt adjustment</td></tr>
              <tr><td class="${td}">Grinding, burning smell</td><td class="${td}">Motor, rollers or controller</td><td class="${td}">Stop; contact Costway</td></tr>
            </tbody>
          </table></div>
          <p>
            The manual&rsquo;s last assembly note is to check again that every bolt is tight, and a rattling
            handlebar or phone bracket on a 2-in-1 is often just that. On versions with a built-in Bluetooth
            speaker, unexpected voices or tones are the speaker or app, not the motor; one owner of an SP37522
            asked on Costway&rsquo;s product page why theirs kept speaking while plugged in, and Costway asked them
            to email support with the order number. Our guide to a
            ${A('/walking-pad-making-noise/', 'walking pad making noise')} goes through each sound in more depth,
            and our ${A('/best-quiet-walking-pads/', 'quietest walking pads')} roundup is the place to look if you
            are replacing the machine.
          </p>`,
    },
    {
      id: 'warranty-support',
      heading: 'Goplus Warranty and Contacting Costway',
      html: `          <h3 class="${h3}">What the warranty covers</h3>
          <p>
            Costway&rsquo;s product pages for the Goplus 2-in-1 and walking pad showed a 365-day warranty and
            30-day returns on 1 December 2026. Costway&rsquo;s Costway Care warranty text, on its Our Guarantee
            page, says the product is warranted free from defects in material or workmanship for 365 days from
            the date of purchase when used in a home environment, and that it does not cover abuse, accidental
            damage, or repairs made or attempted by anyone other than Costway. It also says the warranty is not
            transferable and is &ldquo;only supported for orders that were placed throughout costway.com&rdquo;,
            and that commercial use is excluded.
          </p>
          <p>
            The SP37514 manual&rsquo;s &ldquo;Service commitment&rdquo; says that without human damage the
            treadmill can be repaired or supplied with accessories free for one year of normal use, that after
            the warranty period appropriate labour costs apply, and that you need the invoice or warranty card.
            It also excludes incorrect installation and incorrect use, and repeats that the product is for home
            use only. Remember the exclusion in the belt section: drift is the owner&rsquo;s job.
          </p>
          <p>
            Bought on Amazon? The Costway Care wording above applies to costway.com orders. When we checked Goplus
            Amazon listing data for our ${A('/goplus-2-in-1-treadmill/', 'Goplus 2-in-1 review')}, it showed 3
            months rather than 365 days. Contact the seller named on your Amazon order and ask for the warranty
            in writing.
          </p>
          <h3 class="${h3}">How to contact Costway</h3>
          <p>
            Costway&rsquo;s Contact Us page, read on 1 December 2026, lists customer service on 213-401-2666 (24/7)
            and 844-242-1885 (Monday to Friday, 8 AM to 4 PM Pacific), a 24/7 live chat, and email at
            service@costway.com, with a reply promised within 48 hours. The SP37514 manual&rsquo;s back cover
            gives cs.us@costway.com for the US and says &ldquo;Do NOT return this item. Contact our friendly
            customer service department for help first&rdquo;, adding that replacements for missing or damaged
            parts will be shipped. Costway&rsquo;s Q&amp;A answers on the product page ask owners to send their
            question with the order number. Have this ready:
          </p>
          <ul>
            <li>The order number and where you bought it (costway.com, Amazon or another retailer).</li>
            <li>The model number from the manual or label (for example SP37514) and Costway&rsquo;s item number if you have it.</li>
            <li>The exact code on the display and when it appears.</li>
            <li>What you have already done: key, fuse, remote battery and pairing, belt tension, lubrication, circuit.</li>
            <li>Photos or a short video of the fault, taken safely.</li>
          </ul>
          <h3 class="${h3}">Returning a new treadmill</h3>
          <p>
            Costway&rsquo;s Cancel &amp; Return Policy, read the same day, says to contact customer service within
            48 hours of receiving an item if there is a fault, and recommends reporting all product issues within
            30 days of receipt with photos. Returns and exchanges are accepted within 30 days of delivery for
            items in brand-new, unused condition in their <a href="/how-to-pack-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>original packaging</a>, with a $45 repackaging fee per item
            if you no longer have the packaging. For defective items or items that do not match the description,
            Costway says it covers return shipping and provides a prepaid label; for other reasons, return
            shipping is the customer&rsquo;s cost. The policy also says Costway will not cover repair costs if you
            hire unauthorised contractors. Keep the box for the first month; a folding treadmill is heavy (73 lb
            for the 2-in-1, per Costway&rsquo;s product page) and awkward to repack.
          </p>`,
    },
    {
      id: 'maintenance',
      heading: 'A Simple Goplus Maintenance Routine',
      html: `          <p>
            Most of the faults above are prevented by a few minutes a month. This routine condenses the SP37514
            manual&rsquo;s safety, maintenance and lubrication sections.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">When</th>
                <th class="${th}">Task</th>
                <th class="${th}">Why (manual)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">After each use</td><td class="${td}">Switch off at the power switch; unplug if not in use</td><td class="${td}">Dust and moisture deteriorate insulation</td></tr>
              <tr><td class="${td}">Each use</td><td class="${td}">Clip the safety key to your clothing; keep the remote out of your pocket</td><td class="${td}">The key stops the motor immediately; avoids E07 surprises</td></tr>
              <tr><td class="${td}">Weekly</td><td class="${td}">Check the belt runs centred with nobody on it</td><td class="${td}">Drift damages the belt and is not under warranty</td></tr>
              <tr><td class="${td}">Monthly</td><td class="${td}">Hand check under the belt for silicone; check bolts and rail lock</td><td class="${td}">Dry deck and loose bolts cause slipping and noise</td></tr>
              <tr><td class="${td}">Per the schedule</td><td class="${td}">Lubricate with methyl silicone oil (1 to 6 months by use)</td><td class="${td}">Lubrication extends the treadmill&rsquo;s life</td></tr>
              <tr><td class="${td}">As needed</td><td class="${td}">Replace the remote&rsquo;s CR2032 battery</td><td class="${td}">The remote is the only control on most versions</td></tr>
            </tbody>
          </table></div>
          <p>
            The manual also asks you to keep the treadmill indoors, away from moisture, splashing water, direct
            sunlight and heaters, never to spray water or other liquid on the main body or controls, and to
            unplug it before moving it or doing any maintenance. Folding and storing it correctly protects the
            rail lock and the cord; our guide on ${A('/how-to-fold-a-treadmill/', 'how to fold a treadmill')}
            covers the basics.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why won’t my Goplus treadmill turn on?',
      a: `Check the cord at both ends, the power switch beside the power socket on the base, and the safety key under the display, which shows E07 when it is off. If it is still dead, the SP37514 manual says to check the fuse in the power socket (125V/15A, 5 x 20 mm). The manual also says the display turns itself off after 10 minutes idle in standby; press any remote key to wake it.`,
    },
    {
      q: 'How do I pair my Goplus treadmill remote?',
      a: `Switch the treadmill on, pull out the safety key, and within 10 seconds aim the remote at the display and hold start/pause for about 3 seconds. The treadmill beeps when it has paired. Refit the key before you start. If nothing happens, fit a new CR2032 battery first, because Costway says the battery is not included.`,
    },
    {
      q: 'What does E07 mean on a Goplus treadmill?',
      a: `In the SuperFit SP37514 manual, E07 means the safety key has come off. The motor stops immediately and the buzzer sounds three times, and the treadmill will not restart until the key is back in its position. E01 to E06 point to wiring, the controller or the motor, which Costway should handle.`,
    },
    {
      q: 'Why does my Goplus 2-in-1 treadmill only go 2.5 mph?',
      a: `With the handrail folded, the SuperFit is in walking mode, which the manual limits to 0.6 to 2.5 mph. Raise the riser to its upper limit and lock it with the folding handle to switch to running mode, 0.6 to 7.5 mph. Metric versions sold on Amazon list 1 to 4 km/h and 1 to 12 km/h instead.`,
    },
    {
      q: 'Why is my Goplus treadmill belt slipping?',
      a: `Usually a loose belt or a dry deck. The manual says to turn both rear bolts clockwise together half a turn at a time with the 6 mm Allen key, then test, and to lubricate with methyl silicone oil if the deck is dry. It also lists a belt that is too tight as a cause of slipping, so do not overtighten.`,
    },
    {
      q: 'How often should I lubricate a Goplus treadmill?',
      a: `The SP37514 manual says every 6 months for 1 hour a week or less, every 3 months for under 3 hours, every 2 months for 3 to 6 hours, and monthly for more than 6 hours a week. Check by feeling the deck under the belt: if your hand comes back slightly damp with silicone, you do not need more.`,
    },
    {
      q: 'What is the warranty on a Goplus treadmill?',
      a: `Costway's product pages showed a 365-day warranty on 1 December 2026, and its Costway Care terms say that applies to orders placed on costway.com, is not transferable and excludes repairs attempted by anyone other than Costway. The manual says belt drift is not covered. Amazon purchases may carry different terms, so check with the seller.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting a Goplus',
  mistakesIntro: 'Most Goplus faults are quick to fix. These four make them slower or more expensive.',
  mistakes: [
    {
      title: 'Taking too long to pair the remote',
      body: 'The pairing window is 10 seconds after you pull the safety key, and the start/pause button needs about 3 seconds of holding. Miss either and nothing happens. Fit a fresh CR2032 first, pull the key, aim the remote at the display and hold until it beeps.',
    },
    {
      title: 'Ignoring a belt that drifts',
      body: 'The SP37514 manual says belt deviation is not covered by the warranty and seriously damages the belt. Level the four feet, let it run empty for a few minutes, then correct in half turns on the side it drifts towards. Check weekly.',
    },
    {
      title: 'Overtightening to cure slipping',
      body: 'The manual lists a belt that is too tight, as well as too loose, as a cause of slipping, and warns that excess tension loads the motor and can damage the motor, belt and rollers. Half a turn at a time, and lubricate a dry deck before tightening further.',
    },
    {
      title: 'Opening the motor cover yourself',
      body: 'The manual says non-professionals should not open the upper guard cover, and Costway’s warranty excludes failures where repairs were made or attempted by anyone other than Costway. For E01 to E06, note the code and contact Costway first.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Cost Guide',
      title: 'How Much Does a Goplus Treadmill Cost?',
      blurb: 'Every Goplus treadmill and walking pad priced on Amazon and Costway, 4 Dec 2026.',
      url: '/how-much-does-a-goplus-treadmill-cost/',
    },
    {
      kicker: 'Fix',
      title: 'WELLFIT Walking Pad Troubleshooting',
      blurb: 'Error codes from the TM037 manuals, remote and belt fixes.',
      url: '/wellfit-walking-pad-troubleshooting/',
    },
    {
      kicker: 'Model review',
      title: 'Goplus 2-in-1 Treadmill Review',
      blurb: 'The SuperFit’s confirmed specs, speed modes and warranty by seller.',
      url: '/goplus-2-in-1-treadmill/',
    },
    {
      kicker: 'All walking pads',
      title: 'Walking Pad Not Working',
      blurb: 'Power, remote, belt and app faults, checked in order.',
      url: '/walking-pad-not-working/',
    },
    {
      kicker: 'Belt',
      title: 'Walking Pad Belt Slipping',
      blurb: 'Loose belt or dry deck: how to tell and how to fix each.',
      url: '/walking-pad-belt-slipping/',
    },
    {
      kicker: 'Noise',
      title: 'Walking Pad Making Noise',
      blurb: 'Squeaks, thumps and grinding, matched to the part that makes them.',
      url: '/walking-pad-making-noise/',
    },
    {
      kicker: 'Fixes',
      title: 'UREVO Walking Pad Troubleshooting',
      blurb: 'Error codes, remote pairing and belt fixes for UREVO pads.',
      url: '/urevo-walking-pad-troubleshooting/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Troubleshooting by Symptom',
      blurb: 'Every common treadmill fault, diagnosed in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Seat the safety key, check the power switch and fuse, put a new CR2032 in the
            remote and re-pair it within 10 seconds of pulling the key.</strong> That is the fix for most Goplus
            treadmills that will not start, and it costs almost nothing. If the display shows a code, E07 is the
            safety key and the abnormal-display fix is a one-minute power cycle; E01 to E06 point inside the motor
            cover, which is Costway&rsquo;s job under the 365-day warranty on costway.com orders.`,
    `For the belt, work in half turns with the 6 mm key, centre it before it frays, and lubricate with silicone
            oil on the manual&rsquo;s schedule. If your 2-in-1 will not go past 2.5 mph, raise and lock the rail. For
            a side-by-side look at the versions, read our
            <a href="/goplus-2-in-1-treadmill/" class="text-[#5AA9FF] font-bold no-underline">Goplus 2-in-1 review</a>,
            and for other brands see our
            <a href="/walking-pad-not-working/" class="text-[#5AA9FF] font-bold no-underline">walking pad troubleshooting guide</a>.`,
  ],
};
