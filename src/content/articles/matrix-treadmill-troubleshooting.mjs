const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'matrix-treadmill-troubleshooting',
  title: 'Matrix Treadmill Troubleshooting: 10 Fixes From Matrix Manuals',
  description:
    'Most Matrix treadmill faults are 1 of 5 things: the safety key, a shared circuit, the LUBE lockout, belt tension or the incline motor. Manual-backed fixes.',
  crumbLabel: 'Matrix Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-04',
  modified: '2026-12-31',
  socialProof: '1.0k',
  h1: ['Matrix Treadmill Troubleshooting:', 'Power, Safety Key, Belt, Incline and Error Code Fixes'],
  standfirst:
    'Most Matrix treadmill problems come from a short list: a safety key that is not seated, a circuit shared with other appliances, the LUBE BELT message that locks the belt until you deal with it, a belt that has stretched or drifted, or an incline motor that has lost its position. Every fix below comes from Matrix and Johnson Health Tech owner’s guides, service manuals and technical bulletins, with the error codes those documents actually define.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Matrix Error Codes', href: '#error-codes' },
  ],
  tags: [
    'matrix treadmill troubleshooting',
    'matrix treadmill not working',
    'matrix treadmill won’t turn on',
    'matrix treadmill error codes',
    'matrix treadmill belt slipping',
    'matrix t7xe treadmill problems',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Matrix Fitness is the premium brand of Johnson Health Tech, the group that also makes Horizon and
          Vision, and it builds treadmills for two kinds of owner. Home buyers get the TF30, T30, TF50, T50
          and T75, each sold with a choice of console: the push-button XR, the XER and XIR touchscreens, and
          on newer units the XUR. Gyms run the commercial T1x, T3x, T5x and T7xe, plus the Performance and
          Performance Plus, and many of those end up in basements once a club replaces them. Both families
          share Johnson&rsquo;s parts system, its four-digit error codes and its motor control boards, so the
          same documents answer most questions. This guide works through them in the order worth checking,
          quotes only the codes and messages Matrix and Johnson Health Tech define, and says plainly where a
          fix belongs to a technician. Nothing here was tested hands-on; it is built from the manuals named in
          each section, all downloaded from Johnson&rsquo;s parts site on 4 December 2026.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Check that the safety key is seated, that the treadmill is plugged straight into a wall
            outlet on its own circuit with no GFCI, surge protector or extension cord, and that the console is
            not showing LUBE or LUBE BELT, which stops the belt until you clear it.</strong> That covers most
            &ldquo;dead&rdquo; Matrix home treadmills. If the problem survives a power cycle, match your symptom below. LIVESTRONG owners have their own <a href="/livestrong-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">LIVESTRONG treadmill troubleshooting</a> guide.
          </p>
          <ul>
            <li><strong>Console dark:</strong> the ON/OFF switch light, the cord at both ends, the outlet and breaker,
            then the console cable at the top of the mast.</li>
            <li><strong>SAFETY KEY OFF or dashes:</strong> reseat the key; on a magnetic key, check it is still
            magnetised.</li>
            <li><strong>Belt slips:</strong> both rear roller bolts a quarter turn clockwise with the belt stopped,
            never more than a quarter turn at a time.</li>
            <li><strong>Speed Range Error at high incline:</strong> a safety cut-out, not a fault. Raise the speed
            before the incline, or use a lower incline while a new belt and deck wear in.</li>
            <li><strong>Four-digit code:</strong> note it, power cycle, then look it up in the table further down.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Most likely cause (per Matrix and Johnson documents)</th>
                <th class="${th}">First fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1. Console will not light</td><td class="${td}">Switch, cord, outlet, tripped breaker, loose console cable</td><td class="${td}">Check the switch light, then the cord and outlet</td></tr>
              <tr><td class="${td}">2. Console on, belt will not start</td><td class="${td}">LUBE message, safety key, shared or GFCI circuit</td><td class="${td}">Clear the message; seat the key; dedicated circuit</td></tr>
              <tr><td class="${td}">3. SAFETY KEY OFF or dashes</td><td class="${td}">Key not seated or magnet weak</td><td class="${td}">Reseat; test the magnet</td></tr>
              <tr><td class="${td}">4. Belt slips under your foot</td><td class="${td}">Stretched belt</td><td class="${td}">Quarter turn clockwise on both rear bolts</td></tr>
              <tr><td class="${td}">5. Belt drifts to one side</td><td class="${td}">Floor not level, then alignment</td><td class="${td}">Level the frame; quarter turns on the left bolt at 1 mph</td></tr>
              <tr><td class="${td}">6. &ldquo;Speed Range Error &ndash; Ending Workout&rdquo;</td><td class="${td}">Overspeed protection at high incline</td><td class="${td}">Lower the incline; raise speed first</td></tr>
              <tr><td class="${td}">7. Incline stuck or wrong</td><td class="${td}">Loose cable, incline motor out of position, thermal protection</td><td class="${td}">Check the console cable; let it cool; call support</td></tr>
              <tr><td class="${td}">8. Breaker trips</td><td class="${td}">Shared circuit, GFCI, dry deck, worn belt</td><td class="${td}">Dedicated circuit; lubricate if your deck uses silicone</td></tr>
              <tr><td class="${td}">9. Four-digit error code</td><td class="${td}">Speed sensor, motor, incline, voltage or cable fault</td><td class="${td}">Power cycle; match the code below</td></tr>
              <tr><td class="${td}">10. Power cord loose or warm</td><td class="${td}">Covered by the 2026 power-cord recall</td><td class="${td}">Stop and check the serial number</td></tr>
            </tbody>
          </table></div>
          <p>
            If anything smells hot, the power cord or socket is warm, or the belt keeps moving after you pull the
            key, stop using the treadmill and call Matrix. For the brand itself, see our
            <a href="/matrix-fitness/" class="text-[#0F62FE] font-medium">Matrix Fitness overview</a>; Matrix&rsquo;s
            sister brand has its own <a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon treadmill troubleshooting</a>
            guide, built on many of the same Johnson Health Tech documents. For the club brand from Core Health &amp; Fitness, our <a href="/star-trac-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Star Trac treadmill troubleshooting</a> guide takes the same manual-first approach.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'First, Identify Your Matrix Frame and Console',
      html: `          <p>
            Matrix fixes depend on two things: whether you own a home (&ldquo;Matrix Retail&rdquo;) frame or a
            commercial one, and which console sits on top. Matrix serialises the frame and the console separately,
            and its XR troubleshooting guide asks for both serial numbers before anything else. The frame serial
            starts with TM and a three-digit model code; on home units it sits on the lower front crossbar near the
            power switch. An XR console&rsquo;s serial starts with CTM697, and it shows the console name and software
            version for a moment when it powers on.
           If you need a machine your maker will warrant in an office, apartment or gym fitness room, our guide to the <a href="/best-commercial-incline-treadmills/" class="text-[#0F62FE] font-medium">best commercial incline treadmills</a> separates real commercial and light-commercial warranties from listings that only use the word.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Frame</th>
                <th class="${th}">Frame codes (Johnson parts site)</th>
                <th class="${th}">Circuit, per Matrix documents</th>
                <th class="${th}">Belt and deck care</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">TF30 / T30 (home)</td><td class="${td}">TM693, TM693B, TM1015 / TM729, TM1017</td><td class="${td}">Dedicated 15 A in the Treadmill Guide; 20 A in the XR service guide</td><td class="${td}">100% silicone every 3 months or 300 miles</td></tr>
              <tr><td class="${td}">TF50 / T50 (home)</td><td class="${td}">TM694, TM768, TM1024 / TM695, TM767, TM1023</td><td class="${td}">As above</td><td class="${td}">As above</td></tr>
              <tr><td class="${td}">T75 (home)</td><td class="${td}">TM703, TM703B, TM703C, TM703E</td><td class="${td}">As above</td><td class="${td}">As above</td></tr>
              <tr><td class="${td}">T1x, T3x family (commercial)</td><td class="${td}">TM507, TM509, TM522, TM523, TM526, TM725</td><td class="${td}">20 A dedicated, NEMA 5-20R outlet (110 V)</td><td class="${td}">&ldquo;Maintenance free lubricating system&rdquo;; wax</td></tr>
              <tr><td class="${td}">T5x, T7xe (commercial)</td><td class="${td}">FTM501 series</td><td class="${td}">20 A dedicated, NEMA 5-20R outlet (110 V)</td><td class="${td}">As above</td></tr>
              <tr><td class="${td}">Performance (commercial)</td><td class="${td}">TM538</td><td class="${td}">Dedicated 20 A, 100&ndash;125 V</td><td class="${td}">Same quarter-turn belt method as the T5x</td></tr>
            </tbody>
          </table></div>
          <p>
            Home consoles in the parts catalogue are the XR (CTM697), XER (CTM698) and XIR (CTM699) for the 2016 to
            2019 frames; later frames list a single console-and-frame code. The XUR, the 22-inch touchscreen on
            current T50, TF50 and T75 units, had no console guide on the T75-04 and T75-05 parts pages when we looked,
            so for an XUR the frame documents below apply and the console questions go to Matrix. Sources:
            Matrix TF30/TF50/T30/T50/T75 Information Card (Rev. 1.8, 2021), the Treadmill Guide filed under the
            T50-03, T75-04 and 2025 TF30-03 frames, the XR Console Troubleshooting Guide (v2.1, updated 2022-10-11), the Matrix
            Retail console service manual SM-TM-AF-001 (2016) and the T5x/T7xe/T7xi and T1x/T3x frame owner&rsquo;s
            guides. If you are weighing up a model rather than fixing one, our
            <a href="/matrix-t5x-treadmill/" class="text-[#0F62FE] font-medium">Matrix T5x guide</a> and
            <a href="/matrix-fitness-t7xe-treadmill/" class="text-[#0F62FE] font-medium">Matrix T7xe guide</a> cover the club machines.
          </p>`,
    },
    {
      id: 'wont-turn-on',
      heading: 'Matrix Treadmill Won’t Turn On or the Belt Won’t Start',
      html: `          <p>
            <strong>Matrix&rsquo;s Treadmill Guide splits a dead treadmill into two cases: the red light on the
            ON/OFF switch is lit, or it is not.</strong> Some models have a switch without a light, in which case
            work through both lists.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The switch light is off</h3>
          <ol>
            <li><strong>Check the cord at both ends.</strong> It must be fully plugged into the outlet and into the
            treadmill, and not pinched or damaged. A damaged cord is a call to Matrix, not a repair.</li>
            <li><strong>Check the switch</strong> is in the ON position.</li>
            <li><strong>Check the outlet and breaker.</strong> Make sure the breaker has not tripped, the outlet works,
            and the treadmill is on a dedicated circuit, not on a GFCI-equipped outlet, and not plugged into a power
            strip, surge protector or extension cord. All four appear in the guide&rsquo;s own checklist.</li>
          </ol>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The switch light is on but the console is dark</h3>
          <ol>
            <li>Turn the power off, unplug the cord and wait 60 seconds.</li>
            <li>Remove the motor cover (Phillips screws at the front). Wait until every red LED on the motor control
            board has gone out before touching anything.</li>
            <li>Check that none of the wires to the lower board are loose or disconnected, and unplug and reconnect
            the console cable to be sure it is seated.</li>
            <li>Make sure the console cable is not pinched or damaged where it runs up the mast.</li>
            <li>Plug back in, switch on, and look for lit LEDs on the motor control board. Lit LEDs with a dark console
            point to the console cable or console; no LEDs point back to the power side.</li>
          </ol>
          <p>
            Matrix&rsquo;s XR service guide adds a technician&rsquo;s test at this point: with a multimeter, a reading of 12
            volts DC or more through the console cable means the console itself has failed, and less than 12 volts
            means the fault is in the lower board, the cable or the internal power parts.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The console works but the belt will not move</h3>
          <ul>
            <li><strong>Read the console.</strong> On home frames, once the treadmill records 300 miles it shows
            &ldquo;LUBE&rdquo; or &ldquo;LUBE BELT&rdquo;, and the Treadmill Guide says plainly that the treadmill will
            not operate while the message is showing. Pressing any key suspends it until after your next workout;
            lubricating and resetting clears it (see the lubrication section).</li>
            <li><strong>Energy Saver.</strong> If Energy Saver has been switched on in engineering mode, the XR console
            drops into standby after 15 minutes without use. Press any key to wake it. The T50 console guide notes that
            the mode is not on automatically.</li>
            <li><strong>Watch the belt.</strong> If it moves briefly and stops, note how far or how long. If you cannot
            move the belt by hand, the guide says the drive belt may have come off or the motor bearings may have seized.</li>
            <li><strong>Under the motor cover,</strong> unplugged, check the drive belt alignment and look for wires that
            are loose, crimped, damaged, disconnected or burnt; connections can shake loose in shipping or assembly.</li>
          </ul>
          <p>
            Our <a href="/treadmill-wont-turn-on/" class="text-[#0F62FE] font-medium">treadmill won&rsquo;t turn on</a> guide
            covers fuses and controllers in general, and
            <a href="/treadmill-turns-on-but-belt-wont-move/" class="text-[#0F62FE] font-medium">treadmill turns on but the belt won&rsquo;t move</a>
            goes further on drive belts and motors.
          </p>`,
    },
    {
      id: 'safety-key',
      heading: 'Safety Key, Emergency Stop and SAFETY KEY OFF',
      html: `          <p>
            <strong>A Matrix treadmill will not start without its safety key in place, and Matrix tells owners to check
            that the key works every two weeks.</strong> The clip goes on your clothing so that a fall pulls the key and
            cuts power to the belt. Matrix also tells you to remove the key when the treadmill is not in use, to stop
            anyone else starting it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Home frames: SAFETY KEY OFF or only dashes</h3>
          <p>
            The Treadmill Guide&rsquo;s fix for a console that reads SAFETY KEY OFF or only displays dashes is two steps:
            verify the key is securely in place, and if it is a magnetic key, make sure it is still magnetised. If the
            message persists with the key seated, the motor control board can confirm it: in Johnson&rsquo;s MCB LED blink
            code chart, filed with the Matrix T50 and TF30 frames, five blinks of the green LED means &ldquo;Safety key
            is off&rdquo;. Johnson&rsquo;s separate Safety Key and <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium" data-autolink>Reed Switch</a> guide, also filed with those frames, says the
            usual causes are a key that has failed or lost its magnet, a reed switch that has moved out of alignment, a
            failed reed switch or upper board, or bent pins at the console cable connection. Straightening pins and
            realigning switches is console-opening work; if the key is good, call Customer Tech Support.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Commercial frames: the emergency stop button</h3>
          <p>
            On the T3x, T5x and T7xe, the tether clip works with a red emergency stop. The 7xe console guide describes it as
            &ldquo;EMERGENCY STOP / IMMOBILIZATION&rdquo;: it stops all functions, and it must be returned to its original
            position before the treadmill will run again. The frame guides say the treadmill will not start until the
            emergency stop button is reset. A used club treadmill that does nothing at all is often just a pressed-in
            stop button. If the console reports the key is out while it is in place, Matrix&rsquo;s master error list
            gives codes <strong>02B1</strong> and <strong>02B2</strong>, &ldquo;safety key action response when safety key
            is in place&rdquo;: check the safety switch connection, replace the switch and wires if open or shorted, and
            replace the upper board only if that fails.
          </p>
          <p>
            Our guide to a <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">treadmill safety key that is not working</a>
            explains how magnetic keys and reed switches work if you want the background.
          </p>`,
    },
    {
      id: 'power-recall',
      heading: 'Breaker Trips, Circuits and the 2026 Power-Cord Recall',
      html: `          <p>
            <strong>Matrix is stricter about power than most home brands, and its documents name the circuit as the first
            suspect for no-power, belt and breaker faults.</strong> They also disagree slightly on the rating, so here is
            what each says.
          </p>
          <ul>
            <li><strong>Home Treadmill Guide (T50, T50-03, T75):</strong> a dedicated 15-amp circuit, a grounded outlet,
            no GFCI-equipped outlet or circuit, and no power strip, surge protector or extension cord. To test whether a
            circuit is dedicated, switch off its breaker and see whether anything else loses power.</li>
            <li><strong>XR console troubleshooting guide:</strong> &ldquo;Verify the machine is on a 20-amp dedicated
            circuit&rdquo; for treadmills. If you are wiring a new circuit, 20 amps satisfies both documents.</li>
            <li><strong>Commercial T3x, T5x, T7xe:</strong> a 100&ndash;125 V, 60 Hz, 20 A dedicated circuit with a
            non-looped (isolated) neutral and ground, and a NEMA 5-20R outlet to match the plug. Wire runs up to 100 feet
            from the panel should be 12 gauge, longer ones 10 gauge.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">When the breaker trips</h3>
          <p>
            The Treadmill Guide&rsquo;s checklist is the dedicated 15-amp circuit, no extension cord or surge protector, and
            no GFCI outlet anywhere on that circuit. Johnson&rsquo;s Circuit Breaker troubleshooting guide, filed with the
            Matrix T50 frame, adds causes: older AFCI breakers that nuisance-trip on motor equipment (a job for an
            electrician), too little silicone on a deck that uses it, a worn running belt whose underside no longer feels
            rough like denim, and a failed drive motor or motor control board. If the treadmill&rsquo;s own circuit breaker
            on the frame trips, that breaker may need replacing. Our
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill trips breaker</a> and
            <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">treadmill extension cord</a> guides go further.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Check the power-cord recall first</h3>
          <p>
            On 22 January 2026 the US Consumer Product Safety Commission announced that Johnson Health Tech had expanded a
            recall to Matrix home treadmills: the T30, TF30, T50, TF50 and T75 with certain serial numbers, made from June
            2007 through January 2024 and sold without a power cord bracket (CPSC recall 26-203). The hazard is that the
            power cord can work loose from the treadmill&rsquo;s socket, posing a fire hazard; the firm had 27 reports of
            overheating at the cord-socket connection and no injuries, across about 47,000 units including Vision models.
            The remedy is a free replacement cord with an automatic locking-style plug, mailed for self-installation with no
            tools. Until it arrives, the CPSC says to push the cord fully into the socket before each use. Contact, per the
            CPSC notice: 800-211-4590 (8 a.m. to 5 p.m. CT, weekdays), retailpowercord@johnsonfit.com, or matrixhomefitness.com/recalls.
          </p>
          <p>
            The commercial T1x, T1xe, T3x, T3xe, T3xh and T3xm were recalled for the same cord-socket problem in January
            2022 and April 2024 (CPSC recalls 22-718 and 24-743); there the remedy is a power cord bracket, and the
            contact is 866-218-3674 or reworks@johnsonfit.com. The serial ranges are long, so check yours against the CPSC
            notice. A cord that has been sparking or a socket that is discoloured is a reason to stop, not to troubleshoot.
          </p>`,
    },
    {
      id: 'belt',
      heading: 'Belt Slipping or Off-Centre: The Matrix Method',
      html: `          <p>
            <strong>Matrix home and commercial frames are adjusted differently, so use the method for your frame.</strong>
            Both use the two hex bolts at the back of the frame that move the rear roller, and both work in quarter turns.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Home frames (TF30, T30, TF50, T50, T75)</h3>
          <p>
            Level the treadmill first: Matrix recommends a carpenter&rsquo;s level and the adjustable levellers under the
            frame, locked once set. The Treadmill Guide lists a surface that is not level as the first check for a belt
            that will not stay centred.
          </p>
          <ol>
            <li><strong>Tension.</strong> If you feel the belt slip, turn the treadmill off and turn both rear roller
            bolts a quarter turn clockwise with the supplied Allen wrench. Turn it on and check. Repeat if needed, but
            never more than a quarter turn at a time. The belt is tensioned when the slipping sensation has gone. The
            belt must not be moving while you tension it.</li>
            <li><strong>Centring.</strong> Run the belt at 1 mph and never faster while centring. If the belt is too far
            to the right, turn the <em>left</em> bolt a quarter turn counter-clockwise and wait for the belt to settle.
            If it is too far to the left, turn the <em>left</em> bolt a quarter turn clockwise. Use the motor cover
            marking or part line as the reference, and repeat until the belt stays centred in use.</li>
            <li><strong>If it is both loose and off-centre,</strong> centre it first, then tension it. Removing the end
            caps gives easier access to the bolts.</li>
          </ol>
          <p>
            Matrix warns that over-tightening wears the treadmill and its components. Matrix&rsquo;s guide also says the
            belt stretches with use, so slipping on an older belt is a normal adjustment, not a fault.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Commercial frames (T1x, T3x, T5x, T7xe, Performance)</h3>
          <ol>
            <li>Check the belt has an equal gap to the frame on each side. If it is touching one side, do not start it:
            loosen both bolts about one full turn, push the belt by hand until it is parallel with the side rails,
            retighten both by the same amount, and inspect the belt for damage.</li>
            <li>Start the belt and bring it to 3 mph. If it moves right, tighten the right bolt a quarter turn clockwise
            and loosen the left a quarter turn; if it moves left, do the opposite. Repeat until it stays centred for
            several minutes, using the orange or white strip on the side rails as the guide.</li>
            <li>The belt should be very snug and should not hesitate or slip under a walker or runner. If it does,
            tighten both bolts a quarter turn clockwise and repeat as needed.</li>
          </ol>
          <p>
            The commercial guides say the belt may need adjusting after the first two hours of use, because temperature,
            humidity and use stretch belts at different rates. The Performance Plus, a slat treadmill, has its own
            sag-measurement tensioning procedure in its frame guide that belongs to a technician. For general belt advice see
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a> and
            <a href="/how-to-adjust-treadmill-belt/" class="text-[#0F62FE] font-medium">how to adjust a treadmill belt</a>.
          </p>`,
    },
    {
      id: 'lubrication',
      heading: 'Does a Matrix Treadmill Need Lubricating?',
      html: `          <p>
            <strong>Matrix home treadmills do: their Treadmill Guide calls for 100% silicone every three months or 300
            miles. Matrix commercial treadmills do not: their guides describe a maintenance-free lubricating system on a
            waxed deck.</strong> Getting this the wrong way round is the most expensive maintenance mistake you can make.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Frame or document</th>
                <th class="${th}">What it says</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Treadmill Guide (T50, T50-03, T75)</td><td class="${td}">Lubricate every 3 months or 300 miles with 100% silicone; LUBE or LUBE BELT appears at 300 miles</td></tr>
              <tr><td class="${td}">XR Console Troubleshooting Guide</td><td class="${td}">&ldquo;Lubrication of the treadmill running belt is required every three months or 150 miles&rdquo;</td></tr>
              <tr><td class="${td}">Supplied lubricant (home)</td><td class="${td}">One bottle of 100% silicone, enough for two applications</td></tr>
              <tr><td class="${td}">T1x/T3x and T5x/T7xe frame guides</td><td class="${td}">&ldquo;Maintenance free lubricating system&rdquo;; brush away wax deposits; deck can be flipped or replaced by a technician</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How to lubricate a Matrix home treadmill</h3>
          <ol>
            <li>Turn the treadmill off at the switch and unplug it.</li>
            <li>With the blue-handled T-wrench or an Allen wrench, loosen both rear roller bolts 10 to 15 turns
            counter-clockwise, counting the turns, so you can lift the belt.</li>
            <li>Lift the belt as far as you can and squirt the silicone in a zigzag across the whole deck surface, using
            half a bottle. Do not put it on top of the belt.</li>
            <li>Lay the belt down and tighten both bolts clockwise by the same number of turns.</li>
            <li>Plug in, insert the safety key, and reset the message: press and hold SPEED UP, then STOP, and hold both
            for 5 to 7 seconds. (The XR guide gives five seconds.)</li>
            <li>Stay off the belt and run it at 3 mph for 3 minutes, then walk on it at a comfortable speed for 3 minutes
            and check tension and alignment.</li>
            <li>Stop the belt and wipe excess oil from the sides with a damp cloth.</li>
          </ol>
          <p>
            Two notes from the same page. Some older models suspend the message for 5 miles if you hold STOP for 5 seconds.
            And if your treadmill has air shocks under the deck for lift assistance, Matrix says to lubricate the silver
            air-shock tube with a Teflon-based spray. The two documents disagree on the mileage (300 versus 150), so the
            console&rsquo;s own reminder is the practical guide; three months applies either way.
          </p>
          <p>
            For a commercial T3x, T5x or T7xe, add nothing. Matrix says to wipe the sides of the belt and deck, wipe about
            2 inches under the belt on both sides, and brush away wax deposits, which it calls common until the wax works
            into the belt. A dragging commercial belt is a deck and belt job; Matrix&rsquo;s error list points technicians to
            a deck friction test before replacing the deck and belt or <a href="/treadmill-deck-replacement/" class="text-[#0F62FE] font-medium" data-autolink>flipping the deck</a>. More on timing in
            <a href="/how-often-to-lubricate-treadmill/" class="text-[#0F62FE] font-medium">how often to lubricate a treadmill</a>.
          </p>`,
    },
    {
      id: 'speed-incline',
      heading: 'Speed Range Error, Incline Problems and Calibration',
      html: `          <p>
            <strong>The most common Matrix speed message is a safety feature working as designed, and the most common
            incline fault on home units is a cable or an incline motor that has lost its position.</strong>
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">&ldquo;Speed Range Error &ndash; Ending Workout&rdquo;</h3>
          <p>
            Johnson&rsquo;s Speed Range Error guide, written for the TF30, TF50, T30, T50, T70 and T75, explains it: when the
            speed sensor reports a belt speed more than 3.5 mph above the speed set on the console, the treadmill cuts power
            to the drive motor, ends the workout, shows the message and drops the incline to minimum. It happens most on a
            treadmill with a new belt and deck at a steep incline, where low friction lets your weight push the belt faster
            than the motor is turning. The fixes: raise the speed before you raise the incline, or walk at a lower incline
            for now. The guide says belt-and-deck friction increases over time and the problem fades. If the belt speeds up
            on its own, or the message appears at little or no incline, it is a different fault and needs the normal
            erratic-speed checks.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Speed looks wrong</h3>
          <p>
            For a speed reading that seems inaccurate, the Treadmill Guide says to unplug, remove the motor cover, check that
            the optical speed sensor is plugged into the motor control board, and inspect its cable for damage. Our
            <a href="/treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">treadmill won&rsquo;t speed up</a> and
            <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">belt slows down when you step on it</a>
            guides cover the load side of the problem.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Incline does not move, will not go down, or is at the wrong level</h3>
          <ol>
            <li>Check the power guidelines: dedicated circuit, no GFCI, no strip or extension cord.</li>
            <li>Press the incline keys and confirm the number on the display changes.</li>
            <li>Unplug, then check the console cable connections at the top of the mast, making sure all the multicoloured
            wires are fully inserted into the harness.</li>
            <li>Remove the motor cover and check the wiring for loose, crimped, damaged or burnt connections.</li>
          </ol>
          <p>
            Johnson&rsquo;s Treadmill Elevation troubleshooting guide, filed with the Matrix home frames, explains the
            patterns a technician reads: an incline motor that runs constantly as soon as the machine powers on points to
            the lower board; one stuck down while the console responds points to the cable or the incline motor; one that
            goes up but not down points to the lower board. In the console&rsquo;s hardware test (ENG1; on the XR it includes an
            incline motor test), an elevation value of 255 or 1023 that does not change with the buttons indicates a failed
            incline motor.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Calibration: what the documents actually allow</h3>
          <ul>
            <li><strong>XR console (home):</strong> Matrix service bulletin NB-1705003 states that incline motor
            calibration is not available on the XR console. For the 0140 incline error on the XR, the first step is a
            console software update (version 6.001 or later). If the incline motor is stuck, the bulletin&rsquo;s procedure
            involves letting the machine cool for 2 hours, supporting the frame, removing the motor&rsquo;s top mounting
            pin and turning the threaded rod by hand. That is work for a technician or for Customer Tech Support to talk
            you through.</li>
            <li><strong>Commercial T1x and T3x consoles (TM706, TM707):</strong> per the same bulletin, press Enter, 2, 0, 0, 1, Enter
            for Engineering Mode, scroll to Calibration, choose Auto Calibration and look for &ldquo;Pass&rdquo;. If it
            fails, the incline motor may be in thermal protection: power off, let it cool, and try again.</li>
            <li><strong>T1xe, T3xe and T3xh touchscreens:</strong> Enter, 3, 0, 0, 1, Enter for Service Mode, then
            Calibration, then Elevation.</li>
            <li><strong>T5x and T7xe:</strong> the frame guide says to calibrate with the auto-calibration feature in
            Manager Mode or Engineering Mode. The 2016 7xe console service manual gives Enter, 1, 0, 0, 1, Enter for
            Manager Mode and Enter, 2, 0, 0, 1, Enter for Engineering Mode, which has a Calibration tab. Stay off the belt
            while it runs, and do not touch the incline until it finishes.</li>
          </ul>
          <p>
            Matrix does not publish an owner calibration routine for the XER, XIR or XUR home consoles in the documents we
            read; ask support. Our <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working</a>
            guide covers incline motors in general, and <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration</a>
            explains what a calibration routine measures.
          </p>`,
    },
    {
      id: 'console',
      heading: 'Console Frozen, Keys Not Working or Display Faults',
      html: `          <p>
            Matrix consoles range from the push-button XR to Android touchscreens on the commercial 7xe, so the fix depends
            on which you have. These are the steps Matrix&rsquo;s own documents give.
          </p>
          <ul>
            <li><strong>Reset the XR console:</strong> hold STOP for three seconds. A finished workout stays on screen for 30
            seconds and then resets on its own.</li>
            <li><strong>Reboot or restore the XR:</strong> from the home screen, press 2009 and then Enter. The console shows
            &ldquo;REBOOTING&rdquo; and resets settings including language, model and units, then returns to the standby page.
            The same code clears the &ldquo;Clave de seguridad desactivada&rdquo; message that can appear after a board
            replacement.</li>
            <li><strong>XR engineering menu:</strong> press 2001 and Enter. ENG0 is a display test, ENG1 a hardware test
            (drive motor, incline motor and heart rate grips), ENG2 switch functions (units, language, machine type, model,
            Energy Saver, first boot), ENG3 information (distance, time and software versions). Hold STOP three seconds to
            back out. The wrong machine type or model is a documented cause of pausing and safety key errors, so this is
            the menu where a technician checks it; do not change settings you do not need to.</li>
            <li><strong>Turn Energy Saver on or off:</strong> the XR guide gives holding Incline Up and Speed Down for five
            to 10 seconds to enter engineering mode on a treadmill, then Switch Function, then ENERGY SAVER ON or OFF.</li>
            <li><strong>Incomplete display or shadows:</strong> on the XR, the service fix is to adjust the upper control
            board screws behind the damaged area of the screen, or replace the upper board, which includes the display.</li>
            <li><strong>Software:</strong> XR-series consoles update from a USB stick; the console shows &ldquo;SOFTWARE
            UPDATE PRESS ENTER&rdquo; and reboots itself. Matrix points owners to the software-updates page of its support
            site for the files.</li>
            <li><strong>XER and XIR touchscreens:</strong> Service Mode opens by holding Incline Up and Speed Down for five
            seconds on the Welcome or Go screen, per the 2016 console service manual.</li>
            <li><strong>Android 7xe and 7xi (commercial):</strong> the master error list says to export log files by pressing
            &#10003; 4 0 0 7 &#10003; on the keypad, and to reboot or cycle power if the console is frozen.</li>
          </ul>
          <p>
            Two codes from the master error list explain common &ldquo;keys&rdquo; complaints: <strong>0306</strong> means a
            key has been held for 60 seconds, and the fix is a new keypad (the console message names the stuck key), and
            <strong>04B0</strong> means the console and lower board are not communicating: check the console cable at both
            ends, then the console. For general console faults see our guide to a
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console not working</a>.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'Matrix Treadmill Error Codes and MCB Blink Codes',
      html: `          <p>
            <strong>Matrix consoles show four-digit error codes, and Johnson Health Tech&rsquo;s Master Error Code List
            (NB-1903010, revised October 2026) covers &ldquo;Matrix: All&rdquo;.</strong> The table below lists only treadmill
            codes from that document, with its first-line (Customer Tech Support) action. Codes are classed A, B or C; the
            document says some can be bypassed in Engineering Mode to keep a club machine running, which is a technician&rsquo;s
            call, not a home fix. If a code will not clear, the list says the unit is probably overheated: let it cool, cycle
            the power, and then follow the steps.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Meaning (per Matrix/JHT)</th>
                <th class="${th}">First action in the list</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">0040</td><td class="${td}">No speed response from the roller</td><td class="${td}">Replace speed sensor</td></tr>
              <tr><td class="${td}">0041 / 0042</td><td class="${td}">Speed cannot reach target within 60 seconds (too low / too high)</td><td class="${td}">Run auto calibration; replace speed sensor</td></tr>
              <tr><td class="${td}">0140</td><td class="${td}">Incline motor failure</td><td class="${td}">Check board switch settings; replace MCB; auto calibration; incline motor</td></tr>
              <tr><td class="${td}">0141</td><td class="${td}">Main motor over temperature</td><td class="${td}">Unplug and let it cool; deck friction test; then motor or MCB</td></tr>
              <tr><td class="${td}">0144</td><td class="${td}">Motor overloading</td><td class="${td}">Friction test; dedicated circuit; belt tension; deck and belt; MCB</td></tr>
              <tr><td class="${td}">0147</td><td class="${td}">Incline motor disconnected</td><td class="${td}">Check incline motor wire to the MCB; replace incline motor</td></tr>
              <tr><td class="${td}">0148</td><td class="${td}">Incline motor over current</td><td class="${td}">Disconnect the incline tube and power on; if 0148 remains, replace the motor</td></tr>
              <tr><td class="${td}">01A1</td><td class="${td}">Incline calibration error</td><td class="${td}">Run auto calibration; replace incline motor</td></tr>
              <tr><td class="${td}">01A3</td><td class="${td}">Main motor disconnected</td><td class="${td}">Make sure the motor wire is tight at the MCB</td></tr>
              <tr><td class="${td}">01A8 / 01AD</td><td class="${td}">Motor over current / over temperature</td><td class="${td}">Friction test; dedicated circuit; belt tension</td></tr>
              <tr><td class="${td}">0240</td><td class="${td}">Low AC input voltage</td><td class="${td}">Check input power; friction test; dedicated circuit</td></tr>
              <tr><td class="${td}">02A0</td><td class="${td}">Main motor failure: belt does not move when it should</td><td class="${td}">Check motor wiring; test motor; then MCB</td></tr>
              <tr><td class="${td}">02B1 / 02B2</td><td class="${td}">Safety key response with the key in place</td><td class="${td}">Check the switch connection; replace switch and wires; then UCB</td></tr>
              <tr><td class="${td}">0306</td><td class="${td}">A key held for 60 seconds</td><td class="${td}">Replace keypad</td></tr>
              <tr><td class="${td}">0346</td><td class="${td}">Console detects an incline position error</td><td class="${td}">Incline auto calibration; replace incline motor</td></tr>
              <tr><td class="${td}">04B0</td><td class="${td}">No communication between console and lower board</td><td class="${td}">Check and continuity-test the console cable; replace UCB</td></tr>
            </tbody>
          </table></div>
          <p>
            Several motor and voltage codes (0144, 01A8, 01AD, 0240) start with the same three checks: a deck friction test,
            a dedicated circuit and correct belt tension. In other words, a worn or dry deck and a shared circuit cause many
            of the codes that look like a failing motor. For 0140 on the FTM501 frames (T5x, T7xe), the list also notes that a
            universal MCB&rsquo;s switches must be set to match the frame and motor.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">MCB LED blink codes</h3>
          <p>
            Johnson&rsquo;s Treadmill MCB LED Blink Code chart is filed with the Matrix T50 and TF30 frames. With the motor
            cover off (and only after Matrix&rsquo;s unplug-and-wait steps), the green LED 1 on a digital motor control board
            flashes a count. A red DCI LED that should be on but is off means no voltage to the drive motor.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Blinks</th>
                <th class="${th}">Status</th>
                <th class="${th}">Suspect part</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1</td><td class="${td}">Normal</td><td class="${td}">None</td></tr>
              <tr><td class="${td}">2</td><td class="${td}">Optical encoder without feedback (3 s at start, 1 s in a workout)</td><td class="${td}">Speed sensor contact or damage</td></tr>
              <tr><td class="${td}">3</td><td class="${td}">Overload: motor current too high for over 4 seconds</td><td class="${td}">Drive motor</td></tr>
              <tr><td class="${td}">4</td><td class="${td}">Speed too high: power parts damaged or speeding up too fast</td><td class="${td}">MCB</td></tr>
              <tr><td class="${td}">5</td><td class="${td}">Safety key off</td><td class="${td}">Safety key</td></tr>
              <tr><td class="${td}">6</td><td class="${td}">Incline motor stuck or lost efficiency</td><td class="${td}">Incline motor</td></tr>
              <tr><td class="${td}">7</td><td class="${td}">Abnormal console-to-MCB communication</td><td class="${td}">Console cable, UCB or MCB</td></tr>
              <tr><td class="${td}">8</td><td class="${td}">Incline motor cannot return to zero</td><td class="${td}">Incline motor or MCB</td></tr>
            </tbody>
          </table></div>
          <p>
            Codes that circulate online without a Matrix source are left out. For other brands&rsquo; codes, our
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill troubleshooting guide</a> works by
            symptom, and our <a href="/life-fitness-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Life Fitness treadmill troubleshooting</a>
            guide covers the other common club brand.
          </p>`,
    },
    {
      id: 'heart-rate-noise',
      heading: 'Heart Rate Readings and Normal Noises',
      html: `          <p>
            <strong>Erratic grip heart rate is usually the environment or the grip, not the console.</strong> The Treadmill
            Guide lists interference from fluorescent lights, computers, underground fencing, home security systems and
            appliances with large motors. It also lists gripping too tightly, holding the grips constantly while you move,
            heavy breathing, a ring constricting your hand, dry or cold hands, thick skin on the palm, and some heart
            conditions (heavy arrhythmia, arteriosclerosis, peripheral circulation disorders). Hold the grips only long enough
            to take a reading, with moderate pressure; the console guide says it takes five consecutive beats, about 15 to 20
            seconds, to register. The XR console&rsquo;s bundled chest strap is a 5 kHz Polar transmitter, and the XR has no
            Bluetooth, so the strap does not need pairing. More in
            <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium">treadmill heart rate not working</a>.
          </p>
          <p>
            <strong>Noise.</strong> Matrix says all treadmills make a thumping noise as the belt rides over the rollers,
            especially when new, and that it fades as the belt stretches. Its test for normal is a sound no louder than a
            normal conversation. A treadmill sounds louder at home than in a store, and louder on a wood floor or near a wall;
            a heavy rubber mat can cut the reverberation. Before you call, Matrix wants to know whether a noise comes from
            the front or the back, and whether it thumps, grinds, squeaks or chirps. Our
            <a href="/treadmill-thumping-noise/" class="text-[#0F62FE] font-medium">treadmill thumping noise</a> guide
            helps you describe it.
          </p>`,
    },
    {
      id: 'used-commercial',
      heading: 'Used Matrix T3x, T5x and T7xe Treadmills at Home',
      html: `          <p>
            Bing searches such as &ldquo;matrix treadmill commercial t7xe reliable or not&rdquo; show how many people are
            looking at ex-gym Matrix machines. The frames are built for club use, but they bring requirements a home
            treadmill does not.
          </p>
          <ul>
            <li><strong>The outlet.</strong> The 110 V T5x, T7xe and T7xi need a 20 A dedicated circuit with an isolated
            neutral and ground and a NEMA 5-20R outlet that matches the plug. Matrix says no adapter should be used and
            that altering the power cord could void all warranties. A standard household 15 A socket is not the outlet it
            was built for; have an electrician fit the right one.</li>
            <li><strong>The stop button.</strong> A club unit that seems dead is often immobilised by its emergency stop,
            which must be returned to its original position.</li>
            <li><strong>The menus.</strong> Pause duration, Energy Saver and similar settings live in Manager Mode
            (Enter, 1, 0, 0, 1, Enter on the 7xe). These are settings, not faults.</li>
            <li><strong>The recall.</strong> T1x, T1xe, T3x, T3xe, T3xh and T3xm units made from 2009 to January 2024 without a
            power cord bracket are in the CPSC recalls above. Ask the seller whether the bracket is fitted.</li>
            <li><strong>The belt and deck.</strong> Commercial frames use a waxed, maintenance-free deck. A high-mileage club
            treadmill throwing over-current or over-temperature codes most likely needs a deck and belt, which Matrix says a
            technician can flip or replace.</li>
            <li><strong>The warranty.</strong> Matrix&rsquo;s home warranty covers the original owner only and excludes
            commercial use; assume nothing transfers with a used club machine.</li>
          </ul>
          <p>
            Our <a href="/matrix-fitness-t7xe-treadmill/" class="text-[#0F62FE] font-medium">Matrix T7xe guide</a> and
            <a href="/used-treadmill-buying-checklist/" class="text-[#0F62FE] font-medium">used treadmill buying checklist</a>
            cover what to inspect before you pay.
          </p>`,
    },
    {
      id: 'warranty-service',
      heading: 'Matrix Warranty, Customer Tech Support and Repair or Replace',
      html: `          <p>
            <strong>Before you take panels off, check what is still under warranty, because Matrix says repairs you attempt
            yourself are at your own risk.</strong> These are the home terms printed on Matrix&rsquo;s TF30/TF50/T30/T50/T75
            Information Card (Rev. 1.8, 2021), which Johnson&rsquo;s parts site still files with the 2025 TF30-03 frame.
            Confirm the terms for your purchase date with Matrix.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Part</th>
                <th class="${th}">TF30 / T30</th>
                <th class="${th}">TF50 / T50 / T75</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Frame</td><td class="${td}">Lifetime</td><td class="${td}">Lifetime</td></tr>
              <tr><td class="${td}">Drive motor and cushioning</td><td class="${td}">Lifetime</td><td class="${td}">Lifetime</td></tr>
              <tr><td class="${td}">Electronics and parts</td><td class="${td}">5 years</td><td class="${td}">7 years</td></tr>
              <tr><td class="${td}">Console</td><td class="${td}">5 years</td><td class="${td}">5 years</td></tr>
              <tr><td class="${td}">Labour</td><td class="${td}">Frame 2 years, console 1 year</td><td class="${td}">Frame 2 years, console 1 year</td></tr>
              <tr><td class="${td}">Weight capacity</td><td class="${td}">350 lb</td><td class="${td}">400 lb</td></tr>
            </tbody>
          </table></div>
          <p>
            The card&rsquo;s conditions: coverage is for the original owner and is not transferable; normal wear, improper
            assembly or maintenance, and &ldquo;power reduction, fluctuation or failure&rdquo; are excluded; commercial use and
            equipment outside the US and Canada are excluded; in-home service is available within 150 miles of an authorised
            service provider; and returns must be pre-authorised. The Treadmill Guide adds that use in a space that is not
            temperature-controlled, such as a garage or porch, voids the warranty. The card also says do not return the
            treadmill to the retailer for assembly problems or missing parts; call Matrix.
          </p>
          <p><strong>Getting service.</strong> The information card lists Matrix Customer Tech Support at 1-800-335-4348 and
            info@johnsonfit.com in the US, and 1-844-548-2262 and info@jhtcanada.com in Canada. Matrix&rsquo;s guides say to read the
            Treadmill Guide&rsquo;s troubleshooting section first, and to have ready:</p>
          <ul>
            <li>The model name and both serial numbers (frame and console), plus proof of purchase.</li>
            <li>How long the problem has been happening, and whether it happens with every use and every user.</li>
            <li>Whether the treadmill has been maintained to the schedule (lubrication dates help).</li>
            <li>Any code on the display, and for a noise, where it comes from and what it sounds like.</li>
          </ul>
          <p>
            Out-of-warranty parts for Matrix home and commercial frames are listed on Johnson&rsquo;s parts site,
            parts.johnsonfitness.com, by model and frame code. <strong>Repair or replace?</strong> A belt and deck, a speed
            sensor, an incline motor or a console cable on a solid Matrix frame is normally worth fixing, given what these
            machines cost new; our <a href="/how-much-does-a-matrix-treadmill-cost/" class="text-[#0F62FE] font-medium">Matrix treadmill cost guide</a>
            has current prices, and our <a href="/treadmill-repair-near-me/" class="text-[#0F62FE] font-medium">treadmill repair near me</a> and
            <a href="/treadmill-warranty-guide/" class="text-[#0F62FE] font-medium">treadmill warranty guide</a> help with the decision.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why is my Matrix treadmill not turning on?',
      a: `Check the red light on the ON/OFF switch. If it is off, check the cord at both ends, the switch, the outlet and the breaker, and make sure the treadmill is on a dedicated circuit with no GFCI, surge protector or extension cord. If the switch is lit but the console is dark, unplug, wait 60 seconds and reseat the console cable; that is where Matrix's guide points next.`,
    },
    {
      q: 'Why won’t my Matrix treadmill belt start?',
      a: `Look at the console first. Matrix home treadmills show LUBE or LUBE BELT at 300 miles and will not run while the message is up; press any key to suspend it, or lubricate and reset it by holding SPEED UP and STOP for 5 to 7 seconds. Then check the safety key is seated and, on a commercial unit, that the red emergency stop is reset.`,
    },
    {
      q: 'How do I reset a Matrix treadmill console?',
      a: `On the XR console, hold STOP for three seconds to reset a workout. To reboot and restore settings, press 2009 then Enter from the home screen. Otherwise turn the treadmill off, unplug it for 60 seconds and power back on. Commercial 7xe consoles have separate Manager, Engineering and Service modes for settings.`,
    },
    {
      q: 'What does Speed Range Error mean on a Matrix treadmill?',
      a: `It is overspeed protection. When the belt runs more than 3.5 mph faster than the set speed, usually at high incline on a new, slick belt and deck, the treadmill cuts the motor, ends the workout and lowers the incline. Raise the speed before the incline or use a lower incline until the belt wears in.`,
    },
    {
      q: 'Does a Matrix treadmill need lubrication?',
      a: `Matrix home treadmills (TF30, T30, TF50, T50, T75) do: the Treadmill Guide says 100% silicone every three months or 300 miles, half a bottle per application. Commercial T3x, T5x and T7xe frames use a maintenance-free waxed deck, and Matrix says only to wipe the belt edges and brush away wax deposits.`,
    },
    {
      q: 'Is a used Matrix T7xe reliable at home?',
      a: `It is a club-built frame, but it needs a 20-amp dedicated circuit and a NEMA 5-20R outlet, it may arrive with settings locked in Manager Mode, and the warranty does not pass to you. A high-mileage unit often needs a new deck and belt. Check the serial against the CPSC recalls and budget for an electrician.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting a Matrix Treadmill',
  mistakesIntro: 'Matrix treadmills are well documented. These four mistakes make a fix slower or more expensive.',
  mistakes: [
    {
      title: 'Plugging into a surge protector, extension cord or GFCI outlet',
      body: 'Matrix lists all three as causes of a dead console, a belt that will not move and a tripping breaker. Plug straight into a grounded wall outlet on a dedicated circuit; on a commercial frame, that means a 20 A NEMA 5-20R outlet.',
    },
    {
      title: 'Treating the LUBE message as a fault',
      body: 'At 300 miles the home console shows LUBE or LUBE BELT and the belt will not run. Lubricate with 100% silicone, then hold SPEED UP and STOP for 5 to 7 seconds to clear it, instead of calling for a repair.',
    },
    {
      title: 'Adding silicone to a commercial waxed deck',
      body: 'The T3x, T5x and T7xe use a maintenance-free waxed deck. Matrix says to wipe the belt edges and brush off wax deposits, not to lubricate. A dragging club belt needs a friction test and a new deck and belt, not oil.',
    },
    {
      title: 'Cranking the belt bolts more than a quarter turn',
      body: 'Matrix says never more than a quarter turn at a time, with the belt stopped for tensioning and at 1 mph (home) or 3 mph (commercial) for centring. Over-tightening wears the rollers and the belt.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Fixes',
      title: 'Horizon Treadmill Troubleshooting',
      blurb: 'Matrix’s sister brand: safety key, lube, belt and MCB blink codes.',
      url: '/horizon-treadmill-troubleshooting/',
    },
    {
      kicker: 'Brand',
      title: 'Matrix Fitness Treadmills',
      blurb: 'The home and club line-up, who makes it and the 2026 recall.',
      url: '/matrix-fitness/',
    },
    {
      kicker: 'Fix',
      title: 'Life Fitness Treadmill Troubleshooting',
      blurb: 'Nine manual-backed fixes for the other big club brand.',
      url: '/life-fitness-treadmill-troubleshooting/',
    },
    {
      kicker: 'Review',
      title: 'Matrix T7xe Treadmill',
      blurb: 'The touchscreen club treadmill, its specs and buying it used.',
      url: '/matrix-fitness-t7xe-treadmill/',
    },
    {
      kicker: 'Incline',
      title: 'Treadmill Incline Not Working',
      blurb: 'Incline motors, sensors and calibration, diagnosed in order.',
      url: '/treadmill-incline-not-working/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Belt Slipping',
      blurb: 'Tension, lubrication and worn belts, diagnosed in order.',
      url: '/treadmill-belt-slipping/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Seat the safety key, plug straight into a dedicated circuit with no GFCI or surge
            protector, and clear any LUBE message before assuming a Matrix treadmill is broken.</strong> Most
            &ldquo;dead&rdquo; Matrix home treadmills are short of power, locked by the lube reminder or missing their key,
            and Matrix documents the fix for each. Check the 2026 power-cord recall while you are looking at the serial
            number.`,
    `For the belt, level the frame and use quarter turns only; for a home deck, lubricate with silicone every three
            months; for a commercial waxed deck, add nothing. Write down any four-digit code, power cycle, and match it
            against Matrix&rsquo;s list, then call Customer Tech Support with both serial numbers for anything electrical,
            anything that smells hot, or an incline that will not recover. Our
            <a href="/matrix-fitness/" class="text-[#5AA9FF] font-bold no-underline">Matrix Fitness overview</a>
            and
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">treadmill troubleshooting guide</a>
            go further.`,
  ],
};
