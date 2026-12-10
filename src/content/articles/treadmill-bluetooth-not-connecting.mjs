const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';

export default {
  slug: 'treadmill-bluetooth-not-connecting',
  title: 'Treadmill Bluetooth Not Connecting: App, Watch and HR Fixes',
  description:
    'It is usually 1 of 5 things: app permissions, pairing in the wrong menu, another device already connected, old firmware or a console that needs a power-cycle.',
  crumbLabel: 'Treadmill Bluetooth Not Connecting',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 10, 2026',
  published: '2026-11-29',
  modified: '2026-12-10',
  socialProof: '1.1k',
  h1: ['Treadmill Bluetooth', 'Not Connecting?'],
  standfirst:
    'When a treadmill will not connect over Bluetooth, the treadmill is rarely broken. The usual causes are an app that has not been given Bluetooth or location permission, pairing in the phone&rsquo;s Bluetooth menu when the app wants to pair itself, another phone, watch or app already holding the connection, out-of-date firmware, or a console that needs a full power-cycle. Work out which device is failing (an app, a watch, a heart-rate strap or the speakers), then follow the fix order below.',
  ctas: [
    { label: 'The Fix Order', href: '#fix-order' },
    { label: 'Fixes by Brand', href: '#brands' },
  ],
  tags: [
    'treadmill bluetooth not connecting',
    'treadmill bluetooth not working',
    'treadmill won\'t connect to app',
    'treadmill not connecting to zwift',
    'treadmill not connecting to kinomap',
    'treadmill heart rate strap not pairing',
    'treadmill bluetooth speaker not working',
  ],
  stickyCta: { text: 'The Fix Order', link: '#fix-order' },
  lead: `Most treadmills sold today have Bluetooth, but &ldquo;Bluetooth&rdquo; on a treadmill can mean three or
          four different things: a data link to the maker&rsquo;s app or to apps such as Zwift, Kinomap and FitShow; a
          receiver for a heart-rate strap; a link to a watch; and a set of speakers that play music from your phone.
          They are paired in different places and fail for different reasons, which is why a fix that works for one
          does nothing for another. This guide covers every brand in general terms and points to our brand guides for
          each maker&rsquo;s own steps. Where we say what a maker, app or platform says, it comes from that
          organisation&rsquo;s own support page or manual. The pages we read for this guide on 29 November 2026 were
          Zwift&rsquo;s &ldquo;Connecting Your Treadmill&rdquo; (last updated 23 September 2026), &ldquo;Using the Zwift
          Companion App as a Bridge&rdquo; (23 September 2026), &ldquo;Compatible Running Hardware&rdquo; (21 May 2026)
          and &ldquo;ANT+ and BLE Overview for Running&rdquo; (17 March 2026); Android Developers&rsquo; &ldquo;Bluetooth
          permissions&rdquo; (last updated 16 November 2026); Apple&rsquo;s &ldquo;Connect a third-party Bluetooth
          accessory to your iPhone or iPad&rdquo; (published 18 December 2025) and the Apple Watch User Guide page
          &ldquo;Use gym equipment with Apple Watch&rdquo;; Polar&rsquo;s &ldquo;Can I pair H10 with several
          devices?&rdquo;; and Garmin&rsquo;s HRM-Dual manual. The brand steps come from the makers&rsquo; manuals and
          support articles cited in each of our brand guides, checked in November 2026. We have not tested these
          treadmills, and your own model&rsquo;s manual is the final word.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Pair the treadmill from inside the app, not from your phone&rsquo;s Bluetooth menu; give the app
            Bluetooth (and, on many Android phones, location or Nearby devices) permission; close every other app and
            device that might already be connected; then power-cycle the treadmill and try again.</strong> Speakers are
            the exception: they usually pair from the phone&rsquo;s own Bluetooth menu.
          </p>
          <ul>
            <li><strong>App will not find the treadmill:</strong> check permissions, close other fitness apps on every
            phone in the room, wake the console with the safety key in, and pair from the app.</li>
            <li><strong>Heart-rate strap will not show:</strong> wet the sensors, check the battery, and make sure the
            strap is not already connected to a phone or watch. Many straps hold one Bluetooth connection at a time.</li>
            <li><strong>Apple Watch will not tap to connect:</strong> most home treadmills do not support GymKit. Use an
            Indoor Run or Indoor Walk instead.</li>
            <li><strong>No music through the console:</strong> pair the speakers from the phone&rsquo;s Bluetooth menu,
            and check that your console has speakers that accept Bluetooth at all.</li>
            <li><strong>It worked last week and now does not:</strong> update the app and the treadmill firmware, then
            unplug the treadmill for a minute.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">What will not connect</th><th class="${th}">Where to pair it</th><th class="${th}">Most likely cause</th><th class="${th}">First fix</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Brand app (iFIT, JRNY, SOLE+, Echelon Fit)</td><td class="${td}">Inside the app</td><td class="${td}">Permission off, or paired in phone settings</td><td class="${td}">Allow Bluetooth and location; pair from the app</td></tr>
              <tr><td class="${td}">Zwift, Kinomap, FitShow</td><td class="${td}">The app&rsquo;s pairing screen</td><td class="${td}">Another app holding the treadmill, or no FTMS support</td><td class="${td}">Close other apps; check compatibility</td></tr>
              <tr><td class="${td}">Heart-rate strap</td><td class="${td}">Console menu or the app</td><td class="${td}">Strap connected elsewhere; dry sensors; flat battery</td><td class="${td}">Disconnect it from your phone; wet it; change the cell</td></tr>
              <tr><td class="${td}">Apple Watch</td><td class="${td}">Tap at the console reader (GymKit only)</td><td class="${td}">Treadmill does not support GymKit</td><td class="${td}">Record an Indoor Run instead</td></tr>
              <tr><td class="${td}">Console speakers</td><td class="${td}">Phone&rsquo;s Bluetooth menu</td><td class="${td}">Wrong menu, or a console without Bluetooth audio</td><td class="${td}">Pair in system settings; check the manual</td></tr>
            </tbody>
          </table></div>
          <p>
            If the console itself is dead, frozen or rebooting, fix that first: our
            <a href="/treadmill-console-not-working/" class="text-[#0F62FE] font-medium">treadmill console not working</a>
            guide covers it, and <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill
            troubleshooting</a> covers every other fault.
          </p>`,
    },
    {
      id: 'two-kinds',
      heading: 'Why Pairing in the Wrong Place Breaks It',
      html: `          <p>
            The most common mistake has nothing to do with the treadmill. Phones have a Bluetooth menu in their system
            settings, and the natural thing is to go there, find the treadmill and tap it. For most treadmill apps, that
            is the wrong place, and it can stop the app seeing the treadmill at all.
          </p>
          <p>
            The reason is that a treadmill&rsquo;s data link and its audio are usually two separate kinds of Bluetooth.
            Speed, incline, distance and heart rate travel over Bluetooth Low Energy (BLE), and the app finds and
            connects to the treadmill itself, from its own pairing screen. Music to console speakers works like any
            other Bluetooth speaker, and that is paired in the phone&rsquo;s system menu. The makers&rsquo; own
            instructions bear this out:
          </p>
          <ul>
            <li><strong>Sole:</strong> the 2026 F80 and F63 manuals say to pair SOLE+ from inside the app, and that the
            speakers appear separately in the phone&rsquo;s Bluetooth menu under the name &ldquo;BT-Speaker&rdquo;.</li>
            <li><strong>Echelon:</strong> its heart-rate monitor article says not to connect the monitor through the
            Bluetooth settings of your phone or tablet, and to pair only from the Echelon Fit app.</li>
            <li><strong>Peloton:</strong> its heart-rate pairing article says to pair from the heart-rate monitor screen
            in the Peloton software, not from the system&rsquo;s Bluetooth settings.</li>
            <li><strong>Bowflex T6:</strong> the manual sends music to the speakers from your phone&rsquo;s own Bluetooth
            list, while the JRNY app syncs from inside the app.</li>
            <li><strong>Horizon:</strong> its help centre says that if the speakers do not pair automatically, select
            them in the device&rsquo;s Settings, then Bluetooth, under My Devices.</li>
          </ul>
          <p>
            Zwift&rsquo;s own pairing steps work the same way: on the Paired Devices screen you choose Run, then Run
            Speed, then your treadmill, all inside Zwift. If you have already paired the treadmill in your
            phone&rsquo;s system menu and the app cannot see it, remove it there. Apple&rsquo;s instructions for an
            iPhone or iPad are to go to Settings, tap Bluetooth, tap the More Info button next to the device and tap
            Forget this Device. Apple notes that this unpairs the accessory on all devices signed in to your Apple
            Account. Then open the app and pair from its own screen.
          </p>
          <p>
            One rule of thumb covers almost every brand: <strong>apps and heart-rate straps pair in the app or on the
            console; speakers pair in the phone&rsquo;s Bluetooth menu.</strong> When a manual says otherwise for your
            model, follow the manual. If you are still choosing a pad with built-in audio, our guide to <a href="/best-walking-pads-with-speakers/" class="text-[#0F62FE] font-medium">walking pads with speakers</a> covers what to look for.
          </p>`,
    },
    {
      id: 'fix-order',
      heading: 'The Fix Order That Works on Any Brand',
      html: `          <p>
            Work through these in order. The early steps are quick and fix most cases; the later ones take longer.
            Change one thing at a time, so you know which step fixed it.
          </p>
          <ol>
            <li><strong>Wake the treadmill.</strong> Switch it on and put the safety key in. Many consoles only
            advertise over Bluetooth once they are awake, and Zwift&rsquo;s connection article notes that some devices
            need to be woken before they can connect.</li>
            <li><strong>Check the app&rsquo;s permissions.</strong> Bluetooth must be on, and the app must be allowed to
            use it. On Android, that usually means Nearby devices or location as well (see the next section).</li>
            <li><strong>Pair from the app, not the phone&rsquo;s Bluetooth menu.</strong> If the treadmill is listed in
            your phone&rsquo;s system settings, forget it there first.</li>
            <li><strong>One device at a time.</strong> Close the maker&rsquo;s app, Zwift, Kinomap, FitShow and anything
            else on every phone, tablet and computer in the room. A treadmill usually accepts one app connection at a
            time, and the first device to connect wins.</li>
            <li><strong>Move closer.</strong> Keep the phone or tablet on the console, in front of you, rather than on a
            shelf behind you.</li>
            <li><strong>Restart the app and the phone.</strong> Force-close the app fully, switch the phone&rsquo;s
            Bluetooth off and on, or restart the phone.</li>
            <li><strong>Power-cycle the treadmill properly.</strong> Switch off at the power switch, unplug from the
            wall, wait a minute, plug back in and switch on. A console in sleep mode is not off.</li>
            <li><strong>Update everything.</strong> The app, the phone&rsquo;s operating system and the treadmill&rsquo;s
            firmware. Firmware is often updated through the maker&rsquo;s own app.</li>
            <li><strong>Try a second phone or tablet.</strong> If another device connects, the problem is on the first
            device, not the treadmill.</li>
            <li><strong>Contact the maker</strong> with the model and serial number, the app and phone you are using,
            and what you have tried.</li>
          </ol>
          <p>
            Steps 2 to 4 solve most cases. The hardest one to spot is step 4: a partner&rsquo;s phone in the next room
            with the brand app open in the background can quietly hold the connection, and the treadmill will not
            appear to anyone else until that app is closed.
          </p>`,
    },
    {
      id: 'permissions',
      heading: 'Phone Permissions: Bluetooth, Location and Nearby Devices',
      html: `          <p>
            A phone that never finds the treadmill, even when it is right next to the console, usually has a permission
            switched off. The rules differ between Android and iPhone.
          </p>
          <h3 class="${h3}">Android</h3>
          <p>
            Android Developers&rsquo; &ldquo;Bluetooth permissions&rdquo; page explains why Android apps ask for more than
            Bluetooth. On Android 11 and lower, an app needs location permission to scan for Bluetooth devices, because
            a scan could be used to work out where you are. On Android 12 and higher, apps use newer Bluetooth
            permissions, and the phone shows a prompt asking to allow the app access to <strong>Nearby devices</strong>.
            Some apps still ask for location on newer phones as well. In practice:
          </p>
          <ul>
            <li>If you tapped &ldquo;Don&rsquo;t allow&rdquo; when the app first asked for Nearby devices or location, it
            cannot scan. Open the phone&rsquo;s app settings for that app and allow the permissions it needs.</li>
            <li>Make sure location is switched on for the phone as a whole where the app asks for it. Bowflex&rsquo;s T6
            manual asks for both Bluetooth and Location to be on for JRNY, and Echelon&rsquo;s support centre asks for
            location on Android.</li>
            <li>Battery-saving modes can limit Bluetooth in the background. Turn them off while you pair.</li>
          </ul>
          <h3 class="${h3}">iPhone and iPad</h3>
          <p>
            On iOS, each app needs its own Bluetooth permission. Echelon&rsquo;s permissions article says to go to
            Settings, find the Echelon app and turn on Bluetooth, and Zwift&rsquo;s bridge article gives the same pattern
            for its Companion app (Settings, Companion, Bluetooth on). Replace the app name with the one you use. If you
            declined the Bluetooth prompt the first time you opened the app, the app will look as if it cannot find
            anything until you switch it on there.
          </p>
          <p>
            Permissions are also the place to be careful. Our
            <a href="/best-treadmills-with-fitshow/" class="text-[#0F62FE] font-medium">FitShow treadmills guide</a> sets
            out what Google Play&rsquo;s data-safety section said about that app on 27 November 2026. Allow what the app
            needs to find the treadmill, and decline what it does not need for a workout.
          </p>`,
    },
    {
      id: 'third-party-apps',
      heading: 'Zwift, Kinomap, FitShow and iFIT',
      html: `          <p>
            Third-party apps add one more question before any pairing step: does the treadmill speak a language the app
            understands? Many treadmills share speed, distance and sometimes incline using a Bluetooth standard called
            FTMS (Fitness Machine Service), which compatible apps can read. A treadmill can have Bluetooth for its own
            app, a strap or speakers and still not offer FTMS, and then no amount of re-pairing will help.
          </p>
          <h3 class="${h3}">Zwift</h3>
          <p>
            Zwift&rsquo;s &ldquo;Connecting Your Treadmill&rdquo; article says you can connect a compatible Bluetooth Low
            Energy treadmill, and states plainly that not all BLE-enabled treadmills are compatible with Zwift. Its
            manual steps are: on the Paired Devices screen, select Run, then Run Speed, select your treadmill, then
            Close, and add Cadence or Heart Rate if you have those devices. If background pairing is on, Zwift may
            reconnect a treadmill it remembers automatically; you can switch that in Pairing Options on the same
            screen.
          </p>
          <p>
            Zwift&rsquo;s &ldquo;Compatible Running Hardware&rdquo; page says compatibility can vary by treadmill model
            and production year, and to check with the maker that the specific model supports Zwift. It lists the
            brands that have confirmed compatible models, among them Bowflex, Horizon Fitness, Sole, Spirit, TRUE,
            XTERRA and Woodway. Horizon&rsquo;s own help centre adds two useful details: pair from the RUN section, not
            RIDE, and its T303 lacks FTMS and will not send speed to Zwift. If you run Zwift on an Apple TV, Zwift says
            Apple TV allows a maximum of three BLE devices at once, including its remote, and that the Zwift Companion
            app on a phone can act as a bridge for more. Our
            <a href="/zwift-treadmill-guide/" class="text-[#0F62FE] font-medium">Zwift treadmill guide</a> covers the
            set-up in full, and <a href="/best-treadmills-for-zwift/" class="text-[#0F62FE] font-medium">the best
            treadmills for Zwift</a> lists FTMS machines.
          </p>
          <h3 class="${h3}">Kinomap</h3>
          <p>
            Kinomap pairs the treadmill from inside its own app: add equipment, choose treadmill and pick your model
            from the devices it finds. The common failure is the treadmill&rsquo;s own app, or FitShow, already being
            connected on another phone, so close those first. If the app connects but the speed is wrong, check that
            you chose your exact model, then check the treadmill itself with our
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration guide</a>.
            Kinomap&rsquo;s help centre has a dedicated &ldquo;I have a connection problem&rdquo; article; it would not
            load for us, so read it on Kinomap&rsquo;s site for its current steps. Our
            <a href="/best-treadmills-with-kinomap/" class="text-[#0F62FE] font-medium">best treadmills with Kinomap</a>
            guide has the connection sequence.
          </p>
          <h3 class="${h3}">FitShow</h3>
          <p>
            FitShow is the app many budget and folding treadmills ship with. The sequence is the same: install it,
            switch on the treadmill with the key in, and connect from inside the app rather than the phone&rsquo;s
            Bluetooth menu. If it will not appear, close Kinomap, Zwift and any other fitness app on every device,
            then restart the treadmill and the phone. Our
            <a href="/best-treadmills-with-fitshow/" class="text-[#0F62FE] font-medium">FitShow treadmills guide</a>
            walks through it.
          </p>
          <h3 class="${h3}">iFIT (NordicTrack and ProForm)</h3>
          <p>
            iFIT consoles are narrower than owners expect. The ProForm user&rsquo;s manual for model PFTL90924.1, as
            recorded in our ProForm guide, says its console supports Bluetooth to smart devices through the iFIT app and
            to compatible heart-rate monitors, and that other Bluetooth connections are not supported. On a console like
            that, an app other than iFIT, headphones or a speaker that will not pair is not a fault. Touchscreen
            consoles may differ, so check the manual for your model number. Whether a NordicTrack or ProForm machine
            works with third-party apps depends on the model and firmware; our guides to
            <a href="/is-ifit-worth-it/" class="text-[#0F62FE] font-medium">whether iFIT is worth it</a> and
            <a href="/can-you-use-nordictrack-without-ifit/" class="text-[#0F62FE] font-medium">using a NordicTrack
            without iFIT</a> cover what you can do without the subscription. For Wi-Fi, login and loading problems on these consoles, see our <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a> guide.
          </p>`,
    },
    {
      id: 'brands',
      heading: 'Brand Apps: Where Each Maker&rsquo;s Steps Live',
      html: `          <p>
            Each maker pairs a little differently, and we have already set out what each one&rsquo;s own manuals and
            support pages say in our brand guides. Rather than repeat them, here is the detail that most often trips
            people up on each brand, and where to find the full steps. Sunny’s SunnyFit app, which connects in the app rather than in phone settings, is covered in our <a href="/sunny-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sunny troubleshooting guide</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Brand and app</th><th class="${th}">The detail people miss (per the maker)</th><th class="${th}">Full steps</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Sole (SOLE+)</td><td class="${td}">Pair from the icon at the top right of the app; the console&rsquo;s Bluetooth icon lights when synced. A console profile links to only one SOLE+ account.</td><td class="${td}"><a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole troubleshooting</a></td></tr>
              <tr><td class="${td}">Bowflex (JRNY)</td><td class="${td}">On the T6 and T9, JRNY runs on your phone and needs Bluetooth <em>and</em> Location on. Restart the phone and machine if it will not sync.</td><td class="${td}"><a href="/bowflex-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Bowflex troubleshooting</a></td></tr>
              <tr><td class="${td}">Echelon (Echelon Fit)</td><td class="${td}">Start a class, then tap Connect in the red banner and choose the serial number. Add the treadmill under My Equipment first if it is missing.</td><td class="${td}"><a href="/echelon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Echelon troubleshooting</a></td></tr>
              <tr><td class="${td}">LifeSpan (Omni Hub)</td><td class="${td}">The console is wired to the treadmill; Bluetooth is only for the app, which syncs after the workout and does not need to stay paired.</td><td class="${td}"><a href="/lifespan-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">LifeSpan troubleshooting</a></td></tr>
              <tr><td class="${td}">Peloton Tread</td><td class="${td}">Heart-rate monitors pair in the Peloton software, not system Bluetooth; make sure the monitor is not connected to your phone.</td><td class="${td}"><a href="/peloton-tread-troubleshooting/" class="text-[#0F62FE] font-medium">Peloton Tread troubleshooting</a></td></tr>
              <tr><td class="${td}">Horizon (and Zwift, Peloton App+)</td><td class="${td}">Holding the Bluetooth button for 5 seconds switches to heart-rate receive mode, in which the treadmill cannot send data to apps.</td><td class="${td}"><a href="/horizon-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Horizon troubleshooting</a></td></tr>
              <tr><td class="${td}">NordicTrack, ProForm (iFIT)</td><td class="${td}">Some consoles only support Bluetooth to the iFIT app and heart-rate monitors; the console must be activated before connected features work.</td><td class="${td}"><a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm</a> and <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack</a> troubleshooting</td></tr>
            </tbody>
          </table></div>
          <p>
            Two of these deserve a little more explanation, because they look like faults and are not.
          </p>
          <p>
            <strong>LifeSpan&rsquo;s &ldquo;it keeps disconnecting&rdquo;.</strong> LifeSpan&rsquo;s help desk says the
            app is meant to sync your data, so it does not need to stay paired while you walk. Finish the workout, let
            the summary show, then pair and sync. If two Omni Hub consoles share an office and keep picking up the wrong
            phone, the Omni Hub manual&rsquo;s BT ID No. setting lets you change the last two digits on one of them.
          </p>
          <p>
            <strong>Horizon&rsquo;s strap mode.</strong> Horizon says that in heart-rate strap mode its treadmills cannot
            push data out to apps, and that holding the button for another 5 seconds switches back. When using Zwift,
            Horizon recommends connecting both the treadmill and the strap to the app directly. If Zwift suddenly
            stopped seeing your Horizon after you set up a chest strap, this is almost certainly why.
          </p>
          <p>
            Echelon also makes firmware part of its routine. Its firmware article says to update from the Me tab and
            settings cog in the app, then unplug the equipment for 30 seconds and plug it back in; its maintenance
            article asks owners to check app and firmware versions weekly.
          </p>`,
    },
    {
      id: 'apple-watch',
      heading: 'Apple Watch: GymKit, or an Indoor Run',
      html: `          <p>
            An Apple Watch that will not &ldquo;connect&rdquo; to a home treadmill usually is not failing at all: the
            treadmill simply does not support it. Apple&rsquo;s direct link to cardio equipment is GymKit, and it uses a
            tap at a contactless reader on the console, not the treadmill&rsquo;s ordinary Bluetooth. Most home
            treadmills, including many that have Bluetooth for their own app or a chest strap, do not have it.
          </p>
          <p>
            Apple&rsquo;s Apple Watch User Guide page &ldquo;Use gym equipment with Apple Watch&rdquo; gives the steps for
            equipment that does:
          </p>
          <ol>
            <li>Check that the equipment is labelled &ldquo;Connects to Apple Watch&rdquo; or &ldquo;Connect to Apple
            Watch&rdquo;.</li>
            <li>On the watch, open Settings, tap Workout and turn on <a href="/how-to-connect-apple-watch-to-planet-fitness-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Detect Gym Equipment</a>.</li>
            <li>Hold the watch a few centimetres from the contactless reader on the equipment, with the display facing
            the reader, until a gentle tap and beep confirm it has paired.</li>
            <li>Press Start on the equipment to begin, and Stop on the equipment to end the workout.</li>
          </ol>
          <p>
            Apple adds that if Detect Gym Equipment is off, you can open the Workout app and hold the watch near the
            reader instead. If nothing happens, check for the label first. No label usually means no GymKit, and the
            right workout is an Indoor Run or Indoor Walk on the watch, which estimates distance from your wrist.
          </p>
          <p>
            Our <a href="/how-to-connect-apple-watch-to-treadmill/" class="text-[#0F62FE] font-medium">how to connect an
            Apple Watch to a treadmill</a> guide covers GymKit, Indoor Run, why the watch and treadmill disagree about
            distance, and getting your heart rate onto the console. If you are shopping, our
            <a href="/best-treadmills-for-apple-watch/" class="text-[#0F62FE] font-medium">best treadmills for Apple
            Watch</a> lists the home models whose makers confirm GymKit. Horizon&rsquo;s help centre lists watch
            tap-to-connect for its 7.0 AT; its start steps are in our
            <a href="/how-to-start-a-horizon-treadmill/" class="text-[#0F62FE] font-medium">Horizon start guide</a>.
          </p>`,
    },
    {
      id: 'heart-rate',
      heading: 'Heart-Rate Straps: Bluetooth, ANT+ and One Connection at a Time',
      html: `          <p>
            A chest strap that shows on your phone but not on the treadmill, or on the treadmill but not in Zwift, is
            almost always a connection limit or a signal-type mismatch rather than a faulty strap.
          </p>
          <h3 class="${h3}">How many devices can a strap talk to?</h3>
          <p>
            Bluetooth connections are limited per strap, and the limit varies by model. Polar&rsquo;s support page
            &ldquo;Can I pair H10 with several devices?&rdquo; says you can pair the H10 with more than one Bluetooth
            device, but usually you can use it with just one at a time. It describes a dual Bluetooth setting in the
            Polar Beat and Polar Flow apps (&ldquo;2 receiving BLE devices&rdquo; in Beat, &ldquo;2 Bluetooth
            devices&rdquo; in Flow) that lets the H10 connect to two devices at once, such as gym equipment and a Polar
            device. Other straps have their own limits, and our
            <a href="/best-heart-rate-monitors-for-treadmill/" class="text-[#0F62FE] font-medium">best heart rate
            monitors for treadmill</a> guide sets out what each maker states.
          </p>
          <p>
            So if the strap is connected to your phone&rsquo;s fitness app, a watch or a second app, the treadmill may
            not see it. Peloton&rsquo;s own heart-rate article gives this as one of the two most common fixes: make sure
            the monitor is not still connected to another device, such as your phone. The other is replacing the
            monitor&rsquo;s battery.
          </p>
          <h3 class="${h3}">Bluetooth or ANT+</h3>
          <p>
            ANT+ is a separate low-power standard, common on Garmin watches and some gym equipment. Zwift&rsquo;s
            &ldquo;ANT+ and BLE Overview for Running&rdquo; says it supports hardware broadcasting BLE, ANT+ or both, that
            the two work in a similar manner, and that BLE tends to give a stronger signal. It also says that, depending
            on how you connect, you may need a bridge, such as an ANT+ dongle on a computer. Its compatible-hardware page
            adds that an ANT+ device needs an ANT+ adapter or a bridge connection. A phone or tablet, in other words,
            will usually want the Bluetooth side of the strap.
          </p>
          <p>
            Dual-signal straps are not always welcome either. Echelon&rsquo;s heart-rate article says monitors that
            broadcast both Bluetooth and ANT+ are not supported in Echelon Fit, while any monitor with standard
            Bluetooth should connect. Bowflex&rsquo;s T6 manual asks for a Bluetooth 4.0 device that is open to sharing.
            And many older consoles have neither: they use a 5 kHz analogue receiver that only certain straps can feed.
            Check your manual for which kind your console expects.
          </p>
          <h3 class="${h3}">The basic checks</h3>
          <ul>
            <li>Put the strap on and wet the electrodes before pairing; most straps only transmit when they detect a
            heartbeat.</li>
            <li>Replace or recharge the battery.</li>
            <li>Disconnect it from every other device, or switch Bluetooth off on your phone while you pair.</li>
            <li>Pair it where the maker says: on the console, in the brand app, or in the training app.</li>
          </ul>
          <p>
            Our <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium">treadmill heart rate not
            working</a> guide covers dropouts, jumping readings and grip sensors in detail, and
            <a href="/chest-strap-vs-wrist-heart-rate/" class="text-[#0F62FE] font-medium">chest strap vs wrist heart
            rate</a> explains which reading to trust.
          </p>`,
    },
    {
      id: 'speakers',
      heading: 'Console Speakers and Headphones',
      html: `          <p>
            Music is the one treadmill Bluetooth job that usually <em>does</em> pair from the phone&rsquo;s system menu.
            Before you troubleshoot, check that your console has Bluetooth audio at all. Plenty of consoles have
            speakers fed by a cable, or no speakers, and some have Bluetooth for data only.
          </p>
          <ul>
            <li><strong>Sole:</strong> the 2026 manual says the speakers appear in the phone&rsquo;s Bluetooth menu as
            &ldquo;BT-Speaker&rdquo;, separate from the SOLE+ app.</li>
            <li><strong>Horizon:</strong> its help centre says the speakers should pair automatically when the treadmill
            is switched on; if not, select them in the phone&rsquo;s Bluetooth settings under My Devices. Its manuals add
            that after the treadmill sleeps or is switched off, it looks for the last paired music device on the next
            power-up.</li>
            <li><strong>Bowflex T6:</strong> music goes to the speakers from your phone&rsquo;s own Bluetooth list; if
            there is no sound, the manual&rsquo;s checks are your device&rsquo;s volume and that the right device is
            connected.</li>
            <li><strong>ProForm PFTL90924.1:</strong> the manual says Bluetooth connections other than the iFIT app and
            heart-rate monitors are not supported, so speakers and headphones will not pair on that console.</li>
          </ul>
          <p>
            Horizon&rsquo;s note about the last paired device explains a common complaint: the speakers reconnect to a
            partner&rsquo;s phone, not yours. Switch Bluetooth off on the other phone, or forget the speakers on it,
            then pair yours. Headphones are a different matter: a treadmill console is not normally a Bluetooth
            headphone source, so pair headphones to your phone or tablet, not to the treadmill.
          </p>
          <p>
            If built-in audio matters when you buy, our
            <a href="/best-treadmills-with-bluetooth-speakers/" class="text-[#0F62FE] font-medium">treadmills with
            Bluetooth speakers</a> guide lists machines whose listings state it.
          </p>`,
    },
    {
      id: 'dropouts',
      heading: 'Connects, Then Drops Out',
      html: `          <p>
            A connection that works for a few minutes and then fails is a different problem from one that never
            connects. The causes are usually distance, interference or a device going to sleep.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead><tr><th class="${th}">Symptom</th><th class="${th}">Likely cause</th><th class="${th}">Try this</th></tr></thead>
            <tbody>
              <tr><td class="${td}">Speed in the app freezes or reads zero</td><td class="${td}">Phone too far away, or your body between it and the console</td><td class="${td}">Put the phone on the console in front of you</td></tr>
              <tr><td class="${td}">Drops out when the belt starts</td><td class="${td}">Interference near the motor and controller</td><td class="${td}">Move the receiving device away from the motor hood</td></tr>
              <tr><td class="${td}">Drops when the screen locks</td><td class="${td}">Phone battery saver limiting Bluetooth</td><td class="${td}">Turn off battery saver; keep the app in the foreground</td></tr>
              <tr><td class="${td}">Heart rate drops in bursts</td><td class="${td}">Dry strap, low battery or strap moving</td><td class="${td}">Wet the electrodes; tighten the strap; change the cell</td></tr>
              <tr><td class="${td}">Worked last month, fails now</td><td class="${td}">App or firmware update on one side</td><td class="${td}">Update both; unplug the treadmill for a minute</td></tr>
              <tr><td class="${td}">Classes buffer but Bluetooth is fine</td><td class="${td}">Wi-Fi, not Bluetooth</td><td class="${td}">Check the Wi-Fi signal where the treadmill stands</td></tr>
            </tbody>
          </table></div>
          <p>
            Bluetooth shares the 2.4 GHz band with Wi-Fi, so a crowded home network can play a part. The last row
            matters because owners often blame Bluetooth for a streaming problem. Echelon&rsquo;s article on freezing
            classes points to local Wi-Fi, and Peloton&rsquo;s network article does the same for the Tread. If the speed
            and heart rate are updating but the video stutters, look at the internet connection instead.
          </p>
          <p>
            Firmware is worth a specific word. Echelon and Bowflex both describe console updates being installed
            through the app or the console, and an update on one side (the app or the treadmill) is a common reason a
            pairing that used to work stops. Let an update finish; switching off part-way can leave a console worse
            off than before.
          </p>`,
    },
    {
      id: 'no-connection',
      heading: 'When the Treadmill Cannot Connect at All',
      html: `          <p>
            If you have worked through the fix order, tried a second phone and the treadmill still never appears, there
            are three possibilities.
          </p>
          <ol>
            <li><strong>The treadmill does not support what you are asking.</strong> Bluetooth for the maker&rsquo;s app,
            a strap or speakers is not the same as FTMS for Zwift or Kinomap, and neither is GymKit. Check the manual
            and the app&rsquo;s compatibility list for your exact model and year.</li>
            <li><strong>The console is locked to its own platform or needs activating.</strong> Some consoles only talk to
            their own app, and some need activation before any connected feature works; a second-hand machine may still
            be registered to its previous owner. That is a question for the maker&rsquo;s support team.</li>
            <li><strong>A hardware fault.</strong> If the console&rsquo;s Bluetooth icon never lights, no device of any kind
            can find it, and a full power-cycle does not help, the console&rsquo;s Bluetooth module may have failed. Under
            warranty, call the maker rather than opening the console.</li>
          </ol>
          <p>
            For the first case there is a workaround that works on any treadmill. Zwift&rsquo;s compatible-hardware page
            lists footpods (such as the Zwift RunPod, <a href="/best-foot-pods-for-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Stryd</a> and the Polar Stride Sensor), Garmin watches that broadcast
            speed and the Runn sensor, which reads belt speed and adds Bluetooth speed transmission to compatible
            treadmills. Our <a href="/treadmill-foot-pod-guide/" class="text-[#0F62FE] font-medium">treadmill foot pod
            guide</a> explains how a pod supplies pace to an app, and how to calibrate it. A pod will not let an app
            control speed or incline, but it gets you running in Zwift or Kinomap on a treadmill that has no app link
            at all.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why won\'t my treadmill connect to Bluetooth?',
      a: `Usually because the app lacks Bluetooth or location permission, the treadmill was paired in the phone's Bluetooth menu instead of the app, or another phone or app is already connected. Close other apps, pair from inside the app, and power-cycle the treadmill if it still does not appear.`,
    },
    {
      q: 'Why won\'t my treadmill connect to Zwift?',
      a: `First check that your model is compatible: Zwift says not all BLE-enabled treadmills are, and many need FTMS support. Then close the maker's app on every device, wake the treadmill, and pair from Zwift's Paired Devices screen under Run, then Run Speed. On a Horizon, make sure the treadmill is not in heart-rate strap mode.`,
    },
    {
      q: 'Should I pair my treadmill in my phone\'s Bluetooth settings?',
      a: `Not for the app. Most treadmill apps, Zwift and Kinomap pair from their own screens, and Echelon and Peloton say not to use system Bluetooth settings for heart-rate monitors. Console speakers are the exception: they normally pair in the phone's Bluetooth menu.`,
    },
    {
      q: 'Why does my heart rate strap connect to my phone but not my treadmill?',
      a: `Most likely the strap is already connected to the phone and can only hold one Bluetooth connection. Polar says the H10 usually works with just one device at a time unless you turn on its dual Bluetooth setting. Disconnect it from the phone, or check that your console accepts Bluetooth straps at all.`,
    },
    {
      q: 'Can I connect my Apple Watch to any treadmill?',
      a: `Only treadmills with Apple GymKit, marked "Connects to Apple Watch", pair directly, and most home treadmills do not have it. On any other treadmill, start an Indoor Run or Indoor Walk on the watch instead.`,
    },
    {
      q: 'Why do my treadmill speakers connect to the wrong phone?',
      a: `Some consoles reconnect to the last paired music device when they power up; Horizon's manuals describe this. Switch Bluetooth off on the other phone, or forget the speakers on it, then pair yours from your phone's Bluetooth menu.`,
    },
    {
      q: 'Does a treadmill firmware update fix Bluetooth problems?',
      a: `It can, particularly when a connection that used to work stops after an app update. Update the treadmill through the maker's app or console, let the update finish, then unplug the treadmill for a minute before trying again.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When a Treadmill Will Not Connect',
  mistakesIntro: 'Most Bluetooth problems are set-up problems. These are the ones that waste the most time.',
  mistakes: [
    {
      title: 'Pairing the app in the phone\'s Bluetooth menu',
      body: 'Apps pair from their own screens, and a treadmill paired in system settings can vanish from the app. Forget it in the phone menu and pair from the app.',
    },
    {
      title: 'Leaving another app or phone connected',
      body: 'A treadmill or strap often holds one connection at a time. Close the brand app, Zwift, Kinomap and FitShow on every device in the room before you blame the treadmill.',
    },
    {
      title: 'Declining permissions, then forgetting',
      body: 'Tapping "Don\'t allow" on the Bluetooth, Nearby devices or location prompt leaves the app blind. Turn the permission on in the phone\'s settings for that app.',
    },
    {
      title: 'Assuming Bluetooth means every app works',
      body: 'Bluetooth for the maker\'s app, a strap or speakers is not FTMS or GymKit. Check the model against the app\'s compatibility list before buying or troubleshooting.',
    },
  ],
  relatedHeading: 'Related Fault and Connection Guides',
  related: [
    {
      kicker: 'Apps',
      title: 'Best Treadmills That Sync With Strava',
      blurb: 'Seven treadmills whose apps send runs to Strava.',
      url: '/best-treadmills-that-sync-with-strava/',
    },
    {
      kicker: 'Fix',
      title: 'Yesoul Treadmill Troubleshooting',
      blurb: '27 error codes from three Yesoul manuals, plus fixes.',
      url: '/yesoul-treadmill-troubleshooting/',
    },
    {
      kicker: 'Heart rate',
      title: 'Treadmill Heart Rate Not Working',
      blurb: 'Straps, grip sensors and readings that jump.',
      url: '/treadmill-heart-rate-not-working/',
    },
    {
      kicker: 'Apple Watch',
      title: 'How to Connect Apple Watch to a Treadmill',
      blurb: 'GymKit, Indoor Run and matching the distance.',
      url: '/how-to-connect-apple-watch-to-treadmill/',
    },
    {
      kicker: 'Zwift',
      title: 'Zwift Treadmill Guide',
      blurb: 'How Zwift Run works with any treadmill.',
      url: '/zwift-treadmill-guide/',
    },
    {
      kicker: 'Console',
      title: 'Treadmill Console Not Working',
      blurb: 'Dead displays, stuck buttons and the console cable.',
      url: '/treadmill-console-not-working/',
    },
    {
      kicker: 'Fixes',
      title: 'Sole Treadmill Troubleshooting',
      blurb: 'SOLE+ pairing, speakers and error codes.',
      url: '/sole-treadmill-troubleshooting/',
    },
    {
      kicker: 'All faults',
      title: 'Treadmill Troubleshooting',
      blurb: 'Every common fault, in the order worth checking.',
      url: '/treadmill-troubleshooting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Pair the app from the app, give it its permissions, and make sure nothing else is
            connected.</strong> Those three steps fix most treadmills that will not connect over Bluetooth, whatever the
            brand. Speakers are the exception and pair from the phone&rsquo;s Bluetooth menu; an Apple Watch only pairs
            directly with a GymKit treadmill; and a heart-rate strap usually talks to one Bluetooth device at a time.`,
    `If it still will not connect, update the app and firmware, unplug the treadmill for a minute, and try a second
            phone. If no device can find it, check that the model supports what you are asking for, then call the maker.
            Our brand guides set out each maker&rsquo;s own steps, and our
            <a href="/treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">troubleshooting guide</a>
            covers every other fault.`,
  ],
};
