const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'horizon-treadmill-belt-not-moving',
  title: 'Horizon Treadmill Belt Not Moving: Causes and Fixes by Model',
  description: `Horizon treadmill belt not moving? Check the key, LUBE message and a dedicated 15-amp circuit; E-1 means no speed-sensor signal, per Horizon’s manuals.`,
  crumbLabel: 'Horizon Treadmill Belt Not Moving',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 28, 2026',
  published: '2026-12-25',
  modified: '2026-12-28',
  socialProof: '1.2k',
  h1: ['Horizon Treadmill Belt Not Moving:', 'Causes and Fixes by Model'],
  standfirst: `When a Horizon console lights up but the belt will not run, Horizon’s own manuals point to the same short list every time: the safety key, a LUBE message, the power supply, a drive belt or loose wire under the motor cover, and then the speed sensor, motor and motor control board. Here is what each manual says, model family by model family, and where the owner’s part of the job ends.`,
  ctas: [
    { label: 'Symptom Table', href: '#symptom-table' },
    { label: 'By Model', href: '#by-model' },
  ],
  tags: [
    'horizon treadmill belt not moving',
    'horizon treadmill belt will not start',
    'horizon ct7.1 belt will not run',
    'horizon treadmill belt starts then stops',
    'horizon treadmill relay clicking',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#symptom-table' },
  lead: `A Horizon treadmill whose console works but whose belt sits still is one of the most common
          calls Horizon gets, and its documents treat it as its own fault: “Belt does not move, or
          moves briefly, but the console works,” in the words of the current T101-08 owner’s manual.
          We read the Horizon and Johnson Health Tech owner’s manuals and service manuals for the
          models people search for most, from the 2005 Elite range and the 3.3T to the CT7.1, the T101
          generations and the 7.0 AT, and set out what each one says. Nothing here is tested
          hands-on; every cause and code comes from a manual named in the text, read on 25 December 2026.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If a Horizon console lights but the belt will not move, check, in this order: the
            safety key, a LUBE or LUBE BELT message, a dedicated 15-amp circuit with no GFCI outlet,
            power strip, surge protector or extension cord, and then whether the belt turns by hand
            with the machine unplugged.</strong> Those four checks come straight from the current
            Horizon owner’s manuals, and they clear most cases without opening anything.
          </p>
          <ul>
            <li><strong>Dashes or SAFETY KEY OFF</strong> means the key is not registering; the
            manuals say the treadmill will not start without it.</li>
            <li><strong>LUBE or LUBE BELT</strong> stops the belt by design: “The treadmill will not
            operate while the message is showing.”</li>
            <li><strong>Belt will not turn by hand</strong> (unplugged): the manuals say the drive belt
            may have come off or the motor bearings may have seized.</li>
            <li><strong>E-1 on the display</strong> means the console expected belt movement but saw
            no signal from the speed sensor, per Horizon’s T101-05/T101-07 troubleshooting guide.</li>
            <li><strong>Belt stops but the clock keeps counting</strong> is the motor control board
            protecting itself from overcurrent, most often from a dry or <a href="/how-often-should-a-treadmill-belt-be-replaced/" class="text-[#0F62FE] font-medium" data-autolink>worn belt</a> and deck.</li>
          </ul>
          <p>
            This page goes deeper on one symptom. For every other Horizon fault, from a dark console
            to Bluetooth, start with our main
            <a href="/horizon-treadmill-troubleshooting/" class="${a}">Horizon treadmill troubleshooting</a>
            guide, and for the start-up sequence itself (switch, key, START) see
            <a href="/how-to-start-a-horizon-treadmill/" class="${a}">how to start a Horizon treadmill</a>.
            If the machine is still in warranty, stop before the motor cover comes off and call
            Horizon; the support section at the end lists what to have ready.
          </p>`,
    },
    {
      id: 'first-checks',
      heading: 'Before the Motor Cover: The Four Checks Horizon Puts First',
      navLabel: 'First Checks',
      html: `          <p>
            Every Horizon document we read starts in the same place, and none of the first steps
            needs a tool. Work through them with the treadmill on its usual outlet, standing on the
            side rails rather than the belt.
           The entry model of the range has its own page: our <a href="/livestrong-ls8-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS8.0T treadmill</a> guide covers its 325 lb limit, eight programs, warranty and engineering mode from Johnson's own manuals.</p>
          <h3>1. The safety key</h3>
          <p>
            The 7.0AT-05 owner’s manual (2024) and the T101-08 owner’s manual (2024) both say: “Your
            treadmill will not start unless the safety key is placed in position.” Their troubleshooting
            pages pair the message “SAFETY KEY OFF” or a display of dashes with two checks: that the key is
            securely in place and, on a magnetic key, that it is still magnetised. Horizon’s
            troubleshooting guide for the T101-05 and T101-07 adds a step owners often skip: remove the
            key, clean its metal tab and the magnets, and refit it so it seats firmly with little play.
            The same guide lists an intermittent emergency-stop connection as a cause of a belt that stops
            for no obvious reason, because vibration can break contact for a moment. A key that is
            nearly seated can therefore produce a belt that starts and then quits.
          </p>
          <h3>2. A LUBE message</h3>
          <p>
            The current manuals say that once the treadmill records 150 miles it shows “LUBE” or “LUBE
            BELT”, and “the treadmill will not operate while the message is showing.” A console that is
            lit, a key that is in, and a belt that will not start is very often just this. Lubricate a
            silicone deck as your manual describes, then clear the message with the key combination for
            your model, which our main
            <a href="/horizon-treadmill-troubleshooting/" class="${a}">Horizon troubleshooting guide</a>
            lists model by model.
          </p>
          <h3>3. The power supply</h3>
          <p>
            The T101-08 manual’s answer to “belt does not move, or moves briefly, but the console works”
            begins with power: a dedicated circuit, “not on a GFCI-equipped outlet,” and no power strip,
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium" data-autolink>surge protector</a> or extension cord. The 7.0AT-05 manual specifies a dedicated 15-amp circuit.
            Horizon’s T101-05/T101-07 troubleshooting guide goes further. Its initial checklist rules out
            AFCI as well as GFCI outlets, says no other device should share the breaker, and if an
            extension cord truly cannot be avoided, says to keep it short, 14 gauge or heavier, and never
            longer than 25 feet. Older Horizon documents asked for more: the 2006 Elite user’s guide for
            the 2.3T, 3.3T and 5.3T calls for a dedicated 20-amp circuit, and the 2005 Elite service
            manual for the 1.1T to 5.1T recommends 20 amps while saying a dedicated 15-amp circuit may be
            sufficient. Follow the manual for your own model.
          </p>
          <p>
            Why does the outlet stop the belt rather than the console? The console runs on a few volts
            and will light on almost any supply; the drive motor needs full current the moment START is
            pressed. A shared or weak circuit, or a GFCI that trips on the motor’s start-up surge, can let
            the display wake up and still leave the motor without enough power to turn.
          </p>
          <h3>4. Does the belt turn by hand?</h3>
          <p>
            With the treadmill switched off and unplugged, try to push the running belt by hand. The
            T101-08 manual says that if it will not move, “the drive belt may have come off or the motor
            bearings may have seized.” A belt that moves freely sends you on to the electrical side. While
            you are there, check nothing is under or on the belt; the 2009 owner’s manual shared by the
            T101, T102, T103, GS950T and CT7.1 asks owners to make sure no objects on the belt will hinder
            it before starting.
          </p>`,
    },
    {
      id: 'symptom-table',
      heading: 'Which “Belt Won’t Move” Do You Have? Symptom Table',
      navLabel: 'Symptom Table',
      html: `          <p>
            Horizon’s documents split this fault by exactly what the belt does. Note which one you have
            before changing anything, because each points somewhere different. Every cause below is
            printed in the Horizon manual named in the text; “DIY” means an owner-level step from an
            owner’s manual, and “service” means a step Horizon puts in a service manual or marks for a
            technician.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Likely cause per the manual</th>
                <th class="${th}">What to check</th>
                <th class="${th}">DIY or service</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Console shows dashes or SAFETY KEY OFF</td><td class="${td}">Key not registering</td><td class="${td}">Reseat and clean the key; check a magnetic key is magnetised</td><td class="${td}">DIY</td></tr>
              <tr><td class="${td}">Console shows LUBE or LUBE BELT</td><td class="${td}">Mileage reminder; belt locked out</td><td class="${td}">Lubricate a silicone deck, then clear the message</td><td class="${td}">DIY</td></tr>
              <tr><td class="${td}">Console lit, no belt movement at all</td><td class="${td}">Power supply, loose or burnt wire, drive belt off</td><td class="${td}">Dedicated circuit; belt turns by hand; drive belt aligned under cover</td><td class="${td}">DIY to the cover; service beyond</td></tr>
              <tr><td class="${td}">Belt will not turn by hand (unplugged)</td><td class="${td}">Drive belt off or seized motor bearings</td><td class="${td}">Drive belt seated on both pulleys</td><td class="${td}">Service if the motor is seized</td></tr>
              <tr><td class="${td}">E-1, belt never starts</td><td class="${td}">No speed-sensor signal: mis-adjusted or faulty sensor, damaged console cable</td><td class="${td}">Console cable at top and bottom of mast; sensor plugged into MCB</td><td class="${td}">DIY cable check; service for sensor</td></tr>
              <tr><td class="${td}">Belt starts, stops within 3 to 10 seconds (often E-1)</td><td class="${td}">Mis-adjusted or faulty speed sensor</td><td class="${td}">Sensor connection; software up to date</td><td class="${td}">Service</td></tr>
              <tr><td class="${td}">Belt stops after 1 to 30 minutes with a user; clock keeps running</td><td class="${td}">High belt/deck friction triggering overcurrent; low tension; drive belt</td><td class="${td}">Lubrication history; belt tension; red LED on the MCB</td><td class="${td}">DIY lube and tension; service for MCB check</td></tr>
              <tr><td class="${td}">Belt stalls or hesitates on each footfall</td><td class="${td}">Running belt too loose</td><td class="${td}">Tension both rear bolts ¼ turn at a time</td><td class="${td}">DIY</td></tr>
              <tr><td class="${td}">Belt stops and console resets</td><td class="${td}">Safety key or reed switch, inadequate power, wiring, dry deck</td><td class="${td}">Key, circuit, cables, silicone under the belt</td><td class="${td}">DIY then service</td></tr>
              <tr><td class="${td}">Treadmill or house breaker trips</td><td class="${td}">Inadequate power, dry deck, worn belt, failed motor, MCB or breaker</td><td class="${td}">Dedicated circuit, no GFCI or extension cord; lubrication</td><td class="${td}">DIY then service</td></tr>
            </tbody>
          </table></div>
          <p>
            Sources for the table: the T101-08 owner’s manual (2024) for the first four rows; Horizon’s
            troubleshooting guide for the T101-05, T101-07, TR5 and TR3 for the E-1, 3-to-10-second,
            1-to-30-minute and footfall rows; and the 2006 Horizon service manual for the T61 to T64,
            CST, DT, WT, PST and 1.2T to 5.2T for the reset and breaker rows. Our brand-neutral guide to a
            <a href="/treadmill-turns-on-but-belt-wont-move/" class="${a}">treadmill that turns on but the belt won’t move</a>
            covers the same symptom on any make.
          </p>`,
    },
    {
      id: 'starts-then-stops',
      heading: 'Belt Starts, Then Stops: Overcurrent, Speed Sensor and Supply',
      navLabel: 'Starts Then Stops',
      html: `          <p>
            A belt that moves and then quits is a different fault from one that never moves, and
            Horizon’s 25-page troubleshooting guide for the T101-05 (also listed for the T101-07, TR5 and
            TR3) is built around it. It says there are “many possible root causes of belt speed control
            issues”, and it separates them by how long the belt runs.
          </p>
          <h3>Stops within seconds</h3>
          <p>
            A belt that starts and stops within 3 to 10 seconds, with or without someone on it, usually
            with an E-1 on the display, points first at a mis-adjusted or faulty belt speed sensor. The
            guide says the position of the magnetic speed sensor “is extremely sensitive” on the models it
            covers: too close to or too far from its magnet and the console sees a wrong or missing signal,
            decides the belt is not moving as commanded, and shuts it down. That is the console doing its
            job, not the motor failing. Adjusting the sensor is a job under the motor cover, and on a
            machine in warranty it is Horizon’s to do.
          </p>
          <h3>Stops after minutes, with you on it</h3>
          <p>
            A belt that runs for 1 to 30 minutes with a user and then stops is listed with three causes:
            high belt/deck friction, low tension allowing belt slippage, and drive belt damage or tension.
            The guide explains the first in detail. The motor control board (MCB) watches the motor’s
            current, and when the motor draws too much it cuts the belt to protect itself. What you see is
            distinctive: “the belt will come to a stop but the console will continue operating the
            workout,” with time and distance still counting and the buttons still responding. The guide
            says it can come and go with the user’s weight, speed, incline, room temperature and workout
            length, which is why it often appears only on long or steep sessions.
          </p>
          <p>
            Horizon’s check for it is a service step: when the stop happens, remove the motor cover
            without switching off, and look at the MCB. A lit red LED means the board is in overcurrent
            self-protection; it resets when power is cycled. The fix the guide gives is, in order:
            lubricate the belt and deck as the owner’s manual describes; if it recurs, the belt and deck
            are probably too worn for lubrication to help and should be replaced; and if it still recurs,
            the motor or MCB may have failed from the strain, motor first. The guide also says heavier
            users (over 200 lb), treadmills more than a year old and machines that have missed routine
            lubrication are more prone to these speed-control problems.
          </p>
          <h3>Stops and resets the console</h3>
          <p>
            When the belt stops <em>and</em> the console goes back to its start screen, the 2006 Horizon
            service manual lists four causes under “Running belt stops, console resets during workout”:
            the safety key or its <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium" data-autolink>reed switch</a> out of position (or a damaged key), inadequate power,
            damaged or improper wiring, and inadequate lubrication on the deck and running belt. The 2005
            Elite service manual’s “Treadmill Will Stop and Reset” page adds an outlet voltage test with
            an AC voltmeter, giving a nominal 120 V that may vary between roughly 105 and 135 V, and the
            instruction to “check the AC service or consult an electrician” if it is outside that. A reset
            is the console losing power for a moment, so the supply and the console cable come before any
            part.
          </p>`,
    },
    {
      id: 'error-codes',
      heading: 'E-1, E-2 and E-b: The Codes Horizon Prints',
      navLabel: 'Error Codes',
      html: `          <p>
            Horizon’s owner’s manuals are organised by symptom and print almost no numbered codes; the
            current T101-08 and 7.0AT-05 manuals we read list only SAFETY KEY OFF, dashes and LUBE. The
            numbered belt-speed codes appear in Horizon’s troubleshooting guide for the T101-05 and
            T101-07 family. These are its definitions, as printed.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code</th>
                <th class="${th}">What the guide says it means</th>
                <th class="${th}">Most common cause it names</th>
                <th class="${th}">Fix it gives</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E-1</td><td class="${td}">The treadmill expects the belt to be moving but detects no movement signal from the speed sensor</td><td class="${td}">Speed sensor mis-adjusted, faulty or unplugged; damaged console cable</td><td class="${td}">Confirm the sensor is connected to the MCB; inspect the MCB for damaged or burned parts</td></tr>
              <tr><td class="${td}">E-2</td><td class="${td}">The belt is moving slower than the console is commanding</td><td class="${td}">Lack of lubrication between belt and deck</td><td class="${td}">Lubricate per the owner’s manual; then check the speed sensor</td></tr>
              <tr><td class="${td}">E-b</td><td class="${td}">The speed signal is higher than expected for the commanded speed</td><td class="${td}">Walking at high incline, or faulty sensor data</td><td class="${td}">Check or adjust the speed sensor</td></tr>
            </tbody>
          </table></div>
          <p>
            Two notes in the guide matter for owners. First, it says E-1 errors may occur more often
            immediately after a console software update, and that if the treadmill worked normally before
            the update, the motor and MCB are probably fine and should not be suspected first. Second, for
            E-b it says plainly that if the error persists after the sensor is adjusted or replaced, “there
            is not much else that can be done as a repair.” For E-2 it says sensor replacement is
            “sometimes needed, but getting it adjusted properly usually fixes the problem.”
          </p>
          <p>
            Older machines used the same letters with their own wiring. The 2005 Elite service manual (1.1T
            to 5.1T) says its lower-board AC power LED goes out when the console shows an E-1 or E-2 error.
            That is a cross-check a technician uses, not a code list, and it is not proof that the meanings
            are identical across fifteen years of consoles. If your console shows a code not in the table,
            write it down exactly, note when it appears, and look it up in your own model’s manual or send
            it to Horizon. Do not act on a code list compiled for another brand.
          </p>`,
    },
    {
      id: 'relay-clicking',
      heading: 'Relay Clicking or Chatter When You Press START',
      navLabel: 'Relay Clicking',
      html: `          <p>
            Owners of older Horizons, the 3.3T among them, often describe the fault as a click or a rapid
            chatter from under the motor cover when START is pressed, and then nothing. None of the
            Horizon manuals we read, owner’s or service, uses the word “relay” or lists relay chatter as a
            symptom, so we will not tell you which part on your board is clicking or what the sound means.
            What the manuals do give is the order to check things in, and it is the same order as for a
            belt that will not move.
          </p>
          <ul>
            <li><strong>Supply first.</strong> The 2006 service manual’s “No Motor Movement” page,
            describing a console and incline that respond normally but no belt movement, lists inadequate
            power first and tests for a dedicated circuit, correct outlet voltage, and no extension cord or
            surge protector. A motor start that pulls the supply down can make the electronics drop out and
            retry.</li>
            <li><strong>The emergency stop.</strong> The T101-05 guide names an intermittent E-stop
            connection as a cause of stopping, made worse by vibration. A key that makes and breaks contact
            as the motor tries to start can sound like a repeated click.</li>
            <li><strong>Interference.</strong> Horizon’s help centre article on electromagnetic interference,
            as summarised on our main
            <a href="/horizon-treadmill-troubleshooting/" class="${a}">Horizon troubleshooting</a> page
            (checked November 2026), lists a repeating clicking from the motor control board among the
            symptoms, with taking the phone or tablet off the reading rack as the first fix. The T101-05
            guide likewise lists a cell phone or other transmitter as a cause of console glitches. Horizon’s
            help centre refused our request on 25 December 2026, so we could not re-read that article today.</li>
            <li><strong>Then the lower board.</strong> The 2005 Elite service manual’s LED chart says LEDs 1
            and 2 (which it calls “transfer indicators”) light when the <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a> is on and should stay
            lit while the motors run; if they are off, check the wall outlet. LEDs 3 and 4 light when the
            drive motor is running; if they stay off, the motor is getting no voltage and the lower board may
            need replacing. That is a technician’s reading, with the cover off and power on.</li>
          </ul>
          <p>
            A click on its own is not a diagnosis. Note whether it is one click or a chatter, whether the
            console resets with it, and whether it happens on every start or only with you on the belt, and
            give Horizon or a technician that detail with a short phone video. A technician with the right service manual can then read the board directly.
          </p>`,
    },
    {
      id: 'by-model',
      heading: 'Horizon Belt Not Moving by Model: CT7.1, CT5, T101, 7.0 AT, 3.3T and Elite',
      navLabel: 'By Model',
      html: `          <p>
            Horizon has reused model names across generations, so the manual that applies is the one for
            your <em>model version</em> on the serial label (T101-04, T101-08, 7.0AT-03 and so on), not the
            name on the console. This is what each manual we read on 25 December 2026 says about a belt that
            will not run.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model family</th>
                <th class="${th}">Manual we read</th>
                <th class="${th}">What it gives for a belt that will not move</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">CT7.1 (with T101/T102/T103/GS950T; T202/T203)</td><td class="${td}">Owner’s manuals Rev. 1.2 (2009) and Rev. 1.4 (2010)</td><td class="${td}">No troubleshooting section; points to a separate Treadmill Guide for maintenance; check nothing blocks the belt; console reset by holding STOP 3 s</td></tr>
              <tr><td class="${td}">T101-04 and T202-03</td><td class="${td}">Service manual (47 pp)</td><td class="${td}">“No Response for Machine”: keypad beep test, Engineering Mode hardware test, motor resistance, speed sensor, MCB last</td></tr>
              <tr><td class="${td}">T101-05, T101-07, TR5, TR3</td><td class="${td}">Belt-speed troubleshooting guide (25 pp)</td><td class="${td}">Initial checklist; E-1, E-2, E-b; overcurrent red LED; speed sensor; console cable</td></tr>
              <tr><td class="${td}">T101-08 (current)</td><td class="${td}">Owner’s manual (2024)</td><td class="${td}">Power rules; watch the belt; turn it by hand; drive belt alignment and wiring under the motor cover</td></tr>
              <tr><td class="${td}">7.0 AT (7.0AT-03, 7.0AT-05)</td><td class="${td}">Service manual (2022) and owner’s manual (2024)</td><td class="${td}">Owner: key, LUBE, dedicated 15-amp, no GFCI. Service: breaker, outlet, cord, then “No Response for Machine”</td></tr>
              <tr><td class="${td}">2.3T, 3.3T, 5.3T (Elite, 2006)</td><td class="${td}">Elite Series user’s guide (2006)</td><td class="${td}">“Console does not light up and/or belt does not move”: red switch light test, 60-second wait, MCB LEDs out, dedicated 20-amp circuit</td></tr>
              <tr><td class="${td}">1.1T to 5.1T (Elite, 2005)</td><td class="${td}">Service manual (75 pp)</td><td class="${td}">Motor should start within 1 second of START; wiring, auto-calibration, lower-board LEDs, motor voltage, brushes, board</td></tr>
              <tr><td class="${td}">T61–T64, CST, DT, WT, PST, 1.2T–5.2T</td><td class="${td}">Service manual (2006, 68 pp)</td><td class="${td}">“No Motor Movement”: power, wiring, MCB, drive motor, optic sensor</td></tr>
            </tbody>
          </table></div>
          <h3>CT7.1</h3>
          <p>
            The CT7.1 is a console that Horizon sold on the T101-to-T203 platform of 2009 and 2010: the
            Rev. 1.2 owner’s manual (2009) covers the T101, T102, T103, GS950T and CT7.1, and the Rev. 1.4
            manual (2010) covers the T202, T203 and CT7.1. Neither has a troubleshooting section. They refer
            owners to a separate Treadmill Guide for belt tensioning, centring and lubrication, which we
            did not find online. So for a CT7.1 whose belt will not start, the owner-level checks are the
            ones every Horizon document shares: the key, the outlet and circuit, nothing on the belt, the
            belt turning by hand, and a console reset (hold STOP for 3 seconds, per the 2010 manual). The
            CT7.1 manuals give one year of labour cover, so any machine of this age is long out of warranty
            and parts come from Horizon’s parts site or a technician. Do not apply a later service manual’s
            readings to a CT7.1 board without confirming the part matches.
          </p>
          <h3>CT5 consoles and the T101-04 generation</h3>
          <p>
            ManualsLib files its CT5.4 owner’s manuals under the T101-04, and the T101-04 service manual,
            which also covers the T202-03, has a page for exactly this fault: “The power is on and the
            console lights up, but the treadmill does not run when keys are pressed.” Its steps are: check
            the console beeps when keys are pressed (if not, the keypad); enter Engineering Mode and run the
            ENG 1 hardware test, pressing SPEED to see whether the TIME and DISTANCE windows change (if not,
            the console board); then, power off and cover off, disconnect the motor’s red and black wires
            from the MCB and measure the motor. If the resistance is above 10 Ω, the manual says the drive
            motor is defective; if it is below, check and clean the speed sensor connection, replace the
            sensor if needed, and “replace the MCB as the last step.” The keypad beep test is something any
            owner can do; the rest is technician work.
          </p>
          <h3>T101-05 and T101-07</h3>
          <p>
            These have the dedicated troubleshooting guide described above, and the T101-05 also has a
            recall history. In October 2022, T101-05 treadmills with serials beginning TM734 or TM486 were
            recalled because they could change speed or stop unexpectedly, with a free software repair; our
            <a href="/horizon-t101-treadmill/" class="${a}">Horizon T101 review</a> explains how to check
            your label. If you cannot confirm the update was done, stop using the machine and call Horizon.
          </p>
          <h3>7.0 AT</h3>
          <p>
            The 7.0AT-03 service manual (version 1, June 2022) starts its troubleshooting summary at “No
            Power to the Console” with “Check circuit breaker, reset if necessary,” then the outlet and the
            cord, and it carries the same “No Response for Machine (Console &amp; Motor)” symptom as the T101-04,
            including the motor-wire resistance test. Its MCB page names six connectors: power line, incline
            motor, speed sensor, console cable, a software cable and the drive motor. The 7.0AT-05 owner’s
            manual (2024) gives owners the key, LUBE and dedicated 15-amp checks.
          </p>
          <h3>3.3T and the 2006 Elite range</h3>
          <p>
            The 2006 Elite Series user’s guide covers the 2.3T, 3.3T and 5.3T, and it has the clearest owner
            procedure of any older Horizon. Under “Console does not light up and/or belt does not move” it
            asks whether the red light on the on/off switch is lit. If it is, check every connection,
            especially the console cable, for pinching or damage; then switch off, unplug, wait 60 seconds,
            remove the motor cover, wait until all the red LEDs on the motor control board have gone out, and
            check for loose wires on the lower board. If the switch light is off, check the outlet and the
            breaker, and make sure the machine is on a dedicated 20-amp circuit with no GFCI outlet, power
            strip, surge protector or extension cord, that the cord is sound and fully seated at both ends,
            and that the switch is on. The same guide says the treadmill will not start unless the safety key
            is in place.
          </p>
          <h3>Older Elite (x.1T, x.2T), T6x and other models</h3>
          <p>
            The 2005 Elite service manual (1.1T to 5.1T) expects the motor to begin moving within 1 second of
            START and, if it will not start, lists wiring, auto-calibration, the lower-board LEDs, voltage at
            the motor, the brushes and springs, and finally the lower board. The 2006 service manual for the
            T61 to T64, CST 3.5 and 4.5, DT650 and DT850, WT950, PST 6 and 8, and 1.2T to 5.2T lists power,
            wiring, the MCB, the drive motor and the optic sensor. We did not find a service manual covering
            the Paragon or the later Elite T-series, so for those, use the owner-level checks on this page and
            the troubleshooting section of your own owner’s manual.
          </p>`,
    },
    {
      id: 'drive-belt-motor',
      heading: 'Drive Belt, Motor and Motor Control Board',
      navLabel: 'Drive Belt and Motor',
      html: `          <p>
            Once the key, the message, the circuit and the hand test are ruled out, the cause is under the
            motor cover. Horizon’s owner’s manuals take owners this far and no further: the T101-08 manual
            says to switch off, unplug, remove the plastic motor cover at the front (Phillips screws), check
            that the drive belt is aligned, and look at every wire and cable connection, which “may have
            loosened during shipping or assembly,” for anything crimped, damaged, disconnected or burnt.
            On a machine in warranty, call Horizon before you do even that, because Horizon’s warranty terms,
            as set out on our main troubleshooting page, put repair attempts at the owner’s risk.
          </p>
          <h3>The drive belt</h3>
          <p>
            The short drive belt links the motor pulley to the front roller. If it has come off, the motor can
            spin with the running belt still; if it is glazed or loose, the belt moves but slips under load.
            The T101-05 guide asks technicians to check it for “cuts, abrasions, or cracking”, and the 7.0AT-03
            and T101-04 service manuals each have a drive belt replacement page. Our guide to the
            <a href="/treadmill-drive-belt/" class="${a}">treadmill drive belt</a> explains how to tell
            whether the drive belt or the running belt is the one slipping, and what replacement involves.
          </p>
          <h3>The motor</h3>
          <p>
            The service manuals test the motor two ways. The T101-04 and 7.0AT-03 manuals measure its
            resistance at the red and black wires with the power off, and treat anything above 10 Ω as a
            defective motor. The T101-05 guide adds a technician’s battery test and says that if the motor
            does not move with a battery connected and no braking force is felt, it needs service or
            replacement; it also lists worn or damaged brushes and commutator as a root cause, and marks motor
            inspection and cleaning as technician-only. The 2005 Elite service manual sends technicians to
            check the brushes and springs when there is no voltage reading at the motor. None of these is a
            first step for an owner.
          </p>
          <h3>The motor control board (MCB)</h3>
          <p>
            Every Horizon service manual we read puts the board last. The T101-04 manual says to replace the
            MCB “as the last step”; the 2006 manual lists it alongside the motor and the sensor; the T101-05
            guide says a board that fails under strain is usually a symptom of a dry or worn belt and deck,
            which should be fixed first or the new board will go the same way. The 2005 Elite manual adds a
            safety step before touching the lower board: wait for its motor LED to go out, which takes about
            a minute. Capacitors on a motor board can hold a charge after the plug is pulled.
          </p>`,
    },
    {
      id: 'tension-lube',
      heading: 'When a Loose Belt or a Dry Deck Is the Real Cause',
      navLabel: 'Tension and Lubrication',
      html: `          <p>
            Some belts that “won’t move” are actually turning underneath and slipping on the rollers, or
            being stopped by the board because the deck is too dry. The T101-05 guide says a loose belt
            “may appear to ‘stall’ or ‘hesitate’ on each footfall,” and that a very loose belt may not move
            at all with a user on the running surface. Its belt check is simple: stand on the belt, hold the
            handlebar and push the belt along at a walking pace; it should turn freely with no grinding or
            odd noise.
          </p>
          <h3>Tensioning</h3>
          <p>
            The 2006 Elite guide for the 2.3T, 3.3T and 5.3T gives the method Horizon still uses: treadmill
            off, both rear roller bolts turned a quarter turn to the right with the supplied Allen wrench,
            then on again to test, never more than a quarter turn at a time, stopping once the slipping has
            gone. It warns that the belt must not be moving while you tension it and that over-tightening
            causes excess wear. The current T101-08 manual carries the same two warnings. For centring, that
            2006 guide runs the belt at ½ mph and uses the right bolt only (clockwise if the <a href="/how-to-center-treadmill-belt/" class="text-[#0F62FE] font-medium" data-autolink>belt drifts</a>
            right, counter-clockwise if it drifts left), while current manuals centre at 1 mph; follow the
            manual for your model.
          </p>
          <h3>Lubrication</h3>
          <p>
            The current owner’s manuals ask for the deck to be lubricated every three months or 150 miles.
            The T101-05 guide makes lubrication the fix for E-2 and for the overcurrent stop, and the 2006
            service manual tests for it by feeling under the running belt for “a smooth cottony feel.” The
            2005 Elite manual warns the other way too: excess lubricant can trip the treadmill’s breaker.
            Horizon also makes waxed decks that need no lubricant at all, so check your manual before
            applying anything. Our guide to a
            <a href="/treadmill-belt-slipping/" class="${a}">treadmill belt slipping</a> explains how to
            tell a slipping belt from a stopped one and when a belt is past adjusting.
          </p>`,
    },
    {
      id: 'warranty-support',
      heading: 'Warranty, Parts and What to Tell Horizon',
      navLabel: 'Warranty and Support',
      html: `          <p>
            Whether you open the motor cover should depend on the warranty. Horizon’s help centre refused our
            request on 25 December 2026, so the terms below are from our own dated pages, checked against
            Horizon’s help centre in November 2026.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Treadmill</th>
                <th class="${th}">Frame</th>
                <th class="${th}">Motor</th>
                <th class="${th}">Parts</th>
                <th class="${th}">Labor</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">T101, T202</td><td class="${td}">Lifetime</td><td class="${td}">Lifetime</td><td class="${td}">1 year</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">T303, 7.0 AT</td><td class="${td}">Lifetime</td><td class="${td}">Lifetime</td><td class="${td}">3 years</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">7.4 AT, 7.8 AT</td><td class="${td}">Lifetime</td><td class="${td}">Lifetime</td><td class="${td}">5 years</td><td class="${td}">2 years</td></tr>
            </tbody>
          </table></div>
          <p>
            Those terms are for current models; an older machine carries the warranty printed in its own
            manual (the CT7.1 manuals of 2009 and 2010, for example, give one year of labour). Horizon’s
            exclusions, as listed on our main troubleshooting page, include improper maintenance, use in a
            garage or porch without temperature control, a user <a href="/what-happens-if-you-exceed-treadmill-weight-limit/" class="text-[#0F62FE] font-medium" data-autolink>over the weight limit</a>, outlets or cords that
            do not meet its electrical requirements, and damage from repairs or attempted repairs. A
            no-movement fault traced to a GFCI outlet or an unlubricated deck can therefore fall outside
            cover, which is one more reason to fix the supply and the lubrication first. Whether that cover
            is good value against rivals is part of our verdict on
            whether Horizon is a good treadmill brand.
          </p>
          <h3>What to have ready</h3>
          <ul>
            <li><strong>Model version and serial number</strong> from the label (T101-08, 7.0AT-05 and so
            on), not just the name on the console.</li>
            <li><strong>Exactly what the belt does</strong>: never moves, moves and stops within seconds, or
            stops after minutes with someone on it, and whether the clock keeps counting.</li>
            <li><strong>Any code or message</strong> as displayed (E-1, LUBE, dashes), and whether a click or
            chatter comes with it.</li>
            <li><strong>What you have already done</strong>: circuit, key, lubrication, belt tension, cable
            checks, software version.</li>
            <li><strong>Proof of purchase</strong> for any warranty claim, and a short phone video of the
            fault.</li>
          </ul>
          <p>
            Our main Horizon troubleshooting page lists Horizon’s support numbers and hours as published on
            its contact page in November 2026. Out of warranty, Horizon sells parts through
            parts.horizonfitness.com; order by the part number in your own model’s parts list, not by a
            similar-looking part from another version.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my Horizon treadmill turn on but the belt won’t move?',
      a: `Horizon’s manuals list the safety key, a LUBE or LUBE BELT message (the belt will not run while it shows), and the power supply first: a dedicated 15-amp circuit with no GFCI outlet, power strip, surge protector or extension cord. If those are fine, unplug it and try to move the belt by hand; if it will not move, Horizon says the drive belt may be off or the motor bearings seized.`,
    },
    {
      q: 'What does E-1 mean on a Horizon treadmill?',
      a: `In Horizon’s troubleshooting guide for the T101-05 and T101-07, E-1 means the treadmill expected the belt to be moving but detected no movement signal from the speed sensor. The guide names a mis-adjusted or faulty speed sensor and a damaged console cable as causes, and says E-1 can appear more often just after a software update.`,
    },
    {
      q: 'Why does my Horizon treadmill belt start and then stop?',
      a: `If it stops within 3 to 10 seconds, Horizon’s guide points to the speed sensor. If it stops after 1 to 30 minutes with someone on it while the console keeps counting, the motor control board is cutting the motor for overcurrent, usually because the belt and deck are dry or worn. Lubricate first; if it recurs, the belt and deck may need replacing.`,
    },
    {
      q: 'Why won’t the belt start on my Horizon CT7.1?',
      a: `The CT7.1 owner’s manuals (2009 and 2010) have no troubleshooting section, so use the checks every Horizon manual shares: safety key, outlet and dedicated circuit, nothing blocking the belt, the belt turning by hand when unplugged, and a console reset by holding STOP for 3 seconds. Beyond that it needs a technician, and a machine of that age is out of warranty.`,
    },
    {
      q: 'Why does my Horizon treadmill click but the belt doesn’t move?',
      a: `None of the Horizon manuals we read lists relay clicking as a symptom, so the sound itself is not a diagnosis. Check the supply first (dedicated circuit, no extension cord or surge protector), then the safety key seating, and take any phone off the reading rack, since Horizon lists interference as a cause of clicking from the motor control board. A persistent click is a service call.`,
    },
    {
      q: 'Can I fix a Horizon treadmill belt that won’t move myself?',
      a: `The owner’s manuals take you as far as the key, the LUBE message, the circuit, belt tension, lubrication, and checking the drive belt and wiring under the motor cover. Motor resistance tests, speed sensor adjustment and board replacement are in Horizon’s service manuals. On a machine in warranty, call Horizon before removing the cover.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When a Horizon Belt Won’t Move',
  mistakesIntro: `A Horizon belt that will not run is usually something simple. These four mistakes turn it into a repair bill.`,
  mistakes: [
    {
      title: 'Ordering a motor control board first',
      body: `Every Horizon service manual we read puts the MCB last, after the supply, wiring, motor and speed sensor. Horizon’s T101-05 guide adds that a board that cuts out for overcurrent is usually reacting to a dry or worn belt and deck. Replace the board without fixing that and the new one faces the same strain.`,
    },
    {
      title: 'Ignoring the LUBE message',
      body: `The current manuals say the treadmill will not operate while LUBE or LUBE BELT is showing. Owners take the machine apart looking for a fault that is really a mileage reminder. Lubricate a silicone deck, then clear the message with your model’s key combination; a waxed deck needs no lubricant.`,
    },
    {
      title: 'Testing it on a power strip or GFCI outlet',
      body: `Horizon’s manuals rule out GFCI outlets, power strips, surge protectors and extension cords, and its T101-05 guide also rules out AFCI outlets and shared breakers. A console can light on a weak supply while the motor cannot start. Move the treadmill to a dedicated circuit before you suspect any part.`,
    },
    {
      title: 'Using a code meaning from another model or brand',
      body: `Horizon prints E-1, E-2 and E-b for the T101-05 family in one specific guide; its owner’s manuals print almost no codes. Codes do not carry across brands or console generations. Write down the exact message and when it appears, and check it against your own model’s manual or with Horizon.`,
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Parent Guide',
      title: 'Horizon Treadmill Troubleshooting',
      blurb: 'Every Horizon fault, from a dark console to LUBE and Bluetooth, from Horizon’s help centre.',
      url: '/horizon-treadmill-troubleshooting/',
    },
    {
      kicker: 'Diagnosis',
      title: 'Treadmill Turns On but Belt Won’t Move',
      blurb: 'The same symptom on any brand, from the outlet to the motor board.',
      url: '/treadmill-turns-on-but-belt-wont-move/',
    },
    {
      kicker: 'Horizon',
      title: 'How to Start a Horizon Treadmill',
      blurb: 'Switch, key and START, model by model, from Horizon’s manuals.',
      url: '/how-to-start-a-horizon-treadmill/',
    },
    {
      kicker: 'Parts',
      title: 'Treadmill Drive Belt',
      blurb: 'Drive belt slip signs, inspection and replacement.',
      url: '/treadmill-drive-belt/',
    },
    {
      kicker: 'Diagnosis',
      title: 'Treadmill Belt Slipping',
      blurb: 'Tension, tracking and when a belt is past adjusting.',
      url: '/treadmill-belt-slipping/',
    },
    {
      kicker: 'Review',
      title: 'Horizon T101 Review',
      blurb: 'The T101 Connect, its manual and the 2022 T101-05 recall.',
      url: '/horizon-t101-treadmill/',
    },
  ],
  bottomLine: [
    `Key, LUBE, circuit, then the hand test. Most Horizon belts that
          will not move are waiting for the safety key, locked out by a LUBE message, or starved by a
          shared, GFCI or extension-cord supply. If the belt will not turn by hand, the drive belt or the
          motor bearings are the suspect; if it starts and stops, Horizon’s guide points to the speed sensor
          (within seconds) or an overcurrent cut-out from a dry or worn deck (after minutes).`,
    `Know where the owner’s part ends. Horizon’s owner’s manuals take
          you to the drive belt and the wiring under the motor cover; motor tests, sensor adjustment and the
          motor control board belong to its service manuals and a technician. On a machine in warranty, call
          Horizon first with the model version, serial number and a video of the fault. For every other
          Horizon problem, our
          <a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon treadmill troubleshooting</a>
          guide is the place to start.`,
  ],
};
