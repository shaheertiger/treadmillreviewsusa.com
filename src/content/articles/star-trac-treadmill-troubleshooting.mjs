const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'star-trac-treadmill-troubleshooting',
  title: 'Star Trac Treadmill Troubleshooting: 9 Fixes From the Manuals',
  description:
    'Most Star Trac faults are 1 of 5 things: the stop switch or lanyard, a shared circuit, belt tension, incline calibration or a stuck key. Manual-backed fixes.',
  crumbLabel: 'Star Trac Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-12-04',
  modified: '2026-12-07',
  socialProof: '1.0k',
  h1: ['Star Trac Treadmill Troubleshooting:', 'Power, Stop Switch, Belt, Incline and Error Code Fixes'],
  standfirst:
    'Most Star Trac treadmill problems come from a short list: a stop switch, pull cord or lanyard that has tripped, a treadmill sharing its circuit, a belt that needs a quarter turn or a new deck, an incline that needs recalibrating, or a key held down at power-up. Every fix below comes from Star Trac and Core Health & Fitness owner’s, service and assembly manuals, with the console messages those manuals actually document.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Error Codes Explained', href: '#error-codes' },
  ],
  tags: [
    'star trac treadmill troubleshooting',
    'star trac treadmill not working',
    'star trac treadmill error codes',
    'star trac treadmill belt slipping',
    'star trac treadmill 4930 old model',
    'star trac e-tr troubleshooting',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `Star Trac has built gym treadmills since long before most home treadmill brands existed,
          which is why so many of them are still running: the Pro and Pro S of the early 2000s, the
          TR 4500, the E-TR and E-TRx E Series that filled clubs for a decade, the 8-TR and 8-TRx,
          and today the FreeRunner 10-TRx. Many of those machines now live in garages, condo gyms and
          hotel fitness rooms, a long way from the club technician who used to look after them. The
          good news is that Star Trac kept its diagnostics remarkably consistent. The same short
          console messages (KEY DN, NO STO, NO RPM, EL STL) appear in manuals written years apart, the
          same quarter-turn belt method applies across the range, and the same Maintenance Mode holds
          the calibration routines. This guide works through them in the order worth checking, model
          by model, and says plainly where a fix belongs to a technician. Nothing here was tested
          hands-on; it is built from the manuals named in each section.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Reset the stop switch or lanyard, make sure the ON/OFF power breaker on the front of
            the base is on, and check the treadmill is on its own dedicated circuit with no adapter; then
            switch it off for 2 seconds and back on.</strong> Star Trac&rsquo;s own troubleshooting chapters
            give that power cycle as the first step for almost every message. If the problem survives it,
            match your symptom below. Our page on <a href="/how-to-reset-a-treadmill/" class="text-[#0F62FE] font-medium">how to reset a treadmill</a> explains how a power cycle differs from a console or factory reset.
          </p>
          <ul>
            <li><strong>Dead or tripping:</strong> the ON/OFF switch is a breaker; an over-tight or <a href="/how-often-should-a-treadmill-belt-be-replaced/" class="text-[#0F62FE] font-medium" data-autolink>worn
            belt</a>, a struggling motor or a shared circuit can trip it.</li>
            <li><strong>Belt will not start:</strong> the stop switch, pull cord or lanyard is still tripped,
            or the console is locked and wants an ID.</li>
            <li><strong>Belt drifts or slips:</strong> level the feet under the tail roller, then quarter
            turns on the tail roller Allen screws with a 1/4&quot; hex key.</li>
            <li><strong>Incline errors:</strong> let the lift motor cool, check the Elevation setting is ON,
            then run Elevation Calibration in Maintenance Mode.</li>
            <li><strong>Lubrication:</strong> depends on the model. The E Series manual says never wax the
            belt; the Pro and TR 4500 use wax powder when the console asks.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Most likely cause (per Star Trac manuals)</th>
                <th class="${th}">First fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1. Console dark</td><td class="${td}">ON/OFF breaker tripped, no power at the outlet, shared circuit</td><td class="${td}">Reset the breaker; dedicated circuit, no adapter</td></tr>
              <tr><td class="${td}">2. KEY DN / KEY DOWN</td><td class="${td}">A key held or stuck at power-up</td><td class="${td}">Hands off the console, switch off 2 seconds, back on</td></tr>
              <tr><td class="${td}">3. NO STO / NO STOP, or code 255</td><td class="${td}">Stop switch tripped or its cable loose</td><td class="${td}">Reset the stop switch or pull cord; power cycle</td></tr>
              <tr><td class="${td}">4. &ldquo;Treadmill locked, enter ID to unlock&rdquo;</td><td class="${td}">Lockout feature switched on</td><td class="${td}">Press 0, enter the ID, press ENTER</td></tr>
              <tr><td class="${td}">5. Belt runs off centre</td><td class="${td}">Frame not level, then tracking</td><td class="${td}">Level the feet; quarter turns on the tail roller</td></tr>
              <tr><td class="${td}">6. Belt slips under your foot</td><td class="${td}">Running belt loose, drive belt loose, or glazed belt</td><td class="${td}">The headroller test (below), then tension</td></tr>
              <tr><td class="${td}">7. NO RPM, SP CHG, CHECK SPEED SYS, code 40</td><td class="${td}">Speed sensor disconnected, misaligned or faulty</td><td class="${td}">Power cycle; recalibrate speed; technician</td></tr>
              <tr><td class="${td}">8. EL STL, EL RNG, EL LOST, codes 38, 41, 42</td><td class="${td}">Lift motor overheated, out of calibration or faulty</td><td class="${td}">Cool, reset, run Elevation Calibration</td></tr>
              <tr><td class="${td}">9. REWAX BELT / RE WAX</td><td class="${td}">2,000-mile wax reminder (Pro, TR 4500)</td><td class="${td}">Wax powder, then update LAST DECK</td></tr>
            </tbody>
          </table></div>
          <p>
            If the breaker trips the moment the belt starts, anything smells hot, or the belt keeps moving
            after you trip the stop switch, stop using the treadmill and call for service. For the brand
            itself (who owns it, which models are current, what a used one costs) see our
            <a href="/star-trac-treadmills/" class="text-[#0F62FE] font-medium">Star Trac treadmill overview</a>;
            for the other big club brands, our <a href="/life-fitness-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Life Fitness troubleshooting guide</a>
            uses the same manual-first approach. Our <a href="/matrix-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Matrix treadmill troubleshooting</a> guide does the same for Matrix.
          </p>`,
    },
    {
      id: 'which-model',
      heading: 'First, Identify Your Star Trac Model and Its Manual',
      html: `          <p>
            Star Trac&rsquo;s diagnostics are consistent, but the details that matter most (whether you
            wax the belt, which keys open Maintenance Mode, what the lockout code is) change with the
            generation. Find the model and serial number on the data label before you start: Star
            Trac&rsquo;s manuals ask for both whenever you call. These are the manuals this guide is built
            on.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Manual used</th>
                <th class="${th}">Belt and deck care</th>
                <th class="${th}">Max user (per manual)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Pro S, Pro, Pro Elite</td><td class="${td}">Owner&rsquo;s Manual 620-7233 Rev B (2002)</td><td class="${td}">Wax powder when REWAX BELT shows (every 2,000 miles)</td><td class="${td}">350 lb</td></tr>
              <tr><td class="${td}">TR 4500</td><td class="${td}">TR 4500 Service Manual</td><td class="${td}">Quarterly wax with powder; RE WAX prompt every 2,000 miles</td><td class="${td}">Not stated in the service manual</td></tr>
              <tr><td class="${td}">E-TR, E-TRx (E Series)</td><td class="${td}">E Series Owner&rsquo;s Manual 620-7684 Rev A (2007)</td><td class="${td}">Waxless belt and deck: do not wax</td><td class="${td}">500 lb</td></tr>
              <tr><td class="${td}">E-TRe, E-TRxe (embedded display)</td><td class="${td}">E Series Embedded Display Operation Manual 620-7807 Rev B (2009)</td><td class="${td}">See E Series manual</td><td class="${td}">See E Series manual</td></tr>
              <tr><td class="${td}">8-TR, 8-TRx</td><td class="${td}">Owner&rsquo;s Manual 620-8341 Rev D (2018)</td><td class="${td}">No wax or lube step in the schedule; monthly tension checks</td><td class="${td}">Not stated in the fetched pages</td></tr>
              <tr><td class="${td}">10-TRx FreeRunner</td><td class="${td}">Assembly Manual 620-8683 Rev A (2019) and Core product sheet</td><td class="${td}">Not stated in the assembly manual; ask Core</td><td class="${td}">500 lb</td></tr>
            </tbody>
          </table></div>
          <p>
            The copies used here are Star Trac&rsquo;s own documents (Unisen-era for the older models, Core
            Health &amp; Fitness for the 8 Series and FreeRunner) as hosted by archive.org and by dealers.
            If your treadmill carries an older four-digit model number, such as a 4930, and is not listed,
            the section on old models below explains how to work out which family it belongs to. Model
            names have also been reused: the 8TRx launched by Core in 2026 is a new machine, so check
            which generation you have before following any 8 Series manual.
          </p>`,
    },
    {
      id: 'wont-turn-on',
      heading: 'Star Trac Treadmill Won’t Turn On or Keeps Tripping',
      html: `          <p>
            <strong>On a Star Trac, the ON/OFF switch at the front of the base is a power breaker, not just
            a switch, so a dead console often means it has tripped.</strong> Work through these in order.
          </p>
          <ol>
            <li><strong>Reset the ON/OFF power breaker.</strong> The E Series and Pro manuals call it the
            &ldquo;ON/OFF power breaker&rdquo;. Push it fully to ON. If it will not stay on, note when it
            trips: at power-up, when the belt starts, or only under load.</li>
            <li><strong>Check the outlet and the circuit.</strong> Every Star Trac manual used here says the
            treadmill must be on a dedicated power line with an outlet that matches the plug, and that no
            adapter should be used. The FreeRunner 10-TRx assembly manual is specific: a 20&nbsp;A dedicated
            line for 110&nbsp;V models and 15&nbsp;A for 230&nbsp;V models, and Core&rsquo;s product sheet names a
            NEMA 5-20 outlet for the 110&nbsp;V version. The 8-TR/8-TRx manual adds that improper connection
            of the grounding conductor risks electric shock and that the plug must not be modified.</li>
            <li><strong>Look at what trips the breaker.</strong> The TR 4500 service manual lists three
            belt-related causes of the ON/OFF switch tripping: a drive motor drawing more current than it
            should, a running belt that is worn (it trips &ldquo;after treadmill is used for short period of
            time&rdquo;), and a running belt tightened too much. If it trips only with someone on the belt,
            the manual points to a worn running belt.</li>
            <li><strong>Check the cord and its position.</strong> The E Series daily checklist asks you to
            keep the power cord out from under the treadmill and away from the elevation screws, where it
            can be pinched or bind the incline. Inspect it for damage; a damaged cord is a replacement, not
            a repair.</li>
            <li><strong>Check console cables if a new install never lit up.</strong> The Pro assembly steps
            route the stop switch cable from the left handrail to the display and warn
            against pinching it. On embedded-display E Series machines, codes 4, 5, 6, 14, 21, 22 and 23
            all mean one board did not hear from another at boot: re-boot first, then check the
            communication cables.</li>
          </ol>
          <p>
            The 8-TR/8-TRx manual is blunt about the limit: the machine &ldquo;is not intended to be
            serviced by the end user&rdquo; and servicing belongs to qualified personnel. Resetting a
            breaker, testing an outlet and checking a cable route are owner jobs; opening the motor
            compartment to test boards is not. Our general guides to a
            <a href="/treadmill-wont-turn-on/" class="text-[#0F62FE] font-medium">treadmill that won&rsquo;t turn on</a>
            and a <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>
            cover the electrical side in more depth.
          </p>`,
    },
    {
      id: 'safety-stop',
      heading: 'Stop Switch, Pull Cord, Lanyard and Lockout',
      html: `          <p>
            Star Trac has used three kinds of emergency stop over the years, plus a software lockout and a
            user-detect feature. Each one can stop a healthy treadmill, so check which one you have first.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Pro and E Series: the side-rail stop switch</h3>
          <p>
            On the Pro, Pro S, Pro Elite and E-TR, the manuals describe two ways to stop in an emergency:
            the STOP key on the display, or the stop switch on the left-hand side rail. If the console
            shows <strong>NO STO</strong> (Pro) or <strong>NO STOP</strong> (E Series), the manuals say the
            stop switch is usually not connected tightly to the display&rsquo;s circuit board, or its
            circuitry has developed a fault. The fix they give is to switch off, wait 2 seconds and switch
            on, and to call Star Trac if it returns.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">E-TRe and E-TRxe: the pull cord and the reset button</h3>
          <p>
            The embedded-display E Series treadmills have a safety stop pull cord with a clamp that
            attaches to your clothes; pulling it cuts power to the drive train. When it has been pulled,
            the display shows <strong>&ldquo;Press RESET switch on Heart rate bar to reset
            treadmill&rdquo;</strong>, and the fix is exactly that: press the reset button in the heart rate
            bar. The same manual lists <strong>error 255, emergency stop condition</strong>: reset the E-Stop
            switch; if it persists, a technician checks the cables in the Hot Bar and the e-stop cable to
            the FitCPU, then the translator board.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">8-TR and 8-TRx: the lanyard and the red Stop button</h3>
          <p>
            The 8 Series uses a safety lanyard that clips to your shirt; a tug trips the emergency stop
            switch. To reset, press the red Dual Purpose Stop Button on the Hot Bar. Owners often look for
            a separate reset switch that does not exist on this model: the Stop button is the reset. The
            manual says the lanyard must be used at all times.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">&ldquo;Treadmill locked, enter ID to unlock&rdquo;</h3>
          <p>
            Star Trac&rsquo;s Lockout feature is off by default, but a club may have switched it on before the
            treadmill was sold. The unlock code depends on the generation:
          </p>
          <ul>
            <li><strong>E-TR (2007 manual):</strong> press 0, enter the 5-digit ID (default 12345), press
            ENTER. It locks again after 30 seconds idle.</li>
            <li><strong>E-TRe and E-TRxe:</strong> a password screen appears; the default Lockout ID is 0.</li>
            <li><strong>8-TR/8-TRx and 10-TRx:</strong> press 0, enter the 3-digit ID (default 999), press
            ENTER. It locks again after 30 seconds idle.</li>
          </ul>
          <p>
            If the previous owner changed the ID, Lockout can be switched off, and the ID changed, in
            Maintenance Mode (the LOCK OUT or Lockout EN setting). If you cannot get into Maintenance Mode,
            that is a call to Core with the serial number.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">&ldquo;No user detected&rdquo;</h3>
          <p>
            The E-TRe and E-TRxe can stop the belt when nobody is on it: if no user is detected within 30
            continuous seconds of belt movement, the display shows <strong>NO USER DETECTED</strong> and the
            treadmill stops. It can be switched on or off in Maintenance Mode. The 8 Series has a
            comparable Person Detect setting (&ldquo;pd time&rdquo;). If your belt stops every time you walk
            on the side rails, this is the likely reason. For a lost lanyard or a stop switch that will not
            reset, our guide to a
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">safety key that is not working</a>
            covers the general checks.
          </p>`,
    },
    {
      id: 'belt',
      heading: 'Belt Off-Centre, Slipping or Thumping: The Star Trac Method',
      html: `          <p>
            <strong>Star Trac adjusts the running belt with two Allen screws at the back of the tail roller,
            using a 1/4&quot; hex key, in quarter turns.</strong> The E Series manual says the belt, rollers,
            drive belt and deck are designed to be self-centring and slip-free, so adjust only when there is
            a real symptom, and never tighten the belt every day.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Level the frame first</h3>
          <p>
            The E Series manual has you level the treadmill with the two adjustable feet under the tail
            roller: loosen the lock nuts, turn the feet until the treadmill is stable, and retighten the lock
            nuts. The TR 4500 service manual lists adjustable feet, levelling and the floor itself (thick
            carpet, wood floors) among the causes of rumbling noises. A rocking frame will pull the belt to
            one side whatever you do to the bolts.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Centring (tracking) the belt</h3>
          <ol>
            <li>Turn the treadmill on and set the speed to 3.0 mph (5.0 km/h).</li>
            <li>If the belt has moved to the <strong>left</strong>, tighten the left tail roller screw
            clockwise, or loosen the right one counter-clockwise, a quarter turn at a time.</li>
            <li>If it has moved to the <strong>right</strong>, tighten the right tail roller screw clockwise,
            or loosen the left one counter-clockwise, a quarter turn at a time.</li>
            <li>When it looks centred, raise the speed to 10.0 mph (16.0 km/h) and check it stays centred.</li>
          </ol>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Slipping: running belt or drive belt?</h3>
          <p>
            Star Trac&rsquo;s test tells you which belt is slipping. Remove the motor shroud, run the treadmill
            slowly at 1 to 2 mph, hold the handrails, and try to slow the belt with your feet while watching
            the headroller (the front roller).
          </p>
          <ul>
            <li><strong>Only the running belt slows:</strong> turn both tail roller bolts clockwise a quarter
            turn each, equally, and repeat until it no longer slips.</li>
            <li><strong>The headroller slows too:</strong> the drive belt between motor and roller is
            slipping. The E Series and Pro manuals tension it by raising the incline to 5% for clearance,
            switching off and unplugging, loosening the four motor bolts with a 1/2&quot; socket, turning the
            tension bolt in the middle of the motor bracket a quarter turn clockwise, and retightening. The
            TR 4500 service manual uses a 5/16&quot; wrench and says drive belt tension should be no more than
            90 lb.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Signs you have gone too far</h3>
          <p>
            The TR 4500 service manual lists three signs of an over-tightened running belt: the edges curl
            up or down so the middle bubbles, the belt creaks over the rollers, and the treadmill trips its
            breaker after tensioning. Back the bolts off equally. Uneven turns, it warns, will mis-track the
            belt.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">When it is the belt, not the bolts</h3>
          <p>
            The E Series weekly checklist asks you to look at the underside of the belt and the top of the
            deck for a &ldquo;glazed&rdquo; condition, a smooth, almost melted look. If the belt is glazed,
            <a href="/how-to-replace-treadmill-belt/" class="text-[#0F62FE] font-medium" data-autolink>replace the belt</a> and flip or replace the deck, and the manual adds: never install a new running
            belt on a used deck. The TR 4500 service manual adds two more signs a belt needs replacing: it
            keeps slipping after tightening (with the drive belt correctly tensioned), and the breaker trips
            after short use.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Thumping</h3>
          <p>
            A rhythmic thump is often wax, not a bad roller. On waxed decks, the TR 4500 manual says some
            wax can build up on the tail roller during the first 20 to 30 hours, causing thumping and even
            mis-tracking. Star Trac&rsquo;s fix: note the number of turns as you loosen both tail roller bolts,
            scrape the build-up off the roller with a credit card, putty knife or other plastic tool (never
            sharp metal), and retighten by the same number of turns. Do not remove all the wax from the
            deck. Loose end caps, worn bearings or loose roller lagging cause the same noise, and are a
            parts job. Our guides to a <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>
            and <a href="/treadmill-thumping-noise/" class="text-[#0F62FE] font-medium">treadmill thumping noise</a>
            go further on both.
          </p>`,
    },
    {
      id: 'lubrication',
      heading: 'Does a Star Trac Treadmill Need Lubricating?',
      html: `          <p>
            <strong>It depends on the generation, and getting it wrong in either direction costs a belt.</strong>
            Older Star Trac treadmills ran on a waxed deck and asked for wax powder every 2,000 miles; the E
            Series manual says the opposite, in capitals: do not wax the belt, because the model has a
            waxless belt and deck system.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">What the manual says</th>
                <th class="${th}">Reminder on the console</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Pro S, Pro, Pro Elite</td><td class="${td}">Rewax with wax powder; wax was supplied with the treadmill</td><td class="${td}">REWAX BELT, 2,000 miles (3,000 km) after LAST DECK</td></tr>
              <tr><td class="${td}">TR 4500</td><td class="${td}">Wax belt and deck quarterly with Unisen powder wax</td><td class="${td}">RE WAX, every 2,000 miles (3,000 km)</td></tr>
              <tr><td class="${td}">E-TR, E-TRx</td><td class="${td}">&ldquo;Do not wax the belt&rdquo;: waxless belt and deck system</td><td class="${td}">None documented</td></tr>
              <tr><td class="${td}">8-TR, 8-TRx</td><td class="${td}">No wax or lube step; monthly clean of the belt underside, bi-annual belt and deck inspection</td><td class="${td}">None documented</td></tr>
              <tr><td class="${td}">10-TRx FreeRunner</td><td class="${td}">Not covered by the assembly manual or product sheet</td><td class="${td}">Ask Core for the owner&rsquo;s manual</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How Star Trac waxes a Pro or TR 4500</h3>
          <ol>
            <li>Run the treadmill for at least 5 minutes so the belt and deck are warm, then switch off and
            unplug.</li>
            <li>Slide a towel under the middle of the belt with a paint stick or ruler, and pull it from
            roller to roller to <a href="/how-to-clean-under-treadmill-belt/" class="text-[#0F62FE] font-medium" data-autolink>clean the deck</a>.</li>
            <li>Lift the left side of the belt about 12 inches from the motor shroud and put wax under it:
            two squeezes of the bottle on the Pro, or a level teaspoon blown under the belt on the TR 4500.
            Repeat about 18 inches further down, then on the right side.</li>
            <li>Plug in, start at 1 mph and walk on every part of the belt for 1 minute.</li>
            <li>Switch off and clean up the excess with diluted all-purpose cleaner.</li>
            <li>Clear the reminder: in Maintenance Settings, find LAST DECK and enter the current
            distance (Pro), or transfer the accumulated miles into LSTDCK (TR 4500).</li>
          </ol>
          <p>
            Note the wax: Star Trac specifies its own powder, not the silicone liquid sold for home
            treadmills. Silicone on a deck designed for wax powder, or anything at all on the E
            Series&rsquo; waxless system, is a guess the manuals do not support. If the manual for your model
            is missing, ask Core before adding anything. One thing every older Star Trac manual does
            lubricate is the elevation screws: wipe them and coat them with silicone spray monthly (the TR
            4500 manual says to do it with the treadmill raised, then switched off and unplugged). Our guide to
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a>
            explains the differences between deck systems in general.
          </p>`,
    },
    {
      id: 'speed-incline',
      heading: 'Speed and Incline Problems, and How to Calibrate',
      html: `          <p>
            <strong>Most Star Trac speed and incline errors start the same way in the manuals: power cycle,
            check the model setting, recalibrate, and only then suspect a sensor, a motor or a board.</strong>
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Incline does nothing at all</h3>
          <p>
            Before suspecting the lift motor, check the ELEVATION setting in Manager or Maintenance Mode.
            The E Series and 8 Series manuals both list it as an on/off option (default ON). A club that
            switched it off, or a reset that did, leaves you with incline keys that do nothing and no error.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">EL STL after a long hill workout</h3>
          <p>
            The TR 4500 service manual explains that the elevation actuator has thermal protection. Used
            hard and continuously, it cuts out and the display shows <strong>EL STL</strong>. The manual says
            this does not damage anything: let the actuator cool for a few minutes, then reset the
            treadmill.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Speed fluctuates or will not hold</h3>
          <p>
            The TR 4500 service manual gives two electrical causes before any part: wall voltage more than
            10% below what the treadmill needs, and treadmills sharing a circuit, which it says cause
            &ldquo;intermittent problems and variation in speed&rdquo;. A worn or glazed belt dragging on
            the deck makes the motor work harder too. Check the circuit and the belt before calibrating.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Top speed is lower than you expected</h3>
          <p>
            Maximum speed is a setting. On the E-TR the default is 10.0 mph, adjustable up to 12.5 mph; the
            manual notes 110-volt units run 0.5 to 10.0 mph and 220-volt units up to 12.0 mph in normal
            programs. On the 8 Series the default is 12.5 mph, and the setting goes up to 12.5 mph on the 8-TR and 15.0 mph on the 8-TRx.
            Changing it triggers an automatic calibration, and the manuals warn that everyone who uses the
            treadmill should be told about the change.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Running the calibrations</h3>
          <ol>
            <li><strong>Clear the belt.</strong> The FreeRunner manual says to make sure nothing is on the
            belt before either calibration.</li>
            <li><strong>Enter Maintenance Mode.</strong> On the 10-TRx LED console, press 0 + 2 + OK
            together. The E Series and 8 Series manuals use a three-key hold shown as icons in the manual;
            the embedded E Series and 15&quot; touchscreen consoles use VOL+, CH+ and 3.</li>
            <li><strong>Check MODEL.</strong> Codes 38 to 42 on the E Series all say to confirm the product
            model is correct first. On the 8 Series, model 1 is the 8-TR and model 2 the 8-TRx; on the
            FreeRunner choose 10-TRx (or 8-TRx on older consoles that do not offer it, which Core says does
            not affect performance).</li>
            <li><strong>Run ELEV CALIBRATION.</strong> On the 10-TRx, press OK twice and wait for it to pass.
            On the E-TR, the display says &ldquo;USE INCLINE +/- TO MOVE ELEVATION&rdquo;: drive it to the
            lowest point and confirm, then to the highest and confirm.</li>
            <li><strong>Run MOTOR CALIBRATION.</strong> The E-TR shows &ldquo;Passed Calibration&rdquo; or
            &ldquo;Failed Calibration&rdquo;; if it fails, run it again, and if it keeps failing, call for
            maintenance.</li>
          </ol>
          <p>
            The 8 Series schedule puts elevation and <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium" data-autolink>speed calibration</a> at every six months. If calibration
            will not pass, or code 41 or 42 persists, the E Series manual has a technician watch the
            &ldquo;Incline Counts&rdquo; value during calibration (it should go down as the elevation goes up)
            and replace the elevation motor if the cable is fine and the count does not change. Our guide to
            a <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline that is not working</a>
            covers lift motors across brands.
          </p>`,
    },
    {
      id: 'console',
      heading: 'Console Frozen, Keys Not Responding or Display Wrong',
      html: `          <p>
            Star Trac consoles are simple, and most &ldquo;faults&rdquo; are a key, a setting or a
            calibration.
          </p>
          <ul>
            <li><strong>KEY DN or KEY DOWN at start-up.</strong> A key was held while the treadmill was
            switched on, or a key is stuck. Switch off, wait 2 seconds, switch on with your hands off the
            console. The TR 4500 service manual adds that it often appears when someone tries a test mode
            with the wrong key, and that the plus or fast keys are the usual culprits for sticking: look for
            dents in the keypad.</li>
            <li><strong>Keys work intermittently.</strong> Maintenance Mode on the E Series and 8 Series has a
            Keypad Test and an LED or Display Test. Run them to see whether a key or a segment is dead
            before blaming a board.</li>
            <li><strong>Touchscreen taps land in the wrong place.</strong> The embedded E Series manual has
            a touchscreen calibration: press the Touchscreen Cal icon, cycle power, then touch the three
            crosshairs when prompted, and not before.</li>
            <li><strong>Miles where you want kilometres, or the wrong language.</strong> UNITS and LANGUAGE
            are Maintenance Mode settings on every generation covered here.</li>
            <li><strong>Workout ends on its own after a pause.</strong> PAUSE time is a setting (default 45
            seconds, adjustable from 30 to 120). Pause longer than that and the program ends.</li>
            <li><strong>Console software.</strong> The 8-TR/8-TRx manual lets you update console software from
            a USB drive in Maintenance Mode. Do this only with a file from Core.</li>
          </ul>
          <p>
            Maintenance Mode also keeps an error list and error statistics. Before calling for service,
            write down the last errors: Star Trac&rsquo;s manuals ask for the serial number and the display
            code, and they save a technician a visit. For console faults across brands, see our guide to a
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console that is not working</a>.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'Star Trac Error Codes and What They Mean',
      html: `          <p>
            Star Trac documents two kinds of error display. Older consoles (Pro, TR 4500, E-TR) show short
            words; the embedded-display E-TRe and E-TRxe show numbers. These are every treadmill code the
            fetched manuals define. If yours is not here, write it down and give it to Core with the serial
            number rather than guessing.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">Models</th>
                <th class="${th}">Meaning and fix (per Star Trac)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">KEY DN / KEY DOWN</td><td class="${td}">Pro, TR 4500, E-TR</td><td class="${td}">Key held at power-up or stuck. Off 2 seconds, on again.</td></tr>
              <tr><td class="${td}">NO STO / NO STOP</td><td class="${td}">Pro, TR 4500, E-TR</td><td class="${td}">Stop switch not connected tightly to the display board, or its circuit faulty. Power cycle; call if it returns.</td></tr>
              <tr><td class="${td}">NO RPM, SP CHG / SP CNG</td><td class="${td}">Pro, TR 4500</td><td class="${td}">Speed (RPM) sensor disconnected, faulty or misaligned; damaged sensor cable; motor control board (MCB) misadjusted or faulty. TR 4500 adds a pinched display cable or a faulty drive motor.</td></tr>
              <tr><td class="${td}">CHECK SPEED SYS, SPEED CHANGE</td><td class="${td}">E-TR</td><td class="${td}">Same causes as NO RPM. Power cycle; call if it returns.</td></tr>
              <tr><td class="${td}">EL STL, EL RN / EL RNG, EL LOST, EL NOZ</td><td class="${td}">Pro, TR 4500</td><td class="${td}">Incline potentiometer faulty or out of limits; lift motor disconnected or low on power; MCB fault; stripped gears. EL STL can also be the lift motor&rsquo;s thermal cut-out (TR 4500).</td></tr>
              <tr><td class="${td}">ELEV STALL, ELEV RANGE, ELEV LOST</td><td class="${td}">E-TR</td><td class="${td}">Same incline causes; usually the deck will not rise or fall, with a beep.</td></tr>
              <tr><td class="${td}">REWAX BELT / RE WAX</td><td class="${td}">Pro, TR 4500</td><td class="${td}">Wax reminder every 2,000 miles. Wax, then update LAST DECK.</td></tr>
              <tr><td class="${td}">4, 5, 6, 14, 21, 22, 23</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Boot-up or watchdog communication timeouts between the display and the boards. Re-boot; check, then replace, the communication cables.</td></tr>
              <tr><td class="${td}">38</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Incline calibration value out of range. Re-boot, check MODEL, recalibrate incline.</td></tr>
              <tr><td class="${td}">39</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Speed calibration value out of range. Re-boot, check MODEL, recalibrate speed.</td></tr>
              <tr><td class="${td}">40</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Speed lost (RPM sensor). Re-boot, check MODEL, recalibrate; then the speed sensor.</td></tr>
              <tr><td class="${td}">41</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Incline feedback out of range. Recalibrate; then the elevation motor cable or motor.</td></tr>
              <tr><td class="${td}">42</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Incline stuck. As for 41.</td></tr>
              <tr><td class="${td}">255</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">Emergency stop condition. Reset the E-Stop; then the Hot Bar and e-stop cables, then the translator board.</td></tr>
              <tr><td class="${td}">NO USER DETECTED</td><td class="${td}">E-TRe, E-TRxe</td><td class="${td}">No user for 30 seconds of belt movement; the belt stops. Feature can be switched off in Maintenance Mode.</td></tr>
            </tbody>
          </table></div>
          <p>
            The pattern is the same everywhere: the owner&rsquo;s fix is a 2-second power cycle and, where
            offered, a recalibration. Everything after that (sensor alignment, board LEDs, cables inside the
            motor compartment) is written for a technician, and the manuals say so. The 8-TR/8-TRx owner&rsquo;s
            manual does not print a code table; it stores an error list in Maintenance Mode and tells users
            not to operate the machine while it shows an error code.
          </p>`,
    },
    {
      id: 'old-models',
      heading: 'Star Trac 4930 and Other Old Models',
      html: `          <p>
            People searching for help with a &ldquo;Star Trac treadmill 4930 old model&rdquo; are usually
            looking at a machine from the Unisen era, before Star Trac became part of Core Health &amp;
            Fitness. We could not find a Star Trac manual for a 4930 to quote, so we have not assigned it
            to a family or listed codes for it. What the manuals we did find show is how consistent the
            older machines are, which gives you a practical route.
          </p>
          <ol>
            <li><strong>Read the data label.</strong> Write down the model, serial number, voltage and
            manufacture date. Star Trac&rsquo;s E Series and 8 Series Maintenance Mode also show the serial
            number and software version.</li>
            <li><strong>Match the console messages.</strong> If your console shows KEY DN, NO STO, NO RPM or
            EL STL, its messages match the Pro and TR 4500 family in the table above, and the power-cycle
            first step applies. Treat the deeper diagnosis as unconfirmed for your model.</li>
            <li><strong>Find out whether it is a waxed deck before lubricating anything.</strong> A console
            that has ever shown REWAX BELT or RE WAX expects wax powder. If you cannot tell, ask Core, and
            do not add silicone.</li>
            <li><strong>Ask Core for the manual.</strong> Core&rsquo;s support portal offers a technical library
            and parts ordering across its brands; give them the model and serial number.</li>
          </ol>
          <p>
            Two practical warnings apply to any old club treadmill. Parts for discontinued consoles can be
            harder to find than parts for the frame, so price a console failure before buying a cheap old
            unit. And a commercial treadmill expects a dedicated circuit, which many home rooms lack. Our
            guides to <a href="/new-vs-used-treadmill/" class="text-[#0F62FE] font-medium">new vs used treadmills</a>
            and <a href="/how-much-does-a-used-treadmill-cost/" class="text-[#0F62FE] font-medium">used treadmill prices</a>
            help with the repair-or-replace decision.
          </p>`,
    },
    {
      id: 'maintenance-schedule',
      heading: 'The Star Trac Maintenance Schedule That Prevents Most Faults',
      html: `          <p>
            Star Trac writes its schedules for gyms, where a treadmill may run all day. At home the
            intervals can stretch with use, but the checks are the same, and they catch most of the faults
            above before they stop the belt.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">When</th>
                <th class="${th}">E Series (2007 manual)</th>
                <th class="${th}">8-TR / 8-TRx (2018 manual)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Daily</td><td class="${td}">Wipe console, rails, shroud and grips (no spray on the display); clean under the belt with a dry cloth; check alignment and tension; keep the cord clear of the elevation screws</td><td class="${td}">Wipe all surfaces; wipe the belt with a dry cloth; vacuum underneath; check the frame for rust or chipped paint</td></tr>
              <tr><td class="${td}">Weekly</td><td class="${td}">Vacuum under the treadmill at full incline; inspect belt and deck for glazing; check display and handrail screws</td><td class="${td}">Check belt tracking; vacuum underneath</td></tr>
              <tr><td class="${td}">Every two weeks</td><td class="${td}">Unplug, remove the motor shroud, vacuum around the motor</td><td class="${td}">&mdash;</td></tr>
              <tr><td class="${td}">Monthly</td><td class="${td}">Wipe the elevation screws and coat with silicone spray</td><td class="${td}">Clean the belt underside; check drive belt and running belt tension; check settings and keypad</td></tr>
              <tr><td class="${td}">Every six months</td><td class="${td}">&mdash;</td><td class="${td}">Calibrate elevation and speed; check belt and deck wear; unplug and check power connections, including the speed sensor; vacuum under the shroud</td></tr>
            </tbody>
          </table></div>
          <p>
            Two details are easy to miss. The E Series manual says never to clean the belt by running the
            treadmill, and not to use liquid cleaner under the belt. And the 8 Series manual recommends
            raising the treadmill to 5% or more before moving it, to protect the power inlet. Both manuals
            say that worn or damaged parts mean the treadmill comes out of service until it is repaired.
            Our guide to <a href="/how-to-vacuum-treadmill-motor-compartment/" class="text-[#0F62FE] font-medium">vacuuming the motor compartment</a>
            shows the safe way to do the bi-weekly job.
          </p>`,
    },
    {
      id: 'service',
      heading: 'Parts, Service and When to Call Core Health & Fitness',
      html: `          <p>
            Star Trac is part of Core Health &amp; Fitness, which handles support and parts for current and
            older Star Trac treadmills. The 2019 FreeRunner 10-TRx manual gives these contacts:
          </p>
          <ul>
            <li><strong>Customer support:</strong> your local distributor, or Core directly at
            1-800-503-1221 or support@corehandf.com.</li>
            <li><strong>Core head office:</strong> (888) 678-2476, Vancouver, Washington.</li>
            <li><strong>Support portal:</strong> support.corehandf.com, which Core describes as handling
            general inquiries, warranty registration, preventative maintenance, service requests and parts
            orders. When we checked on 4 December 2026 it redirected to connect.corehandf.com.</li>
            <li><strong>Warranty information:</strong> corehandf.com/warranty, per the same manual.</li>
          </ul>
          <p>
            The 1-800-503-1221 line also appears in Star Trac&rsquo;s 2002 and 2007 manuals, so it has served
            the brand for a long time. Have the model, serial number and the exact display code ready.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Job</th>
                <th class="${th}">Owner</th>
                <th class="${th}">Technician</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Reset breaker, stop switch, lanyard, lockout</td><td class="${td}">Yes</td><td class="${td}">If it will not reset</td></tr>
              <tr><td class="${td}">Level, track and tension the running belt</td><td class="${td}">Yes, in quarter turns</td><td class="${td}">If tension will not cure slipping</td></tr>
              <tr><td class="${td}">Wax a Pro or TR 4500 deck</td><td class="${td}">Yes, with Star Trac powder</td><td class="${td}">&mdash;</td></tr>
              <tr><td class="${td}">Speed and elevation calibration</td><td class="${td}">Yes, from Maintenance Mode</td><td class="${td}">If it fails twice</td></tr>
              <tr><td class="${td}">Drive belt tension</td><td class="${td}">With care: unplug, shroud off</td><td class="${td}">If unsure</td></tr>
              <tr><td class="${td}">Speed sensor, MCB, elevation motor, boards</td><td class="${td}">No</td><td class="${td}">Yes</td></tr>
              <tr><td class="${td}">New belt and deck</td><td class="${td}">Possible, but heavy</td><td class="${td}">Recommended</td></tr>
            </tbody>
          </table></div>
          <p>
            For budgeting, our guides to <a href="/treadmill-belt-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill belt replacement cost</a>
            and <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a>
            give typical figures. If you own a Freemotion, also a club brand, our
            <a href="/freemotion-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Freemotion troubleshooting guide</a>
            follows the same manual-first method.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why won’t my Star Trac treadmill start?',
      a: `Check the ON/OFF power breaker at the front of the base, then the emergency stop: the side-rail stop switch (Pro, E-TR), the pull cord and the reset button in the heart rate bar (E-TRe, E-TRxe), or the lanyard and the red Stop button (8 Series). If the console asks for an ID, the Lockout feature is on. Star Trac also requires a dedicated circuit with no adapter.`,
    },
    {
      q: 'How do I reset a Star Trac treadmill?',
      a: `For a console message such as KEY DN, NO STOP or a speed or incline error, Star Trac's manuals say to set the ON/OFF switch to OFF, wait 2 seconds and switch it back on. If the error returns, run the speed and elevation calibrations from Maintenance Mode, and call support with the serial number if it persists.`,
    },
    {
      q: 'Does a Star Trac treadmill need lubrication?',
      a: `It depends on the model. The E-TR and E-TRx manual says do not wax the belt because they have a waxless belt and deck. The older Pro and TR 4500 use Star Trac wax powder when the console shows REWAX BELT or RE WAX, every 2,000 miles. The 8-TR/8-TRx schedule has no wax or lube step.`,
    },
    {
      q: 'What does NO STOP mean on a Star Trac treadmill?',
      a: `NO STOP (NO STO on older consoles) means the stop switch is not connected tightly to the display's circuit board, or its circuit has a fault. Switch the treadmill off for 2 seconds and back on. If the message keeps returning, the stop switch cable or switch needs a technician.`,
    },
    {
      q: 'How do I unlock a Star Trac treadmill that says "Treadmill locked"?',
      a: `Press 0, enter the lockout ID and press ENTER. The default ID is 12345 on the E-TR, 999 on the 8 Series and FreeRunner 10-TRx, and 0 on the E-TRe and E-TRxe. The treadmill relocks after 30 seconds idle; the feature can be switched off in Maintenance Mode.`,
    },
    {
      q: 'Who makes Star Trac treadmills?',
      a: `Star Trac is owned by Core Health & Fitness, which also owns StairMaster and the commercial Schwinn and Nautilus lines. Older machines were built under Star Trac by Unisen in Irvine, California. Core's manuals name it as the manufacturer and support contact for the 8 Series and the FreeRunner 10-TRx.`,
    },
    {
      q: 'Is Star Trac fitness equipment still being manufactured?',
      a: `Yes. Core Health & Fitness still sells Star Trac treadmills to gyms and facilities, including the FreeRunner 10-TRx and an 8TRx that Core listed as new in 2026. They are sold through dealers rather than to home buyers, so most home owners have a used or remanufactured unit.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting a Star Trac Treadmill',
  mistakesIntro: 'Star Trac treadmills are built for heavy use and are simple to diagnose. These four make it slower or more expensive.',
  mistakes: [
    {
      title: 'Waxing or siliconing a waxless belt',
      body: 'The E-TR and E-TRx manual says in capitals not to wax the belt, because the deck system is waxless. Older Pro and TR 4500 decks want Star Trac wax powder, not silicone. Check which you have before adding anything.',
    },
    {
      title: 'Treating a lockout or a tripped stop as a fault',
      body: 'A treadmill asking for an ID, showing NO STOP, or waiting for the reset button in the heart rate bar is doing what it was set up to do. Reset the stop, enter the lockout ID, or switch lockout off in Maintenance Mode before calling anyone.',
    },
    {
      title: 'Tightening the belt unevenly or too far',
      body: 'Star Trac uses quarter turns, equal on both sides. Uneven turns mis-track the belt, and over-tightening makes the edges curl, the belt creak and the breaker trip. If slipping survives correct tension, test the drive belt and check for a glazed belt.',
    },
    {
      title: 'Running a club treadmill on a shared circuit',
      body: 'Every Star Trac manual asks for a dedicated line with no adapter; the FreeRunner wants 20 A at 110 V. The TR 4500 service manual blames shared circuits for intermittent faults and speed variation that no new part will cure.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Brand',
      title: 'Star Trac Treadmills',
      blurb: 'Who owns Star Trac, the current models and what a used one costs.',
      url: '/star-trac-treadmills/',
    },
    {
      kicker: 'Fixes',
      title: 'Life Fitness Treadmill Troubleshooting',
      blurb: 'E-Stop, Energy Saver, belt and incline fixes from Life Fitness manuals.',
      url: '/life-fitness-treadmill-troubleshooting/',
    },
    {
      kicker: 'Fixes',
      title: 'Freemotion Treadmill Troubleshooting',
      blurb: 'Manual-backed fixes for treadmills and incline trainers.',
      url: '/freemotion-treadmill-troubleshooting/',
    },
    {
      kicker: 'Fixes',
      title: 'Precor Treadmill Troubleshooting',
      blurb: 'The other big club brand: reset switch, error log and belt fixes.',
      url: '/precor-treadmill-troubleshooting/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Belt Slipping',
      blurb: 'Tension, lubrication and worn belts, diagnosed in order.',
      url: '/treadmill-belt-slipping/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Troubleshooting by Symptom',
      blurb: 'Every common treadmill fault, diagnosed in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Reset the stop switch or lanyard, check the ON/OFF breaker and the
            dedicated circuit, and power cycle for 2 seconds before assuming a Star Trac treadmill is
            broken.</strong> Star Trac&rsquo;s manuals give that as the first step for nearly every message,
            from KEY DN to the numbered E Series codes, and many &ldquo;dead&rdquo; machines are simply
            locked out or waiting for a reset.`,
    `For the belt, level the feet and use equal quarter turns on the tail roller, and use the headroller
            test to tell running belt from drive belt; for the incline, let the motor cool, check the
            Elevation setting and run the calibration; for lubrication, follow your generation, because the
            E Series must not be waxed and the Pro and TR 4500 must. Call Core Health &amp; Fitness with the
            serial number and display code for anything inside the motor compartment. Our
            <a href="/star-trac-treadmills/" class="text-[#5AA9FF] font-bold no-underline">Star Trac overview</a>
            and
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">treadmill troubleshooting guide</a>
            go further.`,
  ],
};
