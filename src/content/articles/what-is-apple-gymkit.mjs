const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'what-is-apple-gymkit',
  title: 'What Is Apple GymKit? How the Treadmill Tap Works and What Syncs',
  description:
    'Apple GymKit pairs an Apple Watch, or an iPhone on iOS 27, with a treadmill in one tap, so up to 6 metrics such as speed, distance and incline sync to it.',
  crumbLabel: 'What Is Apple GymKit?',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Explainer',
  updated: 'December 2026',
  updatedLong: 'December 17, 2026',
  published: '2026-12-17',
  modified: '2026-12-17',
  socialProof: '1.1k',
  h1: ['What Is', 'Apple GymKit?'],
  standfirst:
    'Apple GymKit is Apple\'s system for pairing an Apple Watch, and now an iPhone, directly with compatible cardio equipment such as treadmills. You hold the device to the machine\'s contactless reader, it taps and beeps, and the treadmill\'s own speed, distance and incline end up in your workout instead of an estimate from your wrist.',
  ctas: [
    { label: 'What GymKit Syncs', href: '#what-syncs' },
    { label: 'Workout Missing?', href: '#not-a-workout' },
  ],
  tags: ['apple gymkit', 'what is gymkit', 'gymkit treadmill', 'connects to apple watch', 'detect gym equipment', 'gymkit nfc'],
  stickyCta: { text: 'What GymKit Syncs', link: '#what-syncs' },
  lead: `GymKit is one of those Apple features many people use without knowing its name. If you have
          ever held a watch to a gym treadmill, felt a tap and watched your heart rate appear on the
          console, that was GymKit. This page explains what it actually is, how the tap pairing works,
          which numbers move in which direction, what you need on your wrist or in your pocket, which
          treadmill makers say they support it, and what to do when a GymKit run does not show up as a
          workout afterwards. Every Apple statement here comes from Apple's own pages, checked on
          17 December 2026.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Apple GymKit is a built-in Apple technology that pairs an Apple Watch, or an iPhone
            running iOS 27, with compatible cardio equipment in one tap, so the machine and your device
            share one workout.</strong> Apple's Apple Watch User Guide says the watch "can pair and sync
            data with compatible cardio equipment such as treadmills, ellipticals, indoor bikes, and
            more, providing you with more accurate information about your workout." This page explains
            the system itself; for the step-by-step pairing on any treadmill, and what to do when yours
            has no GymKit at all, see our guide on
            <a href="/how-to-connect-apple-watch-to-treadmill/" class="text-[#0F62FE] font-medium">how to connect apple watch to treadmill</a>.
          </p>
          <ul>
            <li><strong>How you spot it:</strong> compatible machines carry the words "Connects to Apple
            Watch" or "Connect to Apple Watch", according to Apple. There is no GymKit app to install.</li>
            <li><strong>How it pairs:</strong> you hold the device within a few centimeters of the
            machine's contactless reader, display facing it, until a gentle tap and a beep confirm the
            pairing. Bowflex calls that reader an NFC reader.</li>
            <li><strong>What syncs:</strong> when Apple announced GymKit in June 2017 it listed
            calories, distance, speed, floors climbed, incline and pace. Treadmill makers today list
            speed, distance, pace, calories, time and heart rate.</li>
            <li><strong>What you need:</strong> Detect Gym Equipment turned on (Settings, then Workout
            on the watch; Fitness, then your profile, then GymKit on an iPhone) and a machine with the
            label. Press Start and Stop on the treadmill, not on the watch.</li>
            <li><strong>Who supports it:</strong> mostly commercial gym brands. Among home treadmills,
            Horizon lists it for the 7.0 AT only, Bowflex for its T6, T9 and T16, and Life Fitness for
            the <a href="/life-fitness-run-cx-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Run CX</a> with the Track Connect 2.0 console.</li>
          </ul>
          <p>
            If a GymKit session did not appear as a workout, the usual causes are an Indoor Run already
            running on the watch, a connection that was never confirmed on the watch, or a workout
            started from an iPhone instead. All three are covered in the
            <a href="#not-a-workout" class="text-[#0F62FE] font-medium">troubleshooting section</a> below.
          </p>`,
    },
    {
      id: 'what-it-is',
      heading: 'What Apple GymKit Is, and Where It Came From',
      html: `          <p>
            GymKit is a link between Apple's software and the electronics inside a piece of gym
            equipment. It is not an app you download, a subscription or a gadget you buy. It lives
            inside watchOS (and now iOS) on one side and inside the console of a compatible machine on
            the other, and it only works when both sides have it.
           If you want trainer-led classes rather than tap pairing, our guide to <a href="/apple-fitness-plus-on-a-treadmill/" class="text-[#0F62FE] font-medium">using Apple Fitness+ on a treadmill</a> shows which screen to use, what the watch adds and what it costs.</p>
          <p>
            Apple introduced it on 5 June 2017, in its announcement of watchOS 4. The press release
            described GymKit as "a groundbreaking technology platform that will offer customers
            connected workouts with cardio equipment", and said users would be able to "pair their
            Apple Watch directly to treadmills, ellipticals, indoor bikes or stair steppers from global
            manufacturers such as Life Fitness and <a href="/technogym-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Technogym</a> with a simple tap." It called the data
            exchange an industry first: "data not previously communicated between smartwatch and
            fitness machine will sync seamlessly."
          </p>
          <p>
            The idea has not changed much since. What has changed is reach. In 2017 GymKit meant gym
            machines from commercial brands, and that is still where most of it is. A few home
            treadmills now carry it, and Apple's iPhone User Guide for iOS 27 adds a page called "Use
            gym equipment in Fitness on iPhone", which says that "with GymKit, your iPhone can pair and
            sync data with compatible gym equipment such as treadmills, ellipticals, indoor bikes, and
            more." In other words, you no longer strictly need a watch: an iPhone can be the device you
            tap.
          </p>
          <p>
            The key thing to understand is what problem GymKit solves. Without it, an Apple Watch on a
            treadmill has to guess how far you went, because there is no GPS movement indoors. With
            it, the treadmill simply tells the watch. That one change is why GymKit exists, and it is
            also the source of its one real weakness, which we come to in the accuracy section.
          </p>`,
    },
    {
      id: 'how-it-works',
      heading: 'How Apple GymKit Works on a Treadmill: The NFC Tap',
      html: `          <p>
            A GymKit session has two stages: a tap that identifies the device and the machine to each
            other, and a live link that carries numbers back and forth while you run.
          </p>
          <p>
            <strong>Stage 1: the tap.</strong> Apple's instructions describe a "contactless reader" on
            the equipment and tell you to hold the watch "within a few centimeters" of it "with the
            display facing the reader." The same short-range contactless technology is what lets you
            tap to pay, which is why distance matters so much: a few centimeters works, a few inches
            often does not. Bowflex's treadmill page calls the part an "NFC reader on the treadmill
            console". On most machines it sits near a printed tap symbol or the "Connects to Apple
            Watch" label.
          </p>
          <p>
            <strong>Stage 2: the live link.</strong> Once the tap succeeds, the devices keep talking
            for the rest of the workout without you holding the watch to anything. Apple does not
            publish the technical details of that link. Life Fitness, describing its Track Connect 2.0
            console, says its "enhanced Bluetooth" is what "enables pairing with an Apple Watch", so
            the console needs Bluetooth hardware as well as the reader. That is also why Life Fitness
            warns that the older Track Connect console does not support it: the hardware is not there.
          </p>
          <p>
            <strong>What you see.</strong> Apple says a gentle tap on your wrist and a beep confirm the
            pairing. Bowflex adds the watch side of the sequence for its T6, T9 and T16: the watch
            shows "Connect?", you press OK, then scroll to choose Indoor Run. Then, in Apple's words,
            "Press Start on the gym equipment to begin. Press Stop on the equipment to end the
            workout." The treadmill is in charge of the session from start to finish.
          </p>
          <p>
            <strong>On an iPhone</strong> the sequence is similar but not identical. Apple's iOS 27
            guide says to hold the iPhone within a few centimeters of the reader, tap Continue, choose
            the GymKit workout, then press Start on the equipment. To end it you go to the Fitness
            app, swipe up and tap End Workout. You can also start from the Fitness app's Workout tab,
            where GymKit sits at the bottom of the list. If you start from the Lock Screen, Apple notes
            you may need to unlock the phone.
          </p>
          <p>
            The practical takeaway: GymKit is a hardware feature. No setting on your watch or phone
            can add it to a treadmill that lacks the reader and the matching console software, and a
            Bluetooth logo on a console does not mean the machine has it.
          </p>`,
    },
    {
      id: 'what-syncs',
      heading: 'What Data GymKit Syncs Between Treadmill and Apple Watch',
      html: `          <p>
            This is the heart of the question "what does GymKit actually transfer". Apple's 2017 list
            and the makers' current lists overlap but are not identical, and each maker decides what
            its console sends. Here is what each source we read says, in its own words where
            possible.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Source (checked 17 Dec 2026)</th>
                <th class="${th}">Data it says GymKit syncs</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Apple, watchOS 4 announcement (5 June 2017)</td><td class="${td}">Calories, distance, speed, floors climbed, incline and pace</td></tr>
              <tr><td class="${td}">Horizon, 7.0 AT product page</td><td class="${td}">Calories, speed, distance, pace and time</td></tr>
              <tr><td class="${td}">Bowflex T16 Amazon listing</td><td class="${td}">Distance, calories, speed and heart rate</td></tr>
              <tr><td class="${td}">Apple Watch and iPhone User Guides</td><td class="${td}">Do not list fields; say the devices "pair and sync data" for "more accurate information about your workout"</td></tr>
            </tbody>
          </table></div>
          <p>
            Reading those together, the flow looks like this:
          </p>
          <ul>
            <li><strong>From the treadmill to your watch:</strong> belt speed, distance, pace and
            incline, plus elapsed time. These are things the machine knows directly. Floors climbed,
            on Apple's 2017 list, is more relevant to stair machines than to treadmills.</li>
            <li><strong>From your watch to the treadmill:</strong> your heart rate, so the console can
            show a continuous reading without you holding the <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium" data-autolink>pulse grips</a>. Bowflex's listing names
            heart rate among the synced data.</li>
            <li><strong>Calories:</strong> both sides have an opinion. Makers list calories as synced
            data, and Apple has said the result is "the most accurate measurements possible"; Apple
            does not say exactly how the two estimates are combined.</li>
          </ul>
          <p>
            What GymKit does not do is control the treadmill. Speed and incline stay on the console's
            buttons and dials; the watch records them, it does not set them. Nor does it carry your
            training plan, your music or any third-party app's data to the machine.
          </p>
          <p>
            The finished workout is saved by Apple's own Workout and Fitness apps, so it lands in Apple
            Health like any other workout. From there it can feed your Activity rings and any app you
            have allowed to read Health workouts, Strava included (see the Strava section below).
          </p>`,
    },
    {
      id: 'requirements',
      heading: 'GymKit Requirements: Watch, iPhone and Settings',
      html: `          <p>
            Apple's pages say less about exact versions than people expect. Here is what they do say,
            and what you can reasonably infer from them.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Device</th>
                <th class="${th}">Where to turn GymKit on</th>
                <th class="${th}">How to end the workout</th>
                <th class="${th}">Version Apple's guide covers</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Apple Watch</td><td class="${td}">Settings, Workout, Detect Gym Equipment</td><td class="${td}">Press Stop on the equipment</td><td class="${td}">GymKit has been part of watchOS since watchOS 4 (2017); current guide is watchOS 27</td></tr>
              <tr><td class="${td}">Apple Watch, detection off</td><td class="${td}">Open the Workout app first, then hold the watch to the reader</td><td class="${td}">Press Stop on the equipment</td><td class="${td}">Same guide</td></tr>
              <tr><td class="${td}">iPhone</td><td class="${td}">Fitness app, Summary, your picture or initials, GymKit, Detect Gym Equipment</td><td class="${td}">Fitness app, swipe up, End Workout</td><td class="${td}">iOS 27 iPhone User Guide</td></tr>
              <tr><td class="${td}">The treadmill</td><td class="${td}">Nothing to set: look for "Connects to Apple Watch"</td><td class="${td}">Its Stop button</td><td class="${td}">Depends on console and model year</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>On the watch.</strong> Apple's instruction is to "go to the Settings app on your
            Apple Watch, tap Workout, then turn on Detect Gym Equipment." If you would rather leave it
            off, Apple gives a second route: open the Workout app first, then hold the watch near the
            reader. Since Apple introduced GymKit with watchOS 4, any watch on a current watchOS has
            it; Apple's current guide does not list a minimum model for this feature.
          </p>
          <p>
            <strong>On the iPhone.</strong> The iPhone route appears in the iOS 27 edition of Apple's
            iPhone User Guide; we did not find the same page in the iOS 26 edition. Horizon's Amazon
            listing for the 7.0 AT says the same thing from the treadmill side: "Connect to Apple Watch
            and iPhone iOS 27." So if you want to tap your phone rather than a watch, update to iOS 27
            first, and check that the machine's maker says it works with iPhone too.
          </p>
          <p>
            <strong>Health details.</strong> Because the workout lands in Fitness and Health, keep your
            height and weight current in the Fitness app (Summary, your picture, Health Details), as
            Apple's settings page describes. That matters for calorie figures with or without GymKit.
          </p>
          <p>
            One thing you do not need: a subscription. GymKit is part of the operating system. Apple
            Fitness+ is a separate paid service, and you can use a GymKit machine without it.
          </p>`,
    },
    {
      id: 'which-brands',
      heading: 'Which Treadmills Support GymKit?',
      html: `          <p>
            Apple does not publish a list of compatible models. Its guidance is to look for the label
            on the machine. So the only honest way to say a treadmill supports GymKit is to read what
            its maker says. Here is what the makers' own pages and the 2017 Apple announcement say,
            as of 17 December 2026.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand or model</th>
                <th class="${th}">GymKit / Apple Watch connection</th>
                <th class="${th}">Where it is stated</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Life Fitness and Technogym (gym equipment)</td><td class="${td}">Named by Apple as launch manufacturers</td><td class="${td}">Apple watchOS 4 announcement, June 2017</td></tr>
              <tr><td class="${td}">Horizon 7.0 AT</td><td class="${td}">Yes: "Connects to Apple Watch and Samsung Galaxy Watch"</td><td class="${td}">Horizon comparison table</td></tr>
              <tr><td class="${td}">Horizon 7.4 AT and 7.8 AT</td><td class="${td}">No</td><td class="${td}">Same Horizon table</td></tr>
              <tr><td class="${td}">Bowflex T6, T9 and T16</td><td class="${td}">Yes: tap the watch on the console's NFC reader</td><td class="${td}">Bowflex T16 product page</td></tr>
              <tr><td class="${td}">Life Fitness Run CX, Track Connect 2.0 console</td><td class="${td}">Yes: "Apple Watch (Apple GymKit)"</td><td class="${td}">Life Fitness shop specifications</td></tr>
              <tr><td class="${td}">Life Fitness Run CX, older Track Connect console</td><td class="${td}">No ("not supported on Track Connect Console")</td><td class="${td}">Same Life Fitness page</td></tr>
            </tbody>
          </table></div>
          <p>
            Three patterns stand out. First, support is per model and sometimes per console, not per
            brand: Horizon's 7.0 AT has it and its more expensive siblings do not. Second, every home
            machine above pairs with Samsung Galaxy Watch as well, which suits mixed households.
            Third, the home list is short. Most home treadmills, including many from the biggest
            consumer brands, rely on their own app platforms instead.
          </p>
          <p>
            At the gym, GymKit is more common because the launch brands make commercial equipment.
            Even there, it depends on the console fitted to that particular machine, which is why two
            treadmills in the same row can behave differently. Our guide to
            <a href="/how-to-connect-apple-watch-to-planet-fitness-treadmill/" class="text-[#0F62FE] font-medium">connecting an Apple Watch to a Planet Fitness treadmill</a>
            shows how that plays out in one big chain, and
            <a href="/what-treadmills-do-gyms-use/" class="text-[#0F62FE] font-medium">what treadmills gyms use</a>
            covers the commercial makers.
          </p>
          <p>
            If you are shopping, our roundup of the
            <a href="/best-treadmills-for-apple-watch/" class="text-[#0F62FE] font-medium">best treadmills for Apple Watch</a>
            compares the home GymKit machines in full. The two cards below are the ones you can buy on
            Amazon today, shown only because their makers' own pages confirm the Apple Watch
            connection.
          </p>`,
    },
    {
      id: 'picks',
      heading: 'Two GymKit Treadmills You Can Buy on Amazon',
      products: true,
      html: `          <p>
            Not tested hands-on; these are picked because the manufacturer's own page states the Apple
            Watch tap-to-connect for the model, and the specifications come from the maker's page and
            the Amazon listing. Prices are as listed on 17 December 2026 and change often.
          </p>`,
    },
    {
      id: 'not-a-workout',
      heading: 'Why a GymKit Treadmill Session Does Not Appear as a Watch Workout',
      html: `          <p>
            This is the most frustrating GymKit problem: you tapped, you ran, and afterwards there is
            no workout on the watch, or there are two, or the distance is the watch's guess rather
            than the treadmill's. Apple's documentation does not have a troubleshooting article for
            it, but its instructions, and Bowflex's, point to the causes. Work through them in order.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">Likely cause</th>
                <th class="${th}">Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">No tap, no beep</td><td class="${td}">Detect Gym Equipment is off, or the watch is too far from the reader</td><td class="${td}">Turn it on (Settings, Workout), or open the Workout app first; hold the display within a few centimeters of the reader</td></tr>
              <tr><td class="${td}">Tap happened, but no workout saved</td><td class="${td}">The connection was never confirmed on the watch</td><td class="${td}">On Bowflex machines, press OK at "Connect?" and choose Indoor Run before pressing Start</td></tr>
              <tr><td class="${td}">Two workouts for one run</td><td class="${td}">An Indoor Run was already running when you tapped</td><td class="${td}">End or discard any watch workout before tapping; let the treadmill start the session</td></tr>
              <tr><td class="${td}">Workout ended early or oddly</td><td class="${td}">Ended on the watch instead of the machine</td><td class="${td}">Press Stop on the equipment, as Apple instructs</td></tr>
              <tr><td class="${td}">Workout is on the iPhone, not the watch</td><td class="${td}">You tapped the iPhone</td><td class="${td}">That is expected: the iPhone GymKit workout lives in the Fitness app; end it there with End Workout</td></tr>
              <tr><td class="${td}">Nothing happens on one machine only</td><td class="${td}">That console has no GymKit, or its reader has a fault</td><td class="${td}">Check for the "Connects to Apple Watch" label; try another machine and tell staff</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Order matters.</strong> Apple's sequence is: set Detect Gym Equipment, hold the
            watch to the reader, get the tap and beep, then press Start on the equipment. If you start
            an Indoor Run on the watch out of habit and tap afterwards, you are asking the watch to run
            two sessions for one run, and you can end up with a duplicate or with the watch's own
            estimate saved instead of the treadmill's figures.
          </p>
          <p>
            <strong>Stop on the machine.</strong> Apple's instruction is explicit: "Press Stop on the
            equipment to end the workout." Ending the session from the watch first can leave the two
            sides out of step. Let the treadmill finish, then check the summary on your wrist before
            you walk away.
          </p>
          <p>
            <strong>Check Low Power Mode.</strong> Apple says Low Power Mode on the watch turns off
            certain features and limits some cellular and Wi-Fi connections, and that you can set it to
            turn on for every workout under Settings, Workout. Apple does not say it affects GymKit, but
            if pairing stopped working around the time you enabled it, switching it off is a quick
            thing to rule out.
          </p>
          <p>
            <strong>Restart before you blame the machine.</strong> If a watch that used to pair with a
            treadmill suddenly does nothing, toggle Detect Gym Equipment off and on, and restart the
            watch. If the problem follows you to every GymKit machine, Apple Support is the next stop;
            if it is one machine only, the console is the likely culprit. Console-side Bluetooth faults
            are covered in our guide to a
            <a href="/treadmill-bluetooth-not-connecting/" class="text-[#0F62FE] font-medium">treadmill Bluetooth not connecting</a>.
          </p>`,
    },
    {
      id: 'fitness-plus',
      heading: 'GymKit During an Apple Fitness+ Treadmill Workout',
      html: `          <p>
            People often ask whether they can use GymKit and Apple Fitness+ at the same time, so that
            a Fitness+ Treadmill Run video plays while the treadmill feeds its numbers to the watch.
            The Apple pages we read on 17 December 2026 do not describe that combination, so we will
            not claim it works a particular way.
          </p>
          <p>
            What Apple does say is that Fitness+ treadmill workouts do not need special equipment.
            Apple's Fitness+ page lists Treadmill Run among its workout types and says "You can use any
            brand of equipment at home or in the gym." A Fitness+ treadmill class therefore runs on
            any treadmill, GymKit or not, with the watch measuring the session on its own.
          </p>
          <p>
            Fitness+ is a separate subscription from GymKit; GymKit itself costs nothing. If you own a
            GymKit treadmill and want both, check the treadmill's manual: some makers include their
            own steps for running a Fitness+ workout with the watch paired. Our
            <a href="/best-treadmills-for-apple-watch/" class="text-[#0F62FE] font-medium">Apple Watch treadmill roundup</a>
            notes which manuals do.
          </p>`,
    },
    {
      id: 'strava',
      heading: 'Can You Sync GymKit Treadmill Workouts to Strava?',
      html: `          <p>
            Yes, by the normal Apple Health route, and a GymKit session has an advantage here. Strava's
            help article on Apple Health (dated 21 September 2026, checked 17 December 2026) says that
            "only activities recorded with the native Apple Workout app within the past 30 days can
            sync to Strava", and that activities written to Health by another company's app will not.
            A GymKit session on the watch is recorded by Apple's own Workout app, which is exactly the
            kind Strava accepts, and it carries the treadmill's distance rather than the wrist's.
          </p>
          <p>
            To set it up in Strava: tap the settings icon on the You tab, then Manage Apps and Devices,
            Health, the plus icon and Connect, and enable Workouts &amp; Routes on the Health Access
            page. Then toggle Automatic Uploads on, or tap Import next to each activity.
          </p>
          <p>
            If an activity shows as imported but never appears, Strava says it may be a duplicate,
            because "Strava doesn't allow duplicate activities", so look for another activity with the
            same date and time. That is common when the watch and a treadmill app both record the same
            run. Pick one source of truth and switch the other off.
          </p>
          <p>
            Some makers also offer their own route to Strava that skips Apple Health. Life Fitness says
            the Track Connect 2.0 console can "sync directly with Strava with North Pole Engineering's
            GymTrakr app", and Horizon's comparison table says the 7.0 AT can "link your workout data
            with Strava and other tracking apps". Our list of
            <a href="/best-treadmills-that-sync-with-strava/" class="text-[#0F62FE] font-medium">treadmills that sync with Strava</a>
            covers those options, and the parent guide's Strava section walks through fixes for
            sessions that will not sync.
          </p>`,
    },
    {
      id: 'vs-others',
      heading: 'GymKit vs Bluetooth Heart Rate, FTMS Apps and an Indoor Run',
      html: `          <p>
            GymKit is one of four common ways a watch, a phone and a treadmill relate, and listings
            often blur them. This table puts them side by side.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Method</th>
                <th class="${th}">What connects to what</th>
                <th class="${th}">Where distance comes from</th>
                <th class="${th}">Works on any treadmill?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Apple GymKit</td><td class="${td}">Watch or iPhone to the treadmill console, by tap</td><td class="${td}">The treadmill</td><td class="${td}">No, only labelled machines</td></tr>
              <tr><td class="${td}">Bluetooth heart rate strap</td><td class="${td}">A chest strap to the console and/or your watch or phone</td><td class="${td}">Not involved (heart rate only)</td><td class="${td}">Only consoles that accept a strap</td></tr>
              <tr><td class="${td}">Bluetooth FTMS app link</td><td class="${td}">Treadmill to an app on a phone or tablet (Zwift, Peloton app, Kinomap)</td><td class="${td}">The treadmill, inside that app</td><td class="${td}">Only FTMS treadmills</td></tr>
              <tr><td class="${td}">Indoor Run or Indoor Walk</td><td class="${td}">Nothing; the watch works alone</td><td class="${td}">The watch's motion sensors</td><td class="${td}">Yes</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>GymKit vs a heart-rate strap.</strong> The two solve different problems. GymKit
            moves the treadmill's numbers to your watch and your heart rate to the console. A chest
            strap gives the console, and often your watch, a heart-rate signal that is usually steadier
            than a wrist sensor in hard intervals. You can want both. Our comparison of
            <a href="/chest-strap-vs-wrist-heart-rate/" class="text-[#0F62FE] font-medium">chest strap vs wrist heart rate</a>
            explains when the strap is worth it.
          </p>
          <p>
            <strong>GymKit vs FTMS.</strong> FTMS is an open Bluetooth standard for fitness machines
            that apps can read. Horizon's table lists "Bluetooth FTMS" as yes for the 7.0 AT, <a href="/horizon-7-4-at-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>7.4 AT</a>
            and 7.8 AT, but Apple Watch connection only for the 7.0 AT, which shows neatly that one does
            not imply the other. FTMS is for apps on your screen; our
            <a href="/zwift-treadmill-guide/" class="text-[#0F62FE] font-medium">Zwift treadmill guide</a>
            covers that side.
          </p>
          <p>
            <strong>GymKit vs an Indoor Run.</strong> This is the comparison that matters most to
            most people, because an Indoor Run works on every treadmill ever made. The gap is distance:
            GymKit takes the treadmill's figure, an Indoor Run estimates it from your arm swing and a
            stride model built from outdoor workouts. Apple says in its watchOS 27 notes that a
            redesigned pedometer model "uses new machine learning algorithms to help measure the
            distance of your treadmill runs and walks more precisely", so the gap may be narrower than
            it was. Apple also advises calibrating outdoors for about 20 minutes at each speed you
            use. The parent guide's calibration section has the full steps.
          </p>`,
    },
    {
      id: 'accuracy',
      heading: 'Is GymKit More Accurate? The Catch Nobody Mentions',
      html: `          <p>
            Apple pitched GymKit in 2017 as "resulting in the most accurate measurements possible with
            less device management", and for distance it usually is more consistent than a wrist
            estimate. But GymKit does not measure anything new. It hands your watch whatever the
            treadmill believes.
          </p>
          <p>
            If the console reads 6.0 mph and the belt is really moving at 5.8, every GymKit run will
            record the faster pace in your Fitness app and on Strava, confidently and permanently. A
            wrist estimate wanders from session to session; a treadmill calibration error repeats the
            same way every time. Gym machines are serviced on a schedule, and a home treadmill's belt
            can stretch and slip with use.
          </p>
          <p>
            So treat GymKit as consistent rather than perfect, and check the machine now and then. Our
            guide to whether
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">your treadmill speed is accurate</a>
            shows the marked-belt-and-stopwatch check, and
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration</a>
            covers putting it right. If you run on a non-GymKit treadmill and want better pace than the
            wrist estimate, a foot pod is the usual answer; see our
            <a href="/best-foot-pods-for-treadmill/" class="text-[#0F62FE] font-medium">best foot pods for treadmill running</a>.
          </p>
          <p>
            Heart rate is the other half. GymKit sends the watch's wrist reading to the console, so the
            number on the screen has the same strengths and limits as the optical sensor on your wrist.
            For heart-rate-zone training at high effort, a chest strap is still the steadier source.
          </p>`,
    },
    {
      id: 'worth-it',
      heading: 'Is GymKit Worth Choosing a Treadmill For?',
      html: `          <p>
            For gym users it is a free bonus: if the machine has the label, tap and go. For home buyers
            it is a convenience, not a reason on its own to spend more.
          </p>
          <ul>
            <li><strong>Worth weighting</strong> if you close your Activity rings every day, track your
            running in the Fitness app or on Strava, and want treadmill distance logged without
            correcting anything. It also suits households where several people use one treadmill, each
            with their own watch.</li>
            <li><strong>A nice extra</strong> if you mainly care about heart rate, which the watch
            records the same with or without GymKit.</li>
            <li><strong>Not a reason to replace a working treadmill.</strong> An Indoor Run plus an
            occasional distance correction does the same job on any machine.</li>
            <li><strong>Never a substitute for the basics.</strong> Deck length, motor, weight rating
            and warranty matter far more over the life of the machine.</li>
          </ul>
          <p>
            Before buying any treadmill for GymKit, confirm it on the maker's page for the exact model
            and console, as the Horizon and Life Fitness examples above show. "Bluetooth", "FTMS" or
            "works with Apple Health" on a listing is not the same thing.
          </p>`,
    },
  ],
  products: [
    {
      id: 'horizon-7-0-at',
      name: 'Horizon 7.0 AT',
      reviewUrl: '/horizon-7-0-at-treadmill/',
      category: 'Cheapest GymKit Treadmill on Amazon',
      badge: 'Lowest GymKit Price',
      priceRange: 'About $935 (Amazon, 17 Dec 2026)',
      specs: 'Apple Watch tap-to-connect · 20 x 60 in. running area · 0.5–12 mph · 15 incline levels · 325 lb max user weight · Bluetooth FTMS',
      pros: [
        "Horizon's comparison table marks Apple Watch and Samsung Galaxy Watch connection as yes for the 7.0 AT",
        'The Amazon listing also names iPhone on iOS 27 as a device you can connect',
        'Horizon says the tap syncs calories, speed, distance, pace and time',
        'QuickDial speed and incline controls, and Bluetooth FTMS for apps such as Peloton and Zwift',
      ],
      cons: [
        'Horizon\'s pricier 7.4 AT and 7.8 AT do not have the Apple Watch connection',
        'Horizon lists incline as 15 levels on its comparison table rather than a percentage',
        'Horizon\'s own site listed it at $1,099 against a $2,100 compare-at price on 17 Dec 2026, so check both',
      ],
      bottomLine:
        'The least expensive way we found to get GymKit at home, from a maker that says so plainly.',
      description:
        "Horizon is unusually clear about which of its treadmills support GymKit: its comparison table says yes for the 7.0 AT and no for the 7.4 AT and 7.8 AT, and the product page says to \"simply tap to connect your Apple Watch to the 7.0 AT treadmill to sync important metrics, including calories, speed, distance, pace, and time.\" Horizon's specification table gives a 20 by 60-inch running area, 0.5 to 12 mph, 15 incline levels, a 325 lb maximum user weight, a heart-rate receiver for Bluetooth straps plus hand grips, and an 8 5/8-inch step-on height. The Amazon listing adds \"Connect to Apple Watch and iPhone iOS 27\" and compatibility with Peloton, Strava and Zwift. Amazon listed it at $934.99 on 17 December 2026; Horizon's own store showed $1,099. Our full Horizon 7.0 AT review covers the rest of the machine.",
    },
    {
      id: 'bowflex-t16',
      name: 'Bowflex T16',
      reviewUrl: '/bowflex-t16-treadmill/',
      category: 'GymKit Treadmill With a Wider Deck',
      badge: 'Wider Deck',
      priceRange: 'About $2,150 (Amazon, 17 Dec 2026)',
      specs: 'Apple Watch tap-to-connect · 22 x 60 in. running deck · 0.5–12 mph · 15% incline · 375 lb max user weight · 16 in. HD touchscreen',
      pros: [
        "Bowflex's page gives the Apple Watch steps for the T6, T9 and T16: hold the watch to the console's NFC reader, press OK at \"Connect?\", choose Indoor Run",
        'A 22-inch-wide deck and a 375 lb rating, per the Amazon listing',
        'The listing says the watch link tracks distance, calories, speed and heart rate',
        'Lifetime frame and motor warranty, three years on mechanical parts and one year of labor, per Bowflex',
      ],
      cons: [
        'More than twice the Amazon price of the Horizon 7.0 AT for the same watch connection',
        'Bowflex\'s page says "Connect to Apple Watch" but does not use the word GymKit',
        'The touchscreen\'s full JRNY features need a separate membership',
      ],
      bottomLine:
        'For bigger runners who want the extra deck width and capacity; the watch connection itself is no better than on the 7.0 AT.',
      description:
        "Bowflex's T16 product page lists \"Connect to Apple Watch and Galaxy Watch\" and spells out the steps for its T6, T9 and T16 treadmills: hold the Apple Watch close to the NFC reader on the console, wait for a soft beep and a vibration, press OK when the watch shows \"Connect?\", then scroll to Indoor Run. The Amazon listing describes a 22 by 60-inch running deck, 0.5 to 12 mph, up to 15% motorized incline, a 375 lb user limit, a 16-inch HD touchscreen and syncing with Apple Watch or Samsung Galaxy Watch \"to track distance, calories, speed, and heart rate\". Bowflex lists a lifetime frame and motor warranty, three years on mechanical parts and one year of labor. Amazon listed it at $2,150.00 on 17 December 2026; Bowflex's own store showed $2,299. Buy it for the deck and screen, not for a better GymKit link.",
    },
  ],
  faqs: [
    {
      q: 'What is Apple GymKit?',
      a: `GymKit is Apple's built-in system for pairing an Apple Watch, or an iPhone on iOS 27, with compatible cardio equipment such as treadmills, ellipticals and indoor bikes. You hold the device to the machine's contactless reader, and the two share one workout. Apple introduced it with watchOS 4 in 2017.`,
    },
    {
      q: 'How does Apple GymKit work on treadmills with NFC?',
      a: `The treadmill console has a short-range contactless (NFC) reader. You hold your watch within a few centimeters of it, display facing the reader, until a tap and beep confirm the pairing, then press Start on the treadmill. After the tap the devices stay connected for the session; makers such as Life Fitness credit the console's Bluetooth for that link.`,
    },
    {
      q: 'What data does a GymKit treadmill transfer to Apple Watch?',
      a: `Apple's 2017 announcement listed calories, distance, speed, floors climbed, incline and pace. Horizon says its 7.0 AT syncs calories, speed, distance, pace and time, and Bowflex's T16 listing names distance, calories, speed and heart rate. Heart rate goes the other way, from the watch to the console.`,
    },
    {
      q: 'Why doesn\'t a GymKit treadmill session appear as a watch workout?',
      a: `Usually because an Indoor Run was already running when you tapped, the connection was not confirmed on the watch, or the workout was ended on the watch rather than with the treadmill's Stop button. If you tapped an iPhone instead, the workout lives in the iPhone's Fitness app. Tap before starting anything on the watch and end on the machine.`,
    },
    {
      q: 'Can you use an Apple Watch on a treadmill without GymKit?',
      a: `Yes. Start an Indoor Run or Indoor Walk in the Workout app. The watch records heart rate as usual and estimates distance from its motion sensors, which improves if you calibrate outdoors for about 20 minutes at each speed you use, as Apple advises.`,
    },
    {
      q: 'Can you sync GymKit treadmill workouts to Strava?',
      a: `Yes. A GymKit session is saved by Apple's own Workout app, and Strava says it can import Workout app activities from the past 30 days once you connect Apple Health and enable Workouts & Routes. Turn on Automatic Uploads, and watch for duplicates if another app also recorded the run.`,
    },
    {
      q: 'Do you need Apple Fitness+ to use GymKit?',
      a: `No. GymKit is part of watchOS and iOS and costs nothing. Fitness+ is a separate subscription, and Apple says its treadmill workouts work with any brand of equipment, GymKit or not.`,
    },
  ],
  mistakesHeading: 'Common GymKit Mistakes',
  mistakesIntro:
    'Each of these turns a two-second tap into a missing or doubled workout, and each has a simple fix.',
  mistakes: [
    {
      title: 'Starting an Indoor Run, then tapping',
      body: 'GymKit is meant to start the workout itself once you press Start on the treadmill. Starting an Indoor Run first and tapping afterwards can leave you with two overlapping sessions or the wrist estimate saved instead of the treadmill\'s figures. Tap first, with nothing running on the watch.',
    },
    {
      title: 'Ending the workout on the watch',
      body: 'Apple\'s instruction is to press Stop on the equipment to end the workout. Stopping from the watch first can leave the two sides out of step. Let the treadmill end it, then check the summary before you step off.',
    },
    {
      title: 'Treating Bluetooth or FTMS as GymKit',
      body: 'Horizon\'s own table shows three treadmills with Bluetooth FTMS and only one with the Apple Watch connection. Look for "Connects to Apple Watch" on the machine or the maker\'s page for that exact model and console before you buy or set up.',
    },
    {
      title: 'Assuming GymKit numbers are perfect',
      body: 'GymKit copies the treadmill\'s speed and distance into your watch. If the belt is mis-calibrated, every session records the same error. Check the belt speed now and then, especially on an older machine.',
    },
  ],
  relatedHeading: 'Related Apple Watch and Treadmill Guides',
  related: [
    {
      kicker: 'How-To',
      title: 'How to Connect Apple Watch to a Treadmill',
      blurb: 'GymKit in 3 steps, Indoor Run on any machine, calibration and Strava.',
      url: '/how-to-connect-apple-watch-to-treadmill/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Treadmills for Apple Watch',
      blurb: 'The home treadmills whose makers confirm GymKit, and how to check a listing.',
      url: '/best-treadmills-for-apple-watch/',
    },
    {
      kicker: 'How-To',
      title: 'Apple Watch at Planet Fitness',
      blurb: 'Which club consoles have GymKit and what to do when the tap fails.',
      url: '/how-to-connect-apple-watch-to-planet-fitness-treadmill/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Treadmills That Sync With Strava',
      blurb: 'Machines and apps that get treadmill runs onto Strava cleanly.',
      url: '/best-treadmills-that-sync-with-strava/',
    },
    {
      kicker: 'Heart Rate',
      title: 'Chest Strap vs Wrist Heart Rate',
      blurb: 'When a strap beats the watch sensor, and why it matters for intervals.',
      url: '/chest-strap-vs-wrist-heart-rate/',
    },
    {
      kicker: 'Fix',
      title: 'Treadmill Bluetooth Not Connecting',
      blurb: 'Console-side fixes when a treadmill will not pair with anything.',
      url: '/treadmill-bluetooth-not-connecting/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Apple GymKit is a built-in tap-to-pair link between an Apple
            Watch, or an iPhone on iOS 27, and compatible cardio equipment.</strong> Hold the device to
            the machine's contactless reader, press Start on the treadmill, and the treadmill's speed,
            distance, pace and incline go into your workout while your heart rate goes to the console.
            It needs the "Connects to Apple Watch" label on the machine and Detect Gym Equipment on your
            device, and nothing else: no app and no subscription.`,
    `Support is mostly on gym equipment; at home it is limited to specific models such as the
            Horizon 7.0 AT, Bowflex's T6, T9 and T16, and the Life Fitness Run CX with Track Connect 2.0.
            If a session goes missing, tap before starting anything on the watch and end it with the
            treadmill's Stop button. For the full pairing steps, and the Indoor Run method for every
            other treadmill, see
            <a href="/how-to-connect-apple-watch-to-treadmill/" class="text-[#5AA9FF] font-bold no-underline">how to connect an Apple Watch to a treadmill</a>.`,
  ],
};
