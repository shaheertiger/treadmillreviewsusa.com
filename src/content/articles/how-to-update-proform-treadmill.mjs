const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'how-to-update-proform-treadmill',
  title: 'How to Update Pro-Form Treadmill Firmware: 4 Console Types',
  description:
    'Update a ProForm touchscreen from Settings > Maintenance > Update on Wi-Fi; Bluetooth models update in the iFIT app in 15-20 minutes. Never unplug mid-update.',
  crumbLabel: 'How to Update a ProForm Treadmill',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'How-To',
  updated: 'January 2027',
  updatedLong: 'January 2, 2027',
  published: '2027-01-02',
  modified: '2027-01-02',
  h1: ['How to Update a ProForm Treadmill:', 'Firmware Steps for Every Console Type'],
  standfirst:
    'A ProForm with an iFIT touchscreen updates over Wi-Fi from the Maintenance menu in its settings: touch Update and the console checks, downloads and installs on its own, then restarts. Bluetooth models that run iFIT on a tablet or phone update through the app, which iFIT says can take 15 to 20 minutes. LCD consoles have no update procedure in their manuals at all. Here are the exact menu paths from five ProForm manuals, and what to do when an update stalls or leaves the console misbehaving.',
  ctas: [
    { label: 'Find Your Console Type', href: '#console-types' },
    { label: 'Not Working After an Update', href: '#after-update' },
  ],
  tags: [
    'how to update proform treadmill',
    'proform treadmill software update',
    'proform treadmill firmware update',
    'ifit proform treadmill not working after update',
    'pro form ifit treadmill white screen fix',
    'proform maintenance menu update',
  ],
  stickyCta: { text: 'Find Your Console Type', link: '#console-types' },
  lead: `ProForm treadmills come from iFIT Health and Fitness (the older manuals use its former name,
          ICON Health &amp; Fitness), and the brand's iFIT touchscreen consoles run software that can
          be changed after you buy the machine. That software is what the manuals call the console
          firmware. Updating it is simple on paper, but the button that starts it has moved around
          between console generations, some machines are meant to update themselves at a time you set,
          and the Bluetooth models that lean on a tablet update a different way again. For this page we
          read the owner's manuals for five ProForm treadmills, from an older Pro 2000 to a current Pro
          9000, plus iFIT's own help article on firmware updates. Every menu name and warning below comes
          from those documents, with the model number of the manual it came from. Where a manual says
          nothing, we say so rather than guessing at a path.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>To update a ProForm treadmill with an iFIT touchscreen, connect it to Wi-Fi, open the
            settings, go to Maintenance and touch Update (Firmware Update on older consoles); the update
            then downloads and installs automatically, and you must not switch off the power or pull the
            key until the treadmill restarts itself.</strong> How you reach the settings depends on the
            console, and a few ProForms do not update from the console at all. This page supports our
            main <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide, which covers belts, incline and power faults.
          </p>
          <ul>
            <li><strong>Current touchscreens (Pro 9000, PFTL15820.6):</strong> menu button (three lines) &gt; Settings &gt; Maintenance &gt; Update.</li>
            <li><strong>Earlier touchscreens (Pro 5000, PFTL15118.2):</strong> your name in the upper-left corner &gt; gears button &gt; Maintenance &gt; Update.</li>
            <li><strong>Older gears-button touchscreens (Premier 1300, PETL15816.0):</strong> gears button near the lower-right corner &gt; Maintenance &gt; Firmware Update; there is also an Update Time setting for automatic updates.</li>
            <li><strong>Bluetooth models run from a tablet or phone:</strong> iFIT app settings &gt; check for firmware updates; keep the app open and the device beside the treadmill for 15 to 20 minutes.</li>
            <li><strong>Basic LCD consoles (575i, PETL78718.1; Pro 2000, PFTL13011.0):</strong> the manuals describe no update procedure; the 575i's settings mode only shows the software version.</li>
          </ul>
          <p>
            If the update finished but the treadmill now behaves oddly, jump to
            <a href="#after-update">not working after an update</a>. If the screen is blank, white or
            stuck on a logo, see <a href="#stuck-or-white-screen">stuck updates and blank screens</a>.
          </p>`,
    },
    {
      id: 'console-types',
      heading: 'Which ProForm Console Do You Have? The 4 Update Types',
      html: `          <p>
            Before you look for an Update button, work out which kind of console you are standing in
            front of. The five manuals we read fall into four groups, and each group updates (or does not)
            in its own way. The fastest tell is the screen: a large full-colour touchscreen that shows
            iFIT classes on its own is a Wi-Fi console; a small numeric display with a shelf for your own
            tablet is a Bluetooth or basic console.
           For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console type</th>
                <th class="${th}">Manual we read (model no., revision)</th>
                <th class="${th}">How to reach Update</th>
                <th class="${th}">Automatic updates in the manual?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Current iFIT touchscreen</td><td class="${td}">ProForm Pro 9000, PFTL15820.6 (R0124A)</td><td class="${td}">Menu button (three horizontal lines) &gt; Settings &gt; Maintenance &gt; Update</td><td class="${td}">Not described; the manual says to check regularly</td></tr>
              <tr><td class="${td}">Earlier iFIT touchscreen</td><td class="${td}">ProForm Pro 5000, PFTL15118.2 (R1118A)</td><td class="${td}">Your name (upper-left) &gt; gears button &gt; Maintenance &gt; Update</td><td class="${td}">Not described; check regularly</td></tr>
              <tr><td class="${td}">Older iFIT touchscreen, gears lower-right</td><td class="${td}">ProForm Premier 1300, PETL15816.0 (R0416A)</td><td class="${td}">Gears button (lower-right) &gt; Maintenance &gt; Firmware Update</td><td class="${td}">Yes: Equipment Settings &gt; Update Time</td></tr>
              <tr><td class="${td}">Bluetooth console, iFIT on your device</td><td class="${td}">ProForm 575i, PETL78718.1 (R0918A); iFIT help article (2021)</td><td class="${td}">In the iFIT app's settings (per iFIT's help article)</td><td class="${td}">The app notifies you; you start it</td></tr>
              <tr><td class="${td}">Basic LCD console</td><td class="${td}">ProForm Pro 2000, PFTL13011.0 (R0112A)</td><td class="${td}">No update procedure in the manual</td><td class="${td}">No</td></tr>
            </tbody>
          </table></div>
          <p>
            The model number is the key to all of this. It is printed on the cover of the owner's manual
            and on a decal on the treadmill frame, and it starts with PFTL or PETL on <a href="/proform-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>ProForm treadmills</a>.
            The revision code (R0124A and so on) in the table is printed beside the model number in the
            manual's part list; it tells you which edition of the manual you are reading, and two
            treadmills sold under the same name can have different model numbers and different consoles.
            If your model number is not in the table, the safest approach is to find the owner's manual
            for your exact number and look for the words "firmware" or "Maintenance" in its console
            section, rather than copying a path from a different machine.
          </p>
          <p>
            One more thing the table makes clear: not every ProForm needs updating. Machines with a basic
            LCD console keep the software they left the factory with, and that is by design. If one of
            those is misbehaving, the fix is in the hardware and power checks in our
            <a href="/old-proform-treadmill-problems/" class="text-[#0F62FE] font-medium">old ProForm treadmill problems</a>
            guide, not in a software update you cannot install.
          </p>`,
    },
    {
      id: 'current-touchscreen',
      heading: 'How to Update a Current ProForm Touchscreen (Pro 9000 Steps)',
      html: `          <p>
            The <a href="/proform-carbon-pro-9000-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Pro 9000</a> manual (model PFTL15820.6, revision R0124A) is the most recent ProForm manual we
            read, and its layout matches the menu-button design used on current iFIT touchscreens. Here
            is its update sequence, step by step.
          </p>
          <ol>
            <li><strong>Turn on the power and insert the key.</strong> The manual warns that the console may take a while to become ready after you insert the key, so give it time before touching anything.</li>
            <li><strong>Get to the home screen.</strong> If a workout is loaded, touch the screen, then pause, then stop, then Finish.</li>
            <li><strong>Check the Wi-Fi first.</strong> Touch the menu button (three horizontal lines), then the Wi-Fi symbol. If Wi-Fi is off, touch the toggle. Pick your network from the list, enter the password if it has one, and touch Join. A check mark appears beside the network name when the console is connected.</li>
            <li><strong>Open the settings.</strong> Touch the menu button again and then Settings. The settings are grouped into Account (My Profile, In Workout, Manage Accounts), Equipment (Equipment Info, Equipment Settings, Maintenance, Wi-Fi) and About (Legal). Slide or flick the screen to scroll.</li>
            <li><strong>Touch Maintenance, then Update.</strong> The console checks for new firmware over your wireless network. If an update is available, it starts on its own and the screen shows its progress.</li>
            <li><strong>Leave it alone until it restarts.</strong> The manual's warning is direct: &ldquo;To avoid damaging the console, do not turn off or unplug the treadmill while the firmware is being updated.&rdquo;</li>
            <li><strong>Let it restart.</strong> The treadmill normally turns itself off and back on when the update is done. If it does not, the manual says to switch it off at the <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>, wait a few seconds and switch it back on. It may take a few minutes before the console is ready to use.</li>
            <li><strong>Calibrate the incline afterwards.</strong> The manual's first-use setup runs the firmware check and then Settings &gt; Maintenance &gt; Calibrate Incline &gt; Begin, in that order. It is a sensible habit after any update (see below).</li>
          </ol>
          <p>
            Two smaller notes from the same manual are worth knowing. First, the Pro 9000 manual says
            &ldquo;some of the settings and features described may not be enabled&rdquo;, so if your
            menu does not match the list above exactly, that alone is not a fault. Second, the manual
            points out that a firmware update may cause the console to work slightly differently from
            how the manual describes it. Menus moving after an update is expected behaviour, not a sign
            that something has gone wrong.
          </p>
          <p>
            The Pro 9000 manual does not say the console updates itself unprompted, and it does not give
            an update time setting. Its advice is simply to check for updates regularly from the
            Maintenance menu. If you use the treadmill a few times a week, tapping Update once a month,
            before a workout rather than in the middle of one, is an easy routine.
          </p>`,
    },
    {
      id: 'gears-button-consoles',
      heading: 'Older ProForm Touchscreens: the Gears Button and Update Time',
      html: `          <p>
            Before the menu-button layout, ProForm touchscreens used a gears button to open the settings.
            Two of the manuals we read use it, in slightly different places.
          </p>
          <h3>Pro 5000 (PFTL15118.2, revision R1118A)</h3>
          <ol>
            <li>Insert the key and go to the main menu.</li>
            <li>Touch your name in the upper-left corner of the screen, then touch the gears button. This opens what the manual calls the settings main menu.</li>
            <li>Scroll to the Maintenance section (slide or flick the screen if you need to).</li>
            <li>Touch Update. The console checks for firmware over your wireless network, and if it finds an update, the update begins automatically with a progress display.</li>
            <li>Do not touch the power or the key. This manual words it: &ldquo;To avoid damaging the treadmill, do not turn off the power or remove the key while the firmware is being updated.&rdquo;</li>
            <li>When the update is done the treadmill should turn off and back on. If it does not, move the power switch to off, wait several seconds, and move it to the reset position. The console may need a few minutes to be ready.</li>
          </ol>
          <p>
            Like the Pro 9000, the <a href="/proform-pro-5000-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Pro 5000</a> puts the firmware check in its first-time setup: connect to
            Wi-Fi, choose units and time zone, sign in to iFIT, check for a firmware update, then calibrate
            the incline. If your treadmill was set up by a delivery crew or a previous owner, it is worth
            running the update and calibration yourself once.
          </p>
          <h3>Premier 1300 (PETL15816.0, revision R0416A)</h3>
          <ol>
            <li>Insert the key and go to the main menu.</li>
            <li>Touch the gears button near the lower-right corner of the screen to open the settings main menu.</li>
            <li>Touch Maintenance. The maintenance screen shows the treadmill's model and version information, which is worth writing down before you start.</li>
            <li>Touch Firmware Update. The console checks over your wireless network and, if there is an update, it begins automatically.</li>
            <li>The same warning applies: do not turn off the power or remove the key during the update. Afterwards the treadmill turns off and back on; if it does not, switch off, wait several seconds, and move the switch to the reset position.</li>
          </ol>
          <p>
            The Premier 1300 is the only manual in our set that describes automatic updates at a time you
            choose. In its equipment settings mode (gears button &gt; Equipment Settings) there is an
            Update Time button, and you pick the time from a list. The same manual also says, in capitals,
            that you must still unplug the power cord after using the treadmill. An unplugged treadmill
            cannot download anything, so on our reading of those two instructions together, the update
            time is only useful if it falls within a window when the machine is plugged in and switched
            on, which is why the manual steers you toward a time when you normally use it. If your
            Premier never seems to update on its own, that is the likely reason; run Firmware Update by
            hand from the Maintenance screen instead.
          </p>
          <p>
            Which one is yours? If there is a gears icon near the bottom-right of the home screen, follow
            the Premier steps. If the gears only appear after you touch your profile name, follow the Pro
            5000 steps. If you see three horizontal lines, go back to the Pro 9000 steps above.
          </p>`,
    },
    {
      id: 'bluetooth-app-update',
      heading: 'ProForm Treadmills Without a Touchscreen: Updating Through the iFIT App',
      html: `          <p>
            Many ProForm treadmills do not have iFIT built into the console. Instead, the console has a
            Bluetooth radio and a tablet holder, and you run iFIT on your own tablet or phone. The 575i
            manual (PETL78718.1) is a good example: it says the console supports Bluetooth connections to
            tablets through the iFit&ndash;Smart Cardio Equipment app, and you pair by pressing the iFit
            Sync button on the console and following the app's prompts. An LED on the console turns solid
            blue once it is connected.
          </p>
          <p>
            The 575i manual itself does not describe any firmware update. iFIT's help article
            &ldquo;Updating Firmware On Your Machine&rdquo; (dated 1 September 2021, published on
            NordicTrack's site, which like ProForm is an iFIT brand) fills that gap. It splits machines
            by how they connect:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Connection</th>
                <th class="${th}">How updates arrive (iFIT help, 2021)</th>
                <th class="${th}">What you do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Wi-Fi (built-in touchscreen)</td><td class="${td}">Machines connected to Wi-Fi receive updates automatically</td><td class="${td}">Keep it on Wi-Fi; you can still start a check from Maintenance (per the manuals)</td></tr>
              <tr><td class="${td}">Bluetooth (iFIT on your device)</td><td class="${td}">The app notifies you that an update is available</td><td class="${td}">App settings &gt; check for firmware updates &gt; select the update</td></tr>
            </tbody>
          </table></div>
          <p>
            For a Bluetooth ProForm, the article's steps are:
          </p>
          <ol>
            <li>Open the iFIT app and go to the app settings.</li>
            <li>Check for firmware updates, and select the update if one is available.</li>
            <li>Keep the app open, and keep the tablet or phone near the treadmill, until the update finishes. Do not disconnect or switch off Bluetooth.</li>
            <li>Expect it to take 15 to 20 minutes. The article warns that the screens on the treadmill and on your device may go dark while it runs.</li>
            <li>If the update fails, close the app, reopen it and try again until it succeeds.</li>
          </ol>
          <p>
            The practical lesson is that a Bluetooth update depends on your phone or tablet as much as
            on the treadmill. A device that locks its screen, drops into battery saver or walks out of
            range with you in the middle of the update is the most common way to turn a 15-minute job
            into a failed one. Plug the device in, turn off auto-lock for the duration, and leave it in
            the tablet holder.
          </p>
          <p>
            Note the wording on automatic updates. The iFIT article says Wi-Fi machines update
            automatically, while the Pro 9000 and Pro 5000 manuals tell you to check for updates yourself
            and the Premier 1300 uses a scheduled update time. The two are not in conflict so much as
            written for different consoles and years; the safe approach on a Wi-Fi ProForm is to run the
            manual check from Maintenance whenever you suspect you are behind, whatever the machine may
            do on its own.
          </p>`,
    },
    {
      id: 'lcd-consoles',
      heading: 'Basic LCD ProForms: No Update Button, and That Is Normal',
      html: `          <p>
            Owners of simpler ProForms often search for a software update because an iFIT touchscreen
            owner told them it fixes everything. On a basic console, there is nothing to install.
          </p>
          <p>
            The Pro 2000 manual (PFTL13011.0, revision R0112A) has no firmware, Wi-Fi or
            maintenance-mode section. iFit on that treadmill meant an optional iFit Live module; the manual
            says that to use an iFit Live workout &ldquo;you must have an optional iFit Live module.&rdquo;
            What it does have is an information mode that keeps track of treadmill information and lets you
            personalise a few settings.
          </p>
          <p>
            The 575i console (PETL78718.1) has a settings mode, opened and closed with its Settings
            button. The display then shows the software version number and the current unit of
            measurement, and the increase button next to Enter steps through screens for <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium" data-autolink>incline
            calibration</a>, a display test, a key code screen for technicians, total time and distance,
            contrast and demo mode. It shows you which software you have; it does not offer a way to
            change it from the console. Any firmware update on a Bluetooth model like this goes through the
            app, as described above.
          </p>
          <p>
            If a basic ProForm has started acting strangely, the honest answer is that a software update
            will not be the fix. Work through the power, safety key, belt and incline checks in our main
            troubleshooting guide, and if the display is blank or garbled, see our guide to a
            <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm treadmill display not working</a>,
            which covers the batteries, key and wiring causes that LCD consoles suffer from. The demo mode
            on the 575i is worth ruling out too: a console left in demo mode looks like it is running a
            program nobody started, and the manual's settings mode is where you switch it off.
          </p>`,
    },
    {
      id: 'during-update',
      heading: 'During the Update: What Is Normal and What Is Not',
      html: `          <p>
            Every manual in our set that describes an update gives the same three rules. We have put them
            side by side, because the restart step differs slightly between generations.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual</th>
                <th class="${th}">During the update</th>
                <th class="${th}">If it does not restart by itself</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Pro 9000 (PFTL15820.6)</td><td class="${td}">Do not turn off or unplug the treadmill</td><td class="${td}">Switch off at the power switch, wait a few seconds, switch on</td></tr>
              <tr><td class="${td}">Pro 5000 (PFTL15118.2)</td><td class="${td}">Do not turn off the power or remove the key</td><td class="${td}">Switch off, wait several seconds, move the switch to reset</td></tr>
              <tr><td class="${td}">Premier 1300 (PETL15816.0)</td><td class="${td}">Do not turn off the power or remove the key</td><td class="${td}">Switch off, wait several seconds, move the switch to reset</td></tr>
              <tr><td class="${td}">Bluetooth models (iFIT help, 2021)</td><td class="${td}">Keep the app open and near the machine; do not disconnect Bluetooth</td><td class="${td}">If it fails, close and reopen the app and retry</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Normal:</strong> a progress display on the console, a restart at the end, and a wait of
            a few minutes before the console is usable again. On Bluetooth machines, iFIT also says the
            screens may go dark during the 15 to 20 minutes the update takes. On the Pro 9000, the
            incline may also calibrate itself when the power comes back on; the manual says to wait for it
            to finish and to keep pets, feet and objects clear of the treadmill while it moves.
          </p>
          <p>
            <strong>Not normal:</strong> the manuals do not give a maximum time for a Wi-Fi update, so
            there is no official point at which a progress bar that has stopped moving counts as stuck.
            What they are clear about is the cost of guessing wrong: switching off mid-update risks
            damaging the console. If a progress display has not moved for a long time, the first thing
            to check is the Wi-Fi itself, from another device in the same spot. A weak signal at the
            treadmill, a router that has dropped out, or a network that needs a sign-in page in a
            browser will all stall a download.
          </p>
          <p>
            Before you start any update, a few minutes of preparation avoids most trouble:
          </p>
          <ul>
            <li>Nobody on the belt. Start the update from the home screen, not mid-workout.</li>
            <li>Plugged straight into a suitable outlet. The manuals specify the outlet and surge suppressor requirements in their power section; use what your manual describes.</li>
            <li>A Wi-Fi signal you have checked at the treadmill, not in the next room.</li>
            <li>Time. Do not start an update ten minutes before you need to leave, in case it needs a restart and a few minutes to settle.</li>
          </ul>`,
    },
    {
      id: 'after-update',
      heading: 'ProForm or iFIT Not Working After an Update',
      html: `          <p>
            &ldquo;iFIT ProForm <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium" data-autolink>treadmill not working</a> after update&rdquo; covers several different
            situations. Match yours to the list below and start at the top; the manuals' own steps
            resolve most of them.
          </p>
          <h3>1. Menus or features look different</h3>
          <p>
            Both the Pro 9000 and Premier 1300 manuals say an update may make the console work slightly
            differently, and that updates are designed to improve the exercise experience. A button that
            has moved, or a screen with a new layout, is expected. The Pro 9000 manual also notes that
            some settings and features it describes may not be enabled on every console, so the manual is
            not a perfect map after an update either.
          </p>
          <h3>2. The console never restarted</h3>
          <p>
            Use the restart step from your manual in the table above: switch off, wait a few seconds,
            switch on (Pro 9000) or move the switch to reset (Pro 5000, Premier 1300), then give it a few
            minutes. If that does not bring it back, move on to the full power cycle in our
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">how to reset a ProForm treadmill</a>
            guide, which is the five-minute unplugged reset the manuals recommend for a frozen console.
          </p>
          <h3>3. Incline reads wrong or will not move properly</h3>
          <p>
            All three touchscreen manuals follow the firmware check with an incline calibration in their
            setup sequence. On the Pro 9000 that is Settings &gt; Maintenance &gt; Calibrate Incline &gt;
            Begin; the treadmill rises to its maximum incline, returns to its starting position, and you
            touch Finish. On the Premier 1300 the treadmill rises to maximum, lowers to minimum and
            returns. Keep everyone off the deck while it runs, and pull the key if you need to stop it in
            an emergency. The Pro 5000's troubleshooting section lists exactly this as the fix when the
            incline does not change correctly. If calibration does not fix it, the cause is more
            likely mechanical than software, and the incline section of our main troubleshooting guide
            is the next place to look.
          </p>
          <h3>4. Workouts will not load, or it says it is offline</h3>
          <p>
            Recheck the Wi-Fi settings on the console, because the Pro 9000 manual's troubleshooting
            section gives exactly that as the first fix for a failed wireless connection, followed by
            checking your home network's own settings. The console's requirements, from the Pro 9000
            manual, are in the next table. On a Bluetooth model, close and reopen the iFIT app and re-pair
            with the iFit Sync button; the 575i manual says to disconnect in the app first, then press and
            hold iFit Sync until the LED turns solid green.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Wi-Fi requirement (Pro 9000 manual)</th>
                <th class="${th}">What it means in practice</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Your own network, 802.11b/g/n router</td><td class="${td}">Older Wi-Fi standards; if your router offers separate network names, use one the console can see</td></tr>
              <tr><td class="${td}">SSID broadcast on; hidden networks not supported</td><td class="${td}">A hidden network will never appear in the console's list</td></tr>
              <tr><td class="${td}">Unsecured, WEP, WPA or WPA2</td><td class="${td}">These are the security types the manual lists</td></tr>
              <tr><td class="${td}">Password is case-sensitive</td><td class="${td}">Use Show Password to check what you typed</td></tr>
              <tr><td class="${td}">Broadband recommended</td><td class="${td}">The manual says performance depends on connection speed</td></tr>
              <tr><td class="${td}">List may take several seconds to load</td><td class="${td}">Wait before deciding the network is missing</td></tr>
            </tbody>
          </table></div>
          <p>
            To make the console forget a network and start again, the Pro 9000 manual says to touch and
            hold the network name, then touch Forget. The Pro 5000 and Premier 1300 manuals give the same
            802.11b/g/n and SSID-broadcast requirements, and the Premier lists unsecured, WEP, WPA and
            WPA2 security.
          </p>
          <h3>5. You are signed out of iFIT</h3>
          <p>
            The setup sequences in the Pro 9000 and Pro 5000 manuals put the iFIT sign-in before the
            firmware check, and iFIT's factory-reset article ends with logging back in. If an update has
            dropped your login, sign back in from the Account settings. If your membership has lapsed, our
            page on whether you <a href="/can-you-use-proform-without-ifit/" class="text-[#0F62FE] font-medium">can use a ProForm without iFIT</a>
            explains what the console still does without one.
          </p>`,
    },
    {
      id: 'stuck-or-white-screen',
      heading: 'ProForm iFIT White Screen, Logo Loop or Stuck Update',
      html: `          <p>
            None of the manuals we read uses the words &ldquo;white screen&rdquo;, and we will not invent
            a fix they do not describe. What they and iFIT do describe is a clear escalation for a
            touchscreen that will not finish starting up, whatever colour it is stuck on.
          </p>
          <ol>
            <li><strong>Wait first.</strong> The manuals say the console may take a while to become ready after the key goes in, and a few minutes after an update. A screen that is still working through an update or a restart is not frozen.</li>
            <li><strong>Restart with the power switch.</strong> Use your manual's restart step: off, wait, then on or reset.</li>
            <li><strong>Full power cycle.</strong> Key out, switch off, unplug, wait, plug in, switch on. Our <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a> guide walks through this across iFIT brands.</li>
            <li><strong>iFIT's pinhole factory reset, on supported consoles only.</strong> iFIT's help article &ldquo;Factory Reset on Machine&rdquo; (updated 13 July 2022, published on NordicTrack's site) says it works only on the latest consoles: firmware 7.1 or later, and not on consoles with a USB or HDMI port.</li>
            <li><strong>Support.</strong> If the reset is not available for your console or does not work, contact the support listed on your manual's front cover, which is where the Pro 9000 manual sends you when its own steps run out.</li>
          </ol>
          <p>
            The pinhole reset, as iFIT describes it, needs a paperclip and a second person. Switch the
            treadmill off, find the pinhole on the side or back of the console, press and hold the
            paperclip in it, and have your helper switch the power on. When the screen lights up, remove
            the paperclip and wait for the iFIT logo and blue &ldquo;system recovery&rdquo; text. If the
            blue text does not appear, repeat the process.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">After a pinhole reset (iFIT help, 2022)</th>
                <th class="${th}">What to expect</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Boot screen</td><td class="${td}">Can take up to 30 minutes before setup starts; if longer, try the reset again</td></tr>
              <tr><td class="${td}">Setup questions</td><td class="${td}">Reconnect to Wi-Fi, choose units, choose time zone</td></tr>
              <tr><td class="${td}">Software</td><td class="${td}">Once Wi-Fi connects, the machine updates to the latest software, which can take a few minutes</td></tr>
              <tr><td class="${td}">Account</td><td class="${td}">Log in with your iFIT username and password</td></tr>
            </tbody>
          </table></div>
          <p>
            Two cautions. The pinhole reset erases the console's setup, so it is the last step, not the
            first. And it is a software recovery, so it cannot help with a console that has no power at
            all; a completely blank screen with no lights is more often the key, the power switch or a
            wiring connection, which our display guide covers. If a console has failed the same update
            more than once, note the model number, the version shown on the Maintenance or Equipment Info
            screen, and exactly where it stops before you contact support.
          </p>`,
    },
    {
      id: 'before-support',
      heading: 'What to Note Before You Contact Support',
      html: `          <p>
            If your update keeps failing, support will need to know which console and software you have.
            Each manual puts that information in a slightly different place:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What to note</th>
                <th class="${th}">Where to find it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Model number (PFTL or PETL)</td><td class="${td}">Front cover of the owner's manual; decal on the treadmill</td></tr>
              <tr><td class="${td}">Machine and app information (Pro 9000)</td><td class="${td}">Settings &gt; Equipment Info</td></tr>
              <tr><td class="${td}">Model and version information (Premier 1300)</td><td class="${td}">Gears button &gt; Maintenance (shown on the main maintenance screen)</td></tr>
              <tr><td class="${td}">Software version (575i)</td><td class="${td}">Press Settings; the display shows the software version number</td></tr>
              <tr><td class="${td}">Network details</td><td class="${td}">Network name, security type, whether it is hidden, router age</td></tr>
              <tr><td class="${td}">What happened</td><td class="${td}">Where the update stops, any message on screen, and what you have already tried</td></tr>
            </tbody>
          </table></div>
          <p>
            A short written log helps: the date, what you pressed, how long you waited and what the
            screen showed. It saves you repeating steps on a support call, and it makes it easier to tell
            a network problem (the update never starts or stalls at the same low point) from a console
            problem (it fails at the same point on a good connection, or after a restart).
          </p>
          <p>
            Stick to the steps in your manual and iFIT's own help articles. Unofficial workarounds shared
            online are not in any ProForm manual we read, and there is no way to know whether the next
            official update will undo them or what state they leave the console in.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'How do I update my ProForm treadmill?',
      a: `On an iFIT touchscreen, connect to Wi-Fi, open the settings, touch Maintenance and then Update (Firmware Update on older consoles). The update downloads and installs by itself, and the treadmill restarts when it is done. On a Bluetooth model, check for firmware updates in the iFIT app's settings instead.`,
    },
    {
      q: 'Where is the Maintenance menu on a ProForm?',
      a: `On the Pro 9000 it is under the menu button (three horizontal lines) &gt; Settings &gt; Maintenance. On the Pro 5000, touch your name in the upper-left corner, then the gears button. On the Premier 1300, touch the gears button near the lower-right corner of the screen.`,
    },
    {
      q: 'How long does a ProForm firmware update take?',
      a: `iFIT's help article says a Bluetooth update through the app may take 15 to 20 minutes. The Wi-Fi console manuals give no total time; they say the screen shows the progress and the console may need a few minutes to be ready after it restarts.`,
    },
    {
      q: 'Does a ProForm treadmill update automatically?',
      a: `iFIT's 2021 help article says machines connected to Wi-Fi receive updates automatically. The Premier 1300 manual lets you set an Update Time for automatic updates, while the Pro 9000 and Pro 5000 manuals tell you to check for updates regularly yourself. Bluetooth models notify you in the app.`,
    },
    {
      q: 'Can I unplug my ProForm during an update?',
      a: `No. Every manual that describes updates warns against it: the Pro 9000 says not to turn off or unplug the treadmill while firmware is being updated, and the Pro 5000 and Premier 1300 add not to remove the key. Doing so risks damaging the console.`,
    },
    {
      q: 'Why is my ProForm not working after an iFIT update?',
      a: `First let it finish restarting; if it does not restart, use your manual's power-switch restart. The manuals say updates can change how the console behaves slightly. Then calibrate the incline from Maintenance, recheck the Wi-Fi settings and sign back in to iFIT.`,
    },
    {
      q: 'How do I fix a ProForm iFIT screen stuck on white or the logo?',
      a: `Give it a few minutes, then restart with the power switch and try a full unplugged power cycle. On consoles with firmware 7.1 or later and no USB or HDMI port, iFIT's pinhole factory reset can recover it; the boot can take up to 30 minutes. If that fails, contact support.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Updating a ProForm',
  mistakesIntro: 'Updates are routine on a ProForm touchscreen. These four turn a routine job into a support call.',
  mistakes: [
    {
      title: 'Switching off a slow update',
      body: 'Every manual that describes updates warns that cutting the power or pulling the key mid-update can damage the console. Check the Wi-Fi from another device before touching the switch, and use the restart step only once the update has finished.',
    },
    {
      title: 'Following another model’s menu path',
      body: 'The Update button sits behind a menu button on the Pro 9000, behind your profile name and a gears button on the Pro 5000, and behind a lower-right gears button on the Premier 1300. Look up the manual for your PFTL or PETL model number.',
    },
    {
      title: 'Letting the tablet sleep on a Bluetooth update',
      body: 'iFIT says to keep the app open and the device near the treadmill for the 15 to 20 minutes an update takes. A phone that locks, walks away or drops Bluetooth fails the update. Plug it in and leave it in the holder.',
    },
    {
      title: 'Skipping incline calibration afterwards',
      body: 'The touchscreen manuals run Calibrate Incline straight after the firmware check in their setup steps, and the Pro 5000 lists calibration as the fix when the incline does not change correctly. Run it after an update, with nobody on the deck.',
    },
  ],
  relatedHeading: 'Related ProForm and iFIT Guides',
  related: [
    {
      kicker: 'Parent Guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Belts, incline, iFIT screens and breakers, sorted by symptom.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Fix',
      title: 'iFIT Treadmill Troubleshooting',
      blurb: 'Wi-Fi, firmware, Maintenance mode and the pinhole reset across iFIT brands.',
      url: '/ifit-treadmill-troubleshooting/',
    },
    {
      kicker: 'Fix',
      title: 'ProForm Treadmill Display Not Working',
      blurb: 'Batteries, safety key, wiring and frozen touchscreens, in order.',
      url: '/proform-treadmill-display-not-working/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'The power-switch reset, the 5-minute power cycle and the factory reset.',
      url: '/how-to-reset-proform-treadmill/',
    },
    {
      kicker: 'Guide',
      title: 'Can You Use a ProForm Without iFIT?',
      blurb: 'What the console still does without a membership.',
      url: '/can-you-use-proform-without-ifit/',
    },
    {
      kicker: 'Older Models',
      title: 'Old ProForm Treadmill Problems',
      blurb: 'Fixes from the manuals for older LCD ProForms.',
      url: '/old-proform-treadmill-problems/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Updating a ProForm touchscreen comes down to Wi-Fi, the Maintenance
            menu and patience.</strong> Connect the console, open Settings, touch Maintenance and then
            Update or Firmware Update, and leave the power and key alone until the treadmill restarts.
            Bluetooth models update from the iFIT app in 15 to 20 minutes, and basic LCD consoles have
            no update to install.`,
    `If the treadmill misbehaves afterwards, restart it with the power switch, calibrate the incline
            and recheck the Wi-Fi before anything drastic. Keep the pinhole factory reset for a console
            that will not start at all, and only if it meets iFIT's firmware 7.1 requirement. For faults
            that are not about software, our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm treadmill troubleshooting</a>
            guide and
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">iFIT troubleshooting guide</a>
            pick up where this page stops.`,
  ],
};
