const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-motor-voltage',
  title: 'Are Treadmill Motors 12 V? Treadmill Motor Voltage Explained',
  description:
    'No. Home treadmill drive motors are rated 90, 130 or 180 volts DC, not 12 V. The 12 V figure comes from slow belt speeds and low-voltage console circuits.',
  crumbLabel: 'Treadmill Motor Voltage',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Spec Explainer',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-23',
  modified: '2026-12-31',
  socialProof: '1.0k',
  method:
    'Based on manufacturer service and owner’s manuals, and replacement-motor listings checked on 23 Dec 2026. Not tested hands-on.',
  h1: ['Are Treadmill Motors 12 V?', 'Treadmill Motor Voltage Explained'],
  standfirst:
    'No. The drive motor in a home treadmill is a 90-, 130- or 180-volt DC motor, fed from a 120-volt wall outlet through the motor control board. Twelve volts is what that motor sees at about 1 mph, and roughly what some consoles run on, which is where the confusion starts.',
  ctas: [
    { label: 'Motor Voltages Found', href: '#voltages-found' },
    { label: 'Reading the Motor Label', href: '#motor-label' },
  ],
  tags: ['treadmill motor voltage', 'are treadmill motors 12v', 'what voltage is a treadmill motor', '90v treadmill motor', '130v treadmill motor', '180v treadmill motor'],
  stickyCta: { text: 'See the Motor Voltages', link: '#voltages-found' },
  lead: `Search for treadmill motor voltage and you will find three numbers that seem to contradict each
          other: the 120 volts printed on the power cord, a 90, 130 or 180 VDC rating on the motor label, and
          12 volts mentioned in repair forums. All three are real. They describe different parts of the
          machine, and in one case the same motor at a different speed. This page sorts them out using the
          voltages printed in maker service manuals and on replacement-motor listings, and explains what each
          figure on a motor label means before you buy a replacement or test one.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>No, home treadmill drive motors are not 12-volt motors. They are permanent-magnet DC motors
            rated at about 90, 130 or 180 volts DC, and the motor control board makes that voltage from the
            120-volt (or, outside North America and on some club machines, 220- to 240-volt) wall supply.</strong>
            Commercial treadmills often use AC motors instead, which is the subject of our guide to
            <a href="/ac-vs-dc-treadmill-motor/" class="text-[#0F62FE] font-medium">AC vs DC treadmill motor</a>
            designs.
          </p>
          <ul>
            <li><strong>90 VDC:</strong> the rating on the Bowflex T6 drive motor in its 2025 service manual,
            on <a href="/landice-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Landice</a>'s 110-volt machines, and on replacement motors listed for the Sole F85 and Spirit XT285.</li>
            <li><strong>130 VDC:</strong> the rating on the replacement motors listed for NordicTrack, ProForm,
            Gold's Gym and <a href="/freemotion-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>FreeMotion</a> (iFIT-family) machines on Amazon on 23 Dec 2026.</li>
            <li><strong>180 VDC:</strong> Landice's 220-volt club machines, and generic ZYT-series motors sold
            for imported treadmills.</li>
            <li><strong>About 12 V:</strong> what a DC drive motor receives at roughly 1 mph. Precor's
            service manual expects "approximately 12 Vdc" across the motor terminals at 1 mph, and Landice
            gives a rule of thumb of about 10 VDC per mph.</li>
            <li><strong>Low-voltage DC:</strong> the console and control circuits. Landice used a 12 VDC power
            supply for its display board; a Precor model sends +8.5 Vdc to its console.</li>
          </ul>
          <p>
            So if you saw "12 V" on a meter, in a forum or on a wiring diagram, it was almost certainly the
            console supply, a slow-speed motor reading or a battery used to bench-test a motor, not the
            motor's rating. Everything inside the motor hood can carry mains or near-mains voltage, so the
            safety section below matters more than any number on this page.
          </p>`,
    },
    {
      id: 'voltages-found',
      navLabel: 'Motor Voltages Found',
      heading: 'Treadmill Motor Voltages We Found in Manuals and Listings',
      html: `          <p>
            The table lists every treadmill drive motor whose voltage we could confirm from a document we read:
            a maker service or owner's manual, or a replacement-motor listing on Amazon checked on 23 December
            2026. Horsepower is the listing's or manual's own figure; where a source gives watts instead, that
            is shown. Prices are the listing price on that date and change often.
           If you are looking at a small walking pad, our guide to <a href="/is-1-hp-enough-for-a-treadmill/" class="text-[#0F62FE] font-medium">whether a 1.0 HP motor is enough for a treadmill</a> compares real 1.0 to 1.5 HP listings by top speed, weight limit and use. The entry model of the range has its own page: our <a href="/livestrong-ls8-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS8.0T treadmill</a> guide covers its 325 lb limit, eight programs, warranty and engineering mode from Johnson's own manuals. If the machine is an under-desk pad rather than a full treadmill, our guide to the <a href="/walking-pad-extension-cord/" class="text-[#0F62FE] font-medium">walking pad extension cord</a> question sets out what five makers' manuals say about cords, power strips and GFCI outlets. If the breaker that trips has a test button and sits on a bedroom or living-room circuit, our guide to why a <a href="/treadmill-trips-afci-breaker/" class="text-[#0F62FE] font-medium">treadmill trips an AFCI breaker</a> explains the arc-fault side and the fixes that keep the protection in place.</p>
          <div class="not-prose overflow-x-auto my-6">
          <table class="w-full min-w-[520px] text-sm">
            <thead>
              <tr><th class="${th}">Motor / machine</th><th class="${th}">Voltage</th><th class="${th}">Power and current</th><th class="${th}">Source (checked 23 Dec 2026)</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Bowflex T6 (TM1043), part 1000465934</td><td class="${td}">90 V DC</td><td class="${td}">1,890 W, 21 A; board rated 2.0-2.75 HP (110 V)</td><td class="${td}">Bowflex T6 service manual, issued 11 Sep 2025</td></tr>
              <tr><td class="${td}">Landice 8700 series, 110 VAC models</td><td class="${td}">90 V DC</td><td class="${td}">Not stated</td><td class="${td}">Landice 8700 diagnostic and service manual (2001)</td></tr>
              <tr><td class="${td}">Landice 8700 series, 220 VAC club models</td><td class="${td}">180 V DC</td><td class="${td}">Not stated</td><td class="${td}">Landice 8700 diagnostic and service manual (2001)</td></tr>
              <tr><td class="${td}">Spirit XT285 replacement, P/N G080605B</td><td class="${td}">90 V DC</td><td class="${td}">3.0 HP, 24 A, 4,600 RPM</td><td class="${td}">Amazon (Hydra Fitness Exchange), $486.36</td></tr>
              <tr><td class="${td}">Sole F85 replacement, P/N 003164-G020036</td><td class="${td}">90 V DC</td><td class="${td}">3.0 HP, 30 A, 4,000 RPM</td><td class="${td}">Amazon (Hydra Fitness Exchange), $391.71</td></tr>
              <tr><td class="${td}">NordicTrack / ProForm M-405560</td><td class="${td}">130 V DC</td><td class="${td}">3.0 HP, 2,238 W</td><td class="${td}">Amazon (generic aftermarket), $213.99</td></tr>
              <tr><td class="${td}">NordicTrack / ProForm M-405565 (camicinta)</td><td class="${td}">130 V DC</td><td class="${td}">2.8 HP treadmill duty; 2.6 HP continuous at 110 V DC (1,939 W)</td><td class="${td}">Amazon, $190.99</td></tr>
              <tr><td class="${td}">FreeMotion / NordicTrack P/N 321628</td><td class="${td}">130 V DC</td><td class="${td}">4.25 HP, 24.4 A, 5,125 RPM</td><td class="${td}">Amazon (H.F Exchange), $364.92</td></tr>
              <tr><td class="${td}">Generic ZYT110-30 (TABODD)</td><td class="${td}">180 V DC</td><td class="${td}">3.0 HP, 4,500 RPM</td><td class="${td}">Amazon, $189.04</td></tr>
              <tr><td class="${td}">Generic ZYT102 (SQJZWOD)</td><td class="${td}">180 V DC</td><td class="${td}">3.5 HP, 14.5 A, 5,400 RPM</td><td class="${td}">Amazon, $301.88</td></tr>
              <tr><td class="${td}">Weslo Cadence 2300 replacement, P/N 104104</td><td class="${td}">115 V AC</td><td class="${td}">1 HP, 12.4 A, 1,725 RPM, 60 Hz</td><td class="${td}">Amazon (Hydra Fitness Exchange), $143.99</td></tr>
              <tr><td class="${td}">Magnum Fitness RunFit 99 replacement, P/N NG860019</td><td class="${td}">120 V AC</td><td class="${td}">15 A</td><td class="${td}">Amazon (Hydra Fitness Exchange), $136.99</td></tr>
            </tbody>
          </table></div>
          <p>
            Three patterns come out of it. First, <strong>not one drive motor was rated at 12 volts</strong>;
            the lowest DC rating we found was 90 volts. Second, <strong>the voltage follows the brand family
            more than the horsepower</strong>: every NordicTrack, ProForm and FreeMotion replacement we found
            was a 130-volt motor, whether it was rated 2.8 or 4.25 HP, while the Sole, Spirit, Bowflex and
            110-volt Landice motors were 90-volt designs. Third, <strong>the two AC motors in the table plug
            straight into wall voltage</strong>: their listings give 115 and 120 volts AC, the same as the
            outlet, because an AC motor of that type is run from line voltage rather than from a variable DC
            supply.
          </p>
          <p>
            A note on the listings. The aftermarket M-405560 and M-405565 motors are copies sold by third-party
            sellers, not original parts, and several of the Hydra Fitness Exchange and H.F Exchange listings
            use near-identical boilerplate across very different motors. Use them for the voltage, amps and
            part number printed in the title and bullets, and confirm against the label on your own motor
            before you order. Our guide to
            <a href="/treadmill-motor-replacement-cost/" class="text-[#0F62FE] font-medium">treadmill motor replacement cost</a>
            covers prices by brand, including original parts.
          </p>`,
    },
    {
      id: 'three-voltages',
      navLabel: 'Three Different Voltages',
      heading: 'Wall Voltage, Motor Voltage and Low-Voltage Circuits Are Three Different Things',
      html: `          <p>
            A DC treadmill has at least three separate voltage levels inside it, and most confusion about
            "treadmill voltage" comes from mixing them up. The motor control board, the lower board under the
            motor hood, sits in the middle and makes the other two from the first.
          </p>
          <div class="not-prose overflow-x-auto my-6">
          <table class="w-full min-w-[520px] text-sm">
            <thead>
              <tr><th class="${th}">Circuit</th><th class="${th}">Typical voltage</th><th class="${th}">What it powers</th><th class="${th}">Where the figure comes from</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Wall supply (AC)</td><td class="${td}">120 V AC in the US; 200-250 V AC on some club models</td><td class="${td}">Everything; enters at the power switch and breaker</td><td class="${td}">Sole F80 manual (2026); Landice 8700 manual</td></tr>
              <tr><td class="${td}">Drive motor (DC)</td><td class="${td}">0 up to about 90, 130 or 180 V DC, rising with belt speed</td><td class="${td}">The motor that turns the belt</td><td class="${td}">Landice manual; Bowflex T6 manual; Amazon listings</td></tr>
              <tr><td class="${td}">Console / display supply (DC)</td><td class="${td}">12 V DC (Landice, 9-18 V acceptable); +8.5 V DC regulated to +5 V (Precor TRM 10)</td><td class="${td}">Upper display board and console electronics</td><td class="${td}">Landice manual; Precor TRM 10 service documentation</td></tr>
              <tr><td class="${td}">USB charging port</td><td class="${td}">5 V DC, up to 1.5 A</td><td class="${td}">Phones and tablets</td><td class="${td}">Sole F80 manual (2026)</td></tr>
              <tr><td class="${td}">Incline position sensor</td><td class="${td}">0 to +3.3 V DC signal</td><td class="${td}">Tells the board the deck angle</td><td class="${td}">Precor TRM 10 service documentation</td></tr>
              <tr><td class="${td}">Incline / lift motor</td><td class="${td}">110-120 V AC (or 220-240 V AC) on the machines we checked</td><td class="${td}">Raises and lowers the deck</td><td class="${td}">Bowflex T6, Landice and Precor documents</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>The wall supply</strong> is what the plug and the power cord are rated for. Sole's 2026 F80
            manual asks for "a 120-volt, 15-amp grounded outlet with only the treadmill plugged into the
            circuit," and the <a href="/bowflex-t6-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Bowflex T6</a> service manual likewise wants a dedicated 15-amp circuit. This is the
            only voltage the owner chooses, by choosing the outlet.
          </p>
          <p>
            <strong>The motor voltage</strong> is produced by the motor control board. Landice's service manual
            describes the process in one sentence: the board "takes the AC voltage from the wall outlet and
            changes it to DC voltage to run the drive motor." The board then varies that DC voltage to set the
            belt speed, so the motor's label voltage is a maximum, not a constant.
          </p>
          <p>
            <strong>The low-voltage circuits</strong> run the console, the keypad, the speed sensor and the
            safety key. On older Landice machines a small transformer, labelled a "12 VDC power supply" in the
            manual, fed the upper display board. Precor's TRM 10 documentation describes the lower control
            module sending +8.5 Vdc up to the console, which regulates it down to +5 Vdc for its electronics.
            These are the voltages you will find on the console cable, and they are the most likely source of
            the idea that a treadmill "runs on 12 volts." When the console goes dark, a missing low-voltage
            supply from the lower board is one of the first suspects, as our guide to the
            <a href="/treadmill-motor-control-board/" class="text-[#0F62FE] font-medium">treadmill motor control board</a>
            explains.
          </p>`,
    },
    {
      id: 'where-12v-comes-from',
      navLabel: 'Where 12 V Comes From',
      heading: 'Where the "12-Volt Treadmill Motor" Idea Comes From',
      html: `          <p>
            Because so many people ask whether treadmill motors are 12-volt, it helps to look at the four
            places where a genuine 12-volt figure turns up around a treadmill. None of them is the motor's
            rating.
          </p>
          <ul>
            <li><strong>The motor at walking-start speed.</strong> A DC motor's speed follows the voltage it is
            given. Precor's 9.23 service manual tells technicians to run the treadmill at 1 mph in manual mode
            and measure across the motor terminals on the lower board: "The reading should be approximately 12
            Vdc." Someone who measured their motor at a slow speed could easily conclude it was a 12-volt motor.
            Turn the speed up and the reading climbs toward the motor's full rating.</li>
            <li><strong>The console supply.</strong> As above, Landice's display board ran from a 12 VDC power
            supply, with anything from 9.0 to 18.0 VDC counted as acceptable when tested. Other makers use
            different figures, such as Precor's +8.5 Vdc, but a console line in the 5 to 15 volt range is
            common, and it is often the only voltage printed on a wiring diagram's console connector.</li>
            <li><strong>Bench-testing a motor with a battery.</strong> Repair guides check a suspect motor by
            disconnecting it and connecting a battery. Landice's manual suggests a 9-volt battery and says
            "there should be motor movement"; other guides use an 18-volt drill battery or a 12-volt car
            battery. The motor turns slowly on 12 volts because 12 volts is a small fraction of its rating; it
            does not mean the motor is designed for it. Our guide on
            <a href="/how-to-tell-if-treadmill-motor-is-bad/" class="text-[#0F62FE] font-medium">how to tell if a treadmill motor is bad</a>
            walks through that test step by step.</li>
            <li><strong>Reusing a treadmill motor for a project.</strong> Old treadmill motors are popular for
            lathes, grinders and small generators, and hobby projects are often built around 12-volt batteries
            or supplies. On 12 volts a 90- or 130-volt motor will run, but slowly and with far less power than
            its label promises, because both speed and power scale with the voltage it receives.</li>
          </ul>
          <p>
            The short version: if a source says a treadmill motor is 12 volts, check which of those four it is
            describing. A drive motor that genuinely ran on 12 volts at full speed would need roughly ten times
            the current of a 130-volt motor to deliver the same power, which is why no mains-powered treadmill
            we found uses one.
          </p>`,
    },
    {
      id: 'speed-and-voltage',
      navLabel: 'Voltage and Belt Speed',
      heading: 'Why Motor Voltage Rises With Belt Speed',
      html: `          <p>
            A permanent-magnet DC motor behaves very simply: more voltage, more speed. That is why home
            treadmills use them, because the board can set belt speed just by changing the DC voltage it
            sends. It also means "what voltage is my treadmill motor running at?" has no single answer. It
            depends on the speed on the display.
          </p>
          <p>
            Landice's service manual gives the clearest rule of thumb we found. For its 110-volt machines with
            a 90 VDC motor, "for every mile per hour you spin the drive motor you will generate approximately
            10 VDC output. So, at 1 mph you will measure 10VDC +/- and at 9mph you will measure 90VDC +/-." Its
            220-volt machines use a 180 VDC motor and produce about 20 VDC per mph. The table applies that
            rule. It is Landice's figure for its own motors and drivetrain, so treat other brands as
            approximate: pulley sizes, roller diameters and motor windings all shift the numbers.
          </p>
          <div class="not-prose overflow-x-auto my-6">
          <table class="w-full min-w-[520px] text-sm">
            <thead>
              <tr><th class="${th}">Belt speed</th><th class="${th}">90 VDC motor (110 V machine)</th><th class="${th}">180 VDC motor (220 V machine)</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1 mph</td><td class="${td}">about 10 V</td><td class="${td}">about 20 V</td></tr>
              <tr><td class="${td}">3 mph</td><td class="${td}">about 30 V</td><td class="${td}">about 60 V</td></tr>
              <tr><td class="${td}">5 mph</td><td class="${td}">about 50 V</td><td class="${td}">about 100 V</td></tr>
              <tr><td class="${td}">7 mph</td><td class="${td}">about 70 V</td><td class="${td}">about 140 V</td></tr>
              <tr><td class="${td}">9 mph</td><td class="${td}">about 90 V</td><td class="${td}">about 180 V</td></tr>
            </tbody>
          </table></div>
          <p class="text-sm text-gray-500">Source: Landice 8700-series diagnostic and service manual (2001), drive-motor generation test. Approximate; specific to Landice drivetrains.</p>
          <p>
            Precor's figure fits the same pattern: about 12 Vdc at 1 mph. The Precor manual also notes that if
            the board's output light is on and the reading is "approximately 95 VDC," with the belt not moving,
            the motor circuit is open. In other words, the board is pushing out close to its full DC voltage
            and nothing is drawing current, which points at the motor or its brushes rather than the board.
          </p>
          <p>
            The same relationship runs in reverse, and Landice uses it as a test. A DC motor turned by hand
            becomes a small generator, so with the treadmill unplugged and the motor disconnected from the
            board, walking the belt by hand should make a meter across the motor leads read a few volts that
            rise with speed. Very low or zero voltage, Landice says, means checking the brushes first, since
            "<a href="/treadmill-motor-brushes/" class="text-[#0F62FE] font-medium" data-autolink>motor brushes</a> are the leading cause for drive motor failure," and replacing them if they are worn
            below a quarter inch.
          </p>`,
    },
    {
      id: 'motor-label',
      navLabel: 'Reading the Motor Label',
      heading: 'How to Read a Treadmill Motor Label: VDC, Amps, HP, Watts and RPM',
      html: `          <p>
            The label on the side of a treadmill motor is the most reliable spec sheet you will ever see for
            it, more reliable than the marketing horsepower on the box. These are the figures it usually
            carries and what each one tells you.
          </p>
          <ul>
            <li><strong>VDC (volts DC).</strong> The maximum DC voltage the motor is designed for, which is the
            voltage it receives at or near top speed. This is the number that has to match the motor control
            board: a 130-volt motor expects a board built to deliver up to 130 volts.</li>
            <li><strong>A (amps).</strong> The current the motor draws at its rated load. Higher amps at the
            same voltage means more power. The Bowflex T6 motor is listed at 90 volts and 21 amps, and 90
            multiplied by 21 is exactly the 1,890 watts the same service manual gives it.</li>
            <li><strong>W (watts).</strong> Electrical power. One horsepower is about 746 watts, so watts are
            the easiest way to check a horsepower claim. The M-405560 listing's 2,238 watts works out to 3.0 HP,
            and the FreeMotion motor's 130 volts times 24.4 amps (about 3,170 watts) works out to its listed
            4.25 HP.</li>
            <li><strong>HP, CHP or "treadmill duty" HP.</strong> Continuous horsepower (CHP) is what the motor
            can deliver without overheating; "treadmill duty" or peak ratings are higher and less useful. One
            camicinta listing shows how much the label depends on conditions: 2.8 HP treadmill duty at 130 volts,
            but 2.6 HP continuous at 110 volts. Our
            <a href="/treadmill-horsepower-guide/" class="text-[#0F62FE] font-medium">treadmill horsepower guide</a>
            explains which rating to trust when you buy.</li>
            <li><strong>RPM.</strong> The motor's speed at its rated voltage, such as 4,000 RPM for the <a href="/sole-f85-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Sole F85</a>
            motor or 5,125 RPM for the FreeMotion motor in the table. Pulleys convert that into belt speed, so
            RPM matters when matching a replacement, not when comparing treadmills.</li>
            <li><strong>Part number.</strong> The single most useful line. Replacement sellers list motors by
            original part number, and one treadmill model can use several motors across production runs.</li>
          </ul>
          <p>
            Not every pair of numbers lines up neatly. The Sole F85 replacement listing gives 90 volts and 30
            amps, which multiplies to 2,700 watts, or about 3.6 HP, against the listing's own 3.0 HP; the
            Spirit XT285 listing gives 90 volts and 24 amps (about 2.9 HP) against 3.0 HP. Amp figures on
            labels are sometimes a maximum rather than the continuous draw, so treat simple arithmetic as a
            sanity check, not proof. When a listing and your motor's label disagree, the label wins.
          </p>`,
    },
    {
      id: 'why-different-voltages',
      navLabel: '90 V vs 130 V vs 180 V',
      heading: '90 V vs 130 V vs 180 V: Why Treadmill Motors Differ and Why It Matters',
      html: `          <p>
            Every 90, 130 and 180 VDC motor in our table is a permanent-magnet DC motor doing the same job, so
            why the different ratings? The answer is the supply and the board, not quality.
          </p>
          <p>
            <strong>180 VDC goes with a 220- to 240-volt supply.</strong> Landice put it plainly: its 220-volt
            treadmills use a 180 VDC motor, "double the input voltage." That is why the generic ZYT-series 180-volt
            motors sold on Amazon are common in treadmills built for 220-volt markets. A 180-volt motor on a
            120-volt machine's board would run at roughly half speed at best.
          </p>
          <p>
            <strong>90 and 130 VDC both run from a 120-volt supply.</strong> A 120-volt AC supply peaks at
            about 170 volts on each cycle, so a board can produce a DC output either below or somewhat above
            the 120-volt figure. Landice, Sole, Spirit and Bowflex designs in our sources use 90-volt motors;
            the iFIT family (NordicTrack, ProForm, Gold's Gym, FreeMotion) uses 130-volt motors. For the same
            power, a higher-voltage motor draws less current, which affects the size of the board's components
            and wiring. Neither is better for the owner; they are simply different systems.
          </p>
          <p>
            <strong>Why it matters: the motor and board must match.</strong> A 90-volt motor on a board built
            for 130 volts, or the reverse, will not run properly. The aftermarket M-405560 listing makes the
            same point in its bullets, telling buyers that "the coordination of the motor and the control board
            is crucial" and that an incompatible or faulty board can damage the new motor. In practice that
            means three checks before buying a replacement:
          </p>
          <ol>
            <li>Read the voltage and part number on the old motor's label, not the treadmill's spec sheet.</li>
            <li>Confirm the replacement lists the same voltage and either the same part number or a stated
            cross-reference to it.</li>
            <li>Rule out the board before replacing the motor, because a failed board can look like a failed
            motor, and a shorted motor can take out a board.</li>
          </ol>
          <p>
            "Universal" treadmill controller boards sold online often advertise a wide input range, such as
            90 to 260 volts. That figure describes the wall supply the board accepts, not the motor voltage it
            produces, which is another place the numbers get mixed up.
          </p>`,
    },
    {
      id: 'wall-supply',
      navLabel: 'What the Outlet Must Supply',
      heading: 'What the Wall Outlet Has to Supply, and What Low Voltage Does',
      html: `          <p>
            The motor can only receive what the board can make, and the board can only make what the outlet
            gives it. That is why maker manuals are strict about the wall supply even though the motor itself
            runs on DC.
          </p>
          <ul>
            <li><strong>Sole (2026 F80 owner's manual):</strong> a 120-volt, 15-amp grounded outlet with only
            the treadmill on the circuit. "If voltage varies by ten percent (10%) or more, the performance of
            your treadmill may be affected," and such conditions are not covered by the warranty.</li>
            <li><strong>Landice (8700 manual):</strong> its home PWM boards "need the voltage coming out of the
            outlet to be + or – 8 % of the PWM rating. For example a 115v PWM should have outlet voltage of at
            least 106v with a maximum of 124v." Its SCR boards allow plus or minus 10%.</li>
            <li><strong>Bowflex (T6 service manual, 2025):</strong> a dedicated 15-amp circuit, not a
            GFCI-equipped outlet, and not a power strip, surge protector or extension cord.</li>
          </ul>
          <p>
            Low wall voltage shows up as a speed problem. Sole's troubleshooting table lists a treadmill that
            "will only achieve approximately 7 mph but shows higher speed on display," and gives the cause as
            low AC voltage to the treadmill, with the advice not to use an extension cord and to call an
            electrician if household voltage is low. The logic follows from the previous sections: top speed
            needs top motor voltage, and if the supply sags, the board cannot reach it. The 2026 <a href="/sole-f80-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F80</a> console
            also has dedicated error codes for it, E05 for undervoltage and E06 for overvoltage, both of which
            start with checking the input power.
          </p>
          <p>
            Ground-fault outlets are a separate issue. Several makers tell owners to avoid GFCI outlets or
            breakers because the drive electronics can trip them; Sole blames "the high inrush currents of the
            treadmill drive electronics and motor." Where code requires them, our guide to the
            <a href="/treadmill-gfci-outlet/" class="text-[#0F62FE] font-medium">treadmill GFCI outlet</a>
            problem lists what each maker says and what an electrician can do. None of this changes the motor's
            voltage; it changes whether the board receives a clean, full supply to make it from.
          </p>`,
    },
    {
      id: 'incline-motor',
      navLabel: 'Incline Motor Voltage',
      heading: 'Incline Motors Run on Different Power From the Drive Motor',
      html: `          <p>
            The second motor in most treadmills, the incline or lift motor, is easy to overlook when asking
            about motor voltage, and it is not a low-voltage part either on the machines we could check.
          </p>
          <ul>
            <li>The <strong>Bowflex T6</strong> service manual lists its lift motor as "AC; 110V."</li>
            <li><strong>Landice</strong> sends "high voltage (110vac or 220vac) to the elevation motor" through
            relays, and its test procedure expects 120 or 220 VAC at the elevation harness when the up or down
            key is pressed.</li>
            <li><strong>Precor's</strong> TRM 10 documentation says power to the lift motor "is provided
            directly from the treadmill AC input power," so the lift motor has different part numbers for 120
            and 240 volt units. It uses a capacitor to provide its starting torque.</li>
          </ul>
          <p>
            What is low voltage in the incline system is the control side: Landice's relays are switched by a
            low-voltage DC signal from the display board, and Precor's incline position sensor runs on +3.3
            Vdc. So a 12-volt or 3.3-volt reading on an incline harness may be a signal wire, while the motor
            wires next to it carry line voltage when the incline moves.
          </p>
          <p>
            We could not find a voltage stated for the iFIT-family incline motors in the documents we read; the
            replacement incline motor listings we checked on Amazon did not give one. If you are replacing an
            incline motor, match the part number and read the label rather than assuming it shares the drive
            motor's voltage or the console's.
          </p>`,
    },
    {
      id: 'safety',
      navLabel: 'Safety First',
      heading: 'Safety: Unplug, Wait for the Board to Discharge, and Do Not Test Live',
      html: `          <p>
            Knowing the voltages is useful for buying the right part. It is not an invitation to measure them.
            Every maker document we read treats the motor compartment as a shock hazard, and the motor wires
            carry tens of volts at walking speed and around 90 to 180 volts at top speed, on top of the mains
            wiring that feeds the board.
          </p>
          <ul>
            <li><strong>Unplug first, every time.</strong> Sole's manual: "NEVER remove any cover without first
            disconnecting AC power." Landice: "Always unplug the treadmill before cleaning or removing the motor
            cover." The power switch alone is not enough.</li>
            <li><strong>Wait for stored energy to drain.</strong> Motor control boards store energy in
            capacitors; Landice describes the capacitor on its SCR boards as storing "energy to smooth out
            voltage to drive motor." Bowflex tells technicians to unplug, wait 60 seconds, remove the hood, and
            then "wait until all red LED lights have gone off on the motor control board before proceeding."</li>
            <li><strong>Leave live tests to technicians.</strong> The Precor procedure that measures 12 Vdc at
            1 mph is run with the hood off and the machine powered, and the manual warns that the service
            provider "will be exposed to both electrical shock hazards and mechanical hazards." Precor wrote
            that for trained service staff. If a diagnosis needs a live reading, book a technician.</li>
            <li><strong>Stick to unplugged checks at home.</strong> Looking for loose connectors, inspecting
            brushes, reading the motor label and the generator-style test with the motor disconnected and the
            treadmill unplugged are the kind of checks maker guides describe for owners or general service.
            Anything with the plug in belongs to a professional.</li>
            <li><strong>Keep the ground intact.</strong> Use a grounded outlet, no adapters and no cheater plugs.
            Landice warns that improper connection of the grounding conductor can cause a risk of electric
            shock.</li>
          </ul>
          <p>
            Warranty is the other reason to be careful. Opening the motor hood is a normal part of maintenance
            on many machines, but replacing electrical parts yourself, or running a machine on a supply the
            manual rules out, can affect coverage. Check the warranty section of your manual, or call the maker,
            before you pick up a meter.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Are treadmill motors 12V?',
      a: `No. The drive motors in home treadmills are DC motors rated at about 90, 130 or 180 volts, and some commercial and older machines use 115- to 120-volt AC motors. A DC treadmill motor does see roughly 10 to 12 volts at about 1 mph, and some consoles run on a 12-volt supply, which is where the 12-volt idea comes from.`,
    },
    {
      q: 'What voltage is a treadmill motor?',
      a: `Most home treadmill drive motors are 90 VDC or 130 VDC on machines that plug into a 120-volt outlet, and 180 VDC on machines built for 220 to 240 volts. NordicTrack and ProForm replacement motors listed on 23 Dec 2026 were 130 VDC; Sole, Spirit and Bowflex motors in our sources were 90 VDC. Check the label on your motor for the exact figure.`,
    },
    {
      q: 'What is the difference between a 90V and a 130V treadmill motor?',
      a: `Both run from a 120-volt supply; they are designed for boards that deliver different maximum DC voltages. For the same power, the 130-volt motor draws less current. They are not interchangeable: a 90-volt motor on a 130-volt board, or the reverse, will not run properly, so match the voltage and part number on the old motor.`,
    },
    {
      q: 'Can I run a treadmill motor on 12 volts?',
      a: `It will turn, but slowly and with little power, because a DC motor's speed and power scale with the voltage it receives. By Landice's rule of about 10 volts per mph for a 90-volt motor, 12 volts is roughly walking-start speed. Repair guides use 9- to 18-volt batteries only to check that a disconnected motor can spin.`,
    },
    {
      q: 'Does a treadmill motor run on AC or DC?',
      a: `Almost all home treadmills use a DC drive motor; the motor control board converts the 120-volt AC wall supply to a variable DC voltage. Many commercial treadmills use AC induction motors driven by more complex electronics. The incline motor on the machines we checked runs on AC line voltage in both cases.`,
    },
    {
      q: 'What voltage does a treadmill console use?',
      a: `A low DC voltage supplied by the lower board. Landice's service manual describes a 12 VDC supply for its display board, with 9 to 18 volts acceptable when tested, while a Precor model sends +8.5 volts DC to the console and regulates it to +5 volts. Check your model's service manual for its exact figure.`,
    },
    {
      q: 'Is it safe to test a treadmill motor with a multimeter?',
      a: `Only with the treadmill unplugged and the motor disconnected from the board, for example to read the label, check brushes or measure the small voltage the motor generates when the belt is pushed by hand. Live voltage tests with the hood off expose you to shock and moving parts, and maker manuals reserve them for trained service staff.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Treadmill Motor Voltage',
  mistakesIntro:
    'Most expensive mistakes come from reading the wrong voltage, or from treating a rating as a reading.',
  mistakes: [
    {
      title: 'Buying a motor by horsepower alone',
      body: 'Two motors with the same horsepower can be 90 and 130 volts, and the wrong one will not run properly on your board. Copy the part number and the VDC figure from the label on your old motor and match both before ordering.',
    },
    {
      title: 'Reading a slow-speed voltage as the motor rating',
      body: 'A DC motor sees about 10 to 12 volts at 1 mph and its full rating only near top speed. A low reading at walking speed is normal, not a sign of a 12-volt motor or a failing board. Compare readings at known speeds, or leave live tests to a technician.',
    },
    {
      title: 'Blaming the motor when the outlet is the problem',
      body: 'Low household voltage, a long extension cord or a shared circuit can cap top speed, as Sole notes for a machine that stalls around 7 mph. Move the treadmill to a dedicated, grounded outlet with no extension cord before buying parts.',
    },
    {
      title: 'Opening the hood with the plug still in',
      body: 'The power switch does not make the board safe, and capacitors hold energy after unplugging. Unplug, wait at least a minute and until any board lights go out, as Bowflex instructs, before touching anything under the motor hood.',
    },
  ],
  relatedHeading: 'Related Treadmill Motor Guides',
  related: [
    {
      kicker: 'Motor Types',
      title: 'AC vs DC Treadmill Motor',
      blurb: 'Why home treadmills use DC and gyms use AC, and what to check instead of motor type.',
      url: '/ac-vs-dc-treadmill-motor/',
    },
    {
      kicker: 'Electronics',
      title: 'Treadmill Motor Control Board',
      blurb: 'What the lower board does, how it fails and how to tell it from a bad motor.',
      url: '/treadmill-motor-control-board/',
    },
    {
      kicker: 'Diagnosis',
      title: 'How to Tell If a Treadmill Motor Is Bad',
      blurb: 'Symptoms, the battery test and the checks to do before you buy a motor.',
      url: '/how-to-tell-if-treadmill-motor-is-bad/',
    },
    {
      kicker: 'Cost',
      title: 'Treadmill Motor Replacement Cost',
      blurb: 'Motor prices by brand, labour and when a new treadmill makes more sense.',
      url: '/treadmill-motor-replacement-cost/',
    },
    {
      kicker: 'Power',
      title: 'Treadmill Horsepower Guide',
      blurb: 'Continuous versus peak horsepower and how much motor you actually need.',
      url: '/treadmill-horsepower-guide/',
    },
    {
      kicker: 'Electrical',
      title: 'Treadmill GFCI Outlet',
      blurb: 'Why treadmills trip GFCI outlets and what each maker tells owners to do.',
      url: '/treadmill-gfci-outlet/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Treadmill drive motors are not 12-volt motors.</strong> Home machines use
            permanent-magnet DC motors rated at about 90 or 130 volts on a 120-volt supply, or 180 volts on a 220-
            to 240-volt supply, and the motor control board varies that voltage to set belt speed. Twelve volts
            is what such a motor sees at around 1 mph, roughly what some consoles run on, and what repair guides
            use to bench-test a disconnected motor.`,
    `If you are replacing a motor, the label on the old one is the document that matters: match its VDC
            figure and part number, and rule out the board first. If you are troubleshooting, start with the
            outlet and the unplugged checks, and leave anything with the hood off and the plug in to a
            technician.`,
  ],
};
