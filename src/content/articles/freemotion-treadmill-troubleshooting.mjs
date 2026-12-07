const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'freemotion-treadmill-troubleshooting',
  title: 'Freemotion Treadmill Troubleshooting: 10 Fixes From the Manuals',
  description:
    'Most Freemotion faults come down to 1 of 5 things: the key, a shared circuit, belt tension, incline calibration or the network. Fixes from the manuals.',
  crumbLabel: 'Freemotion Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-12-03',
  modified: '2026-12-07',
  socialProof: '1.0k',
  h1: ['Freemotion Treadmill Troubleshooting:', 'Power, Key, Belt, Incline, iFIT and Error Fixes'],
  standfirst:
    'Most Freemotion treadmill and incline trainer problems trace back to a short list: a key not fully seated, a circuit that is shared or too small, a belt that needs a quarter turn, an incline that has lost calibration, or a console that cannot reach the network. Every fix below comes from Freemotion’s own user’s manuals and specification sheets, and where a manual is silent, including on numbered error codes, we say so.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Error Codes and Error 35', href: '#error-codes' },
  ],
  tags: [
    'freemotion treadmill troubleshooting',
    'freemotion treadmill not working',
    'freemotion treadmill won’t turn on',
    'freemotion incline trainer troubleshooting',
    'freemotion treadmill error 35',
    'freemotion reflex treadmill belt slipping',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Freemotion is the commercial brand of iFIT, the company behind NordicTrack and ProForm. Its
          treadmills and incline trainers were built first for gyms, hotels and studios (the Reflex
          treadmills in Orangetheory studios are Freemotion machines), but plenty now live in homes,
          bought new from a dealer or used from a club. Underneath the touchscreens they are simple
          machines, and Freemotion&rsquo;s manuals have barely changed their troubleshooting advice in a
          decade: check the key, check the power switch, check the circuit, adjust the belt in small
          turns, calibrate the incline. What has changed is the electrical and network demands of the
          iFIT-connected 22 Series, and that is where a lot of modern faults start. This guide works
          through the symptoms in the order worth checking, from the user&rsquo;s manuals and spec
          sheets listed in each section. Nothing here was tested hands-on.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Make sure the key is fully inserted in the console, the power switch near the cord is
            on (or reset, if it has tripped), and the treadmill is on its own dedicated 20-amp circuit
            with nothing else on it; then power-cycle it and recalibrate the incline.</strong> That
            sequence clears most &ldquo;dead&rdquo; or misbehaving Freemotion machines. If it does not,
            match your symptom below.
          </p>
          <ul>
            <li><strong>No power:</strong> grounded outlet, key in the console, power switch on. Freemotion
            asks for a dedicated 20-amp, 120-volt circuit with a NEMA 5-20 outlet, and no adapter, surge
            protector or extension cord.</li>
            <li><strong>Belt stops but console stays lit:</strong> Freemotion calls this a possible
            controller error. Switch off, wait 5 seconds, switch back on.</li>
            <li><strong>Belt off-centre or slipping:</strong> key out and cord unplugged, then small turns
            (a quarter or half turn) on the rear roller screws with a hex key.</li>
            <li><strong>Incline wrong:</strong> run the calibration from the console&rsquo;s maintenance
            mode.</li>
            <li><strong>Several machines faulting at once:</strong> suspect the shared supply first,
            electrical or network, before any single treadmill.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Most likely cause (per Freemotion manuals)</th>
                <th class="${th}">First fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1. Power does not turn on</td><td class="${td}">Cord, key or power switch</td><td class="${td}">Grounded outlet, key fully in, switch on</td></tr>
              <tr><td class="${td}">2. Power turns off during use</td><td class="${td}">Tripped switch, worn belt or deck, high amp draw</td><td class="${td}">Wait 5 minutes, reset switch; check belt and deck</td></tr>
              <tr><td class="${td}">3. Belt stops, console stays lit</td><td class="${td}">Controller error, or high amp draw</td><td class="${td}">Power off, wait 5 seconds, power on</td></tr>
              <tr><td class="${td}">4. Belt drifts to one side</td><td class="${td}">Tracking, uneven floor</td><td class="${td}">Level the feet; small turns on the roller screws</td></tr>
              <tr><td class="${td}">5. Belt slips under your foot</td><td class="${td}">Belt too loose</td><td class="${td}">Quarter turn clockwise on both screws, then test</td></tr>
              <tr><td class="${td}">6. Belt slows when walked on</td><td class="${td}">Belt overtightened (older incline trainers)</td><td class="${td}">Quarter turn counter-clockwise; aim for 1&ndash;2 in. lift</td></tr>
              <tr><td class="${td}">7. Incline or decline wrong</td><td class="${td}">Lost calibration</td><td class="${td}">Calibrate in maintenance mode</td></tr>
              <tr><td class="${td}">8. Console cannot get online</td><td class="${td}">Network, hidden SSID, weak connection</td><td class="${td}">Visible SSID, correct password, wired Cat5e or better</td></tr>
              <tr><td class="${td}">9. Odd behaviour across several units</td><td class="${td}">Low voltage from shared circuits or neutrals</td><td class="${td}">Electrician checks each branch circuit under load</td></tr>
              <tr><td class="${td}">10. Numbered error code</td><td class="${td}">Not listed in the user&rsquo;s manuals we read</td><td class="${td}">Note the code; call Freemotion with model and serial</td></tr>
            </tbody>
          </table></div>
          <p>
            If anything smells hot, the belt keeps moving after you pull the key, or the house or club
            breaker trips as soon as the belt starts, stop using the machine and call Freemotion. For the
            brand and its range, see our <a href="/freemotion-treadmills/" class="text-[#0F62FE] font-medium">Freemotion treadmill guide</a>;
            because Freemotion shares its parent company with NordicTrack, our
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack troubleshooting guide</a>
            covers many of the same iFIT console habits. For Matrix, another club brand, our <a href="/matrix-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Matrix treadmill troubleshooting</a> guide follows the same manual-first approach.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'First, Find Your Model Number and Manual',
      html: `          <p>
            Freemotion names its machines by series (t8.9, t10.9, t22.9 for treadmills; i10.9, i11.9,
            i22.9 for incline trainers), but the manuals and parts are filed by a model number that
            starts FMTL (treadmills) or FMTK (incline trainers). It is printed on the front of the
            user&rsquo;s manual and on the serial number decal on the frame. Freemotion&rsquo;s customer
            care asks for the model number, serial number and product name before you call, and the
            details matter: the same &ldquo;t10.9 Reflex&rdquo; name has shipped with different consoles,
            and the belt-adjustment instructions differ between a Reflex treadmill and an incline
            trainer.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model number</th>
                <th class="${th}">Machine</th>
                <th class="${th}">Console</th>
                <th class="${th}">Document we read</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">FMTL39818 (.3, .5, INT.1)</td><td class="${td}">T10.9 Reflex treadmill</td><td class="${td}">LED console with fan and set-a-goal workouts</td><td class="${td}">User&rsquo;s manual, 2018</td></tr>
              <tr><td class="${td}">FMTL70817.2</td><td class="${td}">T11.9 Reflex treadmill</td><td class="${td}">Touchscreen with Wi-Fi, iFit and firmware updates</td><td class="${td}">User&rsquo;s manual, 2018</td></tr>
              <tr><td class="${td}">FMTK74218.0</td><td class="${td}">i10.9 incline trainer</td><td class="${td}">LED console with iFit Sync (Bluetooth), optional TV</td><td class="${td}">User&rsquo;s manual, 2018</td></tr>
              <tr><td class="${td}">FMTK72509.0 / FMTK75009.0</td><td class="${td}">Earlier Freemotion incline trainer</td><td class="${td}">Pre-iFIT console</td><td class="${td}">User&rsquo;s manual, 2010</td></tr>
              <tr><td class="${td}">FMTL82509.0 / FMTL85009.0, FMTL8255</td><td class="${td}">Earlier Freemotion treadmills</td><td class="${td}">Pre-iFIT console; on/off circuit breaker</td><td class="${td}">User&rsquo;s manuals, 2009&ndash;2010</td></tr>
              <tr><td class="${td}">FMTL70920</td><td class="${td}">t22.9 Reflex treadmill</td><td class="${td}">22-in. HD touchscreen, iFIT</td><td class="${td}">Freemotion spec sheet (5/21)</td></tr>
              <tr><td class="${td}">FMTK74819</td><td class="${td}">i22.9 incline trainer</td><td class="${td}">22-in. HD touchscreen, iFIT</td><td class="${td}">Freemotion spec sheet (8/20)</td></tr>
            </tbody>
          </table></div>
          <p>
            The user&rsquo;s manuals above are published by ICON Health &amp; Fitness (now iFIT) and were
            downloaded from iFIT&rsquo;s own manual store; the two 22 Series spec sheets are Freemotion
            documents hosted by dealers. We could not reach a full user&rsquo;s manual for the t22.9,
            i22.9, i11.9 or the current t8.9b and t10.9b, and freemotionfitness.com refused automated
            requests on 3 December 2026. Where this guide applies a procedure from an older manual to a
            newer machine, it says so; the newer touchscreen consoles have their own menus, and your own
            manual wins where it differs.
          </p>`,
    },
    {
      id: 'wont-turn-on',
      heading: 'Freemotion Treadmill Won’t Turn On',
      html: `          <p>
            <strong>Every Freemotion manual we read gives the same three checks for no power, in this
            order: a properly grounded outlet, the key in the console, and the power switch on.</strong>
            The detail is in how each one goes wrong.
          </p>
          <ol>
            <li><strong>The outlet and circuit.</strong> The T10.9, T11.9 and i10.9 manuals say the machine
            is for use on a <em>dedicated</em> 20-amp, 120-volt circuit, with no other appliance on the same
            circuit, plugged into a standard NEMA 5-20 receptacle. They also say: do not modify the plug,
            and do not use an adapter, a surge protector or an extension cord. A NEMA 5-20 outlet has one
            slot turned sideways in a T shape; an ordinary 15-amp household outlet does not, and the plug
            will not fit it, which is the point. If yours does not fit, Freemotion says to have a qualified
            electrician install the right outlet. Plug a lamp into the outlet to prove it is live, and check
            the breaker at the panel.</li>
            <li><strong>The key.</strong> Freemotion treadmills will not wake up without the safety key in
            the console. The T10.9 manual describes the sequence: plug in, switch on, then insert the key,
            and &ldquo;after a moment, the displays will light&rdquo;. A key that is half-seated, or a clip
            that has been swapped for one from another brand, is enough to keep the console dark.</li>
            <li><strong>The power switch.</strong> It sits on the frame near the power cord. On earlier
            Freemotion treadmills (the FMTL8255 manual) it is described as an on/off circuit breaker. The
            T11.9 manual adds an important note: if the switch has tripped, wait five minutes before
            pressing it back to on.</li>
            <li><strong>Cold.</strong> The T10.9 manual warns that if the treadmill has been exposed to cold
            temperatures, you should let it warm to room temperature before turning it on, or you may damage
            the console displays and other electrical parts. That matters in garages and in machines
            delivered in winter.</li>
          </ol>
          <p>
            If all four check out and the console is still dark, the remaining causes (a fuse, the power
            board, the console cable) need the motor hood off, and the T10.9 and i10.9 manuals send you to
            customer care for anything beyond their maintenance steps. Our general
            <a href="/treadmill-wont-turn-on/" class="text-[#0F62FE] font-medium">treadmill won&rsquo;t turn on</a>
            guide explains what a technician will check next, and our guide to a
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>
            covers the opposite problem.
          </p>`,
    },
    {
      id: 'turns-off',
      heading: 'Power Turns Off During Use, or the Belt Stops With the Console Lit',
      html: `          <p>
            <strong>Freemotion treats these as two different faults, and its fix for the second one is a
            five-second power cycle.</strong>
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The whole machine shuts off</h3>
          <p>
            The i10.9 incline trainer manual gives the fullest list: check the power switch is on, check
            the cord is plugged in, remove the key and reinsert it, check the walking belt and walking
            platform for excessive wear and replace them if necessary, and lubricate the belt if necessary,
            because &ldquo;this may be a symptom of high amp draw&rdquo;. If it still turns off, call
            customer care. The T11.9 manual adds the five-minute rule: if the switch has tripped, or after
            unplugging, wait five minutes before switching back on or plugging back in.
          </p>
          <p>
            The phrase &ldquo;high amp draw&rdquo; is the useful clue. A belt that drags on a worn or dry
            deck makes the drive motor work harder, the current rises, and the protection in the switch
            trips. That is why Freemotion lists the belt and deck in a power fault, and why the same
            machine may run fine for a light walker and cut out under a <a href="/best-treadmills-for-heavy-runners/" class="text-[#0F62FE] font-medium" data-autolink>heavy runner</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The belt stops or the incline freezes, but the console stays lit</h3>
          <p>
            The i10.9 manual and both earlier Freemotion manuals use the same wording: &ldquo;This indicates
            that a controller error may have occurred. To correct the problem, turn the power switch off,
            wait 5 seconds, and then turn the power switch back on.&rdquo; The i10.9 manual adds high amp
            draw as a second cause, again fixed by lubricating the belt if necessary. In other words, the
            console is fine; the motor controller underneath has stopped, usually to protect itself. One
            stop after a hard session is a reset. Repeated stops are a pattern to report, and they are worth
            reading alongside the electrical section below, because low voltage pushes current up in exactly
            the same way.
          </p>
          <p>
            If the belt stops only when you step on, or slows under load, our guide to a
            <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">belt that slows down when you step on it</a>
            explains the general causes.
          </p>`,
    },
    {
      id: 'safety-key',
      heading: 'Safety Key Problems',
      html: `          <p>
            Freemotion uses a physical key with a clip on a cord, and the key does more than stop the belt:
            it is part of starting the machine, entering maintenance mode and resetting the displays.
          </p>
          <ul>
            <li><strong>In an emergency.</strong> Pulling the key from the console makes the walking belt
            slow to a stop. Freemotion asks you to test the clip by carefully taking a few steps backward;
            if the key does not pull out, move the clip on your waistband.</li>
            <li><strong>Resetting the displays.</strong> On the T10.9 and i10.9, press Stop, remove the key,
            then reinsert it. The displays also reset by themselves if the machine sits unused for a few
            minutes.</li>
            <li><strong>Power faults.</strong> &ldquo;Remove the key from the console, and then reinsert
            it&rdquo; is one of Freemotion&rsquo;s listed steps when the power turns off during use.</li>
            <li><strong>Maintenance work.</strong> Every belt adjustment in the manuals starts with
            &ldquo;remove the key and unplug the power cord&rdquo;. Pulling the key alone does not make the
            machine safe to work on.</li>
            <li><strong>Touchscreen consoles.</strong> The T11.9 manual&rsquo;s equipment settings let a
            club enable or disable the key and set a passcode. On a used club machine, a passcode screen
            or a key that seems to do nothing may be a setting left by the previous owner rather than a
            fault.</li>
          </ul>
          <p>
            A lost or damaged key should be replaced with a Freemotion part from customer care, not a
            generic magnet. Our guide to a
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">safety key that is not working</a>
            covers the switch behind it.
          </p>`,
    },
    {
      id: 'belt',
      heading: 'Belt Off-Centre, Slipping or Dragging',
      html: `          <p>
            <strong>Freemotion adjusts tracking and tension at the rear (idler) roller screws, always with
            the key out and the cord unplugged, in quarter or half turns, and tells you to stop if the
            roller stops responding.</strong> The exact method depends on the machine.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Level the frame first</h3>
          <p>
            The T10.9 manual says that when the treadmill is in place, the <a href="/treadmill-shaking-or-wobbling/" class="text-[#0F62FE] font-medium" data-autolink>levelling feet</a> must rest firmly
            on the floor; if it rocks even slightly, loosen the nut on a levelling foot, turn the foot until
            the rocking stops, and retighten the nut. A frame that rocks will pull the belt to one side
            however carefully you adjust it.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Reflex treadmills (T10.9, T11.9)</h3>
          <ol>
            <li>Remove the key and unplug the power cord.</li>
            <li><strong>Off-centre:</strong> if the belt has shifted to the left, turn the <em>left</em>
            idler roller screw clockwise half a turn with a hex key; if it has shifted to the right, turn
            the same left screw counter-clockwise half a turn.</li>
            <li><strong>Slipping:</strong> turn both idler roller screws clockwise a quarter turn (T11.9
            manual), keeping the belt centred.</li>
            <li>Plug in, insert the key and walk on it for a few minutes. Repeat as needed.</li>
          </ol>
          <p>
            The manuals&rsquo; tension test: with the belt moving, hold the handrails and gently press one
            foot against it. If it stops, key out, unplug, and turn both screws clockwise one turn, then test
            again. If the idler roller stops turning while you tighten, stop and call customer care; going
            further only loads the bearings.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Incline trainers (i10.9 and earlier)</h3>
          <ol>
            <li>Remove the key and unplug the power cord. Use a 7/32-inch hex key.</li>
            <li><strong>Off-centre:</strong> turn the roller adjustment screws a quarter turn each in the
            directions the manual&rsquo;s drawing shows for a belt shifted right or left. Do not
            overtighten.</li>
            <li><strong>Slipping:</strong> turn both roller adjustment screws clockwise a quarter turn.</li>
            <li>Plug in, insert the key and walk for a few minutes; repeat until centred and firm.</li>
          </ol>
          <p>
            The 2010 incline trainer manual gives the clearest target for tension: you should be able to
            lift each side of the belt 1 to 2 inches (2.5 to 5 cm) off the walking platform, with the centre
            of the belt just touching the platform. It also lists the opposite fault: a belt that
            <em>slows</em> when walked on may be overtightened, which reduces performance and can damage the
            belt; the fix is a quarter turn counter-clockwise on both bolts. As you tighten, the front
            roller moves; if it stops moving, stop tightening and call.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">When the belt or deck is worn</h3>
          <p>
            Freemotion&rsquo;s walking platforms are double-sided. The manuals say to inspect the platform
            periodically: if wood shows through the phenolic coating, or the surface is damaged, turn it over
            or replace it. A belt that is cracking, tearing or folding should be replaced. When a new belt
            goes on, the manuals use a neat trick for setting tension: two marks on the belt edges should
            sit exactly 36 inches apart once the roller screws are set. General advice is in our guides to a
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>,
            <a href="/how-to-adjust-treadmill-belt/" class="text-[#0F62FE] font-medium">how to adjust a treadmill belt</a>
            and <a href="/treadmill-belt-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill belt replacement cost</a>.
          </p>`,
    },
    {
      id: 'lubrication',
      heading: 'Does a Freemotion Treadmill Need Lubricating?',
      html: `          <p>
            <strong>Not by you, unless Freemotion tells you to.</strong> The T10.9, T11.9 and i10.9 manuals
            all say the walking belt is &ldquo;coated with high-performance lubricant&rdquo;, and all carry
            the same instruction: &ldquo;Never apply silicone spray or other substances to the walking belt
            or the walking platform unless instructed to do so by an authorized service representative.&rdquo;
          </p>
          <p>
            What the manuals do ask is that you check. The monthly maintenance step is to lift the edge of
            the belt and slide a hand between the belt and the walking platform. If the underside is dry,
            &ldquo;you may need to apply more lubricant&rdquo;, and the manual sends you to customer care
            rather than to a hardware store. That matters because the same manuals list lubrication as a fix
            for high amp draw, which shows up as power cutting out or a controller error. So a dry belt is
            worth a call, not a can of spray.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Task</th>
                <th class="${th}">How often (per Freemotion manuals)</th>
                <th class="${th}">What it involves</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Inspect and tighten external parts</td><td class="${td}">Weekly (manuals also say each time it is used)</td><td class="${td}">Key out, cord unplugged; check bolts and covers</td></tr>
              <tr><td class="${td}">Clean</td><td class="${td}">Weekly</td><td class="${td}">Mild cleaner on a 100% cotton cloth; no spray on the machine, no ammonia or acid cleaners; never wipe under the belt</td></tr>
              <tr><td class="${td}">Vacuum around the machine</td><td class="${td}">Weekly</td><td class="${td}">Floor around and under the frame</td></tr>
              <tr><td class="${td}">Check belt centring and tension</td><td class="${td}">Weekly</td><td class="${td}">Adjust only if it is off-centre or does not run smoothly</td></tr>
              <tr><td class="${td}">Clean under the motor hood</td><td class="${td}">Monthly</td><td class="${td}">Hand-held vacuum, avoid touching components; check the drive (motor) belt for wear, cracks, dust and tension</td></tr>
              <tr><td class="${td}">Check belt underside for lubricant</td><td class="${td}">Monthly</td><td class="${td}">If dry, contact customer care</td></tr>
              <tr><td class="${td}">Listen and smell</td><td class="${td}">Monthly</td><td class="${td}">Run the belt and check for unusual noises or odours</td></tr>
              <tr><td class="${td}">Inspect walking platform and belt</td><td class="${td}">Periodically</td><td class="${td}">Flip or replace the platform if wood shows; replace a cracked belt</td></tr>
            </tbody>
          </table></div>
          <p>
            Two warnings from the manuals are worth repeating. On the i10.9, the monthly hood removal starts
            with the incline set to 30% so you can reach the motor area. And Freemotion says that if the
            maintenance is not done as described, components may wear excessively, there may be a risk of
            injury or fire, and the warranty will be voided; the manuals include a log sheet to record it.
            For lubrication on other brands, see
            <a href="/how-often-to-lubricate-treadmill/" class="text-[#0F62FE] font-medium">how often to lubricate a treadmill</a>.
          </p>`,
    },
    {
      id: 'incline',
      heading: 'Incline or Decline Not Working: Calibration by Console',
      html: `          <p>
            <strong>Every Freemotion troubleshooting table gives the same first answer for an incline that
            does not change correctly, or does not match the display: calibrate the incline system.</strong>
            How you get there depends on the console.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console</th>
                <th class="${th}">How to calibrate (per the manual)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">LED console (T10.9, i10.9)</td><td class="${td}">Hold Stop while inserting the key, then release. Press Stop to step through the screens to CALIBRATE INCL (T10.9) or INCLINE CALIBRATION (i10.9) and start it with the Incline buttons. Remove the key to exit.</td></tr>
              <tr><td class="${td}">Touchscreen (T11.9)</td><td class="${td}">Insert the key, open the main menu, draw a square clockwise on the screen to open settings, touch Maintenance, then Calibrate Incline and Begin. Touch Finish when done.</td></tr>
              <tr><td class="${td}">Earlier incline trainers (FMTK72509)</td><td class="${td}">Turn the power switch off, wait 5 seconds, turn it on. The trainer travels to its lowest incline and back to level by itself.</td></tr>
            </tbody>
          </table></div>
          <p>
            During calibration the deck moves on its own, from the lowest to the highest position and back.
            The T11.9 manual says to keep feet and other objects away from the treadmill while it runs, and
            to pull the key to stop it in an emergency. On an incline trainer that range is large: the i22.9
            spec sheet gives &minus;3% decline to +30% incline, and the t22.9 Reflex 0% to 15%. Make sure
            nothing is stored under the deck and there is clearance at the back. The T11.9 manual also asks
            you to calibrate before the first incline adjustment on a new machine, and calibration is a sensible
            first step after a move or a power cut mid-incline.
          </p>
          <p>
            If calibration does not help, the manuals&rsquo; next step is customer care. On the i10.9, the
            maintenance mode includes a TOTAL LIFT TIME screen showing the hours the lift motor has run, which
            is useful to quote on the call. The T10.9 manual also asks you to raise the incline to its highest
            position before moving the treadmill, so the frame can be tipped onto its wheels; a lift motor
            forced or jammed during a move is a common reason for a fault that starts right after a move.
            Our general <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working</a>
            guide covers motors and sensors, and if the lift motor itself has failed, our guide to
            <a href="/treadmill-incline-motor-replacement-cost/" class="text-[#0F62FE] font-medium">incline motor replacement cost</a>
            sets out what the repair is likely to cost.
          </p>`,
    },
    {
      id: 'console-ifit',
      heading: 'Console, iFIT, Wi-Fi and Bluetooth Problems',
      html: `          <p>
            Freemotion consoles fall into two groups: LED consoles that connect to a phone or tablet by
            Bluetooth, and touchscreens that run iFIT themselves and need a network.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Touchscreen consoles (T11.9, 22 Series)</h3>
          <ul>
            <li><strong>Firmware.</strong> The T11.9 maintenance mode has a Firmware Update button and lets
            you set a time for automatic updates, which Freemotion &ldquo;strongly recommends&rdquo;. Do not
            turn off the power or remove the key during an update. When it finishes, the treadmill restarts;
            if it does not, switch off, wait several seconds and switch on, and allow a few minutes for the
            console to be ready. Freemotion notes an update may make the console behave slightly
            differently.</li>
            <li><strong>Wi-Fi.</strong> The T11.9 manual needs an 802.11b/g/n router with SSID broadcast on:
            <em>hidden networks are not supported</em>. It supports open, WEP, WPA and WPA2 networks;
            passwords are case-sensitive; a broadband connection is recommended because performance depends
            on speed. For further help it points to support.iFit.com.</li>
            <li><strong>The 22 Series network spec.</strong> Freemotion&rsquo;s t22.9 and i22.9 spec sheets
            ask for Ethernet or Wi-Fi with a minimum of 10 Mbps per unit, dedicated Ethernet recommended. The
            t22.9 sheet adds that Freemotion requires at least Cat5e twisted-pair cable, recommends Cat6,
            requires switches capable of 10/100/1000 Mbps, a dedicated network connection for each connected
            product, and a secure network.</li>
            <li><strong>Machine info.</strong> The T11.9 maintenance mode shows model and version
            information, and a Keycodes screen that technicians use to check whether a button works.
            Clubs can register the machine on iFit.com with a club token to track usage.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">LED consoles (i10.9 and similar)</h3>
          <ul>
            <li><strong>Pairing.</strong> The i10.9 connects to a tablet through the iFit Smart Cardio
            Equipment app and to Bluetooth Smart heart rate monitors. Press iFit Sync to show the pairing
            number; the LED turns solid blue when a tablet connects and flashes red twice when a heart rate
            monitor connects. Connect the heart rate monitor <em>before</em> the tablet. Other Bluetooth
            connections are not supported.</li>
            <li><strong>Stuck connection.</strong> Hold iFit Sync until the LED turns solid green; that drops
            every Bluetooth connection, so you can pair again from scratch.</li>
            <li><strong>Console goes to sleep or resets.</strong> The maintenance mode has IDLE TIME (how long
            before the console sleeps) and PAUSE TIME (how long a paused workout waits before the displays
            reset). A console that &ldquo;keeps resetting&rdquo; mid-break may simply have a short pause
            time.</li>
            <li><strong>Wrong units or language.</strong> UNITS and LANGUAGE are also in maintenance mode.</li>
          </ul>
          <p>
            For general console faults, see our guide to a
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console not working</a>;
            for what the iFIT subscription adds and what works without it, see
            <a href="/is-ifit-worth-it/" class="text-[#0F62FE] font-medium">is iFIT worth it</a>.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'Freemotion Error Codes, Including Error 35',
      html: `          <p>
            <strong>None of the seven Freemotion user&rsquo;s manuals we read lists a numbered error
            code.</strong> Their troubleshooting is written by symptom, and the only error they name is the
            &ldquo;controller error&rdquo; behind a belt that stops while the console stays lit. Freemotion
            service documentation, which is where code tables usually live, was not publicly reachable for
            us.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Error 35 and &ldquo;drive motor timeout&rdquo;</h3>
          <p>
            Club owners search for a Freemotion incline machine showing &ldquo;error 35 drive motor
            timeout&rdquo;, sometimes on several machines at once, and ask whether the Ethernet could be the
            cause. <strong>We could not confirm the meaning of error 35 in any Freemotion or iFIT manual or
            service document we were able to read.</strong> Other brands use the same number for unrelated
            faults, so a code table from a Precor, Matrix or Life Fitness manual tells you nothing about a
            Freemotion. Treat the wording on your own screen as the best description, write it down exactly,
            and give it to Freemotion with the model and serial numbers.
          </p>
          <p>
            What Freemotion&rsquo;s documents <em>do</em> say helps narrow it down when several machines show
            the same fault together:
          </p>
          <ul>
            <li><strong>Power is the documented shared cause.</strong> Freemotion&rsquo;s spec sheet says low
            voltage at the outlet &ldquo;causes problems for the drive motor, power board, and motor
            controller, resulting in unexpected behaviors of the treadmill&rdquo;, and that the most common
            cause is too many treadmills on one circuit or one neutral wire. It adds that low voltage can
            only be measured at peak load: the reading may be fine with every treadmill off and drop when
            they all run at once.</li>
            <li><strong>Network is a shared cause for connected features.</strong> The same document family
            sets the network rules (a dedicated connection per product, Cat5e minimum, 10 Mbps per unit).
            A network fault can certainly stop iFIT content and remote speed and incline control on every
            machine at once. Whether a network fault can produce a drive-motor error is not something any
            Freemotion document we read addresses, so we cannot tell you it does.</li>
            <li><strong>One machine versus many.</strong> If one treadmill throws the error, start with that
            machine: belt and deck wear, high amp draw, the five-second power cycle. If every machine on a
            circuit or floor throws it, have an electrician measure each outlet&rsquo;s voltage with the
            treadmills running, and check that each one has its own breaker, hot, neutral and ground.</li>
          </ul>
          <p>
            Because Freemotion consoles share their iFIT heritage with NordicTrack and ProForm, owners often
            borrow those brands&rsquo; codes. Do that with care; our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm troubleshooting guide</a>
            and NordicTrack guide describe home consoles, not Freemotion commercial drives.
          </p>`,
    },
    {
      id: 'electrical',
      heading: 'Gyms, Studios and Home Gyms: Freemotion’s Electrical Rules',
      html: `          <p>
            <strong>More Freemotion &ldquo;faults&rdquo; are wiring than parts, and Freemotion&rsquo;s spec
            sheets spell out the wiring in unusual detail.</strong> This section matters most for a club with a
            row of treadmills, but it applies equally to a single machine in a basement.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Requirement</th>
                <th class="${th}">110&ndash;120 V machines</th>
                <th class="${th}">220&ndash;240 V machines</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Voltage range</td><td class="${td}">100&ndash;120 VAC, 60 Hz</td><td class="${td}">200&ndash;240 VAC, 50/60 Hz</td></tr>
              <tr><td class="${td}">Circuit</td><td class="${td}">Individual branch circuit, 20-amp breaker</td><td class="${td}">Individual branch circuit, 15-amp breaker</td></tr>
              <tr><td class="${td}">Receptacle</td><td class="${td}">NEMA 5-20R, isolated ground</td><td class="${td}">CEE 7, NEMA 6-20R or similar, isolated ground</td></tr>
              <tr><td class="${td}">Wiring</td><td class="${td}">At least 12 AWG for line, neutral and ground; 10 AWG may be needed on long runs</td><td class="${td}">Wires independently isolated, not looped or tied to other circuits</td></tr>
              <tr><td class="${td}">Shared conductors</td><td class="${td}" colspan="2">None: each treadmill gets its own breaker, hot, neutral and ground back to the panel</td></tr>
            </tbody>
          </table></div>
          <p>
            The sheet explains the three problems this avoids. With more than one treadmill on a panel
            breaker, normal running can trip it. With several treadmills on one neutral, the neutral can
            overload and overheat, or cause low voltage. And low voltage makes the treadmill draw more amps to
            keep up, generating heat that &ldquo;will damage the electrical components such as the power board,
            console, and other small components&rdquo;. Freemotion also recommends an isolated ground to give
            a noise-free ground reference and avoid ground loops that cause electromagnetic interference, and
            says not to share TV power supplies with treadmill 20-amp circuits. It recommends meeting a
            qualified electrician, and warns that modifying the plug voids the warranty. For how to tell a grounding fault from ordinary static, see our guide to <a href="/treadmill-electric-shock-vs-static/" class="text-[#0F62FE] font-medium">treadmill electric shock vs static</a>.
          </p>
          <p>
            At home, the practical reading is simple: a Freemotion is not a plug-into-any-socket machine.
            Most household outlets are on 15-amp circuits shared by several rooms. If you have bought a used
            Reflex or incline trainer, have the dedicated circuit fitted before it arrives; it will cure faults
            that no part ever would. Our <a href="/commercial-treadmills/" class="text-[#0F62FE] font-medium">commercial treadmills guide</a>
            covers what other club machines ask for.
          </p>`,
    },
    {
      id: 'used',
      heading: 'Used and Ex-Studio Freemotion Machines',
      html: `          <p>
            Ex-gym and ex-studio Freemotion treadmills are common on the used market. They bring a few
            problems of their own.
          </p>
          <ul>
            <li><strong>Settings left behind.</strong> Touchscreen consoles let a club set passcodes, enable or
            disable the key, set a maximum time per user and register the machine to a club account. Ask the
            seller to clear them, or ask Freemotion how.</li>
            <li><strong>Hours.</strong> Maintenance mode shows total time, belt time and distance (and lift
            time on the i10.9). A belt and deck with thousands of hours on them are the first suspects for
            high amp draw and controller stops.</li>
            <li><strong>Moving it.</strong> Freemotion says moving one takes two or three people. The T10.9
            manual says to raise the incline to its highest position first, then unplug, then roll it on its
            wheels by the handle, never by the handrail, and never over uneven surfaces. Incline trainers have
            casters lowered with a hex key. The i22.9 spec sheet gives a product weight of 750 lb and the t22.9
            619 lb, so most buyers use a professional crew.</li>
            <li><strong>Warranty.</strong> Freemotion&rsquo;s limited warranty is for the original owner and
            is non-transferable. Assume none of it passes to you; ask the seller or remanufacturer for their
            own.</li>
          </ul>
          <p>
            Our <a href="/used-treadmill-buying-checklist/" class="text-[#0F62FE] font-medium">used treadmill buying checklist</a>
            explains what to test before you pay.
          </p>`,
    },
    {
      id: 'warranty-service',
      heading: 'Warranty, Commercial Service and Who to Call',
      html: `          <p>
            <strong>Freemotion warranty service goes through the authorised dealer that sold the machine,
            and the coverage depends on how heavily it is used.</strong> The 22 Series spec sheets list these
            terms for 22, 10 and 8 Series cardio:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Part</th>
                <th class="${th}">High-usage (US and Canada)</th>
                <th class="${th}">Low-usage (US and Canada)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Frame (not coatings) and drive motor</td><td class="${td}">7 years</td><td class="${td}">7 years</td></tr>
              <tr><td class="${td}">Parts and console</td><td class="${td}">2 years</td><td class="${td}">3 years</td></tr>
              <tr><td class="${td}">Labour</td><td class="${td}">1 year</td><td class="${td}">3 years (1 year internationally)</td></tr>
              <tr><td class="${td}">Cosmetic and wear items</td><td class="${td}">6 months</td><td class="${td}">6 months</td></tr>
            </tbody>
          </table></div>
          <p>
            &ldquo;Low-usage&rdquo; means non-dues-paying facilities with 6 hours of use or less per day.
            Wear items include pulse grips, handrails, the motor hood, USB and audio jacks and belts other than
            the walking belt. The older user&rsquo;s manuals print a shorter default (parts and labour for one
            year &ldquo;unless otherwise specified on the invoice&rdquo;), so your invoice is the document that
            counts. The manual warranty covers the original owner only and is non-transferable. It is voided by misuse or improper
            service, users over the maximum weight, damage from moving or storing the machine on its side,
            outdoor, spa or pool use, and damage from improper wiring or insufficient electrical current. It
            does not cover pick-up, delivery or freight for a repair, or problems from improper assembly or
            delivery. It is also void if the machine is moved outside the continental US, where the local
            Freemotion representative&rsquo;s terms apply.
          </p>
          <p><strong>Contact details.</strong> The 2018 manuals give US customer care as 1-800-201-2109,
            Monday to Friday, 6 a.m. to 6 p.m. Mountain Time, and customercare@freemotionfitness.com; outside
            the US, 001-800-527-5417 or 001-435-786-3521 and intlcustomercare@freemotionfitness.com. The spec
            sheets give 877-363-8449 for sales. Before you call, have:</p>
          <ul>
            <li>The model number (FMTL or FMTK) and serial number from the frame decal, and the product name.</li>
            <li>Your invoice, the dealer&rsquo;s name and the purchase date.</li>
            <li>The exact message or code on the screen, and when it appears (start-up, under load, during an
            incline change, on several machines at once).</li>
            <li>For touchscreens, the software version from maintenance mode; for LED consoles, total time and
            belt time.</li>
            <li>What you have already tried from this page, and a short phone video of the fault.</li>
          </ul>
          <p>
            <strong>Repair or replace?</strong> On a commercial frame with a seven-year frame and motor
            warranty, a belt and deck, a controller or a lift motor is usually worth fixing. Our guides to
            <a href="/treadmill-repair-near-me/" class="text-[#0F62FE] font-medium">treadmill repair near me</a>,
            <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a> and the
            <a href="/treadmill-warranty-guide/" class="text-[#0F62FE] font-medium">treadmill warranty guide</a>
            help with the decision.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why won’t my Freemotion treadmill turn on?',
      a: `Check that the cord is in a grounded NEMA 5-20 outlet on a dedicated 20-amp circuit, that the key is fully inserted in the console, and that the power switch near the cord is on. If the switch has tripped, wait five minutes before resetting it. Freemotion also warns against adapters, surge protectors and extension cords, and says to let a cold machine warm to room temperature first.`,
    },
    {
      q: 'What does error 35 drive motor timeout mean on a Freemotion treadmill?',
      a: `We could not confirm error 35 in any Freemotion or iFIT manual or service document we could read; the user's manuals list no numbered codes. Write the message down exactly and give it to Freemotion customer care with the model and serial numbers. Do not rely on another brand's code table, because the same number means different things across brands.`,
    },
    {
      q: 'Could the Ethernet be causing errors on all my Freemotion treadmills?',
      a: `A network fault can stop iFIT content and auto-adjusting workouts on every connected machine at once, and Freemotion asks for a dedicated connection per unit, Cat5e cable or better and 10 Mbps per unit. But its documents name low voltage from shared circuits or neutrals as the cause of drive motor and controller problems. When several machines fault together, have an electrician check each circuit under load as well as checking the network.`,
    },
    {
      q: 'How do I reset a Freemotion treadmill?',
      a: `For a belt that stops while the console stays lit, Freemotion says to turn the power switch off, wait 5 seconds and turn it back on. To reset the displays, press Stop, remove the key and reinsert it. For an incline that is out, run the calibration from maintenance mode, which on LED consoles you enter by holding Stop while inserting the key.`,
    },
    {
      q: 'How do I calibrate the incline on a Freemotion incline trainer?',
      a: `On the i10.9, hold Stop while inserting the key, press Stop until INCLINE CALIBRATION appears, and start it with the Incline buttons. Touchscreen consoles have a Calibrate Incline button in the maintenance menu. Earlier incline trainers calibrate themselves when switched off for 5 seconds and back on. Keep feet and objects clear while the deck moves.`,
    },
    {
      q: 'Should I lubricate my Freemotion treadmill belt?',
      a: `No, not on your own. Freemotion's manuals say the belt is coated with high-performance lubricant and that you should never apply silicone spray or anything else unless an authorized service representative tells you to. Check the underside monthly; if it is dry, contact customer care.`,
    },
    {
      q: 'Why does my Freemotion treadmill keep shutting off?',
      a: `Freemotion lists a tripped power switch, a loose cord, a worn walking belt or platform, and high amp draw. A dragging belt or low voltage makes the motor draw more current until the protection trips. Reseat the key, check the belt and deck for wear, make sure the machine is on its own 20-amp circuit, and call customer care if it continues.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting a Freemotion Treadmill',
  mistakesIntro: 'Freemotion machines are robust, and most expensive repairs start with one of these four.',
  mistakes: [
    {
      title: 'Plugging a commercial machine into a shared household outlet',
      body: 'Freemotion asks for a dedicated 20-amp, 120-volt circuit with a NEMA 5-20 receptacle and no adapter, surge protector or extension cord. On a shared 15-amp circuit, low voltage drives the current up and causes controller and power-board faults that no new part will cure.',
    },
    {
      title: 'Spraying silicone on a pre-lubricated belt',
      body: 'Freemotion belts are coated with lubricant, and the manuals say never to apply silicone or anything else unless a service representative tells you to. If the underside feels dry, call customer care instead.',
    },
    {
      title: 'Cranking the roller screws',
      body: 'Freemotion works in quarter and half turns, and an overtight belt can slow under load and damage the belt. If the idler or front roller stops moving as you tighten, stop and call; the belt or deck is the problem, not the tension.',
    },
    {
      title: 'Blaming one treadmill for a building-wide fault',
      body: 'When several machines show the same error at once, the shared supply is the first suspect. Have each circuit checked under load and confirm each unit has its own breaker, neutral and ground before replacing boards one machine at a time.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Fix Guide',
      title: 'Star Trac Treadmill Troubleshooting',
      blurb: 'Manual-backed fixes for Star Trac stop switches, belts, incline and E Series codes.',
      url: '/star-trac-treadmill-troubleshooting/',
    },
    {
      kicker: 'Brand',
      title: 'Freemotion Treadmills',
      blurb: 'The Reflex and incline trainer range, what each costs and what a home needs to run one.',
      url: '/freemotion-treadmills/',
    },
    {
      kicker: 'Fixes',
      title: 'NordicTrack Treadmill Troubleshooting',
      blurb: 'Freemotion’s iFIT sibling: power, belt, incline and console fixes.',
      url: '/nordictrack-treadmill-troubleshooting/',
    },
    {
      kicker: 'Incline',
      title: 'Treadmill Incline Not Working',
      blurb: 'Lift motors, sensors and calibration, diagnosed in order.',
      url: '/treadmill-incline-not-working/',
    },
    {
      kicker: 'Fixes',
      title: 'Life Fitness Treadmill Troubleshooting',
      blurb: 'The other club brand that turns up in homes: E-Stop, belt and calibration fixes.',
      url: '/life-fitness-treadmill-troubleshooting/',
    },
    {
      kicker: 'Power',
      title: 'Treadmill Won’t Turn On',
      blurb: 'Outlets, fuses, keys and controllers, checked in the right order.',
      url: '/treadmill-wont-turn-on/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Troubleshooting by Symptom',
      blurb: 'Every common treadmill fault, diagnosed in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Seat the key, check the power switch and give a Freemotion its own 20-amp
            circuit before assuming anything is broken.</strong> Freemotion&rsquo;s own troubleshooting is
            short and symptom-based: a five-second power cycle for a controller error, quarter and half turns
            for the belt, and maintenance-mode calibration for the incline. None of its user&rsquo;s manuals
            lists numbered error codes, and we could not confirm what error 35 means.`,
    `For a single machine, check belt and deck wear and high amp draw; for a row of machines faulting
            together, check the wiring under load and the network before any board. Leave the belt lubricant
            to Freemotion, and call customer care with the FMTL or FMTK model number, the serial number and
            the exact message. Our
            <a href="/freemotion-treadmills/" class="text-[#5AA9FF] font-bold no-underline">Freemotion guide</a>
            and
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">treadmill troubleshooting guide</a>
            go further.`,
  ],
};
