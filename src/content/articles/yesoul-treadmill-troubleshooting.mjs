const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const A = (href, text) => `<a href="${href}" class="text-[#0F62FE] font-medium">${text}</a>`;

export default {
  slug: 'yesoul-treadmill-troubleshooting',
  title: 'Yesoul Treadmill Troubleshooting: 27 Error Codes and Fixes',
  description:
    'Yesoul treadmill not working? Seat the safety key (E98), use a grounded 15A outlet, re-pair the remote, then check the Er01 to Er99 codes and belt tension.',
  crumbLabel: 'Yesoul Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 28, 2026',
  published: '2026-12-01',
  modified: '2026-12-28',
  socialProof: '1.0k',
  h1: ['Yesoul Treadmill Troubleshooting:', 'Error Codes, Safety Key, Remote, App and Belt'],
  standfirst:
    'Most Yesoul treadmill and walking pad faults come down to a short list: a safety key that is not fully home, an outlet or adapter the manual warns against, a walking pad remote that has lost its pairing, a phone that cannot mirror or is already connected elsewhere, or a belt that is loose, dry or off-centre. Here is the order to check them in, what the 27 error codes in Yesoul&rsquo;s own T3S Plus, T1M Plus and W2 manuals mean, and how Yesoul&rsquo;s warranty works if a part has failed.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Yesoul Error Codes', href: '#error-codes' },
  ],
  tags: [
    'yesoul treadmill troubleshooting',
    'yesoul treadmill',
    'yesoul treadmill not working',
    'yesoul treadmill error codes',
    'yesoul walking pad remote not working',
    'yesoul treadmill e98',
    'yesoul t3s plus troubleshooting',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Yesoul is best known for screen-equipped exercise bikes, but its treadmills and walking pads are
          conventional motorised machines underneath: a controller, a brushless drive motor, a speed sensor, an
          incline motor on the models that have one, and a belt that needs tension, centring and silicone oil.
          This guide is built on the three treadmill and walking pad manuals Yesoul publishes as PDFs (the T3S
          Plus, the earlier T1M Plus and the W2 walking pad), on the support page and FAQ at yesoulfitness.com,
          and on Yesoul&rsquo;s warranty pages, all read on 1 December 2026. We have not tested a Yesoul
          treadmill. Yesoul does not post a manual for the T5 Plus, T5 Max, T5 Ultra, W2 Pro or W2 Lite on its
          support page, so where a step comes from one model&rsquo;s manual we say which, and your own
          model&rsquo;s manual is the final word.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Push the safety key fully home, switch on the power switch, plug the treadmill straight into a
            grounded wall outlet on its own circuit with no adapter, and do a clean power cycle. On a walking pad,
            put fresh AAA batteries in the remote and pair it again.</strong> That clears most Yesoul problems. If
            it does not, match your symptom below. If you are still choosing a model, our <a href="/yesoul-t5-plus-treadmill/" class="text-[#0F62FE] font-medium">Yesoul T5 Plus review</a> covers the brand’s high-incline machine.
          </p>
          <ul>
            <li><strong>Nothing happens:</strong> <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>, wall outlet, then the safety key. The T3S Plus manual says the machine will not work without the key, and shows E98 (Er98 in its fault table) when the key is out. The console also sleeps after 10 minutes idle.</li>
            <li><strong>Walking pad ignores the remote:</strong> the W2 manual says check the batteries, then re-pair: switch on, wait for the beep, and press Start/Stop on the remote within 10 seconds.</li>
            <li><strong>Error code on the display:</strong> look it up in the tables below. Voltage codes (Er02, Er03, Er06 on the T3S Plus; E2 on the T1M Plus; E06 on the W2) point at your power supply first, and Er14 means the controller is too hot and needs over an hour&rsquo;s rest.</li>
            <li><strong>App, Kinomap or Zwift will not connect:</strong> Bluetooth on, only one phone connected at a time, and connect from the + button on the Yesoul Fitness app&rsquo;s Home screen.</li>
            <li><strong>Belt slips or drifts:</strong> half a turn on the rear bolts at a time, lubricate with methyl silicone oil on Yesoul&rsquo;s schedule, and keep the machine level.</li>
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
              <tr><td class="${td}">Completely dead</td><td class="${td}">Power switch, outlet, blown fuse (T1M Plus)</td><td class="${td}">Switch on; test the outlet with a lamp; check the breaker</td></tr>
              <tr><td class="${td}">Display shows E98, Er98 or E1</td><td class="${td}">Safety key out or not seated</td><td class="${td}">Push the key fully home; check its wiring if it persists</td></tr>
              <tr><td class="${td}">Walking pad will not respond</td><td class="${td}">Flat remote batteries, lost pairing</td><td class="${td}">New AAA batteries; re-pair within 10 seconds of power-on</td></tr>
              <tr><td class="${td}">Stops after a long session</td><td class="${td}">Controller heat (Er14), auto shutdown</td><td class="${td}">Rest it over an hour; keep sessions under the manual&rsquo;s limit</td></tr>
              <tr><td class="${td}">Incline will not move, Er18 or Er19</td><td class="${td}">Incline motor wiring or calibration</td><td class="${td}">Stop using it and contact Yesoul; recalibration or wiring check</td></tr>
              <tr><td class="${td}">App, Kinomap or Zwift will not find it</td><td class="${td}">Bluetooth off, another phone connected</td><td class="${td}">Disconnect other phones; connect from the app&rsquo;s + button</td></tr>
              <tr><td class="${td}">Screen stays blank when mirroring</td><td class="${td}">Phone lacks DisplayPort output, wrong adapter</td><td class="${td}">Check your phone; use the Android or iOS adapter that matches</td></tr>
              <tr><td class="${td}">Belt slips or runs off-centre</td><td class="${td}">Low tension, dry deck, machine not level</td><td class="${td}">Half-turn bolt adjustments; lubricate; level the feet</td></tr>
            </tbody>
          </table></div>
          <p>
            If anything smells burnt, the casing is cracked, the power cord is damaged, or the incline jams, stop
            using the treadmill, unplug it and contact Yesoul. To check which Yesoul you own and what it cost, see
            our ${A('/yesoul-treadmills/', 'Yesoul treadmill review')}; for the same checks on any brand, see our
            ${A('/treadmill-troubleshooting/', 'treadmill troubleshooting guide')}.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'Which Yesoul Do You Have? The Manuals That Exist',
      html: `          <p>
            Yesoul&rsquo;s fixes differ by model more than most brands&rsquo;, partly because its treadmills and
            <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pads</a> use different control boards and different error-code formats. The model number is on the
            label on the frame and in the manual (the T3S Plus is YS-TT3 and the W2 walking pad is YS-TW2). This is
            what Yesoul publishes for each, as we found it on 1 December 2026. For the machine itself, see our <a href="/yesoul-t3s-plus-treadmill/" class="text-[#0F62FE] font-medium">Yesoul T3S Plus review</a>.
           If you are weighing it against Costco's big-screen LifeSmart, our <a href="/lifesmart-tm6500-vs-yesoul-t5-plus/" class="text-[#0F62FE] font-medium">Yesoul T5 Plus vs LifeSmart TM6500 comparison</a> sets 30% incline against 14 mph and -3% decline. If you want the screen to run Netflix and other apps itself, without a phone and cable, our <a href="/yesoul-t5-max-treadmill/" class="text-[#0F62FE] font-medium">Yesoul T5 Max review</a> sets out what the extra $200 buys over the T5 Plus. If you also want downhill work, our <a href="/yesoul-t5-ultra-treadmill/" class="text-[#0F62FE] font-medium">Yesoul T5 Ultra treadmill</a> review covers the only T5 with a −3% decline and a built-in fan, $200 more than the T5 Max. Yesoul's own store lists every model from $449.99 to $1,799.99, and our guide to <a href="/how-much-does-a-yesoul-treadmill-cost/" class="text-[#0F62FE] font-medium">how much a Yesoul treadmill costs</a> prices each one with the chest strap, delivery and return fees. The cheaper plain T3S ($449.99, sold out on 28 December 2026) has the same 45.3-inch belt but no incline or screen; our <a href="/yesoul-t3s-treadmill/" class="text-[#0F62FE] font-medium">Yesoul T3S review</a> sets out its specs, error codes and where Yesoul's figures conflict. If you are choosing between the two cheaper T5 models, our <a href="/yesoul-t5-plus-vs-t5-max/" class="text-[#0F62FE] font-medium">Yesoul T5 Plus vs T5 Max comparison</a> shows that the extra $200 buys a touchscreen with built-in apps and a camera, not a stronger treadmill.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Manual on Yesoul&rsquo;s site</th>
                <th class="${th}">Error codes in it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">T3S Plus (folding, 21.5 in. screen)</td><td class="${td}">Yes, on the support page</td><td class="${td}">Er01 to Er99 (16 codes), plus E98 on the panel</td></tr>
              <tr><td class="${td}">T1M Plus (earlier screen treadmill)</td><td class="${td}">Yes, on the support page</td><td class="${td}">E1 to E8 (7 codes)</td></tr>
              <tr><td class="${td}">W2 walking pad</td><td class="${td}">Yes, linked from the product page</td><td class="${td}">E01, E02, E05, E06</td></tr>
              <tr><td class="${td}">T5 Plus, T5 Max, T5 Ultra</td><td class="${td}">Not found on the support page</td><td class="${td}">None published that we could find</td></tr>
              <tr><td class="${td}">W2 Pro, W2 Lite</td><td class="${td}">Spec pages only</td><td class="${td}">None published that we could find</td></tr>
              <tr><td class="${td}">T3S, T3S Pro (sold out)</td><td class="${td}">Not found</td><td class="${td}">None published that we could find</td></tr>
            </tbody>
          </table></div>
          <p>
            Two notes on that table. The T1M Plus manual is still on Yesoul&rsquo;s support page, and Yesoul&rsquo;s
            store now uses the old T1M Plus product address for the T3S Plus, so check the model on your own
            machine&rsquo;s label before you follow either manual. And the absence of published codes for the T5
            series does not mean it has none; it means we could not read them in a Yesoul document, so we do not
            list any. If a T5 shows a code, photograph it and send it to Yesoul with the serial number, which the
            warranty process asks for anyway.
          </p>
          <p>
            Yesoul&rsquo;s site also has a spec page for a walking pad with the model name YS-TSW10, listing
            Bluetooth, a 3.8 mph top speed and a 12-month manufacturer&rsquo;s warranty. We could not find a
            manual for that model either; the W2 steps below are the closest published guide for a Yesoul walking
            pad with a remote.
          </p>`,
    },
    {
      id: 'wont-start',
      heading: 'Yesoul Treadmill Will Not Turn On or Start',
      html: `          <p>
            A Yesoul that shows nothing is almost always a power, switch or safety-key problem rather than a failed
            part. The T1M Plus manual&rsquo;s fault table lists the causes in this order for &ldquo;treadmill not
            working&rdquo;: not plugged in, safety key not inserted, a circuit or signal-line fault, the power
            switch not turned on, and a burned-out fuse. Work through them from the free end.
          </p>
          <h3 class="${h3}">1. The power switch and the cord</h3>
          <p>
            Every Yesoul manual we read has a power switch on the machine as well as the plug. The T3S Plus manual
            says that once you connect the power and turn the switch on, the treadmill enters standby; the W2
            manual says the switch is on the side of the walking pad. Check the cord is pushed fully into the
            machine end as well as the wall, because a cord nudged loose during folding looks exactly like a dead
            console. The T3S Plus manual also says not to use the treadmill if the cord or plug is damaged, or if
            the outlet is loose. If the console is still dark, our guide to a
            ${A('/treadmill-wont-turn-on/', 'treadmill that won&rsquo;t turn on')} works through the cord, fuse
            and controller in more detail.
          </p>
          <h3 class="${h3}">2. The outlet and the circuit</h3>
          <p>
            Yesoul&rsquo;s manuals are specific about power. The T3S Plus manual says the treadmill should only be
            connected to an external circuit of at least 15A, that the plug must be grounded and used with a
            dedicated circuit outlet so it does not interfere with other appliances, and that you must not use
            conversion sockets. The W2 manual asks for the same grounded, dedicated socket. In practice that means
            no travel adapters, no three-to-two-prong converters and nothing else on the same circuit, such as a
            space heater. Plug a lamp into the socket to prove it is live, and check your breaker panel. If the
            breaker trips when the belt starts, our guide to a ${A('/treadmill-trips-breaker/', 'treadmill that trips the breaker')}
            covers what an electrician will check, and our ${A('/treadmill-extension-cord/', 'extension cord guide')}
            explains why a cord between the wall and the treadmill causes trouble.
          </p>
          <h3 class="${h3}">3. The safety key</h3>
          <p>
            On the T3S Plus the manual says plainly that the machine will not work without the safety key inserted,
            and that pulling it mid-workout causes an emergency stop. The next section covers the key in detail,
            because the code it produces is the one owners see most.
          </p>
          <h3 class="${h3}">4. Sleep mode, the start delay and auto shutdown</h3>
          <p>
            A dark console may simply be asleep. The T3S Plus manual says the display turns off after 10 minutes
            with no operation, and that pressing any key wakes it. The W2 walking pad also sleeps after 10 minutes
            of inactivity and wakes when you press any button on the remote. Both manuals describe a separate auto
            stop: the T3S Plus shuts down automatically after more than 90 minutes of inactivity, and the W2 powers
            off after running for more than 90 minutes without any input, with any button press resetting the
            timer. If a walking pad under your desk stops on its own after an hour and a half, that is the timer,
            not a fault.
          </p>
          <p>
            It also helps to know what a healthy start looks like. The T1M Plus manual says the treadmill starts
            after a 5-second delay at 0.6 mph, the T3S Plus buzzer sounds three times and the belt starts at its
            lowest speed, and the W2 counts down 3, 2, 1 before moving. A pause before the belt moves is normal.
          </p>
          <h3 class="${h3}">5. A clean power cycle</h3>
          <p>
            Several of the fixes in Yesoul&rsquo;s fault tables are simply &ldquo;turn off the power and
            restart&rdquo;, and the W2 manual says that for a display abnormality caused by external interference
            you should switch off, wait for 1 minute and power on again. In full: remove the safety key (on
            treadmills that have one), switch off, unplug, wait at least a minute, then plug in, switch on and
            reinsert the key. If a walking pad still will not start, our guide to a
            ${A('/walking-pad-not-working/', 'walking pad that is not working')} covers the remote, the controller
            and the motor checks in order.
          </p>
          <h3 class="${h3}">The fuse on the T1M Plus</h3>
          <p>
            The T1M Plus fault table lists a burned-out fuse as a cause of a treadmill that will not work, with
            &ldquo;replace fuse&rdquo; as the fix. A fuse that blows again straight away is a symptom of something
            else, usually a short or a failing controller, so if a new fuse does not hold, stop and contact Yesoul
            rather than fitting a larger one.
          </p>`,
    },
    {
      id: 'safety-key',
      heading: 'Yesoul Safety Key Errors: E98, Er98 and E1',
      html: `          <p>
            Yesoul calls the safety key a &ldquo;safety lock&rdquo; in its manuals. It is a key on a clip
            cord that sits in the console; the T3S Plus manual asks you to clip it to your clothing before every
            workout and to remove it when the treadmill is not in use so children cannot start it.
          </p>
          <ul>
            <li><strong>T3S Plus:</strong> the panel operation table says that if you unfasten the safety latch while the belt is moving, the buzzer beeps continuously until the key is back and the display shows E98. The fault table lists the same code as Er98, &ldquo;safety key not properly inserted&rdquo;, with the fix &ldquo;check the wiring&rdquo;. Reinserting the key clears the code, and the manual says all workout data resets to zero.</li>
            <li><strong>T1M Plus:</strong> the manual says that when the safety lock is pulled during exercise the treadmill stops immediately, refuses any operation, and the window displays E1, which its code table calls &ldquo;safety lock disconnect protection&rdquo;.</li>
            <li><strong>W2 walking pad:</strong> the W2 manual does not describe a safety key. It is controlled by its remote, which the next section covers.</li>
          </ul>
          <p>
            If the code stays on with the key pushed fully home, the key itself or the switch behind it, or
            the wire from that switch to the controller, is the likely culprit. The manual&rsquo;s &ldquo;check the
            wiring&rdquo; fix means opening covers that the T3S Plus manual says only qualified personnel should
            open, so contact Yesoul first. Yesoul&rsquo;s store lists a Safety Key Assembly for the T3S Plus at $10,
            though it showed as sold out on 1 December 2026. Our guide to a
            ${A('/treadmill-safety-key-not-working/', 'treadmill safety key that is not working')} explains how to
            tell a faulty key from a faulty switch, and our ${A('/best-treadmill-safety-keys/', 'safety key replacement guide')}
            covers matching a lost one. Our guide to a <a href="/lost-treadmill-safety-key/" class="text-[#0F62FE] font-medium">lost treadmill safety key</a> sets out the steps in order.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'Yesoul Error Codes: T3S Plus, T1M Plus and W2',
      html: `          <p>
            These are the codes printed in Yesoul&rsquo;s own manuals, with Yesoul&rsquo;s meanings and fixes in
            plain English. The T3S Plus manual ends its table with two instructions that apply to all three: carry
            out these checks only with the power disconnected, and if the code persists, contact Yesoul&rsquo;s
            after-sales team. Many of the fixes are part replacements, which Yesoul handles under the warranty.
          </p>
          <h3 class="${h3}">T3S Plus error codes (brushless system)</h3>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Yesoul&rsquo;s meaning</th>
                <th class="${th}">What the manual says to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Er01</td><td class="${td}">Communication fault between the console and the controller</td><td class="${td}">Reseat the connection cable; replace the cable, console or controller if damaged</td></tr>
              <tr><td class="${td}">Er02</td><td class="${td}">Over-voltage protection on the controller&rsquo;s power input</td><td class="${td}">Unstable mains with high peaks: add an external filter regulator; otherwise replace the controller</td></tr>
              <tr><td class="${td}">Er03</td><td class="${td}">Under-voltage protection on the controller&rsquo;s power input</td><td class="${td}">Unstable mains with low peaks: add an external filter regulator; otherwise replace the controller</td></tr>
              <tr><td class="${td}">Er04</td><td class="${td}">Drive motor open circuit</td><td class="${td}">Reconnect the motor wire; replace the motor or controller if damaged or the motor is blocked</td></tr>
              <tr><td class="${td}">Er05</td><td class="${td}">Current reading abnormal</td><td class="${td}">Keep the load within the motor&rsquo;s rating; check nothing is binding the motor; replace the controller</td></tr>
              <tr><td class="${td}">Er06</td><td class="${td}">Voltage reading abnormal</td><td class="${td}">Add a filter stabiliser; reset the wheel-diameter value; replace the controller</td></tr>
              <tr><td class="${td}">Er08</td><td class="${td}">Three-phase current imbalance for 3 seconds</td><td class="${td}">Replace the motor or controller</td></tr>
              <tr><td class="${td}">Er11</td><td class="${td}">Maximum current exceeded</td><td class="${td}">Replace the motor or controller</td></tr>
              <tr><td class="${td}">Er13</td><td class="${td}">Hall signal value or timing error</td><td class="${td}">Replace the motor or controller</td></tr>
              <tr><td class="${td}">Er14</td><td class="${td}">Controller temperature too high</td><td class="${td}">Stop using it for more than 1 hour</td></tr>
              <tr><td class="${td}">Er15</td><td class="${td}">Power transistor breakdown protection</td><td class="${td}">Replace the controller</td></tr>
              <tr><td class="${td}">Er17</td><td class="${td}">Hall signal error too large</td><td class="${td}">Replace the controller</td></tr>
              <tr><td class="${td}">Er18</td><td class="${td}">Fault during incline calibration</td><td class="${td}">Check the incline motor&rsquo;s 4 wires; recalibrate; replace the incline motor</td></tr>
              <tr><td class="${td}">Er19</td><td class="${td}">Incline motor fault</td><td class="${td}">Check the incline motor&rsquo;s 4 wires; recalibrate; replace the incline motor</td></tr>
              <tr><td class="${td}">Er98 (E98)</td><td class="${td}">Safety key not properly inserted</td><td class="${td}">Reseat the key; check the wiring</td></tr>
              <tr><td class="${td}">Er99</td><td class="${td}">Controller information lost</td><td class="${td}">Connection not secure: check the wiring</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">T1M Plus error codes</h3>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Yesoul&rsquo;s meaning</th>
                <th class="${th}">What the manual says to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E1</td><td class="${td}">Safety lock disconnect protection</td><td class="${td}">Insert the safety key</td></tr>
              <tr><td class="${td}">E2</td><td class="${td}">Phase loss, under-voltage or over-voltage</td><td class="${td}">Check the power connection and restart the treadmill</td></tr>
              <tr><td class="${td}">E3</td><td class="${td}">No speed signal, Hall error, hardware error</td><td class="${td}">Check the motor and replace it</td></tr>
              <tr><td class="${td}">E5</td><td class="${td}">Over-current, overload or over-temperature</td><td class="${td}">Turn off the treadmill and wait ten minutes before starting it again</td></tr>
              <tr><td class="${td}">E6</td><td class="${td}">Data-saving, motor calibration or motor parameter error</td><td class="${td}">Replace the motor controller</td></tr>
              <tr><td class="${td}">E7</td><td class="${td}">Motor reverse</td><td class="${td}">Restart the treadmill</td></tr>
              <tr><td class="${td}">E8</td><td class="${td}">Other errors</td><td class="${td}">Restart the treadmill</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">W2 walking pad error codes</h3>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Yesoul&rsquo;s meaning</th>
                <th class="${th}">What the manual says to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E01</td><td class="${td}">Communication fault between the controller and the display board</td><td class="${td}">Check the cable between them; power off and restart; replace the display and controller if it will not reset</td></tr>
              <tr><td class="${td}">E02</td><td class="${td}">Overload protection</td><td class="${td}">Power off and restart; replace the controller if it will not reset</td></tr>
              <tr><td class="${td}">E05</td><td class="${td}">Motor wires loose, or stall protection</td><td class="${td}">Check the motor wiring and look for anything jammed; restart; replace the controller or motor if it still will not run</td></tr>
              <tr><td class="${td}">E06</td><td class="${td}">Over-voltage or under-voltage protection</td><td class="${td}">Unstable mains: add an external filter stabiliser; replace the controller if damaged</td></tr>
              <tr><td class="${td}">Display fault</td><td class="${td}">External interference</td><td class="${td}">Switch off, wait 1 minute, power on</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">The codes you can deal with yourself</h3>
          <p>
            <strong>Voltage codes</strong> (Er02, Er03 and Er06 on the T3S Plus, E2 on the T1M Plus, E06 on the W2)
            all start with your mains supply. Before you buy a filter or stabiliser, move the treadmill to a
            different grounded wall outlet on a circuit with nothing else running, with no adapter or extension
            cord, and see if the code returns. If it only appears when a fridge, air conditioner or heater on the
            same circuit kicks in, that is your answer. <strong>Heat and overload codes</strong> (Er14, T1M Plus E5,
            W2 E02) usually follow long sessions: the T3S Plus manual says the treadmill should not run continuously
            for more than 1 hour, the T1M Plus manual says 2 hours, and Er14&rsquo;s fix is more than an hour&rsquo;s
            rest. A dry deck makes the motor work harder too, so check the lubrication section below. <strong>E98,
            Er98 and E1</strong> start with reseating the key, and <strong>E7 and E8</strong> on the T1M Plus are
            restart codes. For the W2&rsquo;s E05, look under the belt edges for anything caught before assuming
            the motor has failed. If the treadmill overheats often, our guide to
            ${A('/walking-pad-overheating/', 'a walking pad that overheats')} covers ventilation and duty cycles.
          </p>
          <h3 class="${h3}">The codes that need Yesoul</h3>
          <p>
            Er08, Er11, Er13, Er15 and Er17 on the T3S Plus, and E3 and E6 on the T1M Plus, all end with a new motor
            or controller. Er01, Er04, Er99 and the incline codes involve wiring under the motor cover, which the
            T3S Plus manual says only qualified personnel should open. Contact Yesoul with the code, a photo of the
            display and your serial number before anyone removes a cover, because the warranty terms below exclude
            damage from repairs Yesoul has not approved.
          </p>`,
    },
    {
      id: 'remote',
      heading: 'Yesoul Walking Pad Remote Not Working',
      html: `          <p>
            The W2 walking pad has no buttons you can use while walking; Yesoul&rsquo;s spec pages list the W2, W2
            Pro and W2 Lite as controlled by remote, with AAA batteries. So a remote that has stopped working makes
            the whole pad look dead. The W2 manual&rsquo;s fault table gives two fixes for a remote that does not
            work: check the batteries, and re-pair it.
          </p>
          <h3 class="${h3}">Batteries</h3>
          <p>
            Slide open the battery cover, fit two AAA batteries with the negative end against the spring, and close
            the cover until it clicks. The W2 manual recommends replacing the batteries every 3 months, and warns
            that batteries fitted the wrong way round can short or overheat the remote. If the remote worked
            yesterday and not today, batteries are the first thing to change.
          </p>
          <h3 class="${h3}">Re-pairing the remote</h3>
          <ol>
            <li>Plug the walking pad in and switch on the power switch on its side.</li>
            <li>Wait for the buzzer to beep once.</li>
            <li>Within 10 seconds, press the Start/Stop button on the remote.</li>
            <li>The pad starts running, and a second beep confirms the pairing.</li>
          </ol>
          <p>
            The manual says to repeat the whole process if pairing fails, and to skip it if the remote already works
            after power-on. If it fails repeatedly with fresh batteries, try from directly beside the pad, then
            contact Yesoul; a replacement remote is a part request rather than a repair.
          </p>
          <h3 class="${h3}">How the remote is meant to behave</h3>
          <p>
            Some &ldquo;faults&rdquo; are normal behaviour. According to the W2 manual, a short press of Start/Stop
            starts a 3-2-1 countdown; a short press while it runs pauses the belt, and holding Start/Stop for 3
            seconds stops it, with the belt slowing gradually. Speed +/- change speed in steps, and holding them
            changes it quickly, across the W2&rsquo;s 0.3 to 3.8 mph range. The display cycles through speed, time,
            steps, distance and calories every 5 seconds, and the pad goes to sleep after 10 minutes idle, waking
            when you press any remote button. If you are shopping for a replacement walking pad with a better
            remote, our guide to ${A('/best-walking-pads-with-remote/', 'walking pads with a remote')} compares them.
          </p>`,
    },
    {
      id: 'app-bluetooth',
      heading: 'Yesoul App, Kinomap and Zwift Not Connecting',
      html: `          <p>
            Yesoul&rsquo;s treadmills and walking pads connect to the Yesoul Fitness app by Bluetooth, and the T3S
            Plus, T1M Plus and W2 manuals all say they can also connect to <a href="/best-treadmills-with-kinomap/" class="text-[#0F62FE] font-medium" data-autolink>Kinomap</a> and Zwift. The T3S Plus manual
            lists Bluetooth 5.0 for the treadmill and says the app needs iOS 12.0 or Android 5.1 or later.
          </p>
          <h3 class="${h3}">Connecting to the Yesoul Fitness app</h3>
          <ol>
            <li>Download the Yesoul Fitness app and register a free account.</li>
            <li>Make sure Bluetooth is on on your phone or tablet.</li>
            <li>The first time, tap the + in the top right of the app&rsquo;s Home screen, or open a course, and follow the prompts to search for the device.</li>
            <li>After that, step on, open a workout mode or course, and tap the connect button; the manuals say it should connect automatically.</li>
          </ol>
          <h3 class="${h3}">The three reasons it will not connect</h3>
          <ul>
            <li><strong>Another phone already has it.</strong> All three manuals say the device does not support connecting multiple phones at the same time, and ask you to confirm no other user is connected. A partner&rsquo;s phone in the next room, or Zwift running on a tablet, will block your app. Close the app on every other device or turn their Bluetooth off.</li>
            <li><strong>The treadmill has gone to sleep.</strong> The manuals say Bluetooth disconnects when the power is turned off, and the W2 manual says the walking pad disconnects 10 minutes after stopping. Wake the machine before you try to reconnect; the W2&rsquo;s Bluetooth icon stays lit when connected and flashes when it is not.</li>
            <li><strong>The app is looking for the wrong device.</strong> The T3S Plus manual says the connection icon varies with the type of device each course supports, so open a treadmill course or mode, not a bike one, before searching.</li>
          </ul>
          <h3 class="${h3}">Kinomap and Zwift</h3>
          <p>
            Pair from inside Kinomap or Zwift, not from your phone&rsquo;s Bluetooth settings, and close the Yesoul
            app first so it is not holding the connection. Yesoul&rsquo;s Kinomap support page describes the
            treadmills as fully compatible and says to just connect and go. Expect small differences in the
            numbers: Yesoul&rsquo;s T3S Plus product page says inconsistencies in data are normal with third-party
            software, because their calculation logic differs. For general pairing problems, our guide to a
            ${A('/treadmill-bluetooth-not-connecting/', 'treadmill whose Bluetooth is not connecting')} covers
            permissions and resets, and our ${A('/zwift-treadmill-guide/', 'Zwift treadmill guide')} explains how
            Zwift reads speed.
          </p>
          <p>
            One limit to know before you contact support: Yesoul&rsquo;s warranty terms exclude &ldquo;software
            elements, connectivity services, or uninterrupted operation&rdquo;, so an app problem is a support
            question rather than a warranty claim. The app page says customer support is available Monday to
            Friday, with an average answer time of 24 hours.
          </p>`,
    },
    {
      id: 'screen',
      heading: 'Screen Mirroring and Speaker Problems',
      html: `          <p>
            The T3S Plus and T5 Plus screens are displays for your phone: they show what your phone sends over a
            cable and run no apps themselves. Most &ldquo;broken screen&rdquo; reports are a phone that cannot send
            video over its charging port.
          </p>
          <ul>
            <li><strong>Android phones need DisplayPort output.</strong> Yesoul says this on its support page, its product pages and in the manuals. If your phone does not support DisplayPort over USB-C, the screen will stay on its waiting page. Yesoul&rsquo;s support FAQ (written for the screen on its G1M Plus bike) asks owners to confirm DisplayPort support first and then send a video to support@yesoulfitness.com.</li>
            <li><strong>Use the matching adapter.</strong> The T3S Plus box contains two mirroring adapters, one for Android and one for iOS; the manual asks you to use the one that matches your phone.</li>
            <li><strong>Connect in the right order.</strong> Yesoul&rsquo;s FAQ says to plug in the cable first, then open the video app, then start playing, which is what makes it fill the screen.</li>
            <li><strong>Trust the device on an iPhone.</strong> The T1M Plus manual lists an iPhone or iPad accessing an untrusted device for the first time as one reason the screen shows its waiting page, so watch your phone for a prompt.</li>
            <li><strong>Some apps block it.</strong> Yesoul&rsquo;s T5 Plus page says some apps restrict video playback over the cable, and its FAQ suggests a Chromecast, Fire Stick or Roku for apps that will not cast.</li>
          </ul>
          <p>
            If the screen will not power on at all, Yesoul&rsquo;s general support FAQ says to look at the light on the power
            adapter: if it is flashing, follow Yesoul&rsquo;s attached guidance; if it is steady, send Yesoul photos
            or video. On the T3S Plus, the manual also says not to plug or unplug the monitor&rsquo;s cables without
            cutting the power first.
          </p>
          <h3 class="${h3}">Speaker not working</h3>
          <p>
            The T3S Plus speaker has two modes, AUX and Bluetooth, switched by a short press on its rotary knob. The
            manual&rsquo;s note is the usual fix: when your phone is connected to the speaker by Bluetooth and to the
            screen by cable, switch the speaker to AUX mode. A triple click on the knob in Bluetooth mode is a factory
            reset that clears the pairing history and returns it to AUX. In Bluetooth mode it appears as
            &ldquo;Wireless Speaker&rdquo;, and if nothing connects within 5 minutes it powers off. Yesoul&rsquo;s
            general support FAQ adds three checks for a silent speaker: look for damaged or loose speaker cables, try powering the
            speaker from a 5V 1A charger, and test whether the screen&rsquo;s USB port charges a phone, then report
            the results so Yesoul can tell whether the speaker or the screen is at fault.
          </p>`,
    },
    {
      id: 'belt',
      heading: 'Belt Slipping, Loose or Running Off-Centre',
      html: `          <p>
            The T3S Plus, T1M Plus and W2 manuals use the same belt procedure: two adjusting bolts at the rear of the
            deck, turned half a turn at a time with the hex wrench supplied (the 6# L-wrench on the T3S Plus, a 6 mm
            hex wrench on the T1M Plus, and a 5# hex wrench on the W2). Unplug the machine before you put a wrench on
            it, and never adjust with someone standing on the belt.
          </p>
          <h3 class="${h3}">Tightening a slipping belt</h3>
          <p>
            Yesoul describes the symptom as the belt tending to stop and slip under your foot. The fix in all three
            manuals is to turn the left and right adjusting bolts clockwise together, half a turn at a time, until
            the slip stops. Both bolts must move by the same amount, or you will push the belt off-centre while
            tightening it. The manuals are just as clear about the opposite mistake: a belt that is too tight
            increases the load on the motor and can damage the motor, the belt and the rollers. If two or three
            half turns do not cure it, lubricate the deck (below) before going further, because a dry deck grips the
            belt and feels like slipping.
          </p>
          <p>
            The T1M Plus fault table adds a second cause, a loose drive belt between the motor and the front roller,
            which it fixes by turning the motor belt&rsquo;s adjusting bolt until the belt no longer slips under
            load. That belt sits under the motor cover, so on a treadmill under warranty ask Yesoul before touching
            it. Our guide to ${A('/walking-pad-belt-slipping/', 'a walking pad belt that slips')} explains how to
            tell the two apart, and our ${A('/treadmill-belt-slipping/', 'treadmill belt slipping guide')} covers
            worn belts.
          </p>
          <h3 class="${h3}">Centring a belt that drifts</h3>
          <p>
            Yesoul&rsquo;s manuals give three reasons a belt wanders after setup: the machine is not level, your
            feet are not in the centre of the belt, or you push harder with one foot. If the drift is caused by how
            you walked, the manuals say running the belt with nobody on it for a few minutes can bring it back. If it
            does not:
          </p>
          <ul>
            <li><strong>Belt drifting left:</strong> turn the left bolt clockwise, or the right bolt anticlockwise, half a turn.</li>
            <li><strong>Belt drifting right:</strong> turn the right bolt clockwise, or the left bolt anticlockwise, half a turn.</li>
          </ul>
          <p>
            Run it empty at low speed after each half turn and watch before turning again. On the W2, check it is
            level first: the manual says to turn the adjustable feet until the pad stops wobbling and every foot
            touches the floor. Do not leave a drifting belt alone. Yesoul says deviation will seriously damage the
            belt and must be corrected in time, and the W2 manual states that running-belt deviation is not covered
            by the warranty, because keeping the belt centred is the owner&rsquo;s job. Our guide to
            ${A('/how-to-center-treadmill-belt/', 'centring a treadmill belt')} has more on reading the drift.
          </p>`,
    },
    {
      id: 'incline',
      heading: 'Yesoul Incline Not Working',
      html: `          <p>
            How the incline works depends on the model. The T3S Plus has a powered 0 to 10% incline, the T5 series
            goes to 30% (with a -3% decline on the T5 Ultra), and Yesoul&rsquo;s spec page lists an auto incline on
            the W2 Lite. The T1M Plus manual describes a different system: a pull-tab latch that you move between
            holes on the frame to set the incline by hand.
          </p>
          <h3 class="${h3}">Check it is really a fault (T3S Plus)</h3>
          <p>
            The T3S Plus manual says each press of the Up or Down key changes the incline by 1%, and holding the key
            keeps it moving, up to 10%. The incline keys work during a workout, while paused and in standby. Two
            things can look like faults but are not: the manual says the incline resets to 0 after stopping or
            after the screen times out, and the incline keys do nothing once the treadmill has stopped or the
            screen is off. If your incline &ldquo;keeps dropping back to flat&rdquo; after a workout, that is the
            design.
          </p>
          <h3 class="${h3}">Er18 and Er19</h3>
          <p>
            The T3S Plus manual has two incline codes. Er18 is a fault during incline calibration and Er19 is an
            incline motor fault; for both it lists three causes: the incline motor&rsquo;s connection wires (four in
            total), the incline motor itself, or a calibration error, with recalibration as the fix for the last.
            The manual does not publish a button sequence for owners to run the calibration, and we will not invent
            one. Its safety page is direct: if you notice any incline problem, such as jamming or failure to rise
            and lower, stop using the treadmill immediately and contact customer service. Treat any incline fault on
            a Yesoul as a call to Yesoul rather than a home repair. For walking pads, our guide to <a href="/walking-pad-incline-not-working/" class="text-[#0F62FE] font-medium">walking pad incline problems</a> covers the checks.
          </p>
          <h3 class="${h3}">Habits that protect the incline</h3>
          <p>
            The T3S Plus manual asks you to stand on the side footboards while the incline changes and start walking
            only once it has finished, to avoid big incline changes at high speed, and to fold the treadmill only
            with the incline at its lowest position. Folding a T3S Plus that is still raised is a reliable way to
            strain the incline mechanism. For incline motors on other brands, our guide to a
            ${A('/treadmill-incline-not-working/', 'treadmill incline that is not working')} covers calibration
            and wiring, and our ${A('/treadmill-calibration/', 'treadmill calibration guide')} explains what
            calibration actually resets.
          </p>`,
    },
    {
      id: 'noise',
      heading: 'Noise, Squeaks and Wobbles',
      html: `          <p>
            Yesoul markets its <a href="/best-treadmills-with-brushless-motor/" class="text-[#0F62FE] font-medium" data-autolink>brushless motors</a> as quiet, and its manuals do not include a noise table, so a new
            noise usually points at one of the mechanical causes the manuals do cover. Check these in order.
          </p>
          <ul>
            <li><strong>A dry deck.</strong> The T1M Plus fault table lists insufficient lubrication, and a belt that is too tight, as the causes of a belt that does not move smoothly. A rhythmic squeak or rubbing that changes with your stride is often the belt dragging on a dry deck.</li>
            <li><strong>A belt rubbing the side rails.</strong> A belt that has drifted rubs the frame on one side; centre it as above.</li>
            <li><strong>Loose hardware.</strong> The T3S Plus and T1M Plus manuals ask you to check before each workout that the upright covers and handlebars are locked, and the T3S Plus manual asks you to check after assembly whether the screen drops when turned upside down, tightening its joint with the supplied 8# hex and multi-function wrenches if it does. A rattle from the top of the machine is usually the screen mount or the handlebars.</li>
            <li><strong>An uneven floor.</strong> A walking pad or treadmill that rocks knocks with every step. Level the W2 with its adjustable feet; on the T3S Plus the manual asks you to check the foot pads sit stably and do not shake.</li>
            <li><strong>Static.</strong> The T3S Plus and W2 manuals both say to reduce dust and keep indoor humidity moderate to avoid static interfering with the console or controller. A crackle or a shock from the handrail is static, not a mechanical noise; our guide to ${A('/treadmill-static-shock/', 'treadmill static shock')} explains the fixes.</li>
          </ul>
          <p>
            Grinding, a burning smell or a loud knock from under the motor cover is different: stop, unplug and
            contact Yesoul. For sound-by-sound diagnosis, our guides to ${A('/walking-pad-making-noise/', 'a walking pad making noise')}
            and ${A('/treadmill-squeaking-noise/', 'a squeaking treadmill')} cover the common causes on any brand.
          </p>`,
    },
    {
      id: 'lubrication',
      heading: 'How to Lubricate a Yesoul Treadmill or Walking Pad',
      html: `          <p>
            Yesoul uses the same lubrication schedule in the T3S Plus, T1M Plus and W2 manuals, based on how many
            hours a week you use the machine, and all three call for methyl silicone oil. The T3S Plus and W2 ship
            with a bottle in the box.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Weekly use</th>
                <th class="${th}">Lubricate</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Less than 3 hours</td><td class="${td}">Once every 5 months</td><td class="${td}">T3S Plus, T1M Plus and W2 manuals</td></tr>
              <tr><td class="${td}">4 to 7 hours</td><td class="${td}">Once every 2 months</td><td class="${td}">T3S Plus, T1M Plus and W2 manuals</td></tr>
              <tr><td class="${td}">More than 7 hours</td><td class="${td}">Once a month</td><td class="${td}">T3S Plus, T1M Plus and W2 manuals</td></tr>
            </tbody>
          </table></div>
          <p>
            An hour a day under a standing desk is 7 hours a week, which puts most desk walkers on the
            every-one-to-two-months end of the table. Our guide to
            ${A('/how-often-to-lubricate-treadmill/', 'how often to lubricate a treadmill')} explains the reasoning
            behind usage-based schedules.
          </p>
          <h3 class="${h3}">Check before you oil</h3>
          <p>
            Yesoul&rsquo;s test is simple: lift the belt and reach as far as you can towards the centre of its
            underside. If your fingers come away slightly moist with silicone, no more is needed. If the deck feels
            dry and nothing comes off on your hand, it is time. The manuals warn against over-lubricating, saying
            more lubricant is not always better.
          </p>
          <h3 class="${h3}">The steps in Yesoul&rsquo;s manuals</h3>
          <ol>
            <li>Stop the belt and unplug the machine. The T3S Plus and T1M Plus manuals say to <a href="/how-to-fold-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>fold the treadmill</a> first; the W2 manual says to lift a small part of the belt.</li>
            <li>Lift the belt and spray methyl silicone oil onto its inner side, as close to the centre as you can reach; the treadmill manuals say to coat both sides of the belt&rsquo;s underside.</li>
            <li>Plug in and run the belt at the lowest speed: 1 kph (0.62 mph) on the T3S Plus, 0.6 mph on the T1M Plus, 0.3 mph on the W2.</li>
            <li>Walk gently from left to right across the belt to spread the oil; the manuals say it takes a few minutes to be absorbed.</li>
          </ol>
          <p>
            Use only silicone oil, never a household spray or WD-40, and store the bottle out of children&rsquo;s
            reach, which every Yesoul manual asks. Our guide to ${A('/how-to-lubricate-a-walking-pad/', 'lubricating a walking pad')}
            has photos of the technique, and our ${A('/best-treadmill-lubricant/', 'treadmill lubricant guide')}
            covers which silicone to buy when the bottle runs out.
          </p>`,
    },
    {
      id: 'warranty-support',
      heading: 'Yesoul Warranty and How to Contact Support',
      html: `          <p>
            Yesoul&rsquo;s &ldquo;Warranties &amp; Protection Plans&rdquo; page and its separate T5 Series Limited
            Warranty page (both last updated 6 August 2026, read 1 December 2026) set out the terms. The single
            most important line is about where you bought it.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Warranty (Yesoul)</th>
                <th class="${th}">Change-of-mind return</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">T3S Plus, T3S Pro, T3S</td><td class="${td}">12 months, all original components</td><td class="${td}">14 days; return shipping plus $100 restocking fee</td></tr>
              <tr><td class="${td}">T5 Plus, T5 Max, T5 Ultra</td><td class="${td}">Frame 5 years, motor 3 years, parts 12 months, labour 12 months</td><td class="${td}">30 days; $300 return shipping fee</td></tr>
              <tr><td class="${td}">W2 Pro, W2 Lite</td><td class="${td}">12-month limited warranty (spec pages)</td><td class="${td}">Per Yesoul&rsquo;s return policy</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">Bought on Amazon or elsewhere? Read this first</h3>
          <p>
            Yesoul&rsquo;s Limited Warranty says it applies only to products purchased directly from
            yesoulfitness.com, and that products bought through any other channel, including third-party
            marketplaces, resellers and second-hand sales, are not eligible. It also applies only to products bought
            and delivered in the United States. The T3S Plus was listed on Amazon at $799.99 on 1 December 2026, and
            Best Buy has sold it too. If you bought yours from a retailer, start with that retailer&rsquo;s return
            and warranty terms, and keep your receipt; it is still worth asking Yesoul for technical help, since the
            T3S Plus product page promises lifetime access to customer service and technical support. Our
            ${A('/treadmill-warranty-guide/', 'treadmill warranty guide')} explains how manufacturer and retailer
            cover interact.
          </p>
          <h3 class="${h3}">How a claim works</h3>
          <p>
            Yesoul asks you to stop using the product and submit a ticket through its support system or email
            support@yesoulfitness.com, with:
          </p>
          <ul>
            <li>The serial number (SN code) and your order number.</li>
            <li>Proof of purchase showing the original purchase date.</li>
            <li>A description of the defect, including any error code.</li>
            <li>Photos or video if requested. Yesoul&rsquo;s support FAQ asks for video for most faults, so record it while the fault is happening.</li>
          </ul>
          <p>
            For a confirmed quality defect within the warranty period, Yesoul says it covers the full cost of the
            replacement part and shipping. Its usual remedy is a replacement part with instructions or remote
            guidance for you to fit it. On the T5 series, a technician diagnoses the fault first and Yesoul either
            sends a part for self-installation or arranges an authorised technician to visit; the T5 Plus product
            page says on-site service covers the United States except remote areas and islands. The T5 terms say
            repairs done without Yesoul&rsquo;s diagnosis and approval are not covered and may void the warranty,
            and both pages exclude damage from unauthorised repair, misuse and electrical irregularities. A part
            replaced under warranty is covered for the rest of its original period or 30 days, whichever is longer.
          </p>
          <p>
            Yesoul&rsquo;s support page says it replies within 24 hours and to check your spam folder if you hear
            nothing, and its app page says support works Monday to Friday. Yesoul does not publish a phone number on
            its contact page; email and the ticket form are the routes it gives. For how that support record fits the wider picture, see our verdict on <a href="/is-yesoul-a-good-brand/" class="text-[#0F62FE] font-medium">whether Yesoul is a good brand</a>.
          </p>
          <h3 class="${h3}">Parts you can buy</h3>
          <p>
            Yesoul&rsquo;s store sells a few T3S Plus parts directly. On 1 December 2026 it listed the T3/T3S Plus
            motor upper cover assembly at $25, a T3S Plus side trim at $30 and the right rear protective corner at
            $15, all in stock, with the T3S Plus safety key assembly ($10) and US power cord ($10) shown as sold out.
            Yesoul&rsquo;s warranty table lists customer-paid replacement parts with their own 12-month cover.
          </p>
          <h3 class="${h3}">Keep the box</h3>
          <p>
            Yesoul says <a href="/how-to-pack-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>original packaging</a> is required for every approved return, including returns for quality
            faults, because carriers will not take the product back without it. If you have already thrown it away,
            it asks you to contact Yesoul before arranging any shipping; it may offer parts or an on-site repair
            instead. On a new treadmill, keep the box until the return window has passed.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why won’t my Yesoul treadmill start?',
      a: `Check the power switch on the machine, then the wall outlet, then the safety key, which the T3S Plus manual says must be inserted for the treadmill to work. Yesoul asks for a grounded outlet on a dedicated circuit of at least 15A with no conversion socket. On a W2 walking pad, replace the remote's AAA batteries and re-pair it.`,
    },
    {
      q: 'What does E98 mean on a Yesoul treadmill?',
      a: `On the T3S Plus, E98 (listed as Er98 in the fault table) means the safety key is not properly inserted. Push the key fully home to clear it. If the code stays on with the key in place, the manual's fix is to check the wiring, so contact Yesoul. On the older T1M Plus, the same fault shows as E1.`,
    },
    {
      q: 'How do I pair my Yesoul walking pad remote?',
      a: `Switch the walking pad on and wait for one beep. Within 10 seconds, press Start/Stop on the remote; the pad starts and a second beep confirms the pairing. The W2 manual says to repeat the whole process if it fails, and to replace the AAA batteries every 3 months.`,
    },
    {
      q: 'Does a Yesoul treadmill work with Kinomap and Zwift?',
      a: `Yes. The T3S Plus, T1M Plus and W2 manuals say the machines connect to the Yesoul Fitness app, Kinomap and Zwift by Bluetooth. Only one phone can be connected at a time, so close the Yesoul app on every device before pairing from Kinomap or Zwift.`,
    },
    {
      q: 'How often should I lubricate a Yesoul treadmill?',
      a: `Yesoul's manuals say every 5 months if you use it under 3 hours a week, every 2 months at 4 to 7 hours, and monthly above 7 hours, using methyl silicone oil. Check first by feeling the underside of the belt: if it feels slightly moist, it does not need more.`,
    },
    {
      q: 'Is a Yesoul treadmill bought on Amazon covered by Yesoul’s warranty?',
      a: `Yesoul's Limited Warranty says it covers only products bought directly from yesoulfitness.com, and that marketplace, reseller and second-hand purchases are not eligible. Start with the retailer's warranty and return terms. Yesoul's T3S Plus page still offers lifetime technical support, so ask Yesoul for help diagnosing the fault.`,
    },
    {
      q: 'How do I contact Yesoul support?',
      a: `Submit a ticket from yesoulfitness.com or email support@yesoulfitness.com. Yesoul says it replies within 24 hours, Monday to Friday. Include your serial number, order number, proof of purchase, the error code and a short video of the fault.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting a Yesoul',
  mistakesIntro: 'Most Yesoul faults are simple to fix. These four make them take longer or cost more.',
  mistakes: [
    {
      title: 'Running it for hours without a break',
      body: 'The T3S Plus manual says not to run it continuously for more than 1 hour (the T1M Plus manual says 2), and Er14 means the controller is too hot. Split long desk-walking sessions, keep the deck lubricated, and give it over an hour’s rest after a heat code.',
    },
    {
      title: 'Tightening one bolt, or too far',
      body: 'Yesoul’s manuals tighten a slipping belt with both rear bolts together, half a turn at a time. Turning one side pushes the belt off-centre, and overtightening loads the motor and rollers. Lubricate a dry deck before adding more tension.',
    },
    {
      title: 'Opening the motor cover before calling Yesoul',
      body: 'Most of the wiring fixes in the code tables sit under covers that the manual says only qualified personnel should open, and Yesoul’s T5 terms say unapproved repairs may void the warranty. Send the code, a video and the serial number first.',
    },
    {
      title: 'Connecting two phones at once',
      body: 'Yesoul’s treadmills accept one connected phone at a time. A second phone or tablet running the Yesoul app, Kinomap or Zwift silently blocks the connection. Close the app everywhere else before blaming the treadmill’s Bluetooth.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Fix',
      title: 'WELLFIT Walking Pad Troubleshooting',
      blurb: 'Error codes from the TM037 manuals, remote and belt fixes.',
      url: '/wellfit-walking-pad-troubleshooting/',
    },
    {
      kicker: 'Brand guide',
      title: 'Yesoul Treadmill Review: T3S Plus and T5',
      blurb: 'Every Yesoul model, its price, the trial terms and the warranty split.',
      url: '/yesoul-treadmills/',
    },
    {
      kicker: 'Walking pads',
      title: 'Walking Pad Not Working',
      blurb: 'Remote, power, controller and motor checks, in the order worth doing them.',
      url: '/walking-pad-not-working/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Troubleshooting by Symptom',
      blurb: 'Every common treadmill fault, diagnosed in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
    {
      kicker: 'App',
      title: 'Treadmill Bluetooth Not Connecting',
      blurb: 'Permissions, one-phone limits and resets for app and Zwift pairing.',
      url: '/treadmill-bluetooth-not-connecting/',
    },
    {
      kicker: 'Belt',
      title: 'Walking Pad Belt Slipping',
      blurb: 'Tension, lubrication and when the drive belt is the problem.',
      url: '/walking-pad-belt-slipping/',
    },
    {
      kicker: 'Fixes',
      title: 'UREVO Walking Pad Troubleshooting',
      blurb: 'Remote, app and error-code fixes for another popular walking pad.',
      url: '/urevo-walking-pad-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Seat the safety key, switch on, plug the Yesoul into a grounded wall outlet on
            its own circuit with no adapter, and power-cycle it; on a walking pad, change the remote batteries and
            re-pair within 10 seconds of power-on.</strong> That fixes most Yesouls that will not start. If a code
            appears, look it up in your model&rsquo;s table: voltage and heat codes start with your outlet and a
            rest, while motor, controller and incline codes are for Yesoul.`,
    `For belt problems, adjust both rear bolts half a turn at a time and lubricate with methyl silicone oil on
            Yesoul&rsquo;s hours-per-week schedule. Pair apps with one phone at a time. Before paying for a repair,
            check where you bought it: Yesoul&rsquo;s warranty covers only purchases from its own store, as our
            <a href="/yesoul-treadmills/" class="text-[#5AA9FF] font-bold no-underline">Yesoul treadmill review</a>
            explains, and our
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">troubleshooting guide</a>
            covers every brand.`,
  ],
};
