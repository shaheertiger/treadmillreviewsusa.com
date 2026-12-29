const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';

export default {
  slug: 'treadmill-fan-not-working',
  title: 'Treadmill Fan Not Working: Console Fan Checks and Fixes',
  description:
    'A dead treadmill fan is usually 1 of 5 things: off or on auto, a sleeping console, a loose cable, a blocked grille or a failed fan. Check them in that order.',
  crumbLabel: 'Treadmill Fan Not Working',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 29, 2026',
  published: '2026-11-30',
  modified: '2026-12-29',
  socialProof: '1.1k',
  h1: ['Treadmill Fan', 'Not Working?'],
  standfirst:
    'When the fan in a treadmill console will not run, the fan itself is often fine. It may simply be switched off, set to a mode that follows the belt speed, controlled from a workout screen you have not opened, or sitting in a console that has gone to sleep. After that come a reset, a loose console cable and a grille clogged with dust. Only when those are ruled out is the fan worth replacing, and on a newer treadmill that is a warranty question first.',
  ctas: [
    { label: 'The Fix Order', href: '#short-answer' },
    { label: 'Replacement and Warranty', href: '#replace' },
  ],
  tags: [
    'treadmill fan not working',
    'treadmill console fan not working',
    'treadmill fan won\'t turn on',
    'treadmill fan not turning on',
    'treadmill fan noisy',
    'sole treadmill fan not working',
    'treadmill fan replacement',
  ],
  stickyCta: { text: 'The Fix Order', link: '#short-answer' },
  lead: `A console fan is one of the simplest parts on a treadmill: a small fan behind a grille, run from the console
          and switched by a button or an on-screen icon. That simplicity is why most &ldquo;broken&rdquo; fans are not
          broken. The fan is controlled by the console, so anything that stops the console from sending power, from a
          setting to a sleeping display to a loose cable in the upright, looks like a dead fan. This guide is general,
          because consoles differ by brand and model. Where we describe what a specific console does, it comes from that
          maker&rsquo;s own owner&rsquo;s manual or support page, all read on 30 November 2026: the Sole F50, F65 and F80
          owner&rsquo;s manuals (2026 editions, from soletreadmills.com), the Horizon 7.4AT-04 owner&rsquo;s manual and
          Horizon&rsquo;s &ldquo;7.4 AT Treadmill &ndash; General Information&rdquo; help-centre page, XTERRA&rsquo;s
          TRX5500 owner&rsquo;s manual, the Schwinn 810 / 510T owner&rsquo;s manual published by Nautilus, and two
          NordicTrack user&rsquo;s manuals from ICON (Commercial 2450, model NTL19124-INT.2, and Commercial 2950, model
          NTL19221-INT.0). We have not tested these treadmills, and your own model&rsquo;s manual is the final word.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Press the fan button (or the fan icon on the workout screen) and step through every speed; if nothing
            happens, unplug the treadmill for five minutes, plug it straight into the wall and try again; then check the
            grille for a blockage. If the console works but the fan still will not spin, the fan or its connection has
            failed, and that is a parts or warranty job.</strong> Most fans come back at the first or second step. Our page on <a href="/how-to-reset-a-treadmill/" class="text-[#0F62FE] font-medium">how to reset a treadmill</a> explains the full power cycle and console resets.
          </p>
          <ul>
            <li><strong>Check the control.</strong> Some fans have one on/off key, some have several speeds and an
            auto mode that follows belt speed, and some are switched from an icon on the workout screen.</li>
            <li><strong>Wake the console.</strong> If the display is dark or in sleep mode, the fan will not run either.
            Insert the safety key and start a workout.</li>
            <li><strong>Reset properly.</strong> Schwinn&rsquo;s 810 manual says to unplug for 5 minutes when the fan
            will not turn on or will not turn off.</li>
            <li><strong>Clear the grille.</strong> Dust, lint or a dropped object can stall a small fan.</li>
            <li><strong>Still dead with a working console:</strong> photograph the console, note the model and serial
            number, and contact the maker before buying anything.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">What you see</th><th class="${th}">Likely cause</th><th class="${th}">First fix</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Fan silent, console working normally</td><td class="${td}">Fan switched off, or set to a low or auto speed</td><td class="${td}">Press the fan key or icon through every setting</td></tr>
              <tr><td class="${td}">Fan silent, no fan control on the home screen</td><td class="${td}">Fan is controlled from the workout screen</td><td class="${td}">Start a workout and look for the fan icon</td></tr>
              <tr><td class="${td}">Fan and display both dead</td><td class="${td}">Console asleep, no power or a loose console cable</td><td class="${td}">Safety key in, power-cycle, then see the console guide</td></tr>
              <tr><td class="${td}">Fan will not turn on, or will not turn off</td><td class="${td}">Console electronics need a reset</td><td class="${td}">Unplug for 5 minutes, then plug in again</td></tr>
              <tr><td class="${td}">Fan hums or twitches but does not spin</td><td class="${td}">Blockage, or a fan seized by dust</td><td class="${td}">Unplug and clear the grille</td></tr>
              <tr><td class="${td}">Fan rattles, ticks or grinds</td><td class="${td}">Debris, a loose fan or worn bearings</td><td class="${td}">Clear debris; if it persists, report it</td></tr>
              <tr><td class="${td}">Weak airflow at full speed</td><td class="${td}">Dust on the blades or grille, or normal for a small fan</td><td class="${td}">Clean it; add a standalone fan</td></tr>
            </tbody>
          </table></div>
          <p>
            If the whole display is dark, the fan is a symptom rather than the fault; start with our
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console not working</a>
            guide instead.
          </p>`,
    },
    {
      id: 'does-it-have-one',
      heading: 'First, Check What Kind of Fan Your Treadmill Has',
      html: `          <p>
            <strong>Before you troubleshoot a fan, make sure the treadmill has a built-in one and find out how it is
            controlled.</strong> That sounds obvious, but listings blur the line between a fan built into the console and a
            clip-on USB fan packed in the box, and consoles switch fans in very different ways. Here is what the manuals and
            support pages we read on 30 November 2026 say.
           Only four Amazon walking pads say they have a cooling fan, and every one cools the motor rather than you; our guide to the <a href="/best-walking-pads-with-cooling-fan/" class="text-[#0F62FE] font-medium">best walking pad with cooling fan</a> names them and explains how to add a fan that does cool you.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Treadmill</th><th class="${th}">Where the fan is named</th><th class="${th}">How the manual says it is controlled</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Sole F80 (2026)</td><td class="${td}">2026 owner&rsquo;s manual</td><td class="${td}">After power-on, press the FAN key to start the fan; press it again to turn it off</td></tr>
              <tr><td class="${td}">Sole F50 (2026)</td><td class="${td}">2026 owner&rsquo;s manual (console diagram labels &ldquo;cooling fans&rdquo;)</td><td class="${td}">Not described in the text of the manual we read</td></tr>
              <tr><td class="${td}">Sole F65 (2026)</td><td class="${td}">Sole product data (&ldquo;crossflow fan&rdquo;)</td><td class="${td}">The 2026 manual text we read does not mention the fan</td></tr>
              <tr><td class="${td}">Horizon 7.4 AT</td><td class="${td}">7.4AT-04 owner&rsquo;s manual; Horizon help-centre spec page lists &ldquo;Fan&rdquo;</td><td class="${td}">FAN KEY: press to turn the fan on and off</td></tr>
              <tr><td class="${td}">XTERRA TRX5500</td><td class="${td}">Owner&rsquo;s manual</td><td class="${td}">Fan button controls fan speed; a fan icon sits on the touchscreen&rsquo;s top panel during a workout</td></tr>
              <tr><td class="${td}">Schwinn 810 / 510T</td><td class="${td}">Owner&rsquo;s manual</td><td class="${td}">FAN button controls a 3-speed fan</td></tr>
              <tr><td class="${td}">NordicTrack Commercial 2450</td><td class="${td}">ICON user&rsquo;s manual NTL19124-INT.2</td><td class="${td}">Several speeds plus an auto mode; fan increase and decrease buttons select a speed or turn it off</td></tr>
              <tr><td class="${td}">NordicTrack Commercial 2950</td><td class="${td}">ICON user&rsquo;s manual NTL19221-INT.0</td><td class="${td}">Several speeds; press the fan buttons repeatedly to select a speed or turn the fan on or off</td></tr>
            </tbody>
          </table></div>
          <p>
            Budget folding treadmills sold on Amazon, such as the THERUN, ANCHEER and <a href="/funmily-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>FUNMILY</a> models in our
            <a href="/best-treadmills-with-fan/" class="text-[#0F62FE] font-medium">best treadmills with a fan</a> guide,
            name a fan in their listings, but we did not find a published manual for those models that describes the fan
            control, so we do not describe their buttons here. If your treadmill came with a separate clip-on fan that runs
            from a USB port, troubleshoot it like any USB gadget: try another cable and a phone charger, and if it runs from
            the charger but not from the console, the port is the problem, not the fan.
          </p>
          <p>
            If you cannot find any mention of a fan in your manual, look at the console diagram near the front of it. On the
            Sole F50 manual, for example, the fan appears only as a &ldquo;cooling fans&rdquo; label on the console drawing.
            The model and serial number sticker (usually on the frame near the power switch or under the motor hood) lets
            the maker confirm exactly which console you have.
          </p>`,
    },
    {
      id: 'controls',
      heading: 'Fan Buttons, Speeds and Auto Mode',
      html: `          <p>
            <strong>The most common &ldquo;fan not working&rdquo; call is a fan that is off, on its lowest speed, or set to
            follow the belt.</strong> Work through the control before you touch a screwdriver.
          </p>
          <h3 class="${h3}">One key, on and off</h3>
          <p>
            The simplest consoles have a single key. The Horizon 7.4AT-04 manual describes a FAN KEY that you press to turn
            the fan on and off, and the 2026 Sole F80 manual says to press the FAN key after the treadmill is powered on to
            start the fan, and press it again to turn it off. With one key, a single press that seems to do nothing may have
            turned off a fan that was already running quietly. Press it once, wait a few seconds with your hand in front of
            the grille, and press again.
          </p>
          <h3 class="${h3}">Several speeds</h3>
          <p>
            Schwinn&rsquo;s 810 / 510T manual says its FAN button controls a 3-speed fan, and the <a href="/nordictrack-commercial-2950-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>NordicTrack Commercial 2950</a>
            manual says to press the fan buttons repeatedly to select a speed or to turn the fan on or off. On these
            consoles one of the presses in the cycle is &ldquo;off&rdquo;, so stepping through every setting is the test.
            The lowest speed on a small console fan can be hard to feel over the air you are already moving while you walk.
          </p>
          <h3 class="${h3}">Auto mode that follows the belt</h3>
          <p>
            The <a href="/nordictrack-commercial-2450-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>NordicTrack Commercial 2450</a> manual describes several fan speeds including an auto mode. In auto, it says, the
            fan speed automatically increases or decreases as the speed of the walking belt increases or decreases. So a fan
            in auto that feels weak during a slow warm-up may simply be matching the belt. Pick a fixed speed with the fan
            increase button to check whether the fan itself can run faster.
          </p>
          <h3 class="${h3}">A fan icon on the workout screen</h3>
          <p>
            Touchscreen consoles often move the fan control into the workout display. XTERRA&rsquo;s TRX5500 manual lists a
            Fan button among the console keys and shows a fan on/off icon on the screen, and says the icons on the top panel
            during a workout are the tools available while you train: volume, fan and WiFi. NordicTrack&rsquo;s Commercial
            2950 manual puts &ldquo;turn on the fan if desired&rdquo; as a step after the workout has started. If you cannot
            see a fan control on the home screen, start a manual workout and look again before you decide the fan is dead.
          </p>
          <p>
            Two more things to rule out at this stage. First, a console that has gone into sleep or energy-saving mode
            switches off everything it powers, fan included; insert the safety key and wake the display. Second, check that
            the grille is actually where you think the air should come out. Sole describes the fan on the <a href="/sole-f65-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F65</a> and F80 as a
            crossflow fan, which blows from a wide slot rather than a round grille, so the airflow can feel different from
            what you expect.
          </p>`,
    },
    {
      id: 'power',
      heading: 'Power, Resets and the Console Cable',
      html: `          <p>
            <strong>A console fan runs from the console, so if the controls respond but the fan does not, a reset comes
            next; if the controls do not respond either, the problem is power to the console.</strong>
          </p>
          <h3 class="${h3}">A proper reset</h3>
          <p>
            The <a href="/schwinn-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Schwinn 810</a> / 510T troubleshooting table lists &ldquo;Fan will not turn on or will not turn off&rdquo; and
            gives one fix: unplug the unit from the electrical outlet for 5 minutes, then reconnect it. ICON&rsquo;s
            Commercial 2450 manual uses the same wait for a treadmill that will not run: if the power cord is plugged in,
            unplug it, wait five minutes and plug it back in. Switching off at the treadmill&rsquo;s own switch for a few
            seconds is not the same thing. Unplug at the wall, wait the full time, and plug back in directly to a wall outlet
            rather than a power strip.
          </p>
          <p>
            While it is unplugged, check the power cord where it enters the treadmill. Sole&rsquo;s 2026 F80 manual says not
            to use an extension cord unless it is 14 AWG or better, and its warranty puts proper connection to a grounded
            power supply on the owner. A treadmill that is short of power can behave oddly in ways that have nothing to do
            with the fan.
          </p>
          <h3 class="${h3}">When the display is dead too</h3>
          <p>
            If the fan and the display are both dead, the fan is not your fault. Schwinn&rsquo;s table for a console that shuts
            off during use lists the wall outlet, the connection at the front of the unit, the data cable&rsquo;s wires
            (replace the cable if any are cut or crimped) and its connector, which it says should be connected securely
            with the small latch lined up and snapped into place. Horizon&rsquo;s 7.4AT-04 assembly steps warn twice not to
            pinch the console cable as it runs up the upright, and Sole&rsquo;s F80 assembly joins several computer cables
            inside the console mast. Our
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">console not working</a> guide covers
            those checks in order.
          </p>
          <h3 class="${h3}">If the fan stopped after assembly or a move</h3>
          <p>
            A fan that never worked from day one, or stopped after the treadmill was folded, moved or reassembled, points
            to a cable that is unplugged, pinched or not fully seated. On many treadmills the fan&rsquo;s own small lead plugs
            into the console board, and the console cable plugs in where the upright meets the console. Reseating a cable
            you connected yourself during assembly is reasonable owner work, with the treadmill unplugged. Opening the
            console beyond that is where you should stop and call the maker, especially if the treadmill is under
            warranty.
          </p>`,
    },
    {
      id: 'blocked',
      heading: 'Dust, Lint and a Blocked Grille',
      html: `          <p>
            <strong>A small console fan has little power to spare, so dust on the blades or an object in the grille can stop it
            or make it feeble.</strong> Treadmills shed a lot of lint from clothes and towels, and the console sits right in
            the path of it.
          </p>
          <p>
            Schwinn&rsquo;s troubleshooting table has a line for exactly this: &ldquo;Fan will not turn on, but Console
            operates&rdquo;. The check is a blockage of the fan, and the solution is to unplug the unit from the outlet for
            5 minutes and remove the material from the fan. It adds that you may need to detach the console to reach it, and
            to replace the console if the blockage cannot be removed, which tells you the fan on that model sits inside the
            console assembly.
          </p>
          <p>
            A safe cleaning routine for a console fan:
          </p>
          <ol>
            <li><strong>Unplug the treadmill</strong> and wait a few minutes. Schwinn&rsquo;s cleaning section says to wait 5
            minutes before cleaning, maintaining or repairing the machine.</li>
            <li><strong>Look into the grille with a torch.</strong> Earbud tips, hair ties, coins and receipt paper are all
            the right size to drop into a console fan from the accessory tray.</li>
            <li><strong>Lift out loose debris</strong> with tweezers or a plastic tool, not a metal screwdriver.</li>
            <li><strong>Brush and vacuum the grille</strong> with a soft brush attachment. Dust on the blades makes them
            heavier and noisier.</li>
            <li><strong>Keep liquids off.</strong> ICON&rsquo;s Commercial 2450 manual says not to spray liquids directly
            onto the treadmill and to keep liquids away from the console; Schwinn&rsquo;s says not to apply too much moisture
            to the console and not to clean with petroleum-based solvents.</li>
            <li><strong>Plug back in and test</strong> every fan speed.</li>
          </ol>
          <p>
            If the dirt is behind the grille and you cannot reach it without taking the console apart, that is the point to
            ask the maker how to proceed. On a treadmill under warranty, the service team may prefer to talk you through it
            or send a technician.
          </p>
          <p>
            While you are cleaning, do not forget the other fan. Most treadmills also have a fan on the drive motor under
            the motor hood, which you never feel but which keeps the motor cool. Dust there is a far bigger problem than a
            weak console fan, and our
            <a href="/treadmill-overheating/" class="text-[#0F62FE] font-medium">treadmill overheating</a> guide explains how
            to check it safely.
          </p>`,
    },
    {
      id: 'noisy',
      heading: 'A Noisy, Rattling or Grinding Fan',
      html: `          <p>
            <strong>A console fan should make a soft, airy whoosh that rises with its speed; a rattle, tick, buzz or grind is
            a sign of debris, a loose fan or a worn bearing.</strong> The easiest test is to switch the fan off while the
            belt is still running. If the noise stops, it is the fan. If it carries on, it is something else, and our
            noise guides are the better place to start.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Noise</th><th class="${th}">Likely cause</th><th class="${th}">What to do</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Ticking that speeds up with the fan</td><td class="${td}">A blade catching debris or a loose wire</td><td class="${td}">Unplug, inspect the grille, remove what you can see</td></tr>
              <tr><td class="${td}">Rattle that changes when you press the console</td><td class="${td}">Loose console cover or fan mount</td><td class="${td}">Check the console screws you fitted at assembly</td></tr>
              <tr><td class="${td}">Steady grinding or a rising whine</td><td class="${td}">Worn fan bearing</td><td class="${td}">Report it; the fan is likely to fail</td></tr>
              <tr><td class="${td}">Hum but no airflow</td><td class="${td}">Fan seized or blocked</td><td class="${td}">Unplug and clear it; if it will not turn, it needs replacing</td></tr>
              <tr><td class="${td}">Noise with the fan switched off</td><td class="${td}">Not the console fan</td><td class="${td}">See the humming and clicking noise guides</td></tr>
            </tbody>
          </table></div>
          <p>
            A fan that is slowly getting louder is worth reporting while it still works. Sole&rsquo;s 2026 F80 warranty asks
            owners to provide pictures or video when the service technician requests them, and a short phone video with sound
            shows a noise far better than a description. Do not oil a console fan or spray lubricant into the grille: the
            manuals we read describe no fan lubrication, and spray can reach the console electronics.
          </p>
          <p>
            For a hum from the motor area rather than the console, see our
            <a href="/treadmill-humming-noise/" class="text-[#0F62FE] font-medium">treadmill humming noise</a> guide.
          </p>`,
    },
    {
      id: 'replace',
      heading: 'When the Fan Is a Separate Part, and How to Get One',
      html: `          <p>
            <strong>On many treadmills the console fan is listed as its own part, but on some it is part of the console, so
            find out which before you order anything.</strong> The parts lists in the manuals we read show both:
          </p>
          <ul>
            <li><strong>NordicTrack Commercial 2450:</strong> the ICON parts list includes a Fan (quantity 2) and separate
            fan screws, plus a filter.</li>
            <li><strong>NordicTrack Commercial 2950:</strong> the parts list includes a Fan (quantity 2).</li>
            <li><strong>XTERRA TRX5500:</strong> the console parts list includes a Fan Assembly.</li>
            <li><strong>Schwinn 810 / 510T:</strong> the fan appears in the parts diagram, but the troubleshooting table says
            to replace the console if a blockage cannot be cleared, so treat it as part of the console assembly unless
            Nautilus support says otherwise.</li>
          </ul>
          <p>
            Order through the maker, quoting the model and serial number. Generic computer fans may look similar but can
            differ in voltage, connector and mounting, and Sole&rsquo;s warranty excludes damage caused by using parts other
            than original Sole parts. Sole&rsquo;s 2026 manuals say service requests, with the serial number, contact details
            and a description of the problem, go through its website or to your selling dealer. Horizon&rsquo;s help centre
            hosts its owner&rsquo;s manuals and support articles.
          </p>
          <p>
            <strong>Prices:</strong> we did not find a maker&rsquo;s parts page that publishes a price for a console fan for
            any of these models on 30 November 2026, so we do not quote one. Ask the maker for a quote, and ask whether the
            part is covered before you pay.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Situation</th><th class="${th}">Best route</th><th class="${th}">Why</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Under warranty, console works, fan dead</td><td class="${td}">Maker&rsquo;s service request</td><td class="${td}">A fan is an electronic part; parts cover usually applies</td></tr>
              <tr><td class="${td}">Under warranty, fan inside the console</td><td class="${td}">Maker&rsquo;s service request</td><td class="${td}">May need a console swap; do not open it yourself</td></tr>
              <tr><td class="${td}">Out of warranty, fan listed as its own part</td><td class="${td}">Order the original part from the maker</td><td class="${td}">Right connector and mount; cheapest fix</td></tr>
              <tr><td class="${td}">Out of warranty, fan part of the console</td><td class="${td}">Ask for a quote, then decide</td><td class="${td}">A console costs far more than a fan; a standalone fan may be the better buy</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'warranty',
      heading: 'Is a Dead Fan Covered by the Warranty?',
      html: `          <p>
            <strong>Usually, if the treadmill is still inside its parts warranty and the fan failed in normal home use; but
            the terms differ a lot by brand and model, and they are tied to registration, maintenance and where the
            treadmill lives.</strong> Here is what the manuals we read on 30 November 2026 print.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Manual</th><th class="${th}">Parts cover</th><th class="${th}">Labor cover</th><th class="${th}">Conditions worth knowing</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Sole F80, 2026 (effective 1 Feb 2026)</td><td class="${td}">3 years</td><td class="${td}">1 year</td><td class="${td}">Registration required; void if not in a climate-controlled, insulated room (garage, outside, carport)</td></tr>
              <tr><td class="${td}">Sole F50, 2026 (effective 1 Feb 2026)</td><td class="${td}">1 year</td><td class="${td}">1 year</td><td class="${td}">Same conditions as above; frame and drive motor are lifetime</td></tr>
              <tr><td class="${td}">Horizon 7.4AT-04 owner&rsquo;s manual</td><td class="${td}">Electronics and parts 5 years</td><td class="${td}">2 years</td><td class="${td}">Original owner only; excludes foreign objects introduced into the unit</td></tr>
            </tbody>
          </table></div>
          <p>
            Warranty terms printed in a manual apply to treadmills sold under that edition; a treadmill bought earlier or
            later may carry different cover, so check the paperwork that came with yours. Two exclusions matter most for a
            fan. Horizon&rsquo;s warranty excludes damage from the introduction of foreign objects, which is how many fans
            die, and Sole&rsquo;s excludes repairs by anyone other than authorised Sole service companies and the use of
            non-original parts. In both cases the safe course while you are covered is to do only owner-level checks (the
            control, a reset, cleaning the outside of the grille) and then contact the maker.
          </p>
          <p>
            When you call, have the model and serial number, the date and place of purchase, a photo of the console, and a
            short video showing that the console works but the fan does not. Sole&rsquo;s 2026 manuals say its service
            department assists with troubleshooting before sending a field technician and may ask for pictures and video by
            email. Our <a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole treadmill
            troubleshooting</a> guide covers that brand&rsquo;s other common faults.
          </p>`,
    },
    {
      id: 'not-enough',
      heading: 'When the Fan Works but Is Not Enough',
      html: `          <p>
            <strong>Plenty of &ldquo;fan not working&rdquo; complaints are about a fan that runs fine but barely cools you.
            That is normal: a console fan is small, fixed in position and aimed at your face from close range.</strong> No
            maker whose manual or spec we read publishes an airflow figure for its console fan, so there is no way to compare
            one with another on paper.
          </p>
          <p>
            If you clean the grille and run it at its top speed and it still does little, the answer is a standalone fan,
            not a repair. A floor or pedestal fan in front of the treadmill, aimed at your chest, moves far more air. Our
            <a href="/best-treadmill-fans/" class="text-[#0F62FE] font-medium">best treadmill fans</a> guide compares the
            types, and <a href="/how-to-stay-cool-on-a-treadmill/" class="text-[#0F62FE] font-medium">how to stay cool on a
            treadmill</a> covers fan placement, room temperature, humidity and timing.
          </p>
          <p>
            Keep any standalone fan and its cable well clear of the belt and the rear of the deck, and never run a fan cable
            under the treadmill. Sole&rsquo;s 2026 F50 and F80 manuals say to route the treadmill&rsquo;s own power cord away from any
            moving part, and the same logic applies to anything else you plug in nearby.
          </p>
          <p>
            And if you are shopping now and want a better built-in fan, our
            <a href="/best-treadmills-with-fan/" class="text-[#0F62FE] font-medium">best treadmills with a fan</a> guide lists
            the models whose listing or maker spec actually names one, and explains the difference between a crossflow fan,
            a mini fan and a clip-on fan in the box.
          </p>`,
    },
    {
      id: 'when-to-stop',
      heading: 'When a Fan Fault Means Stop Using the Treadmill',
      html: `          <p>
            A dead console fan on its own is a comfort problem, not a safety one, and the treadmill is fine to use while you
            wait for a part. Stop using it and unplug it if the fan fault comes with any of these:
          </p>
          <ul>
            <li>A burning or hot-plastic smell from the console</li>
            <li>Smoke, sparking or a crackling sound from the grille</li>
            <li>The console flickering, rebooting or cutting out while the fan runs</li>
            <li>The breaker tripping, or the whole treadmill cutting out</li>
            <li>Liquid spilled into the console or fan grille</li>
          </ul>
          <p>
            In those cases keep the safety key out, leave the treadmill unplugged and contact the maker. If the smell seems to
            come from the motor area rather than the console, read our
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a> guide, and for
            every other symptom our <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill
            troubleshooting</a> guide sets out the order worth checking.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why is my treadmill fan not working?',
      a: `Most often it is switched off, on a low or auto setting, or controlled from a workout screen you have not opened. If stepping through every setting does nothing, unplug the treadmill for five minutes, plug it straight into the wall and try again, then check the grille for a blockage.`,
    },
    {
      q: 'How do I turn on the fan on my treadmill?',
      a: `Look for a FAN key or a fan icon. The Horizon 7.4AT-04 and Sole F80 manuals describe one key that turns the fan on and off; Schwinn's 810 has a 3-speed fan button; NordicTrack's Commercial consoles use fan buttons that step through speeds; and XTERRA's TRX5500 shows a fan icon on the screen during a workout.`,
    },
    {
      q: 'Why does my treadmill fan only work during a workout?',
      a: `On some consoles the fan control is part of the workout screen, and in an auto mode the fan follows the belt speed. NordicTrack's Commercial 2450 manual says its auto mode raises and lowers the fan speed with the belt. Choose a fixed speed to check the fan itself.`,
    },
    {
      q: 'Can I replace a treadmill console fan myself?',
      a: `Sometimes. Some manuals list the fan as its own part, while on others it is part of the console. Out of warranty, order the original part from the maker with your model and serial number. Under warranty, contact the maker first, because repairs by others and non-original parts can void cover.`,
    },
    {
      q: 'Is a treadmill fan covered under warranty?',
      a: `Usually, within the parts warranty. The 2026 Sole F80 manual gives 3 years on parts and the 2026 F50 manual 1 year, while Horizon's 7.4AT-04 manual gives 5 years on electronics and parts. Registration, home use and a climate-controlled room are common conditions.`,
    },
    {
      q: 'Why is my treadmill fan so loud?',
      a: `Dust on the blades, something caught in the grille, a loose console cover or a worn bearing. Switch the fan off while the belt runs to confirm the noise is the fan, unplug and clear the grille, and report a grinding or rising whine to the maker before the fan fails.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a Treadmill Fan',
  mistakesIntro: 'Most fan faults are quick to fix. These are the ones that turn a small problem into a bigger one.',
  mistakes: [
    {
      title: 'Pressing the fan key once and giving up',
      body: 'Fans with several speeds include an off position in the cycle, and auto modes follow the belt. Step through every setting, with the belt running, before you decide it is dead.',
    },
    {
      title: 'Switching off instead of unplugging',
      body: 'A few seconds at the power switch is not a reset. Unplug at the wall and wait the full time; the Schwinn 810 manual says 5 minutes for a fan that will not turn on or off.',
    },
    {
      title: 'Spraying cleaner or lubricant into the grille',
      body: 'Liquids reach the console electronics. Unplug, lift out debris, and brush and vacuum the grille dry. The manuals we read describe no fan lubrication.',
    },
    {
      title: 'Opening the console while under warranty',
      body: 'Repairs by anyone other than authorised service, and non-original parts, can void cover. Do the owner checks, take a video, and let the maker decide.',
    },
  ],
  relatedHeading: 'Related Fault and Cooling Guides',
  related: [
    {
      kicker: 'Console',
      title: 'Treadmill Console Not Working',
      blurb: 'Dead displays, stuck buttons and the console cable.',
      url: '/treadmill-console-not-working/',
    },
    {
      kicker: 'Heat',
      title: 'Treadmill Overheating',
      blurb: 'The motor fan, vents and a hot motor hood.',
      url: '/treadmill-overheating/',
    },
    {
      kicker: 'Buying',
      title: 'Best Treadmills With a Built-In Fan',
      blurb: 'Models whose listing or maker spec names the fan.',
      url: '/best-treadmills-with-fan/',
    },
    {
      kicker: 'Cooling',
      title: 'Best Treadmill Fans',
      blurb: 'Standalone fans that move far more air.',
      url: '/best-treadmill-fans/',
    },
    {
      kicker: 'Cooling',
      title: 'How to Stay Cool on a Treadmill',
      blurb: 'Fan placement, room, clothing and timing.',
      url: '/how-to-stay-cool-on-a-treadmill/',
    },
    {
      kicker: 'All faults',
      title: 'Treadmill Troubleshooting',
      blurb: 'Every common fault, in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A treadmill fan that will not run is usually a setting, not a failure.</strong> Step
            through every fan setting with the belt running, look for a fan icon on the workout screen, unplug for five
            minutes and plug straight into the wall, then clear the grille. If the display is dead too, the fault is power or
            the console cable, not the fan.`,
    `If the console works and the fan still will not spin, it has failed or come unplugged inside the console. Under
            warranty, that is the maker&rsquo;s job; out of warranty, order the original part if it is sold separately. And if
            the fan works but does little, add a proper standalone fan; our
            <a href="/best-treadmill-fans/" class="text-[#5AA9FF] font-bold no-underline">best treadmill fans</a> guide covers
            the options.`,
  ],
};
