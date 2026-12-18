const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-wont-speed-up',
  title: "Treadmill Won't Speed Up: 8 Causes, From Speed Caps to the Motor",
  description:
    "A treadmill that won't speed up is usually 1 of 4 things: a speed cap or mode, low voltage, a dry or tight belt, or a sensor or board fault. Check in order.",
  crumbLabel: "Treadmill Won't Speed Up",
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 11, 2026',
  published: '2026-12-02',
  modified: '2026-12-11',
  socialProof: '1.2k',
  h1: ["Treadmill Won't Speed Up:", 'Speed Caps, Power, Belt Drag and Electronics'],
  standfirst:
    'When a treadmill will not go faster, the cause is usually not the motor. Check first for a speed cap or mode you did not know was on (an iFIT max speed, a program peak, a walking pad in walking mode or a child lock), then the power supply, then a dry or overtightened belt, and only then the speed sensor, control board and motor. Here is how to tell them apart, using what the makers’ own manuals say.',
  ctas: [
    { label: 'Match Your Symptom', href: '#short-answer' },
    { label: 'Speed Caps and Modes', href: '#speed-caps' },
    { label: 'ProForm and NordicTrack', href: '#proform-nordictrack' },
  ],
  tags: [
    "treadmill won't speed up",
    'treadmill stuck at low speed',
    "treadmill won't go faster",
    "proform treadmill won't speed up",
    "walking pad won't go faster",
    'treadmill max speed limit',
    'treadmill slow at top speed',
  ],
  stickyCta: { text: 'Match Your Symptom', link: '#short-answer' },
  lead: `&ldquo;My treadmill won&rsquo;t speed up&rdquo; covers several different faults. On one machine the speed number
          will not climb past a certain figure. On another the number climbs but the belt does not follow. On a third the
          belt reaches speed when nobody is on it and bogs down as soon as you step on. Each points somewhere different,
          and the cheapest causes, a setting, a mode or an extension cord, are also the most common. This guide works
          through them in order, from settings to electronics. Brand-specific notes come only from the makers&rsquo; own
          manuals and support pages, which we read on 2 December 2026; where a step differs by model, we say so rather
          than guess. Nothing here was tested hands-on.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If your treadmill won&rsquo;t speed up, first rule out a speed cap or mode (a max speed setting, a
            program, a walking pad with its handrail down, a child lock), then plug it straight into a grounded wall
            outlet with nothing else on the circuit, then check the deck lubrication and belt tension.</strong> Only if
            the belt still lags should you suspect the speed sensor, the motor control board or the motor.
          </p>
          <ul>
            <li><strong>Number stops climbing at a fixed figure:</strong> almost always a cap, a mode or a program, not a fault.</li>
            <li><strong>Number climbs, belt does not keep up:</strong> low voltage or an extension cord first, then belt drag.</li>
            <li><strong>Fine empty, slows when you step on:</strong> a dry deck or an overtightened belt, then the motor.</li>
            <li><strong>Speed hunts, surges or stops with an error:</strong> the speed sensor, its magnet, or the control board.</li>
            <li><strong>Getting worse over weeks:</strong> friction rising from a dry deck, or worn motor brushes on a DC motor.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Likely cause</th>
                <th class="${th}">Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Speed will not go above a set number during a workout</td><td class="${td}">iFIT Max Treadmill Speed, or a program&rsquo;s peak speed</td><td class="${td}">Raise the cap, or override with the speed buttons</td></tr>
              <tr><td class="${td}">Walking pad stuck at about 2.5 to 4 mph</td><td class="${td}">Walking mode with the handrail folded down</td><td class="${td}">Stop, raise the handrail, switch to running mode</td></tr>
              <tr><td class="${td}">Speed buttons or remote do nothing</td><td class="${td}">Child lock, or a mode change attempted while running</td><td class="${td}">Unlock per the manual; stop the belt before changing mode</td></tr>
              <tr><td class="${td}">Display shows a higher speed than the belt is doing</td><td class="${td}">Low voltage at the treadmill, often an extension cord</td><td class="${td}">Plug into a grounded wall outlet on its own circuit</td></tr>
              <tr><td class="${td}">Belt slows or bogs down when you step on</td><td class="${td}">Dry deck, overtightened belt</td><td class="${td}">Lubricate per the manual; loosen an overtight belt</td></tr>
              <tr><td class="${td}">Belt slips with a jerk at speed</td><td class="${td}">Loose running belt or worn drive belt</td><td class="${td}">Tension a quarter turn at a time, after lubricating</td></tr>
              <tr><td class="${td}">Speed surges, drops or stops with an error</td><td class="${td}">Speed sensor, its magnet or wiring</td><td class="${td}">Unplug, clean and check the sensor gap and connector</td></tr>
              <tr><td class="${td}">Over-current error, hot smell, weaker month by month</td><td class="${td}">Friction, an overloaded motor, control board or worn brushes</td><td class="${td}">Lubricate, check the weight limit, then call support</td></tr>
            </tbody>
          </table></div>
          <p>
            If the belt drags and recovers every time your foot lands, our guide to a
            <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#0F62FE] font-medium">treadmill belt that slows down when you step on it</a>
            covers that one symptom in more depth.
          </p>`,
    },
    {
      id: 'which-kind',
      heading: 'First, Work Out Which Kind of "Won’t Speed Up" You Have',
      html: `          <p>
            Two minutes of watching saves an hour of guessing. With the treadmill plugged in and nobody on the belt,
            press start and raise the speed slowly. Watch three things: the number on the display, the belt itself, and
            what happens when you step on.
           If your belt gets faster without you touching anything, our guide to a <a href="/proform-treadmill-speeds-up-on-its-own/">ProForm treadmill that speeds up on its own</a> sorts the cause by console type.
          </p>
          <ol>
            <li><strong>Does the number on the display keep rising?</strong> If it stops at a round figure, such as
            2.5, 3.7 or 4 mph on a walking pad, or the same figure on every workout, something is capping it. That is a
            setting or a mode, and the fix is in the next section. If the number refuses to change at all, the buttons
            or remote are locked or not being read.</li>
            <li><strong>Does the belt follow the number?</strong> Count belt revolutions against a watch, or simply
            judge it against how 3 mph and 6 mph normally feel. If the display says 8 mph and the belt feels like a fast
            walk, the motor is not getting what it needs, usually voltage, or the speed signal is wrong. Our guide to
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">checking whether your treadmill speed is accurate</a>
            shows how to time the belt properly.</li>
            <li><strong>Does it change when you step on?</strong> A belt that runs at full speed empty and slows under
            your weight is fighting friction or slipping. That points to the deck, the belt tension or the drive belt,
            and is a different job from a cap or a power problem.</li>
          </ol>
          <p>
            Write down which of the three you saw. Every later section, and any support call, starts from that answer.
          </p>`,
    },
    {
      id: 'speed-caps',
      heading: 'Speed Caps, Programs, Child Locks and Walking Modes',
      html: `          <p>
            <strong>A speed number that will not go past a particular figure is the most common &ldquo;fault&rdquo; and
            usually not a fault at all.</strong> Modern consoles and apps have several ways to hold the speed down,
            and owners often switch them on without realising, or inherit them from a previous user.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">iFIT max speed (ProForm and NordicTrack)</h3>
          <p>
            iFIT&rsquo;s own SmartAdjust article explains that in the app&rsquo;s side menu, under
            <strong>Settings &gt; In Workout</strong>, the Personalized Training section lets you set a
            <strong>Max Treadmill Speed</strong>. iFIT says automatic adjustments stay within that limit while
            SmartAdjust or ActivePulse are on, &ldquo;so your speed won&rsquo;t climb above the number you&rsquo;ve
            set,&rdquo; and that you can override it at any time during a workout. So if a class seems to stop
            speeding up at the same figure every time, check that setting before anything else. iFIT also says
            SmartAdjust is not available for manual workouts, which is a quick test: if the speed rises normally in
            manual mode, the hardware is fine. For the opposite problem, see our guide to a <a href="/treadmill-speeds-up-on-its-own/" class="text-[#0F62FE] font-medium">treadmill that speeds up by itself</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Program peak speeds and heart-rate programs (Sole)</h3>
          <p>
            The 2026 <a href="/sole-f65-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Sole F65</a> owner&rsquo;s manual says that when you set up a built-in program, the speed window shows
            the program&rsquo;s preset maximum speed, which you can change, and that this limits the highest speed the
            program will reach at its peak. Set it low once and every run of that program stays low. The same manual
            says you can still raise or lower the speed at any time during a program with the speed knob. Sole&rsquo;s
            heart-rate programs (H1 and H2) are different again: the manual says the program controls the treadmill to
            steadily raise your heart rate to the target, which can take upwards of five minutes, and that fitter
            people take longer to reach it. A treadmill that seems slow to speed up in a heart-rate program may simply
            be doing what the program is for.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Child lock and security modes</h3>
          <p>
            A locked keypad looks exactly like a treadmill that will not speed up. The F65 manual describes a Security
            setting in its engineering menu: with the child lock enabled, the console will not let the keypad operate
            until you press and hold Start and Display/Enter for 3 seconds. UREVO&rsquo;s FAQ says that on its walking
            pads you release the child lock by holding the remote&rsquo;s acceleration button for more than 5 seconds
            while the pad is in standby, until it beeps and the child-lock light goes off. Other brands do it
            differently, so check your manual for the exact sequence.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Walking mode versus running mode on 2-in-1 pads</h3>
          <p>
            Two-in-one walking pads limit speed when the handrail is folded down, on purpose, because walking under a
            desk without a rail at running speed is how people fall. The Amazon listing for the
            <strong>WalkingPad R2</strong> (read 2 December 2026) says to raise the handrail for running or fold it down
            for walking mode, that walking mode goes up to 3.7 mph, and that the R2&rsquo;s maximum is 7.5 mph. The
            <strong>Goplus 2-in-1 Folding Treadmill</strong> listing gives 0.6 to 2.5 mph with the riser folded and 0.6
            to 7.5 mph with the handrail raised. WalkingPad&rsquo;s own FAQ describes its Hybrid series as combining
            under-desk walking with higher-speed workouts &ldquo;by allowing the handrail to be lowered or raised.&rdquo;
          </p>
          <p>
            Two more walking-pad settings catch people out. UREVO&rsquo;s FAQ says its treadmills cannot switch modes
            while running: stop the belt, change mode, then press start. And WalkingPad&rsquo;s FAQ explains that some
            models have an <strong>A (automatic) mode</strong>, its FootSense feature, which adjusts speed from where
            you stand on the belt, alongside an <strong>M (manual) mode</strong>. In automatic mode the pad will not
            speed up unless you move towards the front; switch to manual mode if you want the remote in charge. Our
            guide to <a href="/can-you-run-on-a-walking-pad/" class="text-[#0F62FE] font-medium">whether you can run on a walking pad</a>
            explains why flat pads without a rail top out where they do.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Cap or mode</th>
                <th class="${th}">Where it applies (maker source)</th>
                <th class="${th}">How to lift it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Max Treadmill Speed</td><td class="${td}">iFIT app, Settings &gt; In Workout (iFIT SmartAdjust article)</td><td class="${td}">Raise the value, or override during the workout</td></tr>
              <tr><td class="${td}">Program peak speed</td><td class="${td}">Sole built-in programs (2026 F65 manual)</td><td class="${td}">Set a higher max at program setup, or use the speed knob</td></tr>
              <tr><td class="${td}">Heart-rate program</td><td class="${td}">Sole H1 and H2 (2026 F65 manual)</td><td class="${td}">Expected behaviour; switch to manual for set speeds</td></tr>
              <tr><td class="${td}">Child lock</td><td class="${td}">Sole engineering menu; UREVO remotes (UREVO FAQ)</td><td class="${td}">Sole: hold Start + Display/Enter 3 s. UREVO: hold speed-up 5 s in standby</td></tr>
              <tr><td class="${td}">Walking mode, rail down</td><td class="${td}">WalkingPad R2 (3.7 mph), Goplus 2-in-1 (2.5 mph), per Amazon listings</td><td class="${td}">Stop, raise the handrail, select running mode</td></tr>
              <tr><td class="${td}">Automatic (FootSense) mode</td><td class="${td}">Selected WalkingPad models (WalkingPad FAQ)</td><td class="${td}">Switch to M mode on the remote</td></tr>
              <tr><td class="${td}">Units set to km/h</td><td class="${td}">Any console with a metric option</td><td class="${td}">Switch to miles; 10 km/h is only about 6.2 mph</td></tr>
            </tbody>
          </table></div>
          <p>
            That last row deserves a word. Most consoles can show kilometres per hour, and Sole&rsquo;s manual puts the
            switch in its engineering menu. A console that has been switched to metric will appear to &ldquo;stop&rdquo;
            at a lower top speed than you expect, when in fact the number is just in different units.
          </p>`,
    },
    {
      id: 'proform-nordictrack',
      heading: "ProForm or NordicTrack Treadmill Won't Speed Up: Why?",
      html: `          <p>
            ProForm and NordicTrack are both made by iFIT and share consoles and electronics, so the same checks apply
            to both. Work through them in this order. ProForm owners can also go straight to our dedicated guide to a <a href="/proform-treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">ProForm treadmill that won’t speed up</a>.
          </p>
          <ol>
            <li><strong>Is a workout in control?</strong> iFIT classes and routes set the speed for you. The ProForm
            Carbon TLX manual (model PFTL90924.1) says that if the speed or incline for a segment is too high or too
            low, you can override it with the console buttons, and touch <strong>Follow Trainer</strong> to go back to
            the programmed settings. If you override and the trainer&rsquo;s next change seems to cap you, check the
            Max Treadmill Speed setting described above.</li>
            <li><strong>Try manual mode.</strong> If the belt reaches full speed in manual mode, the hardware is fine and
            the limit is in the workout or the app settings.</li>
            <li><strong>Check the surge suppressor.</strong> iFIT is unusual in asking for a surge suppressor. The
            Carbon TLX manual says to use one that is UL 1449 listed as a transient voltage surge suppressor, with a UL
            suppressed voltage rating of 400 volts or less, at least 450 joules of surge dissipation, an electrical
            rating of 120 volts AC and 15 amps, and a monitoring light. It warns that without a properly functioning
            suppressor the control system can be damaged, and that the belt may then slow, accelerate or stop
            unexpectedly. Its troubleshooting entry for a belt that slows when walked on starts with the same point:
            use only a suppressor that meets those specifications.</li>
            <li><strong>Check the circuit.</strong> The same manual asks for a properly grounded outlet on a nominal
            120-volt circuit capable of carrying 15 amps or more, with no other devices on it except low-power ones
            such as phone chargers.</li>
            <li><strong>Check the belt tension.</strong> The Carbon TLX manual says an overtightened walking belt can
            decrease treadmill performance and damage the belt. Its fix is to loosen both idler roller screws a quarter
            turn counterclockwise, until you can lift each edge of the belt 2 to 3 inches off the platform.</li>
            <li><strong>Do not add lubricant on your own.</strong> The same manual says the belt is coated with
            high-performance lubricant and tells owners never to apply silicone spray or other substances to the belt
            or platform unless an authorised service representative says to. If you think it needs more, contact iFIT
            Member Care. This is the opposite of the advice for Sole and many other brands, which is why the model
            matters.</li>
            <li><strong>Then call iFIT.</strong> The manual&rsquo;s last step for a belt that still slows is to contact
            Member Care, which it lists at my.iFIT.com and 1-833-680-IFIT (1-833-680-4348).</li>
          </ol>
          <p>
            For other ProForm faults, see our full
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting guide</a>,
            and for NordicTrack&rsquo;s iFIT consoles our
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack troubleshooting guide</a>.
          </p>`,
    },
    {
      id: 'power',
      heading: 'Low Voltage, Extension Cords and Shared Circuits',
      html: `          <p>
            <strong>If the display says one speed and the belt does another, look at the power before the
            parts.</strong> A treadmill motor at high speed with a person on the belt draws a lot of current. Feed it
            through a thin or long cord, or share its circuit with a heater, and the voltage at the motor sags just when
            it needs it most.
          </p>
          <p>
            Sole is explicit about this. The service checklist in its 2026 F65 manual lists the symptom
            &ldquo;treadmill will only achieve approximately 7 mph but shows higher speed on display.&rdquo; Its cause
            is low AC voltage to the treadmill; the motor should be receiving power to operate. The remedy: do not use an
            extension cord, contact an electrician or your Sole dealer about low household voltage, and note that a
            minimum of 120 volts AC is required. The checklist says that if an extension cord is unavoidable it should be
            as short as possible and heavy duty, 16 gauge minimum, while the front of the same manual says not to use one
            unless it is 14 AWG or better with only one outlet on the end. Where a manual is inconsistent, follow the
            stricter figure: 14 AWG is the thicker wire. The manual&rsquo;s electrical page adds that if the voltage varies
            by 10% or more, the treadmill&rsquo;s performance may be affected, and that such conditions are not covered
            by the warranty; if you suspect low voltage, it says to contact your power company or a licensed electrician.
          </p>
          <p>
            Horizon&rsquo;s help-centre article on treadmill electrical requirements says most of its North American
            treadmills need 120 volts at 60 Hz, and that extension cords adversely affect the treadmill&rsquo;s
            performance and can create a fire hazard. The ProForm manual quoted above asks for a 120-volt circuit that
            can carry 15 amps or more, and Sole&rsquo;s manual for a grounded 120-volt, 15-amp outlet with only the
            treadmill on that circuit.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Maker (source)</th>
                <th class="${th}">Circuit</th>
                <th class="${th}">Extension cord</th>
                <th class="${th}">Surge protection</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Sole (2026 F65 manual)</td><td class="${td}">Grounded 120 V, 15 A, treadmill only</td><td class="${td}">Avoid; 14 AWG or better if used</td><td class="${td}">Built-in surge suppressors, per the manual</td></tr>
              <tr><td class="${td}">ProForm / iFIT (Carbon TLX manual)</td><td class="${td}">Grounded, nominal 120 V, 15 A or more</td><td class="${td}">Not part of the setup described</td><td class="${td}">External UL 1449 suppressor required</td></tr>
              <tr><td class="${td}">Horizon (help-centre article)</td><td class="${td}">120 V, 60 Hz</td><td class="${td}">Adversely affects performance; fire hazard</td><td class="${td}">See Horizon&rsquo;s own article for your model</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>The test is simple.</strong> Unplug every extension cord and power strip that is not a maker-approved
            suppressor, plug the treadmill straight into a wall outlet, and switch off anything else on that circuit. If
            you are not sure what else shares it, switch the breaker off at the panel and see what else goes dark. If the
            belt now reaches speed, you have found it. If it does not, and you suspect low household voltage, an
            electrician can measure it under load; do not open the treadmill to do that yourself.
          </p>
          <p>
            Tripping is a related symptom. Sole&rsquo;s manual says a treadmill that trips its own on-board 15-amp
            breaker points to high belt and deck friction, and a house breaker that trips but not the treadmill&rsquo;s
            means checking that the treadmill is the only appliance on the circuit. It also notes that AFCI and GFCI
            breakers may occasionally trip on a treadmill&rsquo;s high inrush current; the ProForm manual offers an arc
            filter for repeated AFCI trips. Our guides to a
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>
            and to <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">treadmill extension cords</a>
            go further.
          </p>`,
    },
    {
      id: 'belt-drag',
      heading: 'Belt Drag: Dry Decks and Overtightened Belts',
      html: `          <p>
            <strong>If the belt reaches speed empty but slows when you step on, friction is the first suspect.</strong>
            The running belt slides over a deck. When the lubricant between them dries out, every footstrike acts like
            a brake, the motor has to push harder, and at higher speeds it runs out of headroom.
          </p>
          <p>
            Sole&rsquo;s 2026 F65 manual spells out why it matters: if the lubricant dries out, friction between belt
            and deck rises and puts undue stress on the drive motor, drive belt and electronic motor control board,
            which it says could result in catastrophic failure of those parts. It also says failure to lubricate at
            regular intervals may void the warranty. Its schedule is every 90 hours of use or every 90 days, whichever
            comes first, with 2 to 3 ounces of 100% food-grade silicone each time, and a check between belt and deck
            every other month. Sole&rsquo;s checklist adds a useful clue: a belt that stops quickly or suddenly when the
            safety tether is pulled indicates high belt and deck friction. If the belt and deck check out, see <a href="/how-to-tell-if-treadmill-motor-is-bad/" class="text-[#0F62FE] font-medium">how to tell if a treadmill motor is bad</a>.
          </p>
          <p>
            Not every maker wants you lubricating. As the ProForm section above explains, the iFIT manual for the Carbon
            TLX says not to apply anything unless a service representative tells you to. Check your own manual for
            whether the deck takes silicone, wax or nothing, and how often; our guides to
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication</a> and
            <a href="/how-often-to-lubricate-treadmill/" class="text-[#0F62FE] font-medium">how often to lubricate a treadmill</a>
            cover the types and schedules.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Too tight is as bad as too loose</h3>
          <p>
            Owners with a belt that hesitates often tighten it, which can make a speed problem worse. A belt cranked too
            tight presses hard on the rollers and deck and adds load to the motor. The ProForm manual&rsquo;s fix for a
            belt that slows when walked on includes loosening an overtightened belt, and gives the 2 to 3 inch lift test
            for correct tension. A belt that is genuinely too loose slips instead: you feel a lurch as your foot lands
            and the belt jumps forward. That is a different symptom, covered in our guide to
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">treadmill belt slipping</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you feel</th>
                <th class="${th}">Probably</th>
                <th class="${th}">Do this first</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Steady drag on every step, belt feels sticky</td><td class="${td}">Dry deck</td><td class="${td}">Lubricate if your manual allows; otherwise call support</td></tr>
              <tr><td class="${td}">Drag, and the belt is hard to lift at the sides</td><td class="${td}">Overtightened belt</td><td class="${td}">Loosen both rear bolts equally, a quarter turn at a time</td></tr>
              <tr><td class="${td}">Lurch or jump as your foot lands</td><td class="${td}">Loose running belt</td><td class="${td}">Tighten both rear bolts equally, a quarter turn at a time</td></tr>
              <tr><td class="${td}">Squeal from the motor hood on start-up</td><td class="${td}">Drive belt slipping on the motor pulley</td><td class="${td}">Unplug; a job for support or a technician</td></tr>
              <tr><td class="${td}">Belt stops dead when the key is pulled</td><td class="${td}">High belt and deck friction (Sole)</td><td class="${td}">Lubricate per the manual</td></tr>
            </tbody>
          </table></div>
          <p>
            Always unplug before touching the bolts, turn both sides by the same amount, and re-test between turns. A
            belt that still drags with correct tension and a lubricated deck is usually a worn belt and deck, which is a
            parts question rather than an adjustment.
          </p>`,
    },
    {
      id: 'speed-sensor',
      heading: 'The Speed Sensor, Reed Switch and Magnet',
      html: `          <p>
            <strong>Most home treadmills only know how fast the belt is moving because a small sensor counts a magnet
            going past.</strong> On many machines it is a reed switch or Hall sensor on a bracket by the front roller or
            motor pulley, reading a magnet set into the pulley or roller. The exact type and position vary by model, so
            the parts diagram in your manual is the place to find yours.
          </p>
          <p>
            The controller uses that signal to hold the speed you asked for. If the signal is weak, dirty or
            intermittent, the controller can think the belt is going faster or slower than it is. Typical results are a
            belt that surges and drops, a speed that will not settle, a belt that starts and then stops a few seconds
            later with an error, or a display that reads wrong. A sensor fault more often causes erratic speed than a
            clean cap at a lower number, so if your treadmill smoothly tops out at the same figure every time, go back
            to the cap and power sections first.
          </p>
          <p>
            The checks, with the machine unplugged and the motor cover off as your manual describes:
          </p>
          <ul>
            <li>Make sure the magnet is still in the pulley or roller and has not cracked or fallen out.</li>
            <li>Clean dust and belt debris off the sensor face and the magnet.</li>
            <li>Check the gap between them: a bracket that has been knocked can leave the sensor too far away to read.</li>
            <li>Follow the thin wires back to the control board and make sure the connector is seated and undamaged.</li>
          </ul>
          <p>
            Our <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium">treadmill speed sensor guide</a>
            covers the symptoms, testing and replacement in detail, including why you should check the magnet before
            buying a sensor.
          </p>`,
    },
    {
      id: 'board-motor',
      heading: 'Motor Control Board, Motor Brushes and Overload',
      html: `          <p>
            <strong>If caps, power, belt and sensor all check out, the remaining causes are the electronics that drive
            the motor and the motor itself.</strong> These are the expensive end of the list, so it is worth being sure
            you have ruled out everything before them.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Motor control board</h3>
          <p>
            The lower control board takes the console&rsquo;s speed command and the sensor&rsquo;s signal and decides
            how much power to send to the motor. Boards protect themselves: on the 2026 Sole F65, the console shows
            <strong>E01</strong> for over-current protection. The manual&rsquo;s causes include exceeding the rated load,
            something stuck so the motor cannot turn freely, and its remedies run from restarting the treadmill or adding
            lubricant, through replacing the motor if it makes a <a href="/treadmill-grinding-noise/" class="text-[#0F62FE] font-medium" data-autolink>grinding sound</a> or smells of burning, to replacing the
            controller. A board that is protecting itself may let the belt run at low speed and cut out or refuse to go
            faster under load. Board failures are often the result of friction or power problems, which is why fixing
            those first matters even if the board does need replacing.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Motor brushes on DC motors</h3>
          <p>
            Most home treadmills with a traditional brushed DC motor use carbon brushes that wear down over time. As
            they wear, contact with the commutator gets worse and the motor can lose power, run unevenly or spark. The
            usual signs are a treadmill that has been slowly getting weaker for weeks, especially under load, sometimes
            with a burning smell or visible sparking at the motor. Brushless and AC motors do not have brushes, so this
            does not apply to them; check what your treadmill has in our guide to
            <a href="/ac-vs-dc-treadmill-motor/" class="text-[#0F62FE] font-medium">AC versus DC treadmill motors</a>. Our
            <a href="/treadmill-motor-brushes/" class="text-[#0F62FE] font-medium">treadmill motor brushes guide</a>
            explains how to inspect them and when they are worth replacing.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">When it really is the motor</h3>
          <p>
            A motor that runs hot, smells of burning, grinds, or cannot hold speed even with a lubricated deck, correct
            tension and a good power supply may be failing. Before you buy one, check the warranty, because motor terms
            are often far longer than parts terms. Our guide to
            <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a>
            sets out what parts and labour run and how to decide whether the repair pays on your machine.
          </p>`,
    },
    {
      id: 'weight-limit',
      heading: 'User Weight and Speed: When the Motor Is Simply Overloaded',
      html: `          <p>
            <strong>A treadmill that reaches top speed for one person and bogs down for another may not be faulty at
            all.</strong> Every treadmill has a maximum user weight, and running near it at high speed asks the most of
            the motor and board. The ProForm Carbon TLX manual, for example, says the treadmill should be used only by
            people weighing 300 lb (135 kg) or less. Sole&rsquo;s F65 manual lists exceeding the rated load as the first
            cause of its E01 over-current error.
          </p>
          <p>
            If the slowdown only happens with the heaviest user in the house, check that person&rsquo;s weight against
            the limit on your model&rsquo;s spec sheet or manual. Walking pads usually have lower limits and smaller
            motors than full treadmills, and a pad used near its limit may hold walking speeds well but struggle when
            asked for more. A dry deck makes overload worse, because friction rises with the weight pressing the belt
            onto the deck.
          </p>
          <p>
            Running over the limit is not just a speed issue; it wears the deck, belt and motor faster and may affect
            the warranty. Our <a href="/treadmill-weight-capacity-guide/" class="text-[#0F62FE] font-medium">treadmill weight capacity guide</a>
            explains what the rating covers and how much headroom to allow, and our page on
            <a href="/what-happens-if-you-exceed-treadmill-weight-limit/" class="text-[#0F62FE] font-medium">what happens if you exceed a treadmill weight limit</a>
            covers the consequences.
          </p>`,
    },
    {
      id: 'brand-notes',
      heading: 'Brand Notes: Sole, Horizon and Walking Pads',
      html: `          <p>
            The general order above works on any treadmill. These are the brand details that change it, taken from each
            maker&rsquo;s own pages.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Sole</h3>
          <p>
            The &ldquo;only about 7 mph but shows higher&rdquo; entry in the F65 service checklist is the one to know: it
            tells you a Sole stuck around 7 mph with a higher number on the display is a voltage problem first. Sole also
            documents program peak speeds, a keypad child lock and a calibration routine. In the 2026 F65 manual,
            calibration is entered by removing the safety key and holding Start and Speed 3 while replacing it, and the
            routine steps through units, roller, motor and pulley sizes, a maximum speed of 12 and a minimum of 0.5
            before running automatically. Those values are model-specific, so use the sequence in your own manual. Our
            <a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole treadmill troubleshooting guide</a>
            covers the key combinations for other Sole models.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Horizon</h3>
          <p>
            Horizon&rsquo;s electrical requirements article is the starting point: 120 volts at 60 Hz, and no extension
            cord, which it says adversely affects the treadmill&rsquo;s performance and can create a fire hazard. For
            erratic speed, stopping and starting, and Horizon&rsquo;s software fixes, see our
            <a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon treadmill troubleshooting guide</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Walking pads (WalkingPad, UREVO, Goplus)</h3>
          <p>
            On a walking pad the usual answer is the mode, not a fault. Check whether the handrail is up on a 2-in-1,
            whether the pad is in automatic (FootSense) or manual mode on a WalkingPad, and whether a UREVO is child-locked
            or was asked to change mode while running. Also check the model&rsquo;s stated maximum: the UREVO Strol Air
            listing on Amazon (read 2 December 2026), for example, gives speeds up to 5 mph, so a pad that stops there is
            at its limit. For pad-specific faults and error codes, see our
            <a href="/walkingpad-troubleshooting/" class="text-[#0F62FE] font-medium">WalkingPad troubleshooting</a> and
            <a href="/urevo-walking-pad-troubleshooting/" class="text-[#0F62FE] font-medium">UREVO walking pad troubleshooting</a> guides.
          </p>`,
    },
    {
      id: 'step-by-step',
      heading: 'Step-by-Step: The Order to Check Everything',
      html: `          <p>
            Work down this list and stop when the problem goes. It is ordered by how often each cause turns up and how
            cheap it is to check.
          </p>
          <ol>
            <li><strong>Note the symptom.</strong> Capped number, belt slower than display, or slows under load.</li>
            <li><strong>Run in manual mode,</strong> with no class, route or program. If it reaches speed, the limit is
            in the workout or its settings.</li>
            <li><strong>Check the caps:</strong> iFIT Max Treadmill Speed, program peak speed, units, child lock.</li>
            <li><strong>On a walking pad,</strong> stop the belt, raise the handrail if it has one, and select running or
            manual mode.</li>
            <li><strong>Power cycle properly.</strong> Key out, switch off, unplug for a minute, then restart. It clears
            one-off glitches and some protection lockouts.</li>
            <li><strong>Fix the power supply.</strong> No extension cord or ordinary power strip; a grounded wall outlet;
            nothing else on the circuit; a maker-spec surge suppressor only where the maker asks for one.</li>
            <li><strong>Check the deck.</strong> Feel between belt and deck with the machine unplugged. Lubricate only as
            your manual allows.</li>
            <li><strong>Check belt tension</strong> with the maker&rsquo;s lift test, and loosen an overtight belt.</li>
            <li><strong>Check the user weight</strong> against the model&rsquo;s limit.</li>
            <li><strong>Inspect the speed sensor and magnet</strong> under the motor cover, if your manual and warranty
            allow you to open it.</li>
            <li><strong>Call support</strong> with your findings before replacing a board or motor.</li>
          </ol>
          <p>
            Our general <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill troubleshooting guide</a>
            follows the same logic for every other symptom.
          </p>`,
    },
    {
      id: 'when-to-stop',
      heading: 'When to Stop Using It and Call Support',
      html: `          <p>
            A treadmill that will not go faster is annoying. A treadmill whose speed is unpredictable is dangerous. Stop
            using it and contact the maker or a technician if:
          </p>
          <ul>
            <li>The belt speeds up, slows or stops on its own with no workout running.</li>
            <li>The belt does not stop when you pull the safety key.</li>
            <li>You smell burning, see sparks or smoke, or the motor hood is very hot after a short session.</li>
            <li>The treadmill&rsquo;s breaker or the house breaker trips as soon as the belt starts.</li>
            <li>An over-current or motor error comes back every time after a power cycle and lubrication.</li>
            <li>The machine is under warranty and the next step means opening the motor cover.</li>
          </ul>
          <p>
            Have ready the model and serial number from the label on the frame, proof of purchase, the exact error and
            when it appears, what you have already tried, and a short phone video of the belt and display together. The
            video is often the fastest way for support to tell a cap from a fault.
          </p>`,
    },
  ],
  faqs: [
    {
      q: "Why won't my ProForm treadmill speed up?",
      a: `Check first whether an iFIT workout is controlling it and whether a Max Treadmill Speed is set in Settings > In Workout; iFIT says automatic adjustments stay under that cap. Then try manual mode. If it still lags, ProForm's manual points to the surge suppressor and an overtightened belt, and says to contact iFIT Member Care rather than adding lubricant yourself.`,
    },
    {
      q: 'Why does my treadmill only go up to a certain speed?',
      a: `A fixed ceiling is usually a setting: a max speed in the app, a program's peak speed, units switched to km/h, or a walking pad in walking mode. If the display shows a higher number than the belt is doing, Sole's manual says that points to low AC voltage, so remove any extension cord and use a wall outlet on its own circuit.`,
    },
    {
      q: "Why won't my walking pad go faster?",
      a: `Most 2-in-1 pads cap speed with the handrail folded. The WalkingPad R2 listing gives 3.7 mph in walking mode and 7.5 mph with the rail up. Also check for automatic FootSense mode, a child lock, or a mode change attempted while running, which UREVO says its pads will not accept.`,
    },
    {
      q: 'Can an extension cord make a treadmill run slow?',
      a: `Yes. Sole's service checklist links a treadmill that only reaches about 7 mph, while showing more, to low voltage and says not to use an extension cord. Horizon says extension cords adversely affect performance and can be a fire hazard. Plug straight into a grounded wall outlet.`,
    },
    {
      q: 'Can a bad speed sensor stop a treadmill from speeding up?',
      a: `It can, but a sensor fault more often causes erratic speed, surging, or a belt that starts and then stops with an error. Unplug the treadmill, clean the sensor and magnet, check the gap and the connector, and see our speed sensor guide before buying a new part.`,
    },
    {
      q: 'Why does my treadmill slow down at high speed when I run?',
      a: `Usually friction: a dry deck or an overtightened belt makes the motor work harder under each footstrike, and the effect grows with speed and body weight. Lubricate if your manual allows, check tension, and confirm you are under the weight limit. If it keeps getting worse, suspect worn motor brushes or the control board.`,
    },
  ],
  mistakesHeading: "Common Mistakes When a Treadmill Won't Speed Up",
  mistakesIntro: 'Most slow treadmills are fixed by a setting or a plug. These four mistakes turn a free fix into a repair bill.',
  mistakes: [
    {
      title: 'Ordering parts before checking the settings',
      body: 'A speed sensor or control board will not lift an iFIT max speed, a program peak or a walking pad in walking mode. Run the treadmill in manual mode first; if it reaches speed there, the hardware is fine.',
    },
    {
      title: 'Running the treadmill on an extension cord',
      body: 'Low voltage makes a treadmill look broken: the display climbs, the belt does not. Sole names this exact symptom. Plug into a grounded wall outlet with nothing else on the circuit before testing anything else.',
    },
    {
      title: 'Tightening the belt to fix a drag',
      body: 'A belt that slows under load is usually friction, and an overtight belt adds more. Check the deck and use the maker’s lift test; ProForm’s fix for a belt that slows includes loosening it.',
    },
    {
      title: 'Lubricating a deck that should not be lubricated',
      body: 'Sole wants silicone every 90 hours; ProForm’s manual says never apply it unless a service representative tells you to. Read your own manual before adding anything to the deck.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Sensor',
      title: 'Treadmill Speed Sensor',
      blurb: 'Symptoms of a failing sensor, how to test it, and why to check the magnet first.',
      url: '/treadmill-speed-sensor/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Belt Slows Down When I Step on It',
      blurb: 'Friction, tension or motor: the fix order for a belt that sags under load.',
      url: '/treadmill-belt-slows-down-when-i-step-on-it/',
    },
    {
      kicker: 'Belt',
      title: 'Treadmill Belt Slipping',
      blurb: 'Why the belt lurches under your foot and how to tension it safely.',
      url: '/treadmill-belt-slipping/',
    },
    {
      kicker: 'ProForm',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'iFIT consoles, reset breakers, belts and incline, fixed in order.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Sole',
      title: 'Sole Treadmill Troubleshooting',
      blurb: 'The safety key, the 90-hour lube, low-voltage speed caps and error codes.',
      url: '/sole-treadmill-troubleshooting/',
    },
    {
      kicker: 'Cost',
      title: 'Treadmill Motor Replacement Cost',
      blurb: 'What a new motor and a technician cost, and when the repair pays.',
      url: '/treadmill-motor-replacement-cost/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A treadmill that won&rsquo;t speed up is usually capped, under-powered or
            dragging, not broken.</strong> Run it in manual mode, clear any max speed, program peak, child lock or
            walking mode, and plug it straight into a grounded wall outlet with nothing else on the circuit. Those
            steps cost nothing and fix most cases.`,
    `If the belt still lags, check the deck and the belt tension the way your own manual describes, then the
            speed sensor and its magnet, and only then the control board and motor. Stop and call support for anything
            that surges, smells hot or will not stop. Our
            <a href="/treadmill-speed-sensor/" class="text-[#5AA9FF] font-bold no-underline">speed sensor guide</a>
            and
            <a href="/treadmill-belt-slows-down-when-i-step-on-it/" class="text-[#5AA9FF] font-bold no-underline">belt slowdown guide</a>
            cover the next steps in detail.`,
  ],
};
