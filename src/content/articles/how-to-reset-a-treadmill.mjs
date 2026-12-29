const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'how-to-reset-a-treadmill',
  title: 'How to Reset a Treadmill: 4 Kinds of Reset and the Order to Try',
  description:
    'To reset a treadmill, pull the key, switch off and unplug for 5 minutes, then press in the breaker by the cord. Factory reset is the last resort.',
  crumbLabel: 'How to Reset a Treadmill',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 29, 2026',
  published: '2026-12-07',
  modified: '2026-12-29',
  h1: ['How to Reset a Treadmill:', 'Breaker, Power Cycle, Console and Factory Reset'],
  standfirst:
    'Resetting a treadmill means one of four things: pressing a tripped breaker back in, a full power cycle with the plug out, a console reset, or a factory reset of a touchscreen. Most problems clear with the first two. Here is how to do each one properly, how to tell which one you need, and when a reset will not help.',
  ctas: [
    { label: 'The 5-Minute Power Cycle', href: '#power-cycle' },
    { label: 'Where Is the Reset Button?', href: '#reset-button' },
  ],
  tags: [
    'how to reset a treadmill',
    'treadmill reset button',
    'how to factory reset a treadmill',
    'treadmill won’t reset',
    'reset treadmill after power outage',
    'how to reset ifit treadmill',
    'treadmill restart after moving',
  ],
  stickyCta: { text: 'Do the 5-Minute Power Cycle', link: '#power-cycle' },
  lead: `&ldquo;Reset your treadmill&rdquo; is the first thing every support line says, and it is
          also the least specific. A treadmill has at least two circuits that can trip, a console
          that can freeze, and on newer machines a full Android-style computer that can be wiped back
          to factory settings. Those resets fix different faults and carry different risks: pressing a
          breaker back in costs nothing, while a factory reset can mean an hour of re-setup and a
          software download. This guide works across brands, from the iFIT machines made by
          NordicTrack and ProForm to Peloton, WalkingPad and the rest, and it only gives brand-specific
          button sequences where the maker&rsquo;s own manual or help page states them. Where your
          model differs, the right move is the manual for your exact model number, and we say so.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>To reset a treadmill, remove the safety key, switch the treadmill off, unplug it from
            the wall, wait five minutes, plug it back in, check that the breaker or reset switch by the
            power cord is pushed in, switch on and reinsert the key.</strong> That full power cycle, plus
            the breaker check, is the reset that fixes most dead machines, frozen consoles and odd
            behaviour. Only move on to a factory reset if a touchscreen still misbehaves after it.
          </p>
          <ul>
            <li><strong>Completely dead:</strong> look for a tripped breaker or reset switch on the frame near the power cord. ProForm&rsquo;s manuals say to wait five minutes, then press it back in.</li>
            <li><strong>Frozen or glitching console:</strong> full power cycle, plug out for at least five minutes, key out.</li>
            <li><strong>Display stuck on old numbers or a reminder message:</strong> a console reset, which is a button sequence that differs by model; your manual has it.</li>
            <li><strong>Incline wrong or stuck:</strong> that needs calibration, not a reset.</li>
            <li><strong>Touchscreen still broken after a power cycle:</strong> factory reset, only on consoles that support it, and only as a last resort.</li>
          </ul>
          <p>
            If you own an iFIT machine, our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide covers the faults that send most owners looking for a reset in the first place, and our
            brand-specific pages show
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">how to reset a ProForm treadmill</a>
            and
            <a href="/how-to-reset-nordictrack-treadmill/" class="text-[#0F62FE] font-medium">how to reset a NordicTrack treadmill</a>
            step by step. This page covers the resets every treadmill shares, and what changes from brand to brand.
          </p>`,
    },
    {
      id: 'four-resets',
      heading: 'The 4 Kinds of Treadmill Reset',
      html: `          <p>
            When a forum post, a support agent or a manual says &ldquo;reset&rdquo;, it means one of
            these four. They are listed from the cheapest and safest to the most disruptive, which is
            also the order to try them in.
           If yours is an XP 550s or XP 550e, our <a href="/proform-xp-550-treadmill-troubleshooting/">ProForm XP 550 treadmill troubleshooting</a> guide has the full manual steps, part key numbers and the demo-mode fix.
           If the console lights but the belt still won’t run, our guide to a <a href="/horizon-treadmill-belt-not-moving/" class="text-[#0F62FE] font-medium">Horizon treadmill belt not moving</a> walks through Horizon’s own manuals model by model, from the CT7.1 and 3.3T to the T101 and 7.0 AT, including what E-1 means. On older PowerTread models, our guide to <a href="/nordictrack-treadmill-error-codes/" class="text-[#0F62FE] font-medium">NordicTrack treadmill error codes</a> explains what E1, E6 and E20 to E24 mean model by model, word for word from NordicTrack's manuals. Codes differ by model year: a 2023 Sole shows E1 to E7, a 2026 Sole shows E01 to E31, and the ST90 has its own list, all set out in our guide to <a href="/sole-treadmill-error-codes/" class="text-[#0F62FE] font-medium">Sole treadmill error codes</a>.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Reset</th>
                <th class="${th}">What it does</th>
                <th class="${th}">Fixes</th>
                <th class="${th}">What you lose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1. Breaker or reset switch</td><td class="${td}">Restores power after the treadmill&rsquo;s own circuit breaker has tripped</td><td class="${td}">A machine that is completely dead, or that cut out mid-run</td><td class="${td}">Nothing</td></tr>
              <tr><td class="${td}">2. Full power cycle</td><td class="${td}">Restarts every board from cold, with the plug out long enough to matter</td><td class="${td}">Frozen screens, buttons that do nothing, odd speed or display behaviour</td><td class="${td}">The workout in progress</td></tr>
              <tr><td class="${td}">3. Console reset</td><td class="${td}">Clears the display, a workout or a reminder through the console&rsquo;s buttons</td><td class="${td}">Stuck numbers, maintenance messages, a console stuck in a mode</td><td class="${td}">Usually nothing; sometimes user settings</td></tr>
              <tr><td class="${td}">4. Factory reset</td><td class="${td}">Wipes a touchscreen console back to its original software</td><td class="${td}">A touchscreen that will not boot, update or connect after everything else</td><td class="${td}">Wi-Fi, settings, login; it must re-download software</td></tr>
            </tbody>
          </table></div>
          <p>
            There is a fifth thing owners often call a reset: <strong>calibration</strong>. Searches such
            as &ldquo;treadmill incline reset&rdquo; are really asking how to make the incline find its
            zero again, which is a calibration routine and is covered further down. A power cycle will
            not fix an incline that has lost its place, and a factory reset is the wrong tool for it. On a ProForm, our <a href="/proform-incline-not-working/" class="text-[#0F62FE] font-medium">ProForm incline not working</a> guide covers that calibration.
          </p>
          <p>
            The order matters because the later resets cost more. A breaker or a power cycle costs you a
            few minutes. A console reset can clear user profiles on some machines. A factory reset on a
            connected treadmill means setting up Wi-Fi again, logging back in to the app, and waiting for
            software to download, and if it is interrupted you can end up worse off than you started.
          </p>`,
    },
    {
      id: 'reset-button',
      heading: 'Where Is the Reset Button on a Treadmill?',
      html: `          <p>
            <strong>On most home treadmills the &ldquo;reset button&rdquo; is a circuit breaker or a
            combined power-and-reset switch at the front of the base, close to where the power cord goes
            in.</strong> It is not on the console. That is why so many owners search for a reset button and
            cannot find one: they are looking at the screen, and the button is down by the floor.
          </p>
          <p>
            ProForm&rsquo;s manuals are a good example of the combined design. The <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a> on the frame
            has an off position and a reset position, and the troubleshooting page of the ProForm ZT6
            manual says that if the switch &ldquo;protrudes&rdquo;, it has tripped: &ldquo;To reset the
            power switch, wait for five minutes and then press the switch back in.&rdquo; Other brands use a
            separate small breaker button beside the main on/off rocker. Either way, a tripped breaker
            usually sits slightly further out than normal, so compare it with how it looked when the
            machine was working.
          </p>
          <p>
            The second &ldquo;reset button&rdquo; is a <strong>pinhole</strong> on the console of some
            touchscreen machines, used with a paperclip for a factory reset. NordicTrack&rsquo;s iFIT help
            article describes it as a pinhole on a side or the back of the console. This is not a button for
            everyday problems; it is the last step, described below.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand</th>
                <th class="${th}">Where to look first</th>
                <th class="${th}">Brand guide</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">ProForm</td><td class="${td}">Power switch on the frame by the cord doubles as the breaker (reset position)</td><td class="${td}"><a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">ProForm reset</a></td></tr>
              <tr><td class="${td}">NordicTrack</td><td class="${td}">Breaker or reset switch beside the power switch at the front of the base; pinhole on newer iFIT consoles</td><td class="${td}"><a href="/how-to-reset-nordictrack-treadmill/" class="text-[#0F62FE] font-medium">NordicTrack reset</a></td></tr>
              <tr><td class="${td}">Peloton Tread / Tread+</td><td class="${td}">Power switch at the base; touchscreen recovery menu via the volume buttons</td><td class="${td}"><a href="/peloton-tread-troubleshooting/" class="text-[#0F62FE] font-medium">Peloton Tread fixes</a></td></tr>
              <tr><td class="${td}">WalkingPad</td><td class="${td}">No breaker to press on most pads; WalkingPad says power off for about 10 minutes</td><td class="${td}"><a href="/walkingpad-troubleshooting/" class="text-[#0F62FE] font-medium">WalkingPad fixes</a></td></tr>
              <tr><td class="${td}">Sole</td><td class="${td}">Safety key and the breaker at the front; console reset per manual</td><td class="${td}"><a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole fixes</a></td></tr>
              <tr><td class="${td}">Horizon</td><td class="${td}">ON/OFF switch, cord and house breaker first; console reset per manual</td><td class="${td}"><a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon fixes</a></td></tr>
              <tr><td class="${td}">Bowflex</td><td class="${td}">Breaker next to the main power switch at the front</td><td class="${td}"><a href="/bowflex-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Bowflex fixes</a></td></tr>
              <tr><td class="${td}">Sunny Health &amp; Fitness</td><td class="${td}">Overload protector on the frame; Sunny also publishes a control board reset</td><td class="${td}"><a href="/sunny-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sunny fixes</a></td></tr>
            </tbody>
          </table></div>
          <p>
            If you cannot see any switch at all, check the underside of the front of the base near the
            cord inlet and the rear of the motor hood, then the parts diagram in your manual, which labels
            the switch. Some compact and folding machines, and most walking pads, have only a main switch
            or no switch at all, and the reset is simply unplugging.
          </p>`,
    },
    {
      id: 'power-cycle',
      heading: 'How to Do a Full Power Cycle (the Reset That Fixes Most Things)',
      html: `          <p>
            Flicking the switch off and on is not a power cycle. The console and motor controller hold a
            charge for a short time after you switch off, and a quick flick can leave a confused board in
            exactly the state it was in. The manufacturers&rsquo; own instructions build in a wait for that
            reason: ProForm&rsquo;s troubleshooting tables say to unplug the power cord, wait five
            minutes and plug it back in, and WalkingPad&rsquo;s FAQ says to power the pad off for about
            10 minutes and restart when an E code appears.
          </p>
          <ol>
            <li><strong>Stop the belt and step off.</strong> Never reset with someone on the deck.</li>
            <li><strong>Remove the safety key.</strong> It is the simplest way to make sure nothing starts unexpectedly when power comes back.</li>
            <li><strong>Switch off at the treadmill&rsquo;s power switch.</strong> On a touchscreen, shut the screen down from its menu first if the maker&rsquo;s instructions say to; let it finish.</li>
            <li><strong>Unplug the cord from the wall.</strong> Not just the switch: the plug.</li>
            <li><strong>Wait at least five minutes</strong> (10 for a WalkingPad, per its FAQ). Use the time to check the cord for damage and the outlet with a lamp.</li>
            <li><strong>Plug straight into a grounded wall outlet</strong>, not a power strip or <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium" data-autolink>extension cord</a>.</li>
            <li><strong>Check the breaker or reset switch</strong> is pushed fully in, then switch on.</li>
            <li><strong>Let the console boot completely</strong> before you touch anything. A touchscreen can take a minute or more; an incline system may move on power-up on some machines, so stay off the deck until it stops.</li>
            <li><strong>Reinsert the safety key</strong> and try a short, slow test at walking speed.</li>
          </ol>
          <p>
            If the fault comes back at once, the power cycle has told you something useful: it is not a
            passing glitch. Note exactly when it returns (on power-up, on starting the belt, when you step
            on, after ten minutes) because that timing is what a technician will ask for. Our
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console not working</a>
            guide continues from here for dark or frozen displays, and
            <a href="/treadmill-wont-turn-on/" class="text-[#0F62FE] font-medium">treadmill won&rsquo;t turn on</a>
            covers machines that stay dead after the cycle.
          </p>`,
    },
    {
      id: 'breaker',
      heading: 'Resetting a Tripped Breaker: Treadmill, House and GFCI',
      html: `          <p>
            Three different breakers can cut power to a treadmill, and it pays to know which one went.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Breaker</th>
                <th class="${th}">Where it is</th>
                <th class="${th}">Sign it tripped</th>
                <th class="${th}">Reset</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Treadmill breaker</td><td class="${td}">Front of the base, by the cord</td><td class="${td}">Switch or button sticks out; console dark; outlet works with a lamp</td><td class="${td}">Wait (ProForm says five minutes), press it back in</td></tr>
              <tr><td class="${td}">House circuit breaker</td><td class="${td}">Your electrical panel</td><td class="${td}">Other things on that circuit are dead too</td><td class="${td}">Switch fully off, then on; find out what else shares the circuit</td></tr>
              <tr><td class="${td}">GFCI outlet</td><td class="${td}">The outlet itself, or another outlet upstream</td><td class="${td}">TEST/RESET buttons; RESET button popped out</td><td class="${td}">Press RESET; check the maker&rsquo;s view on GFCI use</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>One trip is not a fault.</strong> A power surge, a stall at start-up or a heavy foot plant
            at high incline can trip a breaker once. Reset it and carry on. <strong>Repeated trips are a
            symptom.</strong> The usual causes are a dry deck that makes the motor work harder, a circuit
            shared with a heater or freezer, an extension cord, or a failing motor or controller. Our guide
            to a
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>
            works through those in order.
          </p>
          <p>
            GFCI outlets deserve a separate word. They are standard in basements, garages and bathrooms,
            which is exactly where treadmills end up, and some makers tell owners not to plug a treadmill
            into one because motor equipment can trip them. Others are less strict. Check your manual, and
            see our guide to
            <a href="/treadmill-gfci-outlet/" class="text-[#0F62FE] font-medium">treadmills and GFCI outlets</a>
            before you keep pressing RESET on the wall. A surge protector is a related question: some makers
            want one, others warn against certain types, and our
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector guide</a>
            explains the difference.
          </p>
          <p>
            Never hold a breaker in, tape it, or swap it for a larger one. It is there to stop a motor
            fault turning into a fire.
          </p>`,
    },
    {
      id: 'console-reset',
      heading: 'Console Resets: Clearing the Display, Workouts and Reminders',
      html: `          <p>
            A console reset is anything you do through the buttons to get the display back to its start
            screen without cutting the power. On most simple LCD consoles the basic version is built into
            normal use: pressing Stop once pauses the belt, and pressing it again, or removing the safety
            key, ends the workout and clears the numbers. Many manuals add a longer press of Stop, or a
            button held during power-up, for a deeper reset. For ProForm consoles that are dark, dim or frozen, our guide to a <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm treadmill display not working</a> sets out the steps by model type.
          </p>
          <p>
            The exact sequences are where brands and even models part company, and this is where generic
            advice causes trouble. A combination that clears a lube reminder on one model can open an
            engineering or service menu on another, and those menus can change units, speed limits or the
            model setting. For that reason we do not list key sequences here that we have not read in a
            maker&rsquo;s manual; the brand guides linked above give the ones each manual states. Three
            habits keep console resets safe:
          </p>
          <ul>
            <li><strong>Use your model number.</strong> It is on a sticker on the frame, usually near the
            front of the base or under the motor hood, and it is how you find the right manual. Two machines
            with the same marketing name can have different consoles.</li>
            <li><strong>Leave service menus alone</strong> unless the manual or support walks you through
            them. If you land in one by accident, back out without changing anything, or power cycle.</li>
            <li><strong>Clear reminders honestly.</strong> A lube or maintenance message is a reminder, not a
            fault. Do the maintenance, then clear it. Our
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">treadmill belt lubrication guide</a>
            covers when and how.</li>
          </ul>
          <p>
            One special case: a console stuck in a <strong>demo or store mode</strong>, where the display
            cycles on its own. The ProForm ZT6 manual says to hold down Stop for a few seconds to turn demo
            mode off. Other brands use their own method, so check your manual.
          </p>`,
    },
    {
      id: 'factory-reset',
      heading: 'How to Factory Reset a Treadmill Touchscreen',
      html: `          <p>
            <strong>A factory reset is for touchscreen consoles that still freeze, will not boot, will not
            update or will not connect after a full power cycle and a check of your Wi-Fi.</strong> It does
            nothing for a belt, motor or incline fault, and it is not needed on a simple LCD console.
            Two makers publish clear steps.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">iFIT consoles (NordicTrack, ProForm)</h3>
          <p>
            NordicTrack&rsquo;s iFIT help article on factory resetting the machine says the method only works
            on the latest consoles, with firmware from version 7.1, and that machines with a USB or HDMI port
            are not compatible. It recommends two people, Wi-Fi turned on and a paperclip. In summary:
          </p>
          <ol>
            <li>Turn the machine off with its power switch.</li>
            <li>Find the pinhole on a side or the back of the console.</li>
            <li>Press and hold the paperclip in the pinhole while the second person turns the power back on.</li>
            <li>When the screen lights up, remove the paperclip.</li>
            <li>Look for the iFIT logo and blue text reading &ldquo;system recovery: please wait&hellip;&rdquo;. If it does not appear, repeat the process.</li>
            <li>The boot screen may take up to 30 minutes before onboarding starts; the article says to retry if it takes longer.</li>
            <li>Reconnect to Wi-Fi, choose units and time zone, let the software update, then log in to iFIT.</li>
          </ol>
          <p>
            If yours has a USB or HDMI port, or an older firmware, this method does not apply; contact iFIT
            support. Our
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a>
            guide covers the boot loops, retry screens and update problems that usually lead here.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Peloton Tread+</h3>
          <p>
            During an August 2023 software incident, Peloton&rsquo;s status page posted factory reset steps
            for the Tread+: turn the red power switch at the bottom of the Tread off and wait for the screen
            to go dark; hold the volume up button; turn the power switch back on while still holding it;
            release when the touchscreen lights; use the volume buttons to move to &ldquo;Wipe Data/Factory
            Reset&rdquo; and hold either volume button to select it; choose &ldquo;Yes&rdquo; the same way;
            then select &ldquo;reboot system now&rdquo;. Peloton&rsquo;s update said a factory reset will not
            erase your workout history. Those steps were posted for one incident, so check Peloton support for
            the current procedure on your Tread or Tread+ before you start.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Before any factory reset</h3>
          <ul>
            <li>Know your app login and Wi-Fi password; you will need both.</li>
            <li>Put the treadmill on a strong Wi-Fi signal; the console re-downloads its software.</li>
            <li>Do not switch off during the recovery or the update that follows. Cutting power mid-update is one of the few ways to turn a software glitch into a real fault.</li>
            <li>If a console is mid-update rather than frozen, wait. A slow update is not a reason for a factory reset.</li>
          </ul>`,
    },
    {
      id: 'incline-reset',
      heading: 'Incline Reset: Why It Is Calibration, Not a Reset',
      html: `          <p>
            An incline that will not return to zero, stops short, climbs to maximum or disagrees with the
            display has usually lost track of where it is. The motor counts its way up and down from a known
            starting point, and if that count drifts, after a power cut mid-climb, a move, or a jam, the
            console&rsquo;s idea of 0% no longer matches the deck. A power cycle does not fix that, and on
            some machines the incline moves by itself at power-up because the system is re-finding its
            zero. Stay off the deck while it does.
          </p>
          <p>
            The fix is the incline calibration routine in your manual. On iFIT machines it often sits in
            the console&rsquo;s settings or maintenance menu; on LCD consoles it may be a button sequence.
            Either way the deck runs to the top and back with nobody on it. Our
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration guide</a>
            explains speed and incline calibration across brands, and
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working</a>
            covers the mechanical causes, such as the motor connector and an object under the deck.
          </p>
          <p>
            <strong>Does a factory reset recalibrate the incline?</strong> Not as far as the makers&rsquo;
            instructions say. The iFIT factory reset article covers software, Wi-Fi, units and login, and does
            not mention calibration. If the incline was wrong before a factory reset, expect to run the
            calibration afterwards too.
          </p>`,
    },
    {
      id: 'after-moving',
      heading: 'Resetting After a Move, a Power Cut or a Repair',
      html: `          <p>
            Three situations send people looking for a reset when the treadmill is really just confused.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Situation</th>
                <th class="${th}">What usually goes wrong</th>
                <th class="${th}">What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">After moving it</td><td class="${td}">Cold electronics, a loose connector, a pinched cord, the key left behind</td><td class="${td}">Let it reach room temperature; check the cord and key; power cycle; calibrate the incline</td></tr>
              <tr><td class="${td}">After a power cut</td><td class="${td}">Tripped treadmill breaker or GFCI; incline lost its place mid-climb</td><td class="${td}">Check every breaker in turn; power cycle; calibrate if the incline is off</td></tr>
              <tr><td class="${td}">After a belt or part replacement</td><td class="${td}">Belt tension or tracking off; a connector not fully seated; speed reading changed</td><td class="${td}">Set tension and tracking per the manual; reseat connectors; run speed calibration if your model has one</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Moving.</strong> ProForm&rsquo;s newer manuals warn that a treadmill exposed to cold
            should be allowed to warm to room temperature before you turn on the power, or the console and
            other electronics can be damaged. That is good practice for any brand after a winter move.
            Then check the obvious: the safety key came with the treadmill, the cord was not crushed in the
            fold, and the connector to the console upright was not pulled loose. Our guide to
            <a href="/how-to-move-a-treadmill/" class="text-[#0F62FE] font-medium">moving a treadmill</a>
            covers how to avoid all three.
          </p>
          <p>
            <strong>Power cuts.</strong> When the power returns, the treadmill&rsquo;s own breaker may still be
            tripped even though the house is back on. Check it, then power cycle as above. If the outage
            happened during a workout with the deck raised, expect the incline to need recalibrating.
          </p>
          <p>
            <strong>After a repair.</strong> A new belt or roller changes how the belt grips, and a new
            console or controller may need the model set or a calibration run, which support or the part&rsquo;s
            instructions should tell you. A reset alone will not set belt tension or tracking; see our guide to a
            <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium">slipping treadmill belt</a>
            if the new belt slides under your feet.
          </p>`,
    },
    {
      id: 'wont-reset',
      heading: 'Treadmill Jammed and Won&rsquo;t Reset? When a Reset Cannot Help',
      html: `          <p>
            A reset clears electrical and software states. It cannot free a jammed belt, replace a burnt
            drive belt or fix a failed motor. If the treadmill powers up after a reset but the belt will not
            run, or it hums and stops, the problem is mechanical or in the drive system, and repeated resets
            just keep loading the motor against the jam.
          </p>
          <ol>
            <li><strong>Unplug it.</strong> Do not reach under the belt or the motor hood with power connected.</li>
            <li><strong>Look for an obstruction</strong> under the deck, around the rear roller and between the belt and the side rails: a towel, a toy, a cord, a fold latch.</li>
            <li><strong>Try to move the belt by hand</strong> with the power off. A belt that will not move at all, or only with great force, points at a seized roller bearing, a very dry deck or a jam.</li>
            <li><strong>Check the safety key and any fold lock.</strong> Many treadmills will not start the belt with the deck not fully lowered or the key not seated.</li>
            <li><strong>Note what you hear.</strong> A hum with no movement, a click from the controller, or silence each point to different parts.</li>
          </ol>
          <p>
            Our guide to a
            <a href="/treadmill-turns-on-but-belt-wont-move/" class="text-[#0F62FE] font-medium">treadmill that turns on but the belt won&rsquo;t move</a>
            takes it from there, and the
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">safety key not working</a>
            guide covers the switch behind the key, which is a common cause of &ldquo;resets but will not
            start&rdquo;.
          </p>`,
    },
    {
      id: 'when-to-stop',
      heading: 'When to Stop Resetting and Call Support',
      html: `          <p>
            Resets are for glitches. Stop resetting and contact the maker, or a technician, if you see any of
            these:
          </p>
          <ul>
            <li>A burning or hot electrical smell, smoke, or visible scorching on the cord or plug.</li>
            <li>A breaker that trips again as soon as the belt starts, every time.</li>
            <li>A belt that speeds up on its own and does not stop when you pull the safety key.</li>
            <li>A console that fails a factory reset, or a recovery screen that never finishes.</li>
            <li>The same error code or message after a full power cycle.</li>
          </ul>
          <p>
            Before you call, have three things ready: the model number and serial number from the sticker on
            the frame, the exact wording of any code or message, and when it happens. Write down which resets
            you have already tried and in what order. That saves a support call from starting again at
            &ldquo;have you tried turning it off and on&rdquo;, and it is what a warranty claim needs. If the
            machine is out of warranty, our
            <a href="/treadmill-repair-guide/" class="text-[#0F62FE] font-medium">treadmill repair guide</a>
            helps weigh the cost of a part and a visit against the treadmill&rsquo;s value, and the full
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill troubleshooting by symptom</a>
            page covers faults that are not about resetting at all.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do I reset my treadmill?',
      a: `Remove the safety key, switch off, unplug from the wall and wait at least five minutes. Plug back in, make sure the breaker or reset switch by the power cord is pushed in, switch on, let the console boot fully and reinsert the key. That clears most dead machines and frozen consoles.`,
    },
    {
      q: 'Where is the reset button on a treadmill?',
      a: `On most home treadmills it is a circuit breaker or a combined power-and-reset switch at the front of the base, near the power cord, not on the console. On ProForm the frame power switch itself has a reset position. Some newer touchscreens also have a pinhole on the console, but that is for a factory reset.`,
    },
    {
      q: 'How do I factory reset my treadmill?',
      a: `Only touchscreen consoles have a true factory reset, and the method depends on the maker. On compatible iFIT consoles you hold a paperclip in the console pinhole while a second person switches the power back on; Peloton has posted a volume-button recovery menu for the Tread+. Try a full power cycle first, and check your maker's current instructions.`,
    },
    {
      q: 'How do I reset an iFIT treadmill?',
      a: `Start with a power cycle: key out, switch off, unplug for five minutes, then restart and let iFIT boot fully. If the screen still will not work, iFIT's factory reset uses the pinhole on the console and only works on newer consoles with firmware 7.1 or later and no USB or HDMI port. Contact iFIT support if your console is not compatible.`,
    },
    {
      q: 'Why won’t my treadmill reset?',
      a: `If nothing happens at all, check the outlet with a lamp, every breaker (treadmill, house and GFCI) and the safety key. If it powers up but the belt will not run, the fault is mechanical or in the drive system, which a reset cannot fix; unplug it and check for a jam. A breaker that trips again at once needs a technician.`,
    },
    {
      q: 'Does resetting a treadmill fix the incline?',
      a: `Usually not. An incline that is stuck, wrong or not returning to zero needs the calibration routine in your manual, which runs the deck to the top and back with nobody on it. A factory reset does not replace that step.`,
    },
    {
      q: 'Do I need to reset my treadmill after moving it?',
      a: `Let it warm to room temperature first if it has been in the cold, then power cycle it, check the cord and key, and calibrate the incline if it is off. Most "broken after moving" treadmills are cold, missing a key, or have a connector that came loose in the move.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Resetting a Treadmill',
  mistakesIntro: 'Resets are simple, but these four turn a five-minute fix into a long one.',
  mistakes: [
    {
      title: 'Flicking the switch instead of unplugging',
      body: 'Off and straight back on often leaves the electronics in the same confused state. Unplug from the wall and wait at least five minutes, which is the wait ProForm’s manuals give, before you decide a power cycle has failed.',
    },
    {
      title: 'Jumping straight to a factory reset',
      body: 'A factory reset costs your settings, Wi-Fi and login and needs a full software download. It fixes software only. Try the breaker and a proper power cycle first, and never factory reset a console that is simply mid-update.',
    },
    {
      title: 'Using another model’s button sequence',
      body: 'Key combinations differ between brands and consoles, and the wrong one can open a service menu that changes units, limits or the model setting. Find the sequence in the manual for your exact model number.',
    },
    {
      title: 'Resetting a breaker that keeps tripping',
      body: 'One trip after a surge is normal. A breaker that trips every session is telling you the motor is overloaded or the circuit is wrong. Fix the cause, such as a dry deck, a shared circuit or an extension cord, rather than pressing it in again.',
    },
  ],
  relatedHeading: 'Related Reset and Troubleshooting Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Safety key, console reset, frozen iFIT screens, belt and incline faults.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'The frame reset switch, the 5-minute rule and iFIT recovery.',
      url: '/how-to-reset-proform-treadmill/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a NordicTrack Treadmill',
      blurb: 'Turning it on in order, the reset breaker, and a safe console reset.',
      url: '/how-to-reset-nordictrack-treadmill/',
    },
    {
      kicker: 'Power',
      title: 'Treadmill Trips the Breaker',
      blurb: 'Why a breaker keeps tripping, and the fixes in order.',
      url: '/treadmill-trips-breaker/',
    },
    {
      kicker: 'Console',
      title: 'Treadmill Console Not Working',
      blurb: 'Dark, frozen or glitching displays, checked in order.',
      url: '/treadmill-console-not-working/',
    },
    {
      kicker: 'Incline',
      title: 'Treadmill Calibration',
      blurb: 'Speed and incline calibration across the main brands.',
      url: '/treadmill-calibration/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Reset a treadmill in order: breaker, full power cycle, console reset,
            and only then a factory reset.</strong> Key out, switch off, unplug for at least five minutes,
            check the reset switch by the cord and restart. That fixes most dead machines and frozen screens
            without touching your settings.`,
    `If the incline is wrong, calibrate rather than reset; if the belt will not move, unplug and look
            for a jam; and if a breaker trips every time or something smells hot, stop and call support with
            your model number. Our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm troubleshooting guide</a>
            and
            <a href="/how-to-reset-nordictrack-treadmill/" class="text-[#5AA9FF] font-bold no-underline">NordicTrack reset guide</a>
            go deeper on the iFIT machines.`,
  ],
};
