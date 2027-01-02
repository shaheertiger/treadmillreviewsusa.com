const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'proform-treadmill-wont-turn-on',
  title: "ProForm Treadmill Won't Turn On: Safety Key, Breaker, Outlet",
  description:
    "A ProForm that won't turn on is usually 1 of 3 things: the outlet or surge suppressor, a tripped power switch by the cord (wait 5 minutes), or the safety key.",
  crumbLabel: "ProForm Treadmill Won't Turn On",
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-13',
  modified: '2026-12-31',
  h1: ["ProForm Treadmill Won't Turn On:", 'Where the Safety Key Goes, the Breaker and the Outlet'],
  standfirst:
    'When a ProForm shows no sign of life, ProForm\'s own manuals give three checks in this order: the outlet and surge suppressor, the safety key in the console, and the power switch on the frame by the cord, which doubles as a circuit breaker and needs a five-minute wait before you press it back in. Here is each check in detail, where the key goes on each console type, and the point where it stops being a home fix.',
  ctas: [
    { label: 'Start the Checks', href: '#short-answer' },
    { label: 'Where the Safety Key Goes', href: '#safety-key' },
  ],
  tags: [
    "proform treadmill won't turn on",
    'proform treadmill no power',
    'where does the safety key go on a proform treadmill',
    'where is the circuit breaker on a proform treadmill',
    'proform treadmill power switch reset',
    'proform treadmill will not start',
    'proform treadmill dead',
  ],
  stickyCta: { text: 'Start the Checks', link: '#short-answer' },
  lead: `A treadmill that will not turn on at all is frightening, because it looks like the most
          expensive kind of failure. On a ProForm it usually is not. The machine has a short chain
          of things between the wall and the console: the house circuit, the outlet, the surge
          suppressor ProForm tells you to use, the power cord, the power switch on the frame that
          also acts as a circuit breaker, and finally the safety key, which on most ProForm consoles
          is what makes the display light in the first place. A break anywhere in that chain looks
          exactly the same from where you stand: nothing happens. This guide takes each link in
          turn. Every procedure comes from a ProForm user&rsquo;s manual we read on 13 Dec 2026, and we
          name the model number each time, from older consoles such as the 380 E and 520 to the
          Trainer 8.0, Carbon TLX, Carbon TLS and Carbon Pro 9000. We did not test these treadmills,
          and we do not list error codes or part numbers we could not confirm.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If your ProForm treadmill won&rsquo;t turn on, check that the outlet and surge
            suppressor are live, that the safety key is pushed fully into the console after the cord is
            plugged in, and that the power switch on the frame next to the power cord has not tripped.
            If that switch sticks out, ProForm&rsquo;s manuals say to wait five minutes and then press it
            back in.</strong> Those three checks, in that order, are the &ldquo;power does not turn
            on&rdquo; entry in every ProForm manual we read.
          </p>
          <ul>
            <li><strong>Outlet:</strong> plug a lamp into the same socket; check the house breaker panel and any GFCI outlet on the circuit.</li>
            <li><strong>Surge suppressor:</strong> ProForm specifies a single-outlet, UL 1449 listed suppressor with a monitoring light. If its light is out, test it with the lamp too.</li>
            <li><strong>Safety key:</strong> it goes into the key slot on the console, with the clip on your waistband. On most models the display only lights a moment after the key goes in.</li>
            <li><strong>Power switch:</strong> on the treadmill frame near where the power cord enters. If it protrudes, it has tripped: wait five minutes, then press it in to the reset position.</li>
            <li><strong>Still dead:</strong> unplug, inspect the cord and plug, then call iFIT Member Care. Do not take the motor hood off yourself.</li>
          </ul>
          <p>
            This page is the deep dive on one symptom from our main
            <a href="/proform-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">ProForm treadmill troubleshooting</a>
            guide. If the machine clearly has power (a fan, a hum, an incline motor moving, a lit power
            switch) but the screen stays blank, that is a different fault, covered in our guide to a
            <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm treadmill display not working</a>.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">Most likely link in the chain</th>
                <th class="${th}">First thing to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Nothing at all, lamp also dead in that socket</td><td class="${td}">House breaker, GFCI outlet, wiring</td><td class="${td}">Reset the breaker or GFCI; try another grounded outlet</td></tr>
              <tr><td class="${td}">Nothing at all, socket is live</td><td class="${td}">Surge suppressor, power cord, frame power switch</td><td class="${td}">Check the suppressor light; check the switch by the cord</td></tr>
              <tr><td class="${td}">Power switch sticking out</td><td class="${td}">Switch has tripped like a breaker</td><td class="${td}">Wait five minutes, press it back in</td></tr>
              <tr><td class="${td}">Switch in, socket live, no display</td><td class="${td}">Safety key missing or not seated</td><td class="${td}">Push the key fully into the console slot</td></tr>
              <tr><td class="${td}">Switch trips again straight away</td><td class="${td}">Overload, AFCI breaker, or an internal fault</td><td class="${td}">Stop resetting; see the breaker and controller sections</td></tr>
              <tr><td class="${td}">Hum or fan but dark screen</td><td class="${td}">Console side, not power</td><td class="${td}">Go to the display guide</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'no-power-or-blank',
      heading: 'First, Is It Really No Power, or Just a Blank Console?',
      html: `          <p>
            The fix depends on which of two quite different problems you have, and it takes about thirty
            seconds to tell them apart. Owners often describe both as &ldquo;won&rsquo;t turn on&rdquo;.
           If your XP 542 is stuck on incline or rushes to maximum when you switch it on, our <a href="/proform-xp-542-treadmill-troubleshooting/">ProForm XP 542 troubleshooting</a> guide walks through the manual's key-pull recalibration step by step.
           If yours is the folding PFTL96008 model, our <a href="/proform-680-lt-treadmill-troubleshooting/">ProForm 680 LT troubleshooting</a> guide has the manual's exact belt, breaker and incline steps.
           If your belt gets faster without you touching anything, our guide to a <a href="/proform-treadmill-speeds-up-on-its-own/">ProForm treadmill that speeds up on its own</a> sorts the cause by console type.
           Seeing a letter or code on the console? Our guide to <a href="/proform-treadmill-error-codes/" class="text-[#0F62FE] font-medium">ProForm treadmill error codes</a> shows that ProForm manuals print no numbered codes, and what d, E, CAL and DON actually mean. Own the Sears-era 735 CS? Our <a href="/proform-735-cs-treadmill/" class="text-[#0F62FE] font-medium">ProForm 735CS troubleshooting</a> guide gives that manual's 3 to 4 inch belt lift, two-bolt tracking turns and key-pull incline recalibration. If the breaker that trips has a test button and sits on a bedroom or living-room circuit, our guide to why a <a href="/treadmill-trips-afci-breaker/" class="text-[#0F62FE] font-medium">treadmill trips an AFCI breaker</a> explains the arc-fault side and the fixes that keep the protection in place. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls.</p>
          <p>
            <strong>No power at all</strong> means nothing in the machine is getting electricity. Press the
            power switch and there is no click, no fan, no hum from the base, no incline movement and no
            light anywhere. Inserting the key does nothing. This page is about that case. If you can hear a hum but the belt stays still, that is covered in our guide to a <a href="/proform-treadmill-humming-but-wont-move/" class="text-[#0F62FE] font-medium">ProForm treadmill humming but won’t move</a>.
          </p>
          <p>
            <strong>Power present, console blank</strong> means the base is getting electricity but the
            console is not showing it. Signs include a relay click when you press the switch, a hum or
            whir from under the motor hood, the frame rising or falling on its own as the incline
            calibrates (the Carbon TLX manual notes the incline may calibrate automatically when the
            treadmill is turned on), or a touchscreen that shows a logo and then goes dark. That points to
            the console, the wire running up the upright to it, or the console&rsquo;s own software, and our
            <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">ProForm display guide</a>
            takes those in order.
          </p>
          <p>
            There is a third case that catches people out: the treadmill is fine and simply has not been
            fully started. On the models below, ProForm&rsquo;s start-up instructions have you plug in, press
            the power switch to its reset position, then insert the key, and only then do the displays
            light. Flip the switch with the key out and a perfectly healthy machine can look dead. So before
            you go further, do the start-up exactly in the manual&rsquo;s order, which the safety key section
            below spells out.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Sign</th>
                <th class="${th}">No power</th>
                <th class="${th}">Power, blank console</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Click or hum when you press the switch</td><td class="${td}">No</td><td class="${td}">Often</td></tr>
              <tr><td class="${td}">Incline moves on its own at switch-on</td><td class="${td}">No</td><td class="${td}">Possible (auto calibration)</td></tr>
              <tr><td class="${td}">Lamp works in the same socket</td><td class="${td}">Either</td><td class="${td}">Yes</td></tr>
              <tr><td class="${td}">Power switch protruding</td><td class="${td}">Common cause</td><td class="${td}">No</td></tr>
              <tr><td class="${td}">Where to go next</td><td class="${td}">This page</td><td class="${td}"><a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">Display not working</a></td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'outlet',
      heading: 'Start at the Wall: Outlet, House Breaker, GFCI and AFCI',
      html: `          <p>
            Every ProForm manual we read starts its &ldquo;power does not turn on&rdquo; checklist at the
            wall, and so should you. It is the cheapest thing to rule out and it is wrong more often than
            people expect, because treadmills tend to live in garages, basements and spare rooms on circuits
            nobody thinks about.
          </p>
          <ol>
            <li><strong>Prove the socket is live.</strong> Unplug the surge suppressor and plug a lamp or a
            phone charger straight into the same wall socket. If it does not work, the problem is the house,
            not the treadmill.</li>
            <li><strong>Check the breaker panel.</strong> Look for a breaker sitting in the middle or off
            position. Push it fully off, then back on.</li>
            <li><strong>Check for a GFCI.</strong> Bathrooms, garages, basements and outdoor sockets are
            often protected by a ground-fault outlet with TEST and RESET buttons, sometimes on a different
            socket upstream of the one you are using. If it has tripped, every socket downstream is dead.
            Press RESET.</li>
            <li><strong>Check the circuit rating.</strong> The <a href="/proform-505-cst-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>505 CST</a> (PFTL59420.0), Pro 2000 (PFTL13011.0)
            and Carbon Pro 9000 (PFTL16925.1) manuals say the outlet must be on a nominal 120-volt circuit
            capable of carrying 15 or more amps, and that you should not plug other devices, except
            low-power ones such as phone chargers, into the surge suppressor or into an outlet on the same
            circuit.</li>
          </ol>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What ProForm says about GFCI outlets</h3>
          <p>
            Older ProForm manuals are blunt. The 380 E (PFTL39508.0), 520, 540S and Pro 2000 manuals all
            say: &ldquo;The treadmill is not compatible with GFCI-equipped outlets.&rdquo; The Pro 2000 manual
            adds that it may not be compatible with AFCI-equipped outlets either. A GFCI that trips when
            the treadmill starts, or as you run, will look like a treadmill that has died.
          </p>
          <p>
            The newer manuals we read (Trainer 8.0, Carbon TLX, Carbon TLS and Carbon Pro 9000) do not
            mention GFCI in their power sections. They instead say that if the treadmill is connected to an
            AFCI-equipped outlet and your circuit breaker trips repeatedly when the treadmill is used, you
            can buy an arc filter through iFIT Member Care. Local codes often require GFCI or AFCI
            protection in exactly the rooms where treadmills end up, so do not swap a protected outlet for an
            unprotected one yourself; ask an electrician. Our guide to the
            <a href="/treadmill-gfci-outlet/" class="text-[#0F62FE] font-medium">treadmill GFCI outlet</a>
            question goes through the options, and
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">a treadmill tripping the breaker</a>
            covers the case where the house breaker, not the outlet, is what keeps cutting out.
          </p>`,
    },
    {
      id: 'surge-extension',
      heading: 'Surge Suppressor, Power Strips and Extension Cords',
      html: `          <p>
            ProForm is unusual in telling you to put something between the treadmill and the wall. Every
            manual we read says to plug the power cord into a surge suppressor and the suppressor into a
            properly grounded outlet, and it is specific about which kind. That device is itself one of the
            links that can fail.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Requirement</th>
                <th class="${th}">What the manual says</th>
                <th class="${th}">Source manuals</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Type</td><td class="${td}">Single-outlet surge suppressor, UL 1449 listed as a TVSS</td><td class="${td}">520, 380 E (UL 1449 also in Pro 2000, 505 CST, Carbon Pro 9000)</td></tr>
              <tr><td class="${td}">Suppressed voltage rating</td><td class="${td}">400 volts or less</td><td class="${td}">520, 380 E, Pro 2000, Carbon Pro 9000</td></tr>
              <tr><td class="${td}">Surge dissipation</td><td class="${td}">At least 450 joules</td><td class="${td}">520, 380 E, Pro 2000, Carbon Pro 9000</td></tr>
              <tr><td class="${td}">Electrical rating</td><td class="${td}">120 volts AC and 15 amps</td><td class="${td}">520, 380 E, 505 CST, Pro 2000, Carbon Pro 9000</td></tr>
              <tr><td class="${td}">Monitoring light</td><td class="${td}">Must have one, to show it is working</td><td class="${td}">520, 380 E, Pro 2000, Carbon Pro 9000</td></tr>
              <tr><td class="${td}">Other devices</td><td class="${td}">Nothing else on the suppressor or circuit except low-power devices</td><td class="${td}">505 CST, Pro 2000, Carbon Pro 9000</td></tr>
            </tbody>
          </table></div>
          <p>
            So when a ProForm has no power, look at the suppressor before you look at the treadmill. Is its
            monitoring light on? Is its own switch on, if it has one? Plug the lamp into the suppressor
            instead of the wall: if the lamp works in the wall but not in the suppressor, you have found your
            fault, and ProForm&rsquo;s manuals warn that running without a properly functioning suppressor
            could damage the treadmill&rsquo;s control system. Replace it with one that meets the table above
            rather than plugging the treadmill straight in long term. Our
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">treadmill surge protector guide</a>
            explains what to buy.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Power strips and extension cords</h3>
          <p>
            None of the ProForm manuals we read mention extension cords, and none of them describe using
            one. Their set-up is the treadmill cord into one single-outlet suppressor into a grounded wall
            outlet, with nothing else sharing the circuit. A household multi-outlet power strip or an
            extension lead is not part of that chain. If you have one in the line, take it out as a test. A
            thin cord can drop voltage under the motor&rsquo;s load, and a cheap strip with its own breaker
            or switch is one more thing that can be off or tripped. Our page on using a
            <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">treadmill extension cord</a>
            covers the cases where there truly is no other option.
          </p>
          <p>
            One more detail from the manuals: if there is no properly grounded outlet, ProForm allows a
            temporary adapter to a 2-pole receptacle only with its ground lug screwed to a permanent ground,
            and only until an electrician installs a grounded outlet. Never modify the three-pin plug to make
            it fit.
          </p>`,
    },
    {
      id: 'power-switch',
      heading: 'Where Is the Circuit Breaker on a ProForm Treadmill?',
      html: `          <p>
            This is the check most owners miss, because the switch does not look like a breaker. On every
            ProForm we looked at, there is a single switch on the treadmill frame, near where the power cord
            enters. Older manuals call it the
            &ldquo;reset/off circuit breaker&rdquo;; newer ones call it the &ldquo;power switch&rdquo;. It is
            both your on/off switch and the machine&rsquo;s own circuit breaker.
          </p>
          <p>
            In normal use you press it into the off position or the reset position, which is on. When it
            trips, it protrudes: the manuals show a drawing of the switch standing proud of its housing and
            say that if it protrudes, it has tripped. A tripped switch kills power to everything, so the machine is
            completely dead even though the house power is fine.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">How to reset it, step by step</h3>
          <ol>
            <li>Take the safety key out of the console.</li>
            <li>Look at the switch next to the power cord. If it sticks out further than normal, it has tripped.</li>
            <li><strong>Wait five minutes.</strong> Every manual we read gives the same instruction: &ldquo;wait for five minutes and then press the switch back in.&rdquo; Do not skip the wait.</li>
            <li>Press the switch firmly back in to the reset position.</li>
            <li>Stand on the foot rails, clip the key to your waistband and insert it into the console. After a moment the display should light.</li>
          </ol>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">ProForm model (manual)</th>
                <th class="${th}">What the manual calls it</th>
                <th class="${th}">Where</th>
                <th class="${th}">Reset instruction</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">380 E (PFTL39508.0)</td><td class="${td}">Reset/off circuit breaker</td><td class="${td}">Frame, near the power cord</td><td class="${td}">If it protrudes, wait 5 min, press back in</td></tr>
              <tr><td class="${td}">520</td><td class="${td}">Circuit breaker</td><td class="${td}">On the treadmill, near the power cord</td><td class="${td}">Wait 5 min, press the switch back in</td></tr>
              <tr><td class="${td}">540S</td><td class="${td}">Reset/off circuit breaker</td><td class="${td}">Frame, near the power cord</td><td class="${td}">Wait 5 min, press the breaker back in</td></tr>
              <tr><td class="${td}">505 CST (PFTL59420.0)</td><td class="${td}">Power switch</td><td class="${td}">Frame, near the power cord</td><td class="${td}">Wait 5 min, press back in</td></tr>
              <tr><td class="${td}">Pro 2000 (PFTL13011.0)</td><td class="${td}">Power switch</td><td class="${td}">Frame, near the power cord</td><td class="${td}">Wait 5 min, press back in</td></tr>
              <tr><td class="${td}">Trainer 8.0, Carbon TLX, TLS, Pro 9000</td><td class="${td}">Power switch, reset position</td><td class="${td}">Frame, near the power cord</td><td class="${td}">Wait 5 min, press back in</td></tr>
            </tbody>
          </table></div>
          <p>
            If you cannot see anything that looks like a reset button on your machine, that is normal on
            current models: the power switch is the reset. Our guide on
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">how to reset a ProForm treadmill</a>
            covers the &ldquo;my ProForm does not have a reset button&rdquo; question and the other three kinds
            of reset in detail.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">If it trips again</h3>
          <p>
            A switch that trips once after a storm, a power cut or a heavy session and then stays in is the
            breaker doing its job. A switch that trips again as soon as you press it in, or every time the
            belt starts, is telling you something is drawing too much current. Work through the outlet and
            suppressor checks above, remove any extension or power strip, and if your house has AFCI breakers
            ask Member Care about the arc filter the newer manuals mention. If it still trips, stop resetting
            it and call support: repeated resets do not fix an internal fault and can make it worse.
          </p>`,
    },
    {
      id: 'safety-key',
      heading: 'ProForm Treadmill Won&rsquo;t Turn On: Where Does the Safety Key Go?',
      html: `          <p>
            On a ProForm the safety key goes into the console, the panel at the top of the uprights. Every
            manual we read says the same thing in the same words: &ldquo;insert the key into the
            console.&rdquo; In the parts drawing at the front of the Trainer 8.0, Carbon TLX, Carbon TLS and
            <a href="/proform-carbon-pro-9000-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Carbon Pro 9000</a> manuals, the key and its clip are labelled &ldquo;Key/Clip&rdquo; on the console
            itself. The key is a small plastic piece on a cord, with a clip on the other end that goes on the
            waistband of your clothes.
          </p>
          <p>
            Why does it matter for a treadmill that &ldquo;won&rsquo;t turn on&rdquo;? Because on most ProForms
            the key, not the power switch, is what makes the display come on. The start-up sequence in the
            manuals is always the same:
          </p>
          <ol>
            <li>Plug in the power cord (into the surge suppressor).</li>
            <li>Press the power switch on the frame near the cord into the reset position.</li>
            <li>Stand on the foot rails, not on the belt.</li>
            <li>Slide the clip onto your waistband.</li>
            <li>Insert the key into the console. In the 380 E, 505 CST, Pro 2000, Trainer 8.0, Carbon TLX and <a href="/proform-carbon-tls-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Carbon TLS</a> manuals, the display lights &ldquo;after a moment&rdquo;.</li>
          </ol>
          <p>
            The troubleshooting entries agree: &ldquo;After the power cord has been plugged in, make sure that
            the key is inserted into the console.&rdquo; The 520 and 540S manuals say &ldquo;fully
            inserted&rdquo;. A key that is in but not seated, or that has been pushed in before the cord was
            plugged in, is worth taking out and reinserting once everything else is on.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console type</th>
                <th class="${th}">Example models</th>
                <th class="${th}">Where the key goes</th>
                <th class="${th}">What happens when it goes in</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Older button LCD consoles</td><td class="${td}">380 E, 520, 540S</td><td class="${td}">Key slot on the console</td><td class="${td}">Displays light after a moment (380 E manual)</td></tr>
              <tr><td class="${td}">Button consoles with LCD and iFIT</td><td class="${td}">505 CST, Pro 2000, Trainer 8.0</td><td class="${td}">Key slot on the console</td><td class="${td}">Displays light after a moment</td></tr>
              <tr><td class="${td}">Carbon series LCD consoles</td><td class="${td}">Carbon TLX, Carbon TLS</td><td class="${td}">Key/Clip position on the console</td><td class="${td}">Display lights after a moment</td></tr>
              <tr><td class="${td}">Touchscreen consoles</td><td class="${td}">Carbon Pro 9000</td><td class="${td}">Key/Clip position on the console</td><td class="${td}">Console boots to the home screen; it may take a moment to be ready</td></tr>
            </tbody>
          </table></div>
          <p>
            Two things are worth knowing about the key. First, if the display lights as soon as you plug in
            and press the power switch, before the key is in, the console is in a store demo mode; the Pro
            2000, Carbon TLX and Carbon TLS manuals say to hold the Stop button for a few seconds to turn it
            off. That is the opposite problem to this page, but it explains why a neighbour&rsquo;s ProForm
            might light without a key when yours does not. Second, the key is also the emergency stop: pulling
            it from the console makes the walking belt slow to a stop. That is why you should test the clip by
            taking a few careful steps backward, as every manual asks.
          </p>
          <p>
            If the key is lost, cracked or loose in the slot, a generic magnet from a hardware store is not a
            safe substitute, because it removes the emergency stop. Our guides to a
            <a href="/treadmill-safety-key-not-working/" class="text-[#0F62FE] font-medium">treadmill safety key that is not working</a>,
            a <a href="/lost-treadmill-safety-key/" class="text-[#0F62FE] font-medium">lost treadmill safety key</a>
            and the <a href="/best-treadmill-safety-keys/" class="text-[#0F62FE] font-medium">best treadmill safety keys</a>
            explain how to get the right replacement.
          </p>`,
    },
    {
      id: 'cold-move-update',
      heading: 'Cold Garages, New Deliveries and Interrupted Updates',
      html: `          <p>
            Three situations come up again and again when a ProForm will not start, and the manuals address
            each of them.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The treadmill has been cold</h3>
          <p>
            Every recent ProForm manual we read carries the same warning: if the treadmill has been exposed to
            cold temperatures, allow it to warm to room temperature before you turn it on, or you may damage
            the console display or other electrical components. That applies to a machine delivered on a
            winter day, one kept in an unheated garage, or one that has been in a <a href="/how-to-store-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>storage unit</a>. If yours has
            been cold, bring the room up to temperature and leave the treadmill a few hours before you try
            the switch. Do not keep cycling the power on a cold machine to see if it wakes.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">It has just been moved, folded or assembled</h3>
          <p>
            Moving a treadmill can pull the power cord partly out of the wall, knock the power switch off, or
            leave the key in a drawer. Check all three before anything else. If the base clearly has power
            after a move but the console is dark, the cable that runs up the upright to the console may have
            come loose; that is a console problem and is covered in the
            <a href="/proform-treadmill-display-not-working/" class="text-[#0F62FE] font-medium">display guide</a>.
            The manuals also say not to move a treadmill until it is fully assembled, and that you must be
            able to safely lift 45 lbs. to move the newer folding models.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">It died during or after a software update</h3>
          <p>
            On iFIT touchscreen models the Carbon Pro 9000 manual says not to press the power switch or
            unplug the cord while firmware is updating. When the update finishes, the console should turn off
            and back on by itself. If it does not, the manual says to press the power switch into the off
            position, wait several seconds, then press it into the reset position, and notes it may take a
            moment for the console to be ready. A touchscreen that powers up but freezes is a software issue,
            not a power one; see the factory reset steps in our
            <a href="/how-to-reset-proform-treadmill/" class="text-[#0F62FE] font-medium">ProForm reset guide</a>.
          </p>`,
    },
    {
      id: 'power-cord',
      heading: 'Check the Power Cord and Plug',
      html: `          <p>
            The power cord is the one part of the chain that is easy to overlook because it rarely fails. But
            treadmills are heavy, they get folded and rolled, and cords get trapped under the frame, chewed
            by pets or run under a rug. With the treadmill unplugged, run your hand along the whole length of
            the cord and look at:
          </p>
          <ul>
            <li><strong>The plug.</strong> Bent or loose pins, a missing grounding pin, scorch marks or a plug that feels warm after use.</li>
            <li><strong>The cord itself.</strong> Cuts, flattened sections, kinks or exposed inner insulation, especially where it passes under the frame or the folding hinge.</li>
            <li><strong>Where it enters the treadmill.</strong> Strain, a split in the outer sheath, or a cord that moves loosely in its entry point.</li>
          </ul>
          <p>
            ProForm&rsquo;s safety precautions are clear: do not operate the treadmill if the power cord or
            plug is damaged, and keep the cord and surge suppressor away from heated surfaces. A damaged cord
            is a replacement part, not something to tape up. The newer manuals say to order replacement parts
            through the contact details on the front cover, with the model number and serial number ready.
            The model number is on the serial number decal on the frame, not the console.
          </p>
          <p>
            A scorched outlet, a plug that has melted or a burning smell at any point is a stop sign. Switch off
            at the breaker panel, unplug when it is safe, and have an electrician look at the outlet before
            the treadmill goes back on it.
          </p>`,
    },
    {
      id: 'cuts-out',
      heading: 'It Turned On Before but Now Cuts Out',
      html: `          <p>
            A ProForm that powers up but then goes dead during a workout is a close cousin of one that will
            not turn on, and the manuals give it its own entry, &ldquo;the power turns off during use&rdquo;.
            The steps, from the 505 CST, Pro 2000 and Carbon Pro 9000 manuals, are:
          </p>
          <ol>
            <li>Check the power switch. If it has tripped, wait five minutes and press it back in.</li>
            <li>Make sure the power cord is plugged in. If it is, unplug it, wait five minutes, and plug it back in.</li>
            <li>Remove the key from the console, then reinsert it.</li>
            <li>If the treadmill still will not run, contact Member Care.</li>
          </ol>
          <p>
            Pay attention to what goes dark. If the whole machine, display and all, cuts out, it is power: the
            switch, the circuit or the cord. If the display stays on and only the belt stops, the key has
            probably been tugged loose, or the motor side has a fault; our guide to a
            <a href="/treadmill-turns-on-but-belt-wont-move/" class="text-[#0F62FE] font-medium">treadmill that turns on but the belt won&rsquo;t move</a>
            covers that. And if it runs for a set time and then stops every session, see our guide to a
            <a href="/proform-treadmill-stops-after-a-few-minutes/" class="text-[#0F62FE] font-medium">ProForm treadmill that stops after a few minutes</a>.
          </p>`,
    },
    {
      id: 'controller',
      heading: 'When It Is Inside the Machine: Switch, Wiring or Controller',
      html: `          <p>
            If you have proved the socket is live, the suppressor works, the cord is undamaged, the power
            switch is in the reset position and not tripping, and the key is seated, and there is still no
            click, no hum and no light, the fault is inside the treadmill. The candidates, roughly from the
            wall inwards, are:
          </p>
          <ul>
            <li><strong>The power switch itself.</strong> It is a mechanical part and can fail; the Carbon Pro 9000 manual lists it as its own part, &ldquo;Power Switch&rdquo;, in the parts list.</li>
            <li><strong>Wiring inside the motor hood.</strong> A connector that has worked loose or a wire that has chafed.</li>
            <li><strong>The motor controller board.</strong> The board in the base that takes mains power and runs the motor and console. When it fails completely, the machine can be dead even with power arriving at the switch.</li>
          </ul>
          <p>
            This is where a home fix stops. ProForm&rsquo;s manuals say never to remove the motor hood unless
            instructed to do so by an authorized service representative, and that servicing other than the
            procedures in the manual should be done by an authorized service representative only. There is
            mains voltage under that hood. Our guide
            to the <a href="/treadmill-motor-control-board/" class="text-[#0F62FE] font-medium">treadmill motor control board</a>
            explains what the board does and how technicians diagnose it, and our
            <a href="/proform-treadmill-repair/" class="text-[#0F62FE] font-medium">ProForm treadmill repair</a>
            guide covers getting a technician and whether a repair is worth it on an older machine.
          </p>
          <p>
            Signs that point inside rather than to the house: the switch trips again the instant you press
            it in with nothing else on the circuit; there is a burning or hot electrical smell; you heard a
            bang or saw a flash before it died; or a lamp works in the exact socket and suppressor you are
            using and the treadmill does not. In any of those cases, unplug it and leave it unplugged until a
            technician has seen it.
          </p>`,
    },
    {
      id: 'support',
      heading: 'Before You Call iFIT Member Care',
      html: `          <p>
            ProForm is part of iFIT, and support for ProForm treadmills runs through iFIT Member Care. The
            Carbon TLX, Carbon TLS and Carbon Pro 9000 manuals give the contact as my.iFIT.com or
            1-833-680-IFIT (1-833-680-4348). Older manuals point you to the contact details on their front
            cover. Have these ready before you call; it shortens the call a lot.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Have ready</th>
                <th class="${th}">Where to find it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Model number (for example PFTL90924.1)</td><td class="${td}">Serial number decal on the frame; front cover of your manual</td></tr>
              <tr><td class="${td}">Serial number</td><td class="${td}">Same decal; the manual asks you to write it on the cover</td></tr>
              <tr><td class="${td}">What you have already checked</td><td class="${td}">Outlet, suppressor, cord, power switch, key, in that order</td></tr>
              <tr><td class="${td}">What happens at switch-on</td><td class="${td}">Nothing at all, a click, a hum, a switch that trips</td></tr>
              <tr><td class="${td}">Recent events</td><td class="${td}">A move, a storm or power cut, an update, a cold spell</td></tr>
            </tbody>
          </table></div>
          <p>
            Describing exactly what happens when you press the switch, and whether the switch trips, tells a
            support agent far more than &ldquo;it&rsquo;s dead&rdquo;. Call before you open anything: the manuals
            reserve work under the motor hood for an authorized service representative.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Where These Fixes Come From',
      html: `          <p>
            We did not test these treadmills. Every procedure on this page comes from a ProForm user&rsquo;s
            manual we read on 13 Dec 2026, either a manual page on ManualsLib or a PDF hosted by a retailer.
            Manuals are revised over time, so if your printed manual differs, follow your own.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Treadmill</th>
                <th class="${th}">Model number</th>
                <th class="${th}">What we used it for</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">380 E</td><td class="${td}">PFTL39508.0</td><td class="${td}">Reset/off breaker, GFCI, surge suppressor, start-up order</td></tr>
              <tr><td class="${td}">520</td><td class="${td}">PFTL59022 (as listed by ManualsLib)</td><td class="${td}">Power checks, surge suppressor specs, GFCI, key</td></tr>
              <tr><td class="${td}">540S</td><td class="${td}">Not stated on the page</td><td class="${td}">Power checks, reset/off breaker</td></tr>
              <tr><td class="${td}">505 CST</td><td class="${td}">PFTL59420.0</td><td class="${td}">Circuit rating, power switch, start-up, power off during use</td></tr>
              <tr><td class="${td}">Pro 2000</td><td class="${td}">PFTL13011.0</td><td class="${td}">Power checks, GFCI and AFCI, demo mode, damaged cord, motor hood warning</td></tr>
              <tr><td class="${td}">Trainer 8.0</td><td class="${td}">PFTL59721.0</td><td class="${td}">Start-up order, cold warning, AFCI arc filter</td></tr>
              <tr><td class="${td}">Carbon TLX</td><td class="${td}">PFTL90924.1</td><td class="${td}">Start-up, demo mode, support number</td></tr>
              <tr><td class="${td}">Carbon TLS</td><td class="${td}">PFTL79925.1</td><td class="${td}">Start-up, demo mode, power checks</td></tr>
              <tr><td class="${td}">Carbon Pro 9000</td><td class="${td}">PFTL16925.1</td><td class="${td}">Surge suppressor, circuit, update warning, motor hood, support number</td></tr>
            </tbody>
          </table></div>
          <p>
            We deliberately do not list ProForm error codes or part numbers. Codes differ between console
            generations, and a code table for one model can send the owner of another to replace a good part.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Where does the safety key go on a ProForm treadmill?',
      a: `Into the console, the panel at the top of the uprights. ProForm's manuals say to stand on the foot rails, clip the key to your waistband and insert the key into the console after the cord is plugged in and the power switch is on. On most models the display lights a moment after the key goes in.`,
    },
    {
      q: "Why won't my ProForm treadmill turn on?",
      a: `Usually the outlet or surge suppressor, a tripped power switch on the frame by the power cord, or a safety key that is not in the console. Test the socket with a lamp, check the suppressor's light, and if the power switch protrudes, wait five minutes and press it back in. Then insert the key.`,
    },
    {
      q: 'Where is the circuit breaker on a ProForm treadmill?',
      a: `On the treadmill frame near where the power cord enters. It is the same switch you use to turn the treadmill on: older manuals call it the reset/off circuit breaker, newer ones the power switch. If it protrudes, it has tripped.`,
    },
    {
      q: 'How long do you wait before resetting a ProForm power switch?',
      a: `Five minutes. Every ProForm manual we read says that if the switch has tripped, wait for five minutes and then press it back in. If it trips again straight away, stop resetting it and contact iFIT Member Care.`,
    },
    {
      q: 'Will a ProForm treadmill turn on without the safety key?',
      a: `On most models the display stays dark until the key is in, so it can look as if it will not turn on. If the display lights before the key goes in, the console is in demo mode. The belt will not run without the key on any model, because the key is the emergency stop.`,
    },
    {
      q: 'Can I plug a ProForm treadmill into a GFCI outlet or extension cord?',
      a: `Older ProForm manuals, including the 380 E, 520 and Pro 2000, say the treadmill is not compatible with GFCI-equipped outlets. The manuals we read do not describe using an extension cord; they specify a single-outlet surge suppressor into a grounded outlet on a 120-volt, 15-amp circuit. Ask an electrician if your treadmill room needs GFCI protection.`,
    },
    {
      q: 'My ProForm has no power at all: is it the controller?',
      a: `Only after the outside checks pass. If the socket and suppressor are live, the cord is undamaged, the power switch is in and not tripping, and the key is seated, the fault is inside: the switch, wiring or the motor controller. ProForm says not to remove the motor hood unless an authorized service representative tells you to.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When a ProForm Won&rsquo;t Turn On',
  mistakesIntro: 'Most dead ProForms come back with a simple check. These four turn a five-minute fix into a service call.',
  mistakes: [
    {
      title: 'Pressing the power switch straight back in',
      body: 'The manuals say to wait five minutes after the switch trips before pressing it in. Snapping it straight back, or doing it over and over, skips the point of the wait. If it trips again after a proper wait, the fault needs support, not more resets.',
    },
    {
      title: 'Flipping the switch and forgetting the key',
      body: 'On most ProForms the display lights only after the key goes into the console. Owners switch on, see nothing, and assume the machine is dead. Follow the manual order: cord, power switch to reset, clip on, key in.',
    },
    {
      title: 'Running it through a power strip or extension lead',
      body: 'ProForm specifies one single-outlet surge suppressor into a grounded wall outlet, with nothing else on the circuit except low-power devices. A household strip or extension adds a switch, a breaker and a voltage drop that can each look like a dead treadmill.',
    },
    {
      title: 'Taking the motor hood off to look',
      body: 'Mains voltage sits under the hood, and ProForm says not to remove it unless an authorized service representative tells you to. Finish every outside check first, then call Member Care with the model and serial number.',
    },
  ],
  relatedHeading: 'Related ProForm and Power Guides',
  related: [
    {
      kicker: 'Fix',
      title: 'ProForm XP 550 Treadmill Troubleshooting: 7 Fixes From the Manual',
      blurb: 'Most ProForm XP 550 faults are 1 of 5: the key, the reset/off breaker (wait 5 minutes), a 1/8" reed switch gap, belt tension or incline…',
      url: '/proform-xp-550-treadmill-troubleshooting/',
    },
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Every common ProForm fault, from the safety key to iFIT and incline problems.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Console',
      title: 'ProForm Treadmill Display Not Working',
      blurb: 'Power present but a blank, dim, wrong or frozen console.',
      url: '/proform-treadmill-display-not-working/',
    },
    {
      kicker: 'Reset',
      title: 'How to Reset a ProForm Treadmill',
      blurb: 'The power switch, the five-minute rule and the pinhole factory reset.',
      url: '/how-to-reset-proform-treadmill/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Won&rsquo;t Turn On',
      blurb: 'The same no-power checks for any brand of treadmill.',
      url: '/treadmill-wont-turn-on/',
    },
    {
      kicker: 'Safety key',
      title: 'Treadmill Safety Key Not Working',
      blurb: 'Loose, worn or lost keys and how to get the right replacement.',
      url: '/treadmill-safety-key-not-working/',
    },
    {
      kicker: 'Power',
      title: 'Treadmill GFCI Outlet',
      blurb: 'Why GFCI outlets trip with treadmills and what to do about it.',
      url: '/treadmill-gfci-outlet/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A ProForm that won&rsquo;t turn on is almost always the outlet, the
            surge suppressor, the power switch by the cord, or the safety key.</strong> Test the socket and
            suppressor with a lamp, look for a power switch that sticks out and give it the full five minutes
            before pressing it back in, then start the machine in the manual&rsquo;s order with the key going
            into the console last.`,
    `If everything outside the machine checks out and it is still dead, or the switch keeps tripping,
            the fault is inside: the switch, the wiring or the controller. Leave the motor hood on and call
            iFIT Member Care with your model and serial number. For the wider list of ProForm faults, see our
            <a href="/proform-treadmill-troubleshooting/" class="text-[#5AA9FF] font-bold no-underline">ProForm treadmill troubleshooting</a>
            guide, and if the base has power but the screen is blank, go to
            <a href="/proform-treadmill-display-not-working/" class="text-[#5AA9FF] font-bold no-underline">ProForm display not working</a>.`,
  ],
};
