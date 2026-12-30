const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'nordictrack-incline-not-working',
  title: 'NordicTrack Incline Not Working: 4 Calibration Methods by Model',
  description:
    'Every NordicTrack manual we read with an incline fault entry gives 1 fix: calibrate it. The 4 ways to do that by console, T Series to X22i, and what comes next.',
  crumbLabel: 'NordicTrack Incline Not Working',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-25',
  modified: '2026-12-30',
  h1: ['NordicTrack Incline Not Working:', 'Calibration by Series, Stuck Levels and Decline'],
  standfirst:
    'In all eight NordicTrack manuals we read that have an incline entry in their troubleshooting table, the remedy is the same: calibrate the incline system. What differs is how you start it. Touchscreen T Series, Commercial and X-series machines use a Maintenance menu; LCD T Series consoles use a settings button; older consoles use a key sequence. If calibration will not start or finish, the manuals send you to support.',
  ctas: [
    { label: 'Calibrate Your Incline', href: '#calibrate' },
    { label: 'Find Your Model', href: '#by-model' },
  ],
  tags: [
    'nordictrack incline not working',
    'nordictrack treadmill incline not working',
    'nordictrack incline stuck',
    'nordictrack incline calibration',
    'nordictrack incline won\u2019t go down',
    'nordictrack decline not working',
  ],
  stickyCta: { text: 'Calibrate the Incline', link: '#calibrate' },
  lead: `NordicTrack treadmills and incline trainers are made by iFIT, and their owner&rsquo;s manuals are short and
          consistent about incline faults. The troubleshooting tables list a symptom headed &ldquo;The incline of the
          treadmill does not change correctly&rdquo; (or close to it), and the fix printed beside it is always to calibrate
          the incline system, with a page reference to the steps. This guide collects those steps from thirteen NordicTrack
          manuals, from the T 5 Series and T 6.5 S to the Commercial 1250, 1750, 2450 and 2950 and the X9i and Commercial
          X22i incline trainers, and sorts them by console so you can find yours. It also covers the things the manuals
          describe that look like faults but are not, the checks worth doing first, and what the manuals tell you to do when
          calibration does not help. We did not test any treadmill for this page. Each step is tied to the model number of
          the manual it comes from, so you can check it against your own.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If your NordicTrack incline is stuck, will not go up or down, or shows a level the deck is not at,
            calibrate the incline system. On touchscreen models, open the settings menu, touch Maintenance, then Calibrate
            Incline, then Begin. On LCD T Series consoles, press the settings button, find the calibration screen and press
            an Incline button. On older consoles, the manual gives a key sequence.</strong> The deck rises to its maximum
            incline, drops to its minimum and, on most models, returns to where it started. The console has then relearned
            where the deck is.
          </p>
          <ul>
            <li><strong>Clear the deck and the floor around it.</strong> Every manual we read that describes calibration
            says to keep pets, feet and other objects away while it runs, and to pull the key to stop it in an
            emergency.</li>
            <li><strong>Deck moving on its own at power-up?</strong> The Commercial 1250, Commercial <a href="/nordictrack-x22i-incline-trainer-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>X22i</a> and T 5 Series
            manuals say the incline &ldquo;may calibrate automatically&rdquo; when you switch on. Wait for the frame to
            stop before you step on.</li>
            <li><strong>Treadmill dead or cutting out?</strong> That is a power problem first: check the key, then the
            power switch near the cord, which the manuals say to leave for five minutes after it trips.</li>
            <li><strong>Calibration will not start or will not finish?</strong> No NordicTrack manual we read gives a
            further home fix. They point you to the support details on the front cover.</li>
          </ul>
          <p>
            This page is the NordicTrack-only version of our guide to a
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working</a>,
            which explains the motor, limit switches and wiring on any brand. For every other NordicTrack fault, start with
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack treadmill troubleshooting</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Symptom</th>
                <th class="${th}">Cause, per the manual</th>
                <th class="${th}">Fix</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Incline does not change correctly (stuck, wrong level, won&rsquo;t go up or down)</td><td class="${td}">Incline system needs calibrating</td><td class="${td}">Calibrate the incline for your console</td><td class="${td}">Troubleshooting tables: Commercial 1250, 1750, 2450, 2950, X22i; T 6.5 S; T 8.0</td></tr>
              <tr><td class="${td}">Deck rises and lowers by itself when switched on</td><td class="${td}">Automatic calibration at power-up</td><td class="${td}">Wait until the frame stops moving</td><td class="${td}">Commercial 1250, Commercial X22i, T 5 Series</td></tr>
              <tr><td class="${td}">Incline does not change when an iFIT program plays</td><td class="${td}">Calibration (older model); firmware (touchscreen models)</td><td class="${td}">Recalibrate; update firmware from Maintenance</td><td class="${td}">EXP1000; Commercial 2450 and 2950</td></tr>
              <tr><td class="${td}">Power does not turn on, or turns off during use</td><td class="${td}">Key, tripped power switch, cord, outlet</td><td class="${td}">Reinsert key; wait five minutes and press the switch in</td><td class="${td}">All models read</td></tr>
              <tr><td class="${td}">Incline will not calibrate</td><td class="${td}">Not stated</td><td class="${td}">Contact support with the model number</td><td class="${td}">Front-cover support details</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'calibrate',
      heading: 'How to Calibrate a NordicTrack Incline: 4 Methods',
      html: `          <p>
            Every NordicTrack calibration does the same job. The console drives the incline motor to the top of its travel
            and back down, so it learns where both ends are. The console keeps track of the deck by counting from those end
            points. If the count is lost, for instance when power is cut while the incline is moving or after the treadmill
            has been moved, the number on the screen and the real angle of the deck stop matching, and the incline can stop
            short, refuse to move or move in the wrong steps. How you start the calibration depends on the console. The
            thirteen manuals we read fall into four groups.
           Owners of the smaller models can check <a href="/can-you-use-nordictrack-t-series-without-ifit/" class="text-[#0F62FE] font-medium">whether you can use a NordicTrack T Series without iFIT</a>, model by model from the T Series 5 to the T Series 16, including which ones need a free account at first start. On older PowerTread models, our guide to <a href="/nordictrack-treadmill-error-codes/" class="text-[#0F62FE] font-medium">NordicTrack treadmill error codes</a> explains what E1, E6 and E20 to E24 mean model by model, word for word from NordicTrack's manuals. For full-size machines that climb to exactly 15%, our guide to the <a href="/best-treadmills-with-15-percent-incline/" class="text-[#0F62FE] font-medium">best treadmills with 15% incline</a> compares seven from $299.99 to $2,799.99, with what 15% means in degrees and feet climbed per mile.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console</th>
                <th class="${th}">How to start calibration</th>
                <th class="${th}">Manuals (model number)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">iFIT touchscreen</td><td class="${td}">Settings main menu &gt; Maintenance &gt; Calibrate Incline &gt; Begin, then Finish</td><td class="${td}">Commercial 1250 (NTL14124-INT.1), Commercial 1750 (NTL14010.4), Commercial 2450 (NTL19112.1), Commercial 2950 (NTL29012.0), Commercial X22i (NTL29221.16), X9i (24928.0), T 8.5 S (NETL13919.1), T 6.5 Si (NTL17919.5)</td></tr>
              <tr><td class="${td}">LCD with a settings button</td><td class="${td}">Settings button, page to the calibration screen, press an Incline button</td><td class="${td}">T 6.5 S (NTL17915-INT.3), T 5 Series (NTL17624.0)</td></tr>
              <tr><td class="${td}">Older LCD, key sequence</td><td class="${td}">Hold Stop and Speed increase while inserting the key, then Stop and an Incline button</td><td class="${td}">T 8.0 (29823.0)</td></tr>
              <tr><td class="${td}">Older console, key pull</td><td class="${td}">Press an Incline button, pull the key while the incline moves, reinsert it</td><td class="${td}">EXP1000 (NETL09901)</td></tr>
            </tbody>
          </table></div>
          <p>
            Find your model number on the sticker on the frame, not the name on the console, because NordicTrack reuses model
            names across years and console designs. Then follow the method below that matches it. The sequences look similar,
            but they are not interchangeable: pressing the wrong buttons at power-up can drop an LCD console into a service
            screen instead. If your console will not boot at all, fix that first with our guide on
            <a href="/how-to-reset-nordictrack-treadmill/" class="text-[#0F62FE] font-medium">how to reset a NordicTrack treadmill</a>.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Method 1: iFIT touchscreen (Maintenance menu)</h3>
          <ol>
            <li>End any workout and open the settings main menu. On the T 8.5 S, the manual then has you scroll to the
            Maintenance section.</li>
            <li>Touch <strong>Maintenance</strong>, then <strong>Calibrate Incline</strong>, then <strong>Begin</strong>.</li>
            <li>Step off and keep clear. The <a href="/nordictrack-commercial-2950-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Commercial 2950</a> manual says the treadmill rises to maximum incline, lowers to
            minimum and returns to its starting position.</li>
            <li>When it stops, touch <strong>Finish</strong>. <strong>Cancel</strong> takes you back to the maintenance menu
            without finishing (Commercial 1750, 2950, <a href="/nordictrack-x9i-incline-trainer-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>X9i</a>, T 8.5 S).</li>
            <li>Touch the back arrow to leave the menu.</li>
          </ol>
          <p>
            The newer manuals (Commercial 1250, Commercial X22i) put this at step 7 of the settings section, right after the
            firmware Update option. The older tablet-style consoles (Commercial 1750, 2450, 2950 and the X9i) call the same
            screen Maintenance Mode, and it also holds Firmware Update, Machine Info and, on the 2950 and X9i, a Keycodes
            screen that the manuals say is meant for service technicians to test buttons. The Commercial 1750 manual adds a
            Calibrate Speed option, with the warning to use it only if an authorized service representative tells you to.
            Leave speed calibration alone when the fault is the incline.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Method 2: LCD T Series with a settings button</h3>
          <p>From the T 5 Series manual (NTL17624.0):</p>
          <ol>
            <li>If a workout is selected, press <strong>Stop</strong> several times to get back to the main menu.</li>
            <li>Press the <strong>settings button</strong>. The first settings screen appears.</li>
            <li>Press <strong>Stop</strong> repeatedly to page through the screens until the letters <strong>CAL</strong>
            appear.</li>
            <li>Press the <strong>Incline increase or decrease</strong> button. The frame rises to maximum, lowers to minimum
            and returns to its starting position. Calibration is done when the treadmill stops moving.</li>
            <li>Press the settings button again to exit.</li>
          </ol>
          <p>
            The T 6.5 S manual (NTL17915-INT.3) differs in two details. You page through the optional settings screens with
            the <strong>increase button next to Enter</strong>, not with Stop, and you leave settings mode by
            <strong>removing the key</strong>. Pressing an Incline button on the calibration screen makes the treadmill rise
            to its maximum incline and return to the minimum. The same settings menu on both consoles also holds the units,
            the display contrast and a demo mode, which is the store-display setting that keeps the screen lit when you pull
            the key.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Method 3: older LCD consoles, key sequence</h3>
          <p>From the troubleshooting page of the T 8.0 manual (29823.0), under &ldquo;Incline does not change correctly&rdquo;:</p>
          <ol>
            <li>Hold down <strong>Stop</strong> and <strong>Speed increase</strong>, and insert the key into the console.</li>
            <li>Release Stop, then release Speed increase.</li>
            <li>Press <strong>Stop</strong>, then the <strong>Incline increase or decrease</strong> button. The treadmill
            rises to its maximum incline, then returns to its minimum.</li>
            <li>If calibration does not complete, press Stop again, then an Incline button again.</li>
            <li>When the incline is calibrated, remove the key.</li>
          </ol>
          <p>
            This is the same two-button sequence that the ProForm ZT6 manual prints, which we cover on our
            <a href="/proform-incline-not-working/" class="text-[#0F62FE] font-medium">ProForm incline not working</a>
            page. Other older ProForm consoles hold only Stop. Because the T 8.0 manual specifies both buttons, hold both on
            that model, and check your own manual before copying a sequence from any other machine.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Method 4: older consoles, key pull</h3>
          <p>
            The EXP1000 manual (NETL09901, an export edition with metric figures) prints the simplest method. Under
            &ldquo;Incline does not change correctly, or does not change when iFIT.com CDs and videos are played&rdquo;, it
            says: with the key in, press one of the Incline buttons; while the incline is changing, remove the key; after a few
            seconds, reinsert it. The treadmill rises to maximum incline and returns to minimum, which recalibrates it. Only
            use this on a console whose manual gives it. On a modern console, pulling the key mid-move simply stops the
            incline.
          </p>
          <p>
            <strong>In every case:</strong> nobody on the deck, nothing under it, and the key within reach. Once the incline
            works again, our general guide to
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration</a> shows how to check
            the grade at 0% with a level and how to check belt speed yourself.
          </p>`,
    },
    {
      id: 'by-model',
      heading: 'By Series: T Series, Commercial and X-Series',
      html: `          <p>
            Here is what each manual we read says, model by model. Page numbers are the manual&rsquo;s own. If your model is
            not listed, the console type is the best guide: any NordicTrack with an iFIT touchscreen we found uses Method 1,
            and the LCD consoles vary.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model (manual number)</th>
                <th class="${th}">Console</th>
                <th class="${th}">Where calibration is</th>
                <th class="${th}">Auto-calibration noted?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">T 5 Series (NTL17624.0)</td><td class="${td}">LCD with settings button</td><td class="${td}">Settings mode, CAL screen, p. 18</td><td class="${td}">Yes</td></tr>
              <tr><td class="${td}">T 6.5 S (NTL17915-INT.3)</td><td class="${td}">LCD with settings button</td><td class="${td}">Settings mode, step 2, p. 23</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">T 6.5 Si (NTL17919.5)</td><td class="${td}">Touchscreen</td><td class="${td}">Maintenance, p. 26</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">T 8.5 S (NETL13919.1)</td><td class="${td}">Touchscreen</td><td class="${td}">Settings &gt; Maintenance, step 4, p. 26</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">T 8.0 (29823.0)</td><td class="${td}">LCD</td><td class="${td}">Key sequence, troubleshooting p. 27</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">Commercial 1250 (NTL14124-INT.1)</td><td class="${td}">iFIT touchscreen</td><td class="${td}">Maintenance, step 7, p. 27</td><td class="${td}">Yes</td></tr>
              <tr><td class="${td}">Commercial 1750 (NTL14010.4)</td><td class="${td}">Touchscreen tablet</td><td class="${td}">Maintenance Mode, p. 26</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">Commercial 2450 (NTL19112.1)</td><td class="${td}">Touchscreen tablet</td><td class="${td}">Maintenance Mode, step 4, p. 29</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">Commercial 2950 (NTL29012.0)</td><td class="${td}">Touchscreen tablet</td><td class="${td}">Maintenance Mode, step 4, p. 31</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">X9i incline trainer (24928.0)</td><td class="${td}">Touchscreen tablet</td><td class="${td}">Maintenance Mode, p. 26</td><td class="${td}">Not stated</td></tr>
              <tr><td class="${td}">Commercial X22i (NTL29221.16)</td><td class="${td}">iFIT touchscreen</td><td class="${td}">Maintenance, p. 23</td><td class="${td}">Yes</td></tr>
              <tr><td class="${td}">EXP1000 (NETL09901)</td><td class="${td}">Older LED console</td><td class="${td}">Key pull, troubleshooting p. 24</td><td class="${td}">Not stated</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>T Series.</strong> The T Series spans two very different consoles. The current LCD models (T 5 Series,
            T 6.5 S) use a settings button, while the touchscreen versions (T 6.5 Si, T 8.5 S) use the Maintenance menu.
            The T 6.5 S troubleshooting table points straight to &ldquo;step 2 on page 23&rdquo; for an incline that does not
            change correctly. If you are not sure which T Series you own, our
            <a href="/nordictrack-t-series-treadmill/" class="text-[#0F62FE] font-medium">NordicTrack T Series review</a>
            explains the line-up.
          </p>
          <p>
            <strong>Commercial 1250, 1750, 2450 and 2950.</strong> All four manuals print the same troubleshooting entry and
            the same remedy: calibrate the incline system, with a pointer to the Maintenance steps. The 1250 manual we read is
            a recent iFIT edition, with Maintenance as one item in the settings menu; the 1750, 2450 and 2950 manuals we read
            are older tablet editions with a separate Maintenance Mode screen. Newer editions of the same model names may look
            different, which is another reason to check the model number. The 1750 manual also says to calibrate the incline
            before you use the incline buttons for the first time.
          </p>
          <p>
            <strong>X-series incline trainers.</strong> The X9i and Commercial X22i manuals use the same Maintenance path. What
            sets these machines apart is their size and travel. The X9i manual asks for the incline to be set to 40 percent
            before any belt tension or centring adjustment, and gives a belt lift of 3 to 4 inches (8 to 10 cm) at each edge,
            not the 2 to 3 inches the treadmill manuals give. The Commercial X22i manual says to insert the key and raise the
            incline to the maximum level before moving the trainer, then pull the key and unplug it; it gives no reason for
            the step, and moving it takes two or three people. Both manuals ask for at least 8 ft (2.4 m) of clearance behind
            the trainer and 2 ft (0.6 m) on each side.
          </p>`,
    },
    {
      id: 'before-calibrating',
      heading: 'Checks to Do Before You Calibrate',
      html: `          <p>
            Calibration resets where the console thinks the deck is. It cannot help a treadmill that has no power, cuts out,
            or has something in the way. These checks come from the same manuals, and they take a few minutes.
          </p>
          <ol>
            <li><strong>The key is fully in.</strong> The NordicTrack troubleshooting tables we read list the key under &ldquo;The power
            does not turn on&rdquo;: after plugging in the cord, make sure the key is inserted. For the power turning off
            during use, the fix includes removing the key and reinserting it. Our guide to a
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">safety key not working</a>
            covers a key that will not register.</li>
            <li><strong>The power switch has not tripped.</strong> The switch on the frame near the power cord doubles as a
            breaker. If it sticks out, it has tripped. The manuals say to wait five minutes, then press it back in. If the
            power keeps cutting out, they say to unplug the cord, wait five minutes and plug it back in. An incline that
            stops halfway because the treadmill lost power will usually need calibrating afterwards.</li>
            <li><strong>The outlet and surge suppressor suit the treadmill.</strong> The Commercial 1750, 2450 and 2950 and
            X9i manuals say to use a surge suppressor that meets the manual&rsquo;s specifications, plugged into a properly
            grounded outlet. The 1750, 2950 and X9i manuals add that the machine is not compatible with GFCI-equipped
            outlets and may not be compatible with AFCI-equipped ones, and the 2450 manual also warns about GFCI and AFCI
            outlets. The Commercial X22i manual says that if it is on an AFCI outlet and the breaker trips
            repeatedly, an arc filter is available. Our
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector guide</a>
            explains the ratings.</li>
            <li><strong>No long extension cord.</strong> The Commercial 1250 and T 6.5 S manuals allow only a 3-conductor,
            14-gauge extension cord no longer than 5 ft (1.5 m). A long, thin cord can starve the motors under load.</li>
            <li><strong>The deck is fully down and unfolded.</strong> On folding models, the manuals say to set the incline
            to 0% (Commercial 1250, 2450, 2950; T 6.5 S; <a href="/nordictrack-c-990-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>C 990</a>) or its lowest position (T 8.0, EXP1000) before folding, to
            avoid damage; the EXP1000 manual warns that skipping it may permanently damage the treadmill. If someone folded
            yours at an incline, unfold it, latch it down and calibrate before you assume a part has failed. Our guide on
            <a href="/how-to-fold-a-treadmill/" class="text-[#0F62FE] font-medium">how to fold a treadmill</a> covers the latch.</li>
            <li><strong>Nothing is under the frame.</strong> Calibration runs the deck to its lowest point. Clear anything
            under the base, and keep children and pets away: the X22i manual says children under 16, and the X9i manual
            children under 12.</li>
          </ol>
          <p>
            If the console itself is frozen or blank, sort that out before calibrating. A full power cycle and the reset
            options for iFIT consoles are in our
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT treadmill troubleshooting</a>
            guide.
          </p>`,
    },
    {
      id: 'power-up',
      heading: 'Deck Rising by Itself When You Switch On',
      html: `          <p>
            One of the most common reasons owners search for a NordicTrack incline problem is the deck moving on its own the
            moment the treadmill powers up: it climbs to the top, drops to the bottom and settles. That is described in three
            of the manuals we read. The Commercial 1250, Commercial X22i and T 5 Series manuals each say the incline system
            may calibrate automatically when you turn on the treadmill, and to wait until the frame stops moving before you
            use it.
          </p>
          <p>
            So a single sweep at power-up is the treadmill doing its own calibration. It is not a fault, and it should not be
            interrupted by stepping on or pulling the key unless something is in the way. Wait it out. If it happens every
            time and the incline then works normally, there is nothing to fix.
          </p>
          <p>
            It is worth acting on if the sweep never finishes, the deck stops partway and stays there, or the motor runs with
            the deck not moving. Then do the checks above, run a calibration from the menu or button sequence for your
            console, and if that fails too, contact support. A motor that hums with the deck still, or a deck that jerks, is
            not something the manuals ask owners to diagnose. Our
            <a href="/treadmill-incline-motor-replacement-cost/" class="text-[#0F62FE] font-medium">incline motor replacement cost</a>
            guide explains what a repair involves if it comes to that.
          </p>
          <p>
            The manuals we read do not say how often automatic calibration happens or what triggers it. They say only that it
            &ldquo;may&rdquo; happen at power-up. If yours does it now and not before, the most likely change is a firmware
            update or a power interruption, but no manual says so, so treat that as a guess, not a rule.
          </p>`,
    },
    {
      id: 'stuck-levels',
      heading: 'Stuck at One Level, Won\u2019t Go Up or Down, or Decline Not Working',
      html: `          <p>
            Owners describe incline faults in many ways: stuck at 3%, won&rsquo;t go above 10%, won&rsquo;t come back down
            to zero, goes up but not down, the screen says 5% while the deck looks flat, or decline that will not go below
            zero on a Commercial model. The NordicTrack manuals do not split these up. They file them all under one symptom,
            the incline not changing correctly, and give one remedy: calibrate. That reflects how the system works. The
            console does not measure the angle directly; it counts from the end points it learned last time. If the count is
            off, every one of those symptoms can follow.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">What the manuals tell you to do</th>
                <th class="${th}">If calibration does not fix it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Stuck at one level</td><td class="${td}">Calibrate the incline system</td><td class="${td}">Support; likely motor, wiring or controller</td></tr>
              <tr><td class="${td}">Will not go all the way up</td><td class="${td}">Calibrate; check nothing blocks the deck</td><td class="${td}">Support</td></tr>
              <tr><td class="${td}">Will not come back down to 0%</td><td class="${td}">Calibrate; clear under the frame</td><td class="${td}">Support; do not fold it raised</td></tr>
              <tr><td class="${td}">Screen and deck disagree</td><td class="${td}">Calibrate</td><td class="${td}">Check grade at 0% with a level</td></tr>
              <tr><td class="${td}">Decline will not go below zero</td><td class="${td}">Calibrate (it sets both ends of travel)</td><td class="${td}">Confirm your model has decline</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Decline.</strong> Several NordicTrack consoles have Incline/Decline buttons, including the Commercial 2950
            and the X9i. None of the manuals we read prints a separate decline fault, and none gives a numeric range, so we
            do not list ranges here. Calibration sends the deck to both its maximum and its minimum, so on a decline model it
            relearns the bottom of the range too. Before you treat missing decline as a fault, check that your model and
            edition actually have it.
          </p>
          <p>
            <strong>After a move or reassembly.</strong> If the incline stopped working after the treadmill was moved,
            disassembled or folded, calibrate before anything else. For a deeper look at the wiring at the upright and the
            base that can be disturbed by a move, see the general
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">incline troubleshooting guide</a>;
            the NordicTrack manuals we read do not give an owner procedure for checking those connectors, so unplug the
            treadmill before you look, and stop if it means opening the motor hood under warranty.
          </p>
          <p>
            <strong>Speed reading wrong at the same time.</strong> That is a different part. The Commercial 1750, X9i, T 8.0
            and EXP1000 manuals deal with an incorrect speed reading by checking the reed switch next to the magnet on the
            drive pulley, which should have a gap of about 1/8 in. (3 mm). That fixes the speed and distance display, not the
            incline.
          </p>`,
    },
    {
      id: 'ifit',
      heading: 'iFIT Workouts and Firmware: When the Incline Does Not Follow',
      html: `          <p>
            On an iFIT model, the incline can move without you touching it, because a trainer-led workout or a map route is
            controlling it. That is the workout doing its job, not a fault, and our
            <a href="/nordictrack-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">NordicTrack troubleshooting guide</a>
            explains how to override it. The reverse problem, a workout that should move the incline but does not, is where the
            manuals have something specific to say.
          </p>
          <ul>
            <li><strong>Touchscreen Commercial models.</strong> The Commercial 2950 manual lists &ldquo;The iFit workouts do not
            function correctly&rdquo; with one fix: make sure the treadmill has the most current firmware, using the Firmware
            Update option in Maintenance Mode. The Commercial 2450 manual has the same entry for &ldquo;The iFit mode does not
            function correctly&rdquo;.</li>
            <li><strong>Firmware updates.</strong> The touchscreen manuals we read warn not to switch off, unplug or (on the
            older tablets) remove the key during an update, because it can damage the treadmill. When an update finishes, the console should turn off
            and on again by itself; if it does not, the manuals say to set the power switch to off, wait several seconds, then
            set it to reset, and allow a few minutes for the console to be ready. The Commercial 1250 and 2950 manuals also note that updates may
            slightly change how the console works.</li>
            <li><strong>Older iFIT-compatible consoles.</strong> The EXP1000 manual files &ldquo;does not change when iFIT.com
            CDs and videos are played&rdquo; with the incline fault, and the fix is the key-pull recalibration in Method 4.</li>
          </ul>
          <p>
            A sensible order on a touchscreen model, then, is: confirm the incline buttons work in manual mode; calibrate from
            Maintenance if they do not; update firmware if the incline works by hand but not in iFIT workouts. If manual mode
            is fine and only one workout misbehaves, the problem is in that workout, not the treadmill. More on Wi-Fi, frozen
            screens and the pinhole reset is in our
            <a href="/ifit-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">iFIT troubleshooting guide</a>.
          </p>`,
    },
    {
      id: 'error-messages',
      heading: 'Incline Error Messages: What the Manuals Print',
      html: `          <p>
            Owners often look for an incline error code on a NordicTrack. None of the thirteen manuals we read prints an
            incline error code or fault message in its troubleshooting section. They are organised by symptom (&ldquo;The
            incline of the treadmill does not change correctly&rdquo;), not by code. We do not reproduce code lists from other
            sites here, because a code from one console design does not reliably mean the same thing on another, and acting on
            the wrong one can mean buying a part you do not need.
          </p>
          <p>Two things on a NordicTrack screen can look like errors but are not:</p>
          <ul>
            <li><strong>CAL.</strong> On the T 5 Series, CAL is the name of the incline calibration screen in settings mode.
            It is where you start calibration, not a message that something has failed.</li>
            <li><strong>A lit display after the key is out.</strong> The Commercial 1750, 2450 and 2950, X9i and T 6.5 S
            manuals all describe a display demo mode for store displays that keeps the screen lit after you remove the key.
            The 1750 and 2450 manuals say to hold Stop for a few seconds to turn it off; the others point to the settings
            mode.</li>
          </ul>
          <p>
            If your console shows a message during an incline change that the manual does not explain, write down the exact
            text and when it appears, take a short video, and give both to support with your model number. The general
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working</a>
            guide explains what incline errors usually point to across brands.
          </p>`,
    },
    {
      id: 'support',
      heading: 'When Calibration Fails: Support and Repair',
      html: `          <p>
            The NordicTrack manuals stop at calibration. For a treadmill that still will not run after the power checks, they
            say to see the front cover of the manual for help, which is where the support details are printed. The Commercial
            X22i manual we read gives them directly: contact support at my.iFIT.com, scan the QR code, or call
            1-833-680-IFIT (1-833-680-4348). Older manuals give the support details of their time, so use the most current
            route on your own manual or NordicTrack&rsquo;s site.
          </p>
          <p>Contact support rather than carrying on yourself when:</p>
          <ul>
            <li>Calibration will not start, stops partway, or finishes and the incline still does not move correctly.</li>
            <li>The incline motor hums, clicks or runs with the deck not moving.</li>
            <li>The power switch trips every time the incline moves.</li>
            <li>There is a burning smell, or the deck moves when it should not.</li>
            <li>The treadmill may be under warranty. Opening the motor hood or replacing parts yourself can complicate a
            claim, so read the warranty first.</li>
          </ul>
          <p><strong>Have this ready:</strong></p>
          <ul>
            <li>The model number and serial number from the frame decal.</li>
            <li>Proof of purchase and the date.</li>
            <li>What you have already done: key check, power switch, calibration (and what happened when you tried it).</li>
            <li>A short phone video of the incline fault and of a calibration attempt.</li>
            <li>The firmware version shown in Machine Info on a touchscreen model.</li>
          </ul>
          <p>
            Out of warranty, the arithmetic is the same as for any treadmill: part plus labour against what the machine is
            worth. Our
            <a href="/nordictrack-treadmill-repair/" class="text-[#0F62FE] font-medium">NordicTrack treadmill repair</a>
            guide covers what repairs typically involve. The manuals also say to use only manufacturer-supplied replacement
            parts, which matters for incline motors and controllers that must match your model number.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Where This Guide Comes From',
      html: `          <p>
            We did not test any treadmill for this guide. Every procedure comes from a NordicTrack owner&rsquo;s manual,
            read through the manual archive manualslib.com on 25 December 2026:
          </p>
          <ul>
            <li>Settings or Maintenance pages and troubleshooting pages for the Commercial 1250 (NTL14124-INT.1), Commercial
            1750 (NTL14010.4), Commercial 2450 (NTL19112.1), Commercial 2950 (NTL29012.0), Commercial X22i (NTL29221.16), X9i
            (24928.0), T 5 Series (NTL17624.0), T 6.5 S (NTL17915-INT.3), T 6.5 Si (NTL17919.5), T 8.5 S (NETL13919.1),
            T 8.0 (29823.0) and EXP1000 (NETL09901).</li>
            <li>The folding instruction from the C 990 manual (NTL19814.0). The parts of that manual we could read did not
            include an incline calibration procedure, so it is not in the method table.</li>
          </ul>
          <p>
            We did not use nordictrack.com or iFIT&rsquo;s support site, which we could not load. Where the manuals do not give
            a figure, such as incline and decline ranges, we have left it out. If NordicTrack publishes a newer procedure for
            your model, follow it. The Commercial X22i manual cross-references the calibration as step 6 on page 23, while the
            page itself numbers it step 7; the steps are the same.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why is my NordicTrack incline not working?',
      a: `The manuals give one fix for an incline that does not change correctly: calibrate the incline system. Check first that the key is in and the power switch near the cord has not tripped. If calibration will not start or finish, contact support with your model number.`,
    },
    {
      q: 'How do I calibrate the incline on my NordicTrack treadmill?',
      a: `On touchscreen models, open the settings menu, touch Maintenance, then Calibrate Incline, then Begin, and touch Finish when the deck stops. On LCD T Series models, press the settings button, page to the calibration screen (CAL on the T 5 Series) and press an Incline button. Older consoles use a key sequence printed in their manual.`,
    },
    {
      q: 'How do I reset the incline on a NordicTrack treadmill?',
      a: `Resetting the incline means calibrating it, which makes the deck rise to its maximum, drop to its minimum and relearn both ends. If the whole treadmill is unresponsive, do a power reset first: remove the key, switch off, unplug, wait, then plug in and switch on.`,
    },
    {
      q: 'Why does my NordicTrack incline go up by itself when I turn it on?',
      a: `The Commercial 1250, Commercial X22i and T 5 Series manuals say the incline may calibrate automatically at power-up. Wait for the frame to stop moving before you use it. It is only a fault if the sweep never finishes or the deck stops partway.`,
    },
    {
      q: 'Why is my NordicTrack stuck on an incline?',
      a: `Usually the console has lost track of the deck position, often after a power cut while the incline was moving. Clear anything under the frame, then calibrate. If the deck still will not come down, do not fold it raised; the manuals say to set the incline to zero or its lowest position before folding.`,
    },
    {
      q: 'Does NordicTrack have incline error codes?',
      a: `None of the thirteen NordicTrack manuals we read prints an incline error code. Their troubleshooting tables are organised by symptom. If your console shows a message during an incline change, note the exact text and when it appears and give it to support with your model number.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Fixing a NordicTrack Incline',
  mistakesIntro: 'Most NordicTrack incline faults end with a calibration. These four make them take longer or cost more.',
  mistakes: [
    {
      title: 'Copying a calibration sequence from another model',
      body: 'The T 8.0 holds Stop and Speed increase while inserting the key; the EXP1000 pulls the key while the incline moves; touchscreens use the Maintenance menu. Check the model number on the frame and follow your own manual.',
    },
    {
      title: 'Treating the power-up sweep as a fault',
      body: 'Several manuals say the incline may calibrate automatically when you switch on. Stepping on or pulling the key mid-sweep can leave it half done. Wait for the frame to stop before you use it.',
    },
    {
      title: 'Folding the deck with the incline raised',
      body: 'The manuals say to set the incline to zero or its lowest position before folding, and the EXP1000 manual warns it can cause permanent damage. Lower it first, or calibrate before folding if it will not come down.',
    },
    {
      title: 'Ordering an incline motor before calibrating',
      body: 'Every incline entry in the manuals we read starts and ends with calibration. Rule that out, along with the key, the power switch and the outlet, before paying for a motor or controller.',
    },
  ],
  relatedHeading: 'Related Incline and NordicTrack Guides',
  related: [
    {
      kicker: 'All brands',
      title: 'Treadmill Incline Not Working',
      blurb: 'The motor, limit switches, wiring and calibration on any treadmill.',
      url: '/treadmill-incline-not-working/',
    },
    {
      kicker: 'Sister brand',
      title: 'ProForm Treadmill Incline Not Working',
      blurb: 'Three calibration methods by console, from ten ProForm manuals.',
      url: '/proform-incline-not-working/',
    },
    {
      kicker: 'Fixes',
      title: 'NordicTrack Treadmill Troubleshooting',
      blurb: 'Safety key, reset breaker, iFIT screens, belt and incline faults.',
      url: '/nordictrack-treadmill-troubleshooting/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a NordicTrack Treadmill',
      blurb: 'The power switch, a clean power cycle and console resets, in order.',
      url: '/how-to-reset-nordictrack-treadmill/',
    },
    {
      kicker: 'Calibration',
      title: 'Treadmill Calibration',
      blurb: 'Check belt speed, incline at zero and your watch pace yourself.',
      url: '/treadmill-calibration/',
    },
    {
      kicker: 'Walking pads',
      title: 'Walking Pad Incline Not Working',
      blurb: 'Auto-incline walking pads: lift motors, remotes and fixed ramps.',
      url: '/walking-pad-incline-not-working/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Calibrate the incline for your exact console.</strong> Every NordicTrack manual we read
            with an incline entry gives that one fix. Touchscreens use Maintenance, then Calibrate Incline, then Begin; LCD T
            Series consoles use the settings button; older consoles use the key sequence in their own manual. Check the key,
            the power switch and the outlet first, and clear everything from under the frame.`,
    `A deck that sweeps up and down at power-up is calibrating itself, so wait for it. If calibration will not start or
            finish, or the motor runs without the deck moving, stop and contact support with your model number, serial number
            and a video. Our
            <a href="/treadmill-incline-not-working/" class="text-[#5AA9FF] font-bold no-underline">treadmill incline not working</a>
            guide covers the parts behind the fault, and the
            <a href="/proform-incline-not-working/" class="text-[#5AA9FF] font-bold no-underline">ProForm incline guide</a>
            covers the sister brand&rsquo;s consoles.`,
  ],
};
