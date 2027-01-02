const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'ifit-treadmill-troubleshooting',
  title: 'iFIT Treadmill Troubleshooting: 9 Fixes From iFIT and the Manuals',
  description:
    'Most iFIT treadmill faults clear with 1 of 3 fixes: a 5-minute power reset, a firmware update in Maintenance, or the pinhole factory reset. Steps for each.',
  crumbLabel: 'iFIT Treadmill Troubleshooting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'January 2027',
  updatedLong: 'January 2, 2027',
  published: '2026-12-07',
  modified: '2027-01-02',
  method:
    'Based on iFIT and NordicTrack help articles and iFIT (ICON) user’s manuals for NordicTrack, ProForm and Freemotion treadmills. Not tested hands-on.',
  h1: ['iFIT Treadmill Troubleshooting:', 'Wi-Fi, Updates, Frozen Screens and Auto-Adjust'],
  standfirst:
    'Most iFIT console problems on NordicTrack, ProForm and Freemotion treadmills are software and network faults, and the manuals fix them in a set order: check the Wi-Fi settings, update the firmware from the Maintenance menu, recalibrate the incline, and, if the console still freezes or will not boot, use the pinhole factory reset. Here is each step as iFIT and its manuals describe it.',
  ctas: [
    { label: 'Find Your Symptom', href: '#short-answer' },
    { label: 'Not Following the Trainer', href: '#auto-adjust' },
  ],
  tags: [
    'ifit treadmill troubleshooting',
    'ifit troubleshooting',
    'how to reset ifit treadmill',
    'ifit treadmill keeps trying to update',
    'ifit treadmill wont connect to wifi',
    'ifit treadmill not changing speed or incline',
  ],
  stickyCta: { text: 'Find Your Symptom', link: '#short-answer' },
  lead: `iFIT is the software on the touchscreens of NordicTrack, ProForm and Freemotion treadmills, all
          made by iFIT Health &amp; Fitness (formerly ICON). Because the three brands share one platform,
          they share one set of console problems: a treadmill that will not join the Wi-Fi, an update
          that never finishes, a screen that freezes on the logo, workouts that will not load, and a
          trainer-led class that stops changing the speed and incline. This guide covers only those
          console and software faults, and every step comes from iFIT&rsquo;s own help articles or from
          iFIT user&rsquo;s manuals for named models. Where a step differs between console generations,
          we say which manual it comes from rather than guessing at a menu.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>For most iFIT treadmill problems, work through four steps in order: check the Wi-Fi
            settings on the console, run a firmware update from Settings &gt; Maintenance, calibrate the
            incline from the same menu, and only then use the pinhole factory reset if the console still
            freezes or will not boot.</strong> If the console is dead rather than misbehaving, start with
            the <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>: the current manuals say a tripped switch needs five minutes before you press it
            back in.
          </p>
          <ul>
            <li><strong>No Wi-Fi:</strong> the manuals require your own 802.11b/g/n router with the network
            name (SSID) broadcast; hidden networks are not supported, and passwords are case-sensitive.</li>
            <li><strong>Stuck updating:</strong> never switch off or unplug during a firmware update; the
            console restarts itself when it is done.</li>
            <li><strong>Frozen or will not boot:</strong> the manuals&rsquo; fix is a two-person pinhole
            reset to factory settings, then a firmware check.</li>
            <li><strong>Not following the trainer:</strong> a manual override, SmartAdjust or a max-speed
            setting is usually holding it; touch Follow Workout or Follow Trainer.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">What the manuals point to</th>
                <th class="${th}">First fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Will not connect to Wi-Fi</td><td class="${td}">Console or router settings</td><td class="${td}">Settings &gt; Wi-Fi; visible 802.11b/g/n network, correct password</td></tr>
              <tr><td class="${td}">Keeps trying to update, or stuck mid-update</td><td class="${td}">Firmware</td><td class="${td}">Leave it powered; then Maintenance &gt; Update on a good connection</td></tr>
              <tr><td class="${td}">Black, frozen or will not finish booting</td><td class="${td}">Console software</td><td class="${td}">Power reset; then pinhole factory reset</td></tr>
              <tr><td class="${td}">Workouts will not load</td><td class="${td}">Login, Wi-Fi or old firmware</td><td class="${td}">Log in, confirm Wi-Fi, update firmware</td></tr>
              <tr><td class="${td}">Speed or incline not following the trainer</td><td class="${td}">Override, SmartAdjust, max speed</td><td class="${td}">Touch Follow Workout or Follow Trainer; check In Workout settings</td></tr>
              <tr><td class="${td}">Incline changes wrongly</td><td class="${td}">Calibration</td><td class="${td}">Maintenance &gt; Calibrate Incline</td></tr>
              <tr><td class="${td}">Distance or speed not recording</td><td class="${td}">Speed sensor (reed switch)</td><td class="${td}">Model-specific check in your manual</td></tr>
            </tbody>
          </table></div>
          <p>
            This page goes deeper on the console than our
            <a href="/proform-treadmill-troubleshooting/" class="${a}">ProForm treadmill troubleshooting</a>
            guide, which also covers belts, motors, noise and power. NordicTrack owners will find the same
            mechanical checks in our
            <a href="/nordictrack-treadmill-troubleshooting/" class="${a}">NordicTrack treadmill troubleshooting</a>
            guide.
          </p>`,
    },
    {
      id: 'which-console',
      heading: 'First, Work Out Which iFIT Console You Have',
      html: `          <p>
            iFIT has run on three broad kinds of treadmill console since the early 2010s, and the route to
            the settings, the update and the reset is different on each. The manuals below are the ones this
            guide draws on; find the one that looks most like your screen, then use the manual for your own
            model number (on the serial number decal on the frame and on the front of the manual) wherever it
            differs.
           If your XP 542 is stuck on incline or rushes to maximum when you switch it on, our <a href="/proform-xp-542-treadmill-troubleshooting/">ProForm XP 542 troubleshooting</a> guide walks through the manual's key-pull recalibration step by step.
           If yours is the folding PFTL96008 model, our <a href="/proform-680-lt-treadmill-troubleshooting/">ProForm 680 LT troubleshooting</a> guide has the manual's exact belt, breaker and incline steps.
           If your belt gets faster without you touching anything, our guide to a <a href="/proform-treadmill-speeds-up-on-its-own/">ProForm treadmill that speeds up on its own</a> sorts the cause by console type.
           On the 24-inch Commercial 2450 specifically, our guide to <a href="/can-you-use-nordictrack-2450-without-ifit/" class="text-[#0F62FE] font-medium">using the NordicTrack 2450 without iFIT</a> walks through what the touchscreen shows in manual mode and which features need Wi-Fi or iFIT Pro. Owners of the flagship can check <a href="/can-you-use-nordictrack-2950-without-ifit/" class="text-[#0F62FE] font-medium">what you can use on a NordicTrack 2950 without iFIT</a>, where older consoles still carry 32+ onboard workouts. On a NordicTrack, our guide to a <a href="/nordictrack-incline-not-working/" class="text-[#0F62FE] font-medium">NordicTrack incline not working</a> gives the calibration steps for each console, from the T Series to the Commercial 2950 and X22i, taken from NordicTrack's own manuals. NordicTrack rowers work the same way: our guide to <a href="/can-you-use-nordictrack-rower-without-ifit/" class="text-[#0F62FE] font-medium">whether a NordicTrack rowing machine can be used without a subscription</a> walks through manual mode on the RW200, RW500, RW600, RW700 and RW900. On older PowerTread models, our guide to <a href="/nordictrack-treadmill-error-codes/" class="text-[#0F62FE] font-medium">NordicTrack treadmill error codes</a> explains what E1, E6 and E20 to E24 mean model by model, word for word from NordicTrack's manuals. Seeing a letter or code on the console? Our guide to <a href="/proform-treadmill-error-codes/" class="text-[#0F62FE] font-medium">ProForm treadmill error codes</a> shows that ProForm manuals print no numbered codes, and what d, E, CAL and DON actually mean. If you just want the money side, our guide to <a href="/does-nordictrack-require-a-subscription/" class="text-[#0F62FE] font-medium">whether NordicTrack requires a subscription</a> sets out, model by model, which iFIT plan each treadmill uses, how long the included trial lasts and what Train and Pro cost. On the 16-inch model specifically, our guide to <a href="/can-you-use-nordictrack-commercial-1750-without-ifit/" class="text-[#0F62FE] font-medium">using the NordicTrack Commercial 1750 without iFIT</a> shows what the screen displays in manual mode and which features need Wi-Fi, an account or iFIT Pro. If you are deciding between the two plans, our comparison of <a href="/ifit-train-vs-pro/" class="text-[#0F62FE] font-medium">iFIT Train vs Pro</a> sets out the $144 and $396 yearly prices, which machines need which plan and what became of the Family plan. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console type (example manual)</th>
                <th class="${th}">How to reach settings</th>
                <th class="${th}">Firmware update</th>
                <th class="${th}">Factory reset</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Recent touchscreen (ProForm Carbon Pro 9000, PFTL16925.1; NordicTrack Commercial 2950, NTL19221)</td><td class="${td}">Menu button (three lines) &gt; Settings</td><td class="${td}">Maintenance &gt; Update; also automatic</td><td class="${td}">Pinhole button on the console side, two people</td></tr>
              <tr><td class="${td}">2018-era touchscreen (Freemotion T11.9, FMTL70817.2)</td><td class="${td}">From the main menu, draw a square clockwise on the screen</td><td class="${td}">Maintenance &gt; Firmware Update; automatic update time</td><td class="${td}">Not described in this manual</td></tr>
              <tr><td class="${td}">Early iFit Live touchscreen (ProForm Boston Marathon, PFTL30012.0, 2013)</td><td class="${td}">Gears button, lower-right of the main menu</td><td class="${td}">Maintenance &gt; Firmware Update; set an update time</td><td class="${td}">Not described in this manual</td></tr>
              <tr><td class="${td}">Bluetooth machines run from a tablet</td><td class="${td}">iFIT app settings</td><td class="${td}">App settings &gt; check for firmware updates</td><td class="${td}">Not applicable to the tablet</td></tr>
            </tbody>
          </table></div>
          <p>
            The current ProForm manual also warns that the console updates itself, so &ldquo;some new
            settings or features may not be described in this manual.&rdquo; Treat menu names as a guide:
            if a label has moved, look for the same word (Maintenance, Wi-Fi, In Workout) one level up or
            down. The NordicTrack help article on factory resets adds one more way to tell consoles apart:
            the pinhole reset applies only to firmware version 7.1 or later, and a console with a USB or
            HDMI port is not compatible with it.
          </p>`,
    },
    {
      id: 'wifi',
      heading: 'iFIT Treadmill Won’t Connect to Wi-Fi',
      html: `          <p>
            Every iFIT touchscreen manual we read sets the same network requirements, and they explain most
            connection failures before you touch the router. The current ProForm and NordicTrack manuals say
            you need <strong>your own wireless network and an 802.11b/g/n router with SSID broadcast
            enabled</strong>; hidden networks are not supported. The console supports unsecured networks
            and WEP, WPA and WPA2 encryption, and a broadband connection is recommended because performance
            depends on connection speed.
          </p>
          <h3 class="${h3}">Connect from the console</h3>
          <ol>
            <li>Open the menu (three horizontal lines) and touch <strong>Settings</strong>.</li>
            <li>Touch <strong>Wi-Fi</strong>. If Wi-Fi is off, touch the toggle to turn it on. The list of
            networks can take a few moments to appear.</li>
            <li>Touch your network, enter the password exactly (the manuals stress that passwords are
            case-sensitive) and follow the prompts. A confirmation message appears when it connects.</li>
            <li>Use the back button (arrow) to leave the menu.</li>
          </ol>
          <p>
            On the 2018 <a href="/freemotion-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Freemotion</a> console the same screen is called Network Setup, a green checkmark shows
            Wi-Fi is on, the word CONNECTED appears at the top when it works, and the Forget button removes a
            saved network so you can enter it again.
          </p>
          <h3 class="${h3}">What the troubleshooting page says</h3>
          <p>
            The manuals list three steps under &ldquo;The treadmill will not connect to the wireless
            network&rdquo;: make sure the wireless settings on the console are correct, make sure the
            settings for your wireless network are correct, and if you still have questions, go to iFIT
            support (my.iFIT.com in the current ProForm manual, support.iFit.com in older ones). In
            practice, &ldquo;the settings for your wireless network&rdquo; means the things the
            requirements above rule out:
          </p>
          <ul>
            <li><strong>A hidden network.</strong> If your router does not broadcast its name, the console
            cannot join it. Turn SSID broadcast on.</li>
            <li><strong>A security mode the manuals do not list.</strong> They name WEP, WPA and WPA2 only.
            They do not mention WPA3 or the newer 802.11ac or ax standards, so if your router is set to a
            WPA3-only mode, a WPA2 or mixed mode is the setting that matches the manual.</li>
            <li><strong>A guest or captive-portal network</strong> that wants you to accept terms in a
            browser. The manuals do not cover these, and the simplest test is your home network.</li>
            <li><strong>A weak signal.</strong> Treadmills often sit in basements and garages. The
            NordicTrack factory-reset article lists &ldquo;your Wi-Fi connection is still poor after you
            have reset your router&rdquo; as a reason to factory reset, which tells you iFIT expects the
            router restart to come first.</li>
          </ul>
          <p>
            Two older settings are worth knowing about if the connection works but is slow. The Freemotion
            T11.9 and ProForm Boston Marathon manuals let you disable the built-in web browser and Google
            Street View on map workouts, and the Freemotion manual says doing so restricts the bandwidth the
            console uses on your network.
          </p>`,
    },
    {
      id: 'stuck-updating',
      heading: 'Stuck on Loading, Retry or a Firmware Update',
      html: `          <p>
            Searches such as &ldquo;<a href="/best-ifit-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>iFIT treadmill</a> keeps attempting update&rdquo; and &ldquo;stuck on retry
            screen&rdquo; describe a console that cannot finish downloading or installing its software.
            iFIT&rsquo;s manuals and help articles agree on how updates are meant to work, and that tells
            you what to leave alone.
          </p>
          <h3 class="${h3}">How updates are supposed to run</h3>
          <ul>
            <li><strong>Automatic on Wi-Fi.</strong> NordicTrack&rsquo;s iFIT help article on updating
            firmware (updated 1 September 2021) says a machine connected to Wi-Fi updates automatically.
            The current ProForm manual says the console checks for updates and installs them when found.</li>
            <li><strong>Manual check.</strong> In the current manuals: Settings &gt; Maintenance &gt;
            Update. The update starts automatically and the screen shows its progress.</li>
            <li><strong>Do not interrupt it.</strong> &ldquo;To avoid damaging the treadmill, do not press
            the power switch or unplug the power cord while the firmware is being updated&rdquo; (ProForm
            PFTL16925.1). The Freemotion manual adds: do not remove the key.</li>
            <li><strong>It restarts itself.</strong> When the update finishes, the console turns off and
            back on. If it does not, the manuals say to switch off, wait several seconds and switch back on.
            It may take a few minutes before the console is ready.</li>
            <li><strong>It may change things.</strong> All the manuals note that an update can make the
            console work slightly differently.</li>
          </ul>
          <h3 class="${h3}">If it never finishes</h3>
          <ol>
            <li>Give it time on a good connection. For Bluetooth machines updated through the app,
            NordicTrack says an update may take 15 to 20 minutes depending on the Wi-Fi, and the screens may
            go dark during it.</li>
            <li>Fix the network first, using the Wi-Fi section above. An update cannot finish on a
            connection that keeps dropping.</li>
            <li>Only when the screen has made no progress for a long time, do a full power reset (power
            switch off, unplug, wait, then on) and let the console try again.</li>
            <li>For a Bluetooth machine, NordicTrack&rsquo;s instruction is: if the update fails, close the
            app, open it again and repeat the update until it succeeds, keeping Bluetooth on and the tablet
            near the machine.</li>
            <li>If the console loops on boot or freezes during startup every time, go to the factory reset
            below. The manuals say to check for firmware updates as soon as the reset console turns on.</li>
          </ol>
          <p>
            A console that tries to update straight after a factory reset is behaving as designed: the
            NordicTrack article says that once a reset machine is back on Wi-Fi, it automatically updates to
            the most current software. Owners of older consoles had a choice of <strong>update time</strong>
            in Equipment Settings; the 2013 ProForm manual says to pick a time when you normally use the
            treadmill, because you must still unplug it after use and it cannot update while unplugged.
          </p>`,
    },
    {
      id: 'frozen-screen',
      heading: 'Black, Frozen or Unresponsive Touchscreen',
      html: `          <p>
            Before treating a dark screen as a console failure, rule out the power side. The current ProForm
            and NordicTrack manuals list these checks for &ldquo;The power does not turn on&rdquo; and
            &ldquo;The power turns off during use&rdquo;:
          </p>
          <ol>
            <li><strong>The power switch.</strong> If it protrudes, it has tripped. Wait five minutes, then
            press it back in. On these models the switch has an off position and an on/reset position.</li>
            <li><strong>The cord.</strong> If it is plugged in, unplug it, wait five minutes and plug it back
            in.</li>
            <li><strong>The key.</strong> Remove it from the console and reinsert it.</li>
            <li><strong>The outlet.</strong> The current ProForm manual calls for a surge suppressor that
            meets its specification, plugged into a grounded outlet, and says to buy an arc filter from
            Member Care if an AFCI-protected circuit keeps tripping. The 2013 ProForm manual says that model
            is not compatible with GFCI outlets. Our guide to a
            <a href="/treadmill-trips-breaker/" class="${a}">treadmill that trips the breaker</a> covers
            the circuit side.</li>
          </ol>
          <p>
            Two warnings in the current manual are easy to miss. If the treadmill has been in the cold, let
            it warm to room temperature before turning on the console, or you may damage electrical
            components. And the screen is not pressure-sensitive: pressing harder will not wake a frozen
            screen. Our guide to a <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm treadmill display not working</a> sorts blank screens by console type.
          </p>
          <h3 class="${h3}">A screen that stays lit, or asks for a passcode</h3>
          <p>
            Older consoles have two settings that look like faults. A <strong>display demo mode</strong>,
            meant for shops, keeps the screen running a presentation when you remove the key; the 2013
            ProForm manual lists &ldquo;the console displays remain lit when you remove the key&rdquo; as a
            symptom and the fix is to turn demo mode off in Equipment Settings. A <strong>child-safety
            passcode</strong> locks the console until the code is entered. That manual (ProForm Boston
            Marathon, PFTL30012.0) gives a master passcode of 1985 if you forget yours; it is printed for
            that model, so do not assume it works on another console.
          </p>
          <h3 class="${h3}">When it really is frozen</h3>
          <p>
            The current manuals file a frozen console under &ldquo;The displays of the console do not
            function properly&rdquo;: if the console does not boot up properly, or freezes and does not
            respond, reset it to factory default settings. That is the next section. NordicTrack&rsquo;s help
            article gives the same trigger: a built-in console or iFIT app that has stopped responding. For
            a console whose screen is cracked or fully dead after all of this, our
            <a href="/treadmill-console-not-working/" class="${a}">treadmill console not working</a>
            guide covers the hardware side.
          </p>`,
    },
    {
      id: 'factory-reset',
      heading: 'Factory Reset: The Pinhole Button',
      html: `          <p>
            <strong>The factory reset on a current iFIT touchscreen is a small button inside a pinhole on the
            side of the console, pressed with a bent paper clip while a second person switches the power
            on.</strong> The ProForm Carbon Pro 9000 and <a href="/nordictrack-commercial-2950-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>NordicTrack Commercial 2950</a> manuals describe the
            same steps:
          </p>
          <ol>
            <li>Press the power switch to the off position.</li>
            <li>Find the small reset opening on the side of the console (the left side on the ProForm
            PFTL16925.1).</li>
            <li>With a bent paper clip, press and hold the button inside.</li>
            <li>Keep holding while a second person presses the power switch to the on (reset) position.</li>
            <li>Keep holding until the console turns on, then let go.</li>
            <li>When the reset is complete the console turns off and on again. If it does not, switch the
            treadmill off and on with the power switch.</li>
            <li>Once it is on, check for firmware updates (Settings &gt; Maintenance &gt; Update).</li>
          </ol>
          <p>
            Both manuals warn that this <strong>erases all the custom settings</strong> you have made on the
            console. NordicTrack&rsquo;s help article (updated 13 July 2022) adds what you should see: the
            iFIT logo with &ldquo;system recovery: please wait&rdquo; in blue. If the blue text does not
            appear, repeat the reset; it can take up to 30 minutes before onboarding starts, and if the boot
            screen stays longer than 30 minutes, the reset has to be attempted again. Afterwards you
            reconnect to Wi-Fi, choose units and time zone, let it update, and log in to iFIT.
          </p>
          <p>
            Do not try this on a console it does not apply to. The help article says the pinhole reset needs
            firmware 7.1 or later and does not work on consoles with a USB or HDMI port. For the other
            resets, the reset breaker and a proper power cycle, and the full NordicTrack walkthrough, see our
            guide to <a href="/how-to-reset-nordictrack-treadmill/" class="${a}">how to reset a NordicTrack
            treadmill</a>.
          </p>`,
    },
    {
      id: 'maintenance-mode',
      heading: 'Maintenance Mode: iFIT’s Built-In Troubleshooting Tool',
      html: `          <p>
            People search for an &ldquo;iFIT troubleshooting tool&rdquo;. The nearest thing on the machine is
            the <strong>Maintenance</strong> menu. The Freemotion T11.9 manual describes it as a mode that
            lets you update the console firmware, calibrate the incline, calibrate the screen, view technical
            information and view a button&rsquo;s keycode. On current consoles it sits under Settings, next
            to Equipment Info, Equipment Settings and Wi-Fi.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Option</th>
                <th class="${th}">What it does, per the manuals</th>
                <th class="${th}">Use it when</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Update / Firmware Update</td><td class="${td}">Checks for and installs firmware over Wi-Fi</td><td class="${td}">Workouts or features misbehave; after any reset</td></tr>
              <tr><td class="${td}">Calibrate Incline</td><td class="${td}">Raises the deck to maximum, lowers it to minimum, returns to start</td><td class="${td}">Incline reads wrong or does not change correctly</td></tr>
              <tr><td class="${td}">Machine Info / App Info</td><td class="${td}">Shows the model and software version</td><td class="${td}">Before calling support</td></tr>
              <tr><td class="${td}">Keycodes (2018 Freemotion)</td><td class="${td}">For technicians, to check whether a button works</td><td class="${td}">A physical button seems dead</td></tr>
              <tr><td class="${td}">Calibrate screen (2018 Freemotion)</td><td class="${td}">Listed among the mode&rsquo;s functions</td><td class="${td}">Touches register in the wrong place</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Calibrating safely.</strong> The manuals say to keep pets, feet and other objects away
            from the treadmill while the incline calibrates, and in an emergency to remove the key to stop it.
            The current ProForm manual also notes that the incline may occasionally calibrate itself when you
            turn the treadmill on: wait for the frame to stop moving before you use it. That self-calibration
            is a common reason owners think the deck is &ldquo;moving on its own&rdquo; at start-up. If the
            incline still misbehaves after a calibration, our
            <a href="/treadmill-incline-not-working/" class="${a}">treadmill incline not working</a> guide
            covers the motor and wiring checks. For ProForm machines specifically, see our <a href="/proform-incline-not-working/" class="text-[#0F62FE] font-medium">ProForm incline not working</a> guide.
          </p>
          <p>
            The 2018 and 2013 manuals put these options in a separate maintenance mode reached through the
            settings main menu; the 2018 Freemotion console needs a clockwise square drawn on the screen to
            open that menu at all. If you cannot find Maintenance on your console, that is the first thing to
            look up in your own manual.
          </p>`,
    },
    {
      id: 'auto-adjust',
      heading: 'Speed or Incline Not Following the Trainer',
      html: `          <p>
            An iFIT workout is meant to drive the treadmill. The current ProForm manual says that during a
            workout the speed and incline change automatically according to the workout&rsquo;s settings, and
            iFIT&rsquo;s own blog says iFIT-enabled equipment automatically adjusts speed, incline and decline.
            When that stops happening, the cause is usually one of four settings, not a fault.
          </p>
          <h3 class="${h3}">1. You overrode it</h3>
          <p>
            Pressing a speed or incline button during a workout takes manual control. The manuals say that to
            return to the programmed settings you touch <strong>Follow Workout</strong> (current ProForm and
            2018 Freemotion consoles). iFIT&rsquo;s SmartAdjust article describes the same thing as
            <strong>Follow Trainer</strong>: with SmartAdjust off, if you adjust speed or incline, you are in
            control until you touch Follow Trainer. On a tablet, NordicTrack&rsquo;s Bluetooth help article
            names the buttons <strong>Resume Incline</strong> and <strong>Resume Speed</strong>.
          </p>
          <h3 class="${h3}">2. SmartAdjust is scaling the workout</h3>
          <p>
            iFIT says SmartAdjust scales a workout as you adjust speed or incline, and that as of August 2026
            it also personalizes the starting point from your recent workout history, showing your settings
            beside the trainer&rsquo;s before you start. So the machine may deliberately not match the
            trainer&rsquo;s numbers. Turn it off by tapping the screen and switching SmartAdjust off in the
            bottom right; iFIT says you then return to the trainer-led workout. To set whether it starts on or
            off, go to the side menu &gt; Settings &gt; In Workout &gt; Personalized Training.
          </p>
          <h3 class="${h3}">3. A max speed is capping it</h3>
          <p>
            In the same Personalized Training settings you can set a <strong>Max Treadmill Speed</strong>.
            iFIT says automatic adjustments stay within that limit while SmartAdjust or ActivePulse is on, so
            a trainer who calls for a faster pace will not get it. Raise or clear the limit if that is the
            problem; you can still override by hand. On a ProForm, our guide to a <a href="/proform-treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">ProForm treadmill that won’t speed up</a> sets this limit alongside the hardware causes.
          </p>
          <h3 class="${h3}">4. ActivePulse is following your heart rate</h3>
          <p>
            With ActivePulse on, a Bluetooth heart rate monitor connected and SmartAdjust enabled, iFIT says
            the workout speeds you up or slows you down to keep you in a target heart rate zone, and that
            SmartAdjust is turned on automatically when you use ActivePulse. A strap that drops out or reads
            wrongly will produce changes that look random. Our guide to a
            <a href="/treadmill-heart-rate-not-working/" class="${a}">treadmill heart rate monitor that is not
            working</a> covers the strap checks.
          </p>
          <h3 class="${h3}">Limits that look like faults</h3>
          <ul>
            <li>iFIT says SmartAdjust and ActivePulse are <strong>not available for manual workouts</strong>,
            and not on phones; a tablet or an iFIT-enabled treadmill is needed.</li>
            <li>iFIT says SmartAdjust is available to <strong>Pro and Grandfathered members</strong>. Our
            guide to <a href="/is-ifit-worth-it/" class="${a}">whether iFIT is worth it</a> explains what each
            membership includes.</li>
            <li>If the deck moves, but to the wrong grade, that is calibration: the manuals&rsquo; only fix for
            &ldquo;the incline of the treadmill does not change correctly&rdquo; is to calibrate the incline
            system.</li>
            <li>If the belt surges with no workout running, it is not iFIT. See our
            <a href="/treadmill-speed-sensor/" class="${a}">treadmill speed sensor</a> guide, and stop using
            the treadmill if the belt does not stop when you pull the key.</li>
          </ul>`,
    },
    {
      id: 'workouts-wont-load',
      heading: 'Workouts Won’t Load, or Distance Is Not Recording',
      html: `          <p>
            The current ProForm manual sets two conditions for any iFIT workout: you must be logged in to
            your iFIT account, and the console must be connected to a wireless network. The draw-your-own-map
            feature has the same two requirements. A workout library that will not load is therefore a login
            problem or a network problem far more often than a broken console.
          </p>
          <ol>
            <li><strong>Check you are logged in.</strong> Menu &gt; Log in, on the current console. To switch
            users within the account, the manual sends you to the menu &gt; Settings &gt; Manage Accounts.</li>
            <li><strong>Check the Wi-Fi</strong> using the section above.</li>
            <li><strong>Update the firmware.</strong> The 2013 ProForm manual&rsquo;s whole answer to
            &ldquo;The iFit mode does not function correctly&rdquo; is to make sure the treadmill has the
            most current firmware.</li>
            <li><strong>On older consoles, check your schedule.</strong> The 2018 Freemotion and 2013 ProForm
            manuals say some workouts must be added to your schedule on iFit.com before they will download,
            and that demo workouts may be available without logging in.</li>
          </ol>
          <h3 class="${h3}">Speed or distance not recording</h3>
          <p>
            If workouts run but the console does not count distance, that is usually the speed sensor, not
            iFIT. The NordicTrack Commercial 2950 manual (NTL19221) lists &ldquo;the console does not record
            speed or distance properly&rdquo; and gives a hardware check: with the key out and the power cord
            unplugged, remove the motor hood, find the reed switch and the magnet on the pulley, line them up
            and set a gap of about 1/8 inch (3 mm), then refit the hood and test. That procedure and its part
            numbers belong to that model, so use the parts diagram in your own manual, and leave it to a
            technician if you are not comfortable working under the hood. Our
            <a href="/treadmill-speed-sensor/" class="${a}">speed sensor guide</a> explains how the sensor
            works.
          </p>`,
    },
    {
      id: 'login-membership',
      heading: 'Login, Account and Membership Problems',
      html: `          <p>
            Some &ldquo;iFIT is not working&rdquo; problems are account problems. These are the answers iFIT
            and NordicTrack publish:
          </p>
          <ul>
            <li><strong>You do not need a subscription to use the treadmill.</strong> NordicTrack&rsquo;s
            iFIT help article on managing a subscription (updated 11 November 2024) says you can use the
            machine in manual mode and run a small selection of onboard workouts without one; the full
            library needs a paid subscription. Our guide to
            <a href="/can-you-use-nordictrack-without-ifit/" class="${a}">using a NordicTrack without iFIT</a>
            covers what that leaves you with.</li>
            <li><strong>Setup expects an account.</strong> The current ProForm manual&rsquo;s first-use steps
            are: connect to Wi-Fi, choose units, let the firmware update, then create or log in to an iFIT
            account, with the subscription options shown on screen. A console stuck at that step is waiting on
            the network or the login.</li>
            <li><strong>One account, several machines.</strong> The same help article says you can log in to
            iFIT on as many pieces of equipment as you like.</li>
            <li><strong>Family members.</strong> It says the Pro tier allows up to four extra users (five in
            total), each with separate logins and history, and the Train plan allows no secondary users. A
            family member who cannot log in on a Train plan is hitting that limit.</li>
            <li><strong>Cancelling or changing plan</strong> is done at iFIT.com: sign in, open Settings,
            choose Membership Plan.</li>
            <li><strong>Auto login.</strong> The 2013 ProForm console had an auto relogin setting that logs
            you in at power-on. If an older console asks for your login every time, look for that setting.</li>
          </ul>
          <p>
            Membership tiers and prices change, so we do not quote them here; check iFIT&rsquo;s site, or our
            guide to <a href="/is-ifit-worth-it/" class="${a}">whether iFIT is worth it</a>, before you
            decide whether to keep paying.
          </p>`,
    },
    {
      id: 'bluetooth-tablet',
      heading: 'Bluetooth Machines Run From a Tablet',
      html: `          <p>
            Some iFIT treadmills have no touchscreen and connect to an iPad or Android tablet running the iFIT
            app. NordicTrack&rsquo;s iFIT help article on connecting Bluetooth equipment (updated 13 July 2022)
            is clear about the most common mistake: sync from inside the iFIT app, not from the
            tablet&rsquo;s own Bluetooth settings, or the device and machine will not work properly.
          </p>
          <ul>
            <li>Turn the treadmill on, turn Bluetooth on in the tablet, and stay within range.</li>
            <li>Press the Bluetooth button on the treadmill; it shows a four-digit sync code unique to your
            machine, which the app&rsquo;s walkthrough asks for.</li>
            <li>The app&rsquo;s Bluetooth icon is blue when connected and grey when there is no connection or
            it has dropped.</li>
            <li>Update the machine&rsquo;s firmware from the app settings, keep the tablet by the machine and
            Bluetooth on until it finishes, and if it fails, force-close the app, reopen it and try again.</li>
          </ul>
          <p>
            Headphones and phones are a separate matter. The current ProForm manual connects Bluetooth
            headphones from inside a workout (touch the screen, choose the option to connect headphones) and
            says Bluetooth Smart heart rate monitors connect automatically when in pairing mode. For other
            pairing problems, see our guide to a
            <a href="/treadmill-bluetooth-not-connecting/" class="${a}">treadmill Bluetooth that is not
            connecting</a>.
          </p>`,
    },
    {
      id: 'support',
      heading: 'When to Contact iFIT Support and What to Have Ready',
      html: `          <p>
            Contact support when the console fails at the same point after a factory reset, will not take a
            firmware update on a working network, or shows a fault the manual does not list. The current
            ProForm manual tells owners to go to <strong>my.iFIT.com</strong> or call
            <strong>1-833-680-IFIT (1-833-680-4348)</strong>, and asks you not to contact the store. UK owners
            are sent to iFITsupport.eu in the UK manuals. Have this ready:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Detail</th>
                <th class="${th}">Where to find it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Model number (e.g. NTL&hellip;, PFTL&hellip;, FMTL&hellip;)</td><td class="${td}">Front of the manual; serial number decal on the frame</td></tr>
              <tr><td class="${td}">Serial number</td><td class="${td}">Serial number decal</td></tr>
              <tr><td class="${td}">Firmware and app version</td><td class="${td}">Settings &gt; Equipment Info &gt; Machine Info or App Info</td></tr>
              <tr><td class="${td}">What you have tried</td><td class="${td}">Power reset, firmware update, calibration, factory reset, in that order</td></tr>
              <tr><td class="${td}">Exactly what the screen shows</td><td class="${td}">A photo or short video of the frozen screen or message</td></tr>
            </tbody>
          </table></div>
          <p>
            For faults outside the console (a belt that slips, a motor that hums, a deck that will not lift),
            go back to the parent guides:
            <a href="/proform-treadmill-troubleshooting/" class="${a}">ProForm treadmill troubleshooting</a>,
            <a href="/nordictrack-treadmill-troubleshooting/" class="${a}">NordicTrack treadmill
            troubleshooting</a> and, for club machines,
            <a href="/freemotion-treadmill-troubleshooting/" class="${a}">Freemotion treadmill
            troubleshooting</a>.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do I reset my iFIT treadmill?',
      a: `Start with a power reset: switch off, unplug, wait five minutes, plug in and switch on. If the console still freezes or will not boot, current manuals use a factory reset: with the power off, hold a bent paper clip in the pinhole on the side of the console while a second person switches the power on, until the console turns on. It erases your custom settings, and NordicTrack says it needs firmware 7.1 or later.`,
    },
    {
      q: 'Why does my iFIT treadmill keep trying to update?',
      a: `iFIT consoles on Wi-Fi update automatically, and one that cannot finish will keep retrying. Fix the connection first, then run Settings > Maintenance > Update and do not switch off or unplug until the console restarts itself. A console that updates straight after a factory reset is normal: NordicTrack says it downloads the current software once it is back on Wi-Fi.`,
    },
    {
      q: 'How do I fix an iFIT treadmill stuck on a retry or Wi-Fi error screen?',
      a: `The manuals do not name a retry screen, but they treat any connection failure the same way: check the console's Wi-Fi settings, check your network settings, and contact iFIT support if neither helps. The network must be 802.11b/g/n with its name broadcast, using no security or WEP, WPA or WPA2. If the console then freezes at the same point every time, use the factory reset.`,
    },
    {
      q: 'Why won’t my iFIT treadmill control my speed or incline automatically?',
      a: `Usually because you overrode the workout by pressing a speed or incline button; touch Follow Workout or Follow Trainer to hand control back. A Max Treadmill Speed set in In Workout settings also caps automatic changes, and SmartAdjust and ActivePulse are not available in manual workouts. If the deck moves to the wrong grade, calibrate the incline from the Maintenance menu.`,
    },
    {
      q: 'Is there an iFIT troubleshooting tool?',
      a: `The nearest built-in tool is the Maintenance menu under Settings. Manuals say it updates the firmware, calibrates the incline and shows machine information, and the 2018 Freemotion console adds screen calibration and a keycode test for buttons. For anything it cannot fix, iFIT's manuals send you to my.iFIT.com.`,
    },
    {
      q: 'Why is my iFIT treadmill not recording distance?',
      a: `That points to the speed sensor rather than the iFIT software. The NordicTrack Commercial 2950 manual's fix, done with the power cord unplugged, is to remove the motor hood and set the reed switch about 1/8 inch (3 mm) from the magnet on the pulley. Check your own model's manual for its part locations, or ask support.`,
    },
    {
      q: 'Do I need an iFIT subscription to use my treadmill?',
      a: `No. NordicTrack's iFIT help article says you can use the machine in manual mode and run a small selection of onboard workouts without a subscription; the full workout library, and features such as SmartAdjust, need a paid membership. Setup will still ask you to create or log in to an iFIT account.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Troubleshooting an iFIT Console',
  mistakesIntro: 'Most iFIT console faults are software faults. These four turn them into bigger problems.',
  mistakes: [
    {
      title: 'Switching off during a firmware update',
      body: 'Every iFIT manual warns that pressing the power switch, unplugging or pulling the key mid-update can damage the treadmill. Let the update finish and the console restart itself; only power cycle after a long wait with no progress.',
    },
    {
      title: 'Factory resetting before fixing the Wi-Fi',
      body: 'A reset console needs the network to update and log in again, so a reset on a bad connection just moves the problem. Fix the router settings first, including a visible network name and WPA2 or older security, then reset only if the console still freezes.',
    },
    {
      title: 'Treating an override as a broken auto-adjust',
      body: 'One press of a speed or incline button hands control to you, and a Max Treadmill Speed caps every automatic change. Touch Follow Workout or Follow Trainer and check In Workout settings before suspecting the console.',
    },
    {
      title: 'Using a reset or passcode from another model',
      body: 'The pinhole reset needs firmware 7.1 or later and no USB or HDMI port, and master passcodes and menu gestures are printed for specific consoles. Check your model number and its manual before you try a sequence you read elsewhere.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Safety key, power, belt, incline and iFIT faults on ProForm treadmills.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Fixes',
      title: 'NordicTrack Treadmill Troubleshooting',
      blurb: 'Reset, belt, incline and iFIT fixes for NordicTrack treadmills.',
      url: '/nordictrack-treadmill-troubleshooting/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a NordicTrack Treadmill',
      blurb: 'The reset breaker, the reset pin and a proper power cycle.',
      url: '/how-to-reset-nordictrack-treadmill/',
    },
    {
      kicker: 'Membership',
      title: 'Is iFIT Worth It?',
      blurb: 'What the membership gets you and what still works without it.',
      url: '/is-ifit-worth-it/',
    },
    {
      kicker: 'Fix',
      title: 'Freemotion Treadmill Troubleshooting',
      blurb: 'Ten manual-backed fixes for iFIT club treadmills and incline trainers.',
      url: '/freemotion-treadmill-troubleshooting/',
    },
    {
      kicker: 'Bluetooth',
      title: 'Treadmill Bluetooth Not Connecting',
      blurb: 'Pairing fixes for apps, phones, headphones and heart rate straps.',
      url: '/treadmill-bluetooth-not-connecting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">An iFIT treadmill that misbehaves almost always needs a software fix, in
            a set order:</strong> confirm the Wi-Fi settings, update the firmware from Settings &gt;
            Maintenance and let it finish, calibrate the incline, and only then use the pinhole factory
            reset. If the speed or incline is not following the trainer, check for an override, SmartAdjust
            or a max-speed limit before assuming anything is broken.`,
    `When a console fails at the same point after a reset, call iFIT support with the model number,
            serial number and firmware version. For belt, motor and power faults, our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm treadmill troubleshooting</a>
            and
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">NordicTrack treadmill troubleshooting</a>
            guides take over where this one stops.`,
  ],
};
