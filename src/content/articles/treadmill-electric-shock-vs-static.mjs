const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-electric-shock-vs-static',
  title: 'Treadmill Electric Shock vs Static: 5 Signs of a Real Fault',
  description:
    'Static is 1 sharp snap after walking. A tingle with the motor running, a shock before you step on, a burning smell or a tripping GFCI is a fault: unplug it.',
  crumbLabel: 'Treadmill Electric Shock vs Static',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Safety',
  updated: 'December 2026',
  updatedLong: 'December 31, 2026',
  published: '2026-12-07',
  modified: '2026-12-31',
  socialProof: '1.1k',
  h1: ['Treadmill Electric Shock', 'or Just Static?'],
  standfirst:
    'Static is a single sharp snap that arrives after you have been walking for a while and is gone the instant it happens. A tingle or buzz that continues while the motor runs, a shock before you have taken a step, a burning smell or a tripping GFCI is not static. That is a possible electrical fault: stop, unplug and do not use the treadmill until the maker or a technician has checked it.',
  ctas: [
    { label: 'Static or Fault?', href: '#side-by-side' },
    { label: 'What To Do Now', href: '#what-to-do' },
  ],
  tags: ['treadmill electric shock', 'treadmill static vs electrical fault', 'why does my treadmill shock me', 'treadmill recall shock fire', 'treadmill grounding', 'treadmill gfci'],
  stickyCta: { text: 'Static or a Fault? Check the Signs', link: '#side-by-side' },
  lead: `Most treadmill shocks are static, and static is a nuisance rather than a danger. But a
          treadmill is also a mains-powered machine with a motor that draws heavy current, a power
          cord that is walked around and folded against, and a metal frame you grip with sweaty
          hands. When something inside goes wrong, the first sign can feel a lot like a static zap.
          This page is about telling the two apart: how each one behaves, the handful of signs that
          mean the machine itself is the problem, what to do in the first five minutes, and what the
          U.S. Consumer Product Safety Commission's treadmill recalls show about where electrical
          problems really come from. It does not cover do-it-yourself electrical repair, because
          there is no safe version of that for a machine that has shocked someone.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>If the shock is a single snap as your hand reaches the metal, after you have been
            walking or running for a few minutes, and touching the same spot again does nothing, it is
            static. If it is a tingle, buzz or repeated shock while the motor runs, or it happens before
            you have walked at all, treat it as an electrical fault: stop the belt, unplug the
            treadmill and do not use it until it has been checked.</strong>
          </p>
          <ul>
            <li><strong>Static:</strong> one instant snap, builds with time on the belt, worse in dry
            winter air and on carpet, gone the moment it discharges.</li>
            <li><strong>Fault:</strong> a continuing tingle or buzz on the frame or rails, a shock from a
            machine you have not walked on, a shock in humid weather as often as dry.</li>
            <li><strong>Fault, urgent:</strong> any shock with a burning or hot-plastic smell, smoke,
            sparks, a warm or discolored plug, cord or outlet, or a breaker or GFCI that trips.</li>
            <li><strong>What to do:</strong> stop, pull the safety key, unplug at the wall (only if the
            plug and outlet are not smoking or hot), leave it unplugged and contact the maker.</li>
            <li><strong>Check recalls:</strong> the CPSC has recalled treadmills for electrical shock and
            for power-cord fire hazards, as recently as January 2026.</li>
          </ul>
          <p>
            If what you are feeling is clearly static, our main guide answers
            <a href="/treadmill-static-shock/" class="text-[#0F62FE] font-medium">why does my treadmill shock me</a>
            and how to stop it with humidity, a mat and a grounded outlet. This page goes deeper on the
            other case: the shock that is not static, and what to do about it.
          </p>`,
    },
    {
      id: 'side-by-side',
      heading: 'Static vs Electrical Fault: Side by Side',
      html: `          <p>
            The two feel similar for a split second, which is why people mix them up. They behave very
            differently once you look at when they happen, how long they last and what else is going on
            around the machine. Use this table as a checklist. A single "fault" answer is enough to stop
            using the treadmill until it has been checked.
           If the machine is an under-desk pad rather than a full treadmill, our guide to the <a href="/walking-pad-extension-cord/" class="text-[#0F62FE] font-medium">walking pad extension cord</a> question sets out what five makers' manuals say about cords, power strips and GFCI outlets. If the breaker that trips has a test button and sits on a bedroom or living-room circuit, our guide to why a <a href="/treadmill-trips-afci-breaker/" class="text-[#0F62FE] font-medium">treadmill trips an AFCI breaker</a> explains the arc-fault side and the fixes that keep the protection in place.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[640px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Question</th>
                <th class="${th}">Static</th>
                <th class="${th}">Possible electrical fault</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">What does it feel like?</td><td class="${td}">One sharp snap or prick, sometimes a tiny visible spark</td><td class="${td}">A tingle, buzz or vibration that continues while you touch, or repeated jolts</td></tr>
              <tr><td class="${td}">When does it happen?</td><td class="${td}">After a few minutes on the belt, as your hand nears metal</td><td class="${td}">Whenever the motor runs, or as soon as you touch the machine</td></tr>
              <tr><td class="${td}">Touch the same spot again</td><td class="${td}">Nothing; the charge has gone</td><td class="${td}">The sensation comes back or continues</td></tr>
              <tr><td class="${td}">Before you have walked on it</td><td class="${td}">Very unlikely; no belt friction yet</td><td class="${td}">Possible, and a strong warning sign</td></tr>
              <tr><td class="${td}">Weather</td><td class="${td}">Much worse in dry, heated winter air</td><td class="${td}">The same in humid weather as in dry</td></tr>
              <tr><td class="${td}">Smell</td><td class="${td}">None</td><td class="${td}">Hot plastic, burning, fishy or sharp electrical smell</td></tr>
              <tr><td class="${td}">Breaker or GFCI</td><td class="${td}">Unaffected</td><td class="${td}">May trip, sometimes repeatedly</td></tr>
              <tr><td class="${td}">Plug, cord and outlet</td><td class="${td}">Normal temperature and appearance</td><td class="${td}">Warm, discolored, melted, loose or sparking</td></tr>
              <tr><td class="${td}">Console behavior</td><td class="${td}">May reset or freeze when the zap lands on it</td><td class="${td}">Flickering, odd speed changes or errors along with the shock</td></tr>
              <tr><td class="${td}">What to do</td><td class="${td}">Fix humidity, floor and grounding</td><td class="${td}">Stop, unplug, do not use, contact the maker</td></tr>
            </tbody>
          </table></div>
          <p>
            The single most reliable test is the second touch. Static is a stored charge that empties in
            one discharge, so a second touch a moment later produces nothing until you have walked long
            enough to build up a new charge. Current from a fault keeps flowing for as long as the
            machine is powered and you are in contact with it. If you are not sure which you felt, do
            not experiment by touching the frame again with the motor running. Stop the belt and use the
            other questions in the table.
          </p>`,
    },
    {
      id: 'how-static-behaves',
      heading: 'What Harmless Static Actually Feels Like',
      html: `          <p>
            It helps to know exactly what normal looks like, because once you can recognize a static
            zap with confidence, anything that does not match it stands out.
          </p>
          <p>
            A treadmill builds static on <em>you</em>, not in the mains supply. The belt and the soles of
            your shoes make and break contact with every step, which moves charge from one material to
            the other, and rubber soles stop that charge draining into the floor. After a few minutes
            you are carrying a small charge at a high voltage but with almost no energy behind it. When
            your fingertip approaches the console, a heart-rate grip or the metal rail, that charge jumps
            the last fraction of an inch as a spark. You feel one sharp prick, you may hear a click, and
            in a dark room you may see a blue flash. Then it is over. If you suspect your trainers play a part, our page on <a href="/do-shoes-cause-treadmill-static-shock/" class="text-[#0F62FE] font-medium">shoes and treadmill static shock</a> explains how soles hold the charge.
          </p>
          <p>
            That pattern has four fingerprints, and genuine static nearly always shows all of them:
          </p>
          <ul>
            <li><strong>Delay.</strong> It needs belt time to build. The first touch of a cold machine
            before you step on does not produce it.</li>
            <li><strong>One event.</strong> One snap per discharge, never a continuing sensation.</li>
            <li><strong>Seasonality.</strong> It is a winter complaint, when heating dries indoor air,
            and it often disappears in a humid summer.</li>
            <li><strong>Location.</strong> It lands wherever your hand first gets close to metal: the
            console edge, a <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium" data-autolink>grip sensor</a>, the end of a handrail.</li>
          </ul>
          <p>
            Static can still do harm, just not to you. Repeated discharges into the console can make it
            freeze, reset mid-workout or, over time, damage the electronics. That is a reason to fix it,
            not a reason to worry about your safety. The fixes (humidity, a mat between the machine and
            carpet, and a properly grounded outlet) are covered in full in the
            <a href="/treadmill-static-shock/" class="text-[#0F62FE] font-medium">treadmill static shock</a>
            guide. If you want a mat made for the job, our list of the <a href="/best-anti-static-treadmill-mats/" class="text-[#0F62FE] font-medium">best anti-static treadmill mats</a> compares the options.
          </p>`,
    },
    {
      id: 'fault-signs',
      heading: 'Five Signs the Shock Is Not Static',
      html: `          <p>
            These are the signs that point away from static and toward a fault in the treadmill, its
            cord or the outlet. Treadmill makers describe the same pattern. Schwinn's troubleshooting
            guides, for example, separate ordinary static build-up from a continuous electric shock from
            the frame, which they list among the issues that need special handling, alongside visible
            smoke or sparks.
          </p>
          <h3>1. A tingle or buzz while touching metal with the motor running</h3>
          <p>
            This is the classic sign. You rest a hand on the rail or the frame and feel a faint
            vibration-like buzz, a pins-and-needles tingle, or a sensation that pulses for as long as
            you keep contact. It may be stronger when your hands are sweaty or when you are barefoot or
            in damp socks, and it may stop when the motor stops. Static cannot do this: it has no
            continuous source. A continuing sensation means current is reaching a part you can touch,
            which is exactly what grounding is supposed to prevent.
          </p>
          <h3>2. A shock without walking on it</h3>
          <p>
            If you touch the treadmill before stepping on, while it is switched on but the belt has not
            moved, or while standing on a bare floor beside it, and you get a shock, the charge did not
            come from belt friction. The likely sources are a fault inside the machine combined with a
            missing or broken ground path, or a wiring problem in the outlet.
          </p>
          <h3>3. A burning, hot-plastic or fishy smell</h3>
          <p>
            Overheating electrical parts have a distinctive smell: hot plastic, a sharp ozone smell, or
            the slightly fishy smell of overheating insulation and circuit boards. A burning smell on its
            own is not always electrical (a dry deck and a rubbing belt smell of hot rubber), and our
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">treadmill burning smell</a>
            guide sorts the friction smells from the electrical ones. A shock <em>plus</em> an
            electrical smell is never a friction problem. Stop at once.
          </p>
          <h3>4. A breaker or GFCI that trips</h3>
          <p>
            A ground-fault circuit interrupter (GFCI) trips when the current going out on the hot wire
            does not match the current coming back, because some of it is leaking to ground, possibly
            through a person. Some treadmills trip GFCI outlets as a nuisance because of how their
            motors draw current, which is why several makers tell you not to use one. But a GFCI or
            breaker that trips at the same time as you feel a shock is the protection doing its job.
            Do not reset it and carry on. The
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill tripping the breaker</a>
            guide explains the nuisance cases; this is not one of them.
          </p>
          <h3>5. Anything wrong with the plug, cord or outlet</h3>
          <p>
            A plug that is warm or hot to the touch, discolored or melted plastic at the plug or at the
            point where the cord enters the treadmill, a cord that has been crushed under the frame or
            pinched by the folding mechanism, a plug that sits loosely in the outlet, or a crackling
            sound or spark where they meet. Several of the CPSC recalls below came down to exactly
            this: the connection between the cord and the machine. Combined with a shock, any of these
            means the machine stays unplugged.
          </p>
          <p>
            Two weaker signs are worth noting too. Shocks that started after the treadmill was moved,
            serviced, got wet, or had something spilled into it point toward a fault. So does a shock
            that comes with odd behavior from the machine, such as the console flickering, the <a href="/treadmill-belt-jerking/" class="text-[#0F62FE] font-medium" data-autolink>belt
            surging</a> or changing speed without input, or error codes that were not there before.
          </p>`,
    },
    {
      id: 'what-to-do',
      heading: 'What To Do Right Now: Stop, Unplug, Do Not Use',
      html: `          <p>
            If any of the fault signs apply, work through these steps in order. They are deliberately
            simple, and none of them involves opening the machine.
          </p>
          <ol>
            <li><strong>Stop the belt.</strong> Press stop, or pull the safety key, which cuts the
            belt on almost every home treadmill. Step off onto the side rails and then onto the floor.
            Do not keep gripping the metal rails if you can feel a tingle.</li>
            <li><strong>Switch off and unplug at the wall.</strong> Turn the treadmill's <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a>
            off, then pull the plug by its body, not the cord. If the plug, cord or outlet is smoking,
            sparking, melting or too hot to touch, do not reach for it: switch off that circuit at the
            breaker panel if you can do so safely, keep people and pets away, and if there is fire or
            heavy smoke, get out and call 911.</li>
            <li><strong>Leave it unplugged.</strong> Not switched off: unplugged. A switch on the
            machine does not protect you from a fault in the cord or inlet. The Vision TF40 manual,
            for instance, tells owners to unplug the treadmill from the outlet immediately after use
            and never to leave it unattended while plugged in.</li>
            <li><strong>Do not "test" it.</strong> Do not plug it back in to see whether the shock comes
            back, and do not touch the frame with the motor running to confirm what you felt.</li>
            <li><strong>Write down what happened.</strong> When it happened, what you were touching,
            whether the motor was running, any smell, any trip at the panel, and whether the plug or
            outlet looked or felt wrong. Photograph the plug, cord and outlet. The maker will ask, and
            if it turns out to be a product defect, a record helps.</li>
            <li><strong>Find the model and serial number.</strong> Most treadmills put the serial label
            on the frame near the power switch or cord. You need it to contact the maker and to check
            recalls.</li>
            <li><strong>Check for a recall</strong> on the brand and model (see below), and then
            <strong>contact the maker</strong> or the retailer's support line. Describe the shock in
            plain words; "continuous tingle from the frame with the motor running" gets a different
            response from "zap from the console".</li>
            <li><strong>Get the outlet checked</strong> if it was warm, discolored, loose or tripping,
            or if a plug-in outlet tester shows a wiring fault. That is a job for a licensed
            electrician, not the treadmill maker.</li>
          </ol>
          <p>
            If someone has had more than a brief tingle, for example a shock they could not let go of,
            a shock across the chest, any burn, or if they feel unwell, dizzy or have palpitations
            afterwards, get medical advice promptly. This site reviews equipment and is not giving
            medical advice; a doctor, urgent care or 911 is the right call for anyone who has been hurt.
          </p>`,
    },
    {
      id: 'cpsc-recalls',
      heading: 'CPSC Treadmill Recalls for Shock, Fire and Power-Cord Hazards',
      html: `          <p>
            Electrical faults on treadmills are not hypothetical. The table lists every treadmill
            recall with an electrical shock, fire or power-cord hazard that the CPSC's public recall
            database returned for treadmill searches on 7 December 2026, plus one 2026 CPSC warning.
            Recalls for fall hazards (sudden acceleration, self-starting) are left out because they
            are not shock or fire problems, though several of them were caused by control electronics.
            Numbers and wording are the CPSC's.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[720px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Date and number</th>
                <th class="${th}">Treadmills</th>
                <th class="${th}">Hazard (CPSC)</th>
                <th class="${th}">Reports (CPSC)</th>
                <th class="${th}">Remedy</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">18 Nov 1998, recall 99024</td><td class="${td}">Over 71,000 treadmills from eight brands, including Precor, True, Tunturi and Aerobics PaceMaster models, with Pacific Scientific motors</td><td class="${td}">Electrical short in the motor: electrocution, shock and fire hazards</td><td class="${td}">No injuries known; recall to prevent them</td><td class="${td}">Unplug, do not use; dealer inspection and repair at home</td></tr>
              <tr><td class="${td}">8 Oct 2003, recall 04502</td><td class="${td}">Cybex 400T and 410T, Trotter 510, 525 and 535, and CXT+ (33,719 units)</td><td class="${td}">Overheating and ignition of dust inside the hood, which builds up without regular maintenance</td><td class="${td}">Five fires, property and smoke damage; no injuries</td><td class="${td}">Unplug, stop using; free repair by a certified technician</td></tr>
              <tr><td class="${td}">23 Oct 2007, recall 08041</td><td class="${td}">The same Cybex and Trotter models, already repaired under the 2003 recall (4,700 units)</td><td class="${td}">Wire nuts installed improperly during the earlier repair: overheating and fire</td><td class="${td}">Five reports of overheating or fire damaging the treadmill; no injuries</td><td class="${td}">Unplug, stop using; free repair</td></tr>
              <tr><td class="${td}">28 Jan 2022, recall 22718</td><td class="${td}">Matrix T1X, T1xe, T3x and T3xh commercial treadmills (about 19,900)</td><td class="${td}">Power cord can come loose from the treadmill's power socket: fire</td><td class="${td}">58 reports of the cord and socket sparking, smoking or melting, including seven fires</td><td class="${td}">Push the cord fully in before each use; free power cord bracket</td></tr>
              <tr><td class="${td}">11 Apr 2024, recall 24743</td><td class="${td}">Matrix T1xe, T3x and T3xm commercial treadmills (about 9,700 more)</td><td class="${td}">Same loose cord and socket: fire</td><td class="${td}">One more fire in a fitness facility</td><td class="${td}">Free power cord bracket, installed or for self-installation</td></tr>
              <tr><td class="${td}">22 Jan 2026, recall 26203</td><td class="${td}">Matrix Retail T30, TF30, T50, TF50, T75 and Vision T9800, TF20, T40, T80 home treadmills (about 47,000)</td><td class="${td}">Power cord can come loose from the power socket: fire</td><td class="${td}">27 reports of overheating at the cord and socket connection; no injuries</td><td class="${td}">Free replacement power cord with an automatic locking plug, no tools needed</td></tr>
              <tr><td class="${td}">16 Apr 2026, warning 26-415 (not a recall)</td><td class="${td}">Sperax Pro, Q1, RM-01 and RM-02 walking pads and treadmills</td><td class="${td}">Fall, burn and fire hazards</td><td class="${td}">573 reports of overheating, fires and other thermal incidents, including four minor burns</td><td class="${td}">Stop using and dispose of them; the importer refused an acceptable recall</td></tr>
            </tbody>
          </table></div>
          <p>
            Three things stand out. First, the only recall in the list that names <strong>electric
            shock and electrocution</strong> directly is the 1998 Pacific Scientific motor recall, and it
            covered machines from eight different brands, because they shared a motor supplier. A shock
            fault is not necessarily a sign of a cheap brand; it can come from a single component.
          </p>
          <p>
            Second, the most recent and largest group, the Matrix and Vision recalls of 2022, 2024 and
            2026, is about the <strong>power cord and the socket on the treadmill</strong>. The CPSC
            describes cords and sockets sparking, smoking, melting and overheating. These are home and
            gym machines selling for thousands of dollars: the January 2026 notice says the retail
            models sold for between $2,100 and $8,100.
          </p>
          <p>
            Third, the <a href="/cybex-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Cybex</a> recalls show that <strong>dust and a botched repair</strong> can both cause
            fires. The 2003 hazard was dust building up under the motor hood without regular
            maintenance; the 2007 recall was for machines whose earlier repair had been done with
            improperly installed wire nuts. That is a good argument for leaving electrical work to the
            people authorized to do it. The Sperax warning has its own page:
            <a href="/sperax-walking-pad-recall/" class="text-[#0F62FE] font-medium">Sperax walking pad recall</a>.
          </p>`,
    },
    {
      id: 'power-cord',
      heading: 'The Power Cord and Socket: Where Recalls Cluster',
      html: `          <p>
            Many treadmills use a detachable power cord that plugs into a socket on the frame, much
            like a computer. It is convenient for shipping and replacement, and it is also a
            connection that can work loose. A loose connection has less metal touching metal, which
            means more resistance and more heat at that point, and repeated heating is how plastic
            sockets discolor, soften and eventually melt. That is the mechanism behind the Matrix and
            Vision recalls.
          </p>
          <p>
            The CPSC's interim advice for those models is useful for any treadmill with a detachable
            cord: make sure the power cord is <em>completely inserted</em> into the treadmill's power
            socket before each use. Beyond that, a quick look before you use the machine costs nothing:
          </p>
          <ul>
            <li><strong>At the treadmill end:</strong> the cord fully seated, no browning, melting or
            scorch marks around the socket, no smell of hot plastic near the front of the frame.</li>
            <li><strong>Along the cord:</strong> no cuts, flattened sections or exposed inner
            insulation, and not trapped under the frame, the deck or a folding hinge. The Sole S77
            manual tells owners to route the power cord away from moving parts, including the incline
            mechanism and transport wheels.</li>
            <li><strong>At the wall:</strong> the plug firm in the outlet rather than drooping, no
            warmth after a session, no discoloration on the outlet face.</li>
          </ul>
          <p>
            If you find damage, the answer is the same as for a shock: unplug and contact the maker for
            a replacement cord or a service visit. Several manuals say so in plain words. The Vision
            TF40 manual says never to operate the treadmill if it has a damaged cord or plug, or if it
            has been dropped, damaged or immersed in water. Do not tape a damaged cord, swap in a
            hardware-store cord, or cut and rewire a plug. Where a maker's own remedy involves fitting
            a part, as with the tool-free replacement cord in the January 2026 Matrix recall, follow
            the maker's instructions for that specific part and nothing beyond it.
          </p>
          <p>
            Extension cords and power strips deserve a mention here because they add two more
            connections that can heat up. Most manuals say to plug straight into a grounded wall
            outlet. The
            <a href="/treadmill-extension-cord/" class="text-[#0F62FE] font-medium">treadmill extension cord</a>
            page goes through why, and what makers say about <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium" data-autolink>surge protectors</a>.
          </p>`,
    },
    {
      id: 'manual-warnings',
      heading: 'What Treadmill Manuals Say About Electric Shock',
      html: `          <p>
            Treadmill owner's manuals carry an electrical safety section that is easy to skip and worth
            reading once. The wording is similar across brands, because it follows the same safety
            standards. These are lines from four manuals, read on 7 December 2026 from the copies
            hosted on ManualsLib. Your own manual is the authority for your model.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[640px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Manual</th>
                <th class="${th}">What it says</th>
                <th class="${th}">What it means for you</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Sole S77</td><td class="${td}">"This product must be grounded"; grounding "provides a path of least resistance for electric current, reducing the risk of electric shock"</td><td class="${td}">The ground pin is a safety device, not an accessory</td></tr>
              <tr><td class="${td}">Sole S77, Nautilus T616</td><td class="${td}">"Improper connection of the equipment-grounding conductor can result in a risk of electric shock"</td><td class="${td}">An ungrounded outlet or a cheater adapter removes that protection</td></tr>
              <tr><td class="${td}">Nautilus T616, Landice L7</td><td class="${td}">Do not modify the plug; check with a qualified electrician if in doubt whether the product is properly grounded</td><td class="${td}">Outlet questions go to an electrician</td></tr>
              <tr><td class="${td}">Sole S77</td><td class="${td}">"NEVER use a ground fault circuit interrupt (GFCI) wall outlet with this treadmill"</td><td class="${td}">Some makers expect nuisance GFCI trips; follow your own manual</td></tr>
              <tr><td class="${td}">Nautilus T616</td><td class="${td}">On a GFI or AFI outlet, "machine operation can cause the circuit to trip"</td><td class="${td}">A trip is not always a fault, but never ignore one with a shock</td></tr>
              <tr><td class="${td}">Sole S77</td><td class="${td}">"NEVER remove any cover without first disconnecting AC power"; "NEVER expose this treadmill to rain or moisture"</td><td class="${td}">Covers off is for unplugged machines; keep water away</td></tr>
              <tr><td class="${td}">Vision TF40</td><td class="${td}">Never operate it with a damaged cord or plug, or if dropped, damaged or immersed in water; "To prevent electrical shock, never drop or insert any object into any opening"; service only by an authorized technician</td><td class="${td}">Damage means do not use; repairs go to the maker's technician</td></tr>
              <tr><td class="${td}">Landice L7</td><td class="${td}">"No adapter should be used with 120 VAC treadmills"</td><td class="${td}">Plug straight into a properly grounded outlet</td></tr>
            </tbody>
          </table></div>
          <p>
            Two points from those manuals are worth drawing out. The grounding paragraph is written for
            the moment something goes wrong: "if it should malfunction or break down", as the <a href="/landice-l7-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Landice L7</a>
            manual puts it. In normal use you never notice the ground wire. When a fault puts voltage
            on the frame, the ground wire is what carries that current away (and trips the breaker or
            GFCI) instead of letting it pass through you. That is why defeating the ground pin is
            dangerous even if the treadmill seems to work fine without it.
          </p>
          <p>
            The second point is the GFCI warning. Some makers, Sole among them, say outright not to use a
            GFCI outlet because the motor's switching currents trip it. That is a statement about
            nuisance trips on a healthy machine. It is not permission to ignore a GFCI trip that
            happens together with a shock, a smell or a hot plug, and it is not a reason to remove GFCI
            protection that your local code requires. If your manual and your outlet disagree, an
            electrician can advise on a suitable circuit.
          </p>`,
    },
    {
      id: 'grounding',
      heading: 'Grounding, Ground Faults and Why Static Gets Worse Without Them',
      html: `          <p>
            Grounding connects the treadmill's metal frame, through the third pin on the plug, to the
            earth wire in your home's wiring. It does two jobs, and they explain why grounding comes up
            both on static pages and on electrical-fault pages. For the practical steps, see <a href="/how-to-ground-a-treadmill/" class="text-[#0F62FE] font-medium">how to ground a treadmill</a>.
          </p>
          <p>
            The everyday job is bleeding off static. A grounded frame gives charge a path away, which
            is one reason static is often worse on machines plugged into old two-slot outlets or
            through a three-to-two adapter. The safety job matters far more: if a live wire inside the
            machine touches the frame because of chafed insulation, a failed motor or a loose
            connection, the ground wire carries the current away, usually tripping the breaker or GFCI,
            instead of leaving the frame energized at mains voltage.
          </p>
          <p>
            That is the key to reading a shock. On a properly grounded machine, a serious fault tends to
            announce itself as a trip rather than a shock. A continuing tingle from the frame suggests
            that the ground path is missing, broken or poor, <em>and</em> that something is putting
            current where it should not be. Both halves need fixing, and neither is an owner's job.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Situation</th>
                <th class="${th}">What it suggests</th>
                <th class="${th}">Who checks it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Plug-in tester shows open ground or reversed wiring</td><td class="${td}">The outlet is not giving the treadmill a working ground</td><td class="${td}">Licensed electrician</td></tr>
              <tr><td class="${td}">Two-slot outlet or a three-to-two adapter in use</td><td class="${td}">No ground at all at the frame</td><td class="${td}">Electrician to install a grounded outlet</td></tr>
              <tr><td class="${td}">Outlet tests fine, frame still tingles</td><td class="${td}">A fault inside the treadmill or its cord</td><td class="${td}">The maker or its authorized technician</td></tr>
              <tr><td class="${td}">GFCI trips the moment the motor starts, no shock</td><td class="${td}">Often a nuisance trip; sometimes leakage</td><td class="${td}">Maker first; electrician on the circuit</td></tr>
              <tr><td class="${td}">GFCI or breaker trips with a shock, smell or heat</td><td class="${td}">A real fault the protection caught</td><td class="${td}">Do not reset and reuse; maker and electrician</td></tr>
            </tbody>
          </table></div>
          <p>
            A plug-in outlet tester, the kind with three lights, is a reasonable thing for an owner to
            use: you plug it into the outlet (with the treadmill unplugged) and read the lights. It
            tells you whether the outlet's ground and polarity look right. It does not tell you whether
            the treadmill is safe, and a "correct" result does not clear a machine that has shocked
            you. Anything beyond plugging in a tester, such as opening outlets, checking the panel, or
            opening the treadmill's motor hood, is outside what this page recommends.
          </p>`,
    },
    {
      id: 'wet-shoes',
      heading: 'Wet Shoes, Sweat and Water: Electrical Safety on a Treadmill',
      html: `          <p>
            Water changes the picture in two ways. It makes a fault more dangerous, because wet skin and
            damp socks conduct far better than dry skin and rubber soles. And it makes the machine more
            likely to develop a fault, because water does not belong in a motor compartment or a
            console.
          </p>
          <p>
            Sweat dripping on the deck and rails is normal and treadmills are built for it; wipe it off
            after each session. Spilled drinks, mopping water running under the machine, a damp garage
            or basement, and wet shoes straight in from outside are different. The Sole S77 manual tells
            owners never to expose the treadmill to rain or moisture and says the product is not
            designed for use outdoors, near a pool or spa, or in any other high-humidity environment.
            The Vision TF40 manual lists a treadmill that has been immersed in water among the reasons
            not to operate it.
          </p>
          <p>
            Practical rules that follow from that:
          </p>
          <ul>
            <li>Do not step on with wet shoes. Beyond the electrical point, a wet sole on a moving belt
            is a slip hazard in its own right.</li>
            <li>Keep drinks in a closed bottle and in the holder, never on the console.</li>
            <li>Unplug before cleaning and use a damp cloth, not a spray aimed at the console or the
            motor hood.</li>
            <li>If water got into the motor area or under the console, leave the machine unplugged and
            ask the maker before using it again, even if it seems to work.</li>
            <li>A shock that only happens when you are sweaty or barefoot is still a shock. Wet skin
            makes you a better path for current that should not be there; it does not create it.</li>
          </ul>
          <p>
            Interestingly, slightly damp air works the other way for static. Humidity helps charge leak
            away, so static shocks fade in humid weather. A shock that gets worse when things are damp
            is therefore one more sign that you are not dealing with static.
          </p>`,
    },
    {
      id: 'who-to-call',
      heading: 'Electrician, Technician or the Maker: Who To Call',
      html: `          <p>
            Electrical problems around a treadmill split into two halves, and the right person depends
            on which side of the plug the problem is on.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Problem</th>
                <th class="${th}">Call</th>
                <th class="${th}">Why</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Outlet warm, discolored, loose or failing a tester</td><td class="${td}">Licensed electrician</td><td class="${td}">The home wiring is the fault</td></tr>
              <tr><td class="${td}">Two-slot outlet, no ground</td><td class="${td}">Licensed electrician</td><td class="${td}">The manual requires a grounded outlet</td></tr>
              <tr><td class="${td}">Frame tingles with motor running on a good outlet</td><td class="${td}">The maker or its authorized technician</td><td class="${td}">The fault is inside the treadmill or cord</td></tr>
              <tr><td class="${td}">Damaged or melted power cord or socket on the treadmill</td><td class="${td}">The maker</td><td class="${td}">Replacement parts and possible recall</td></tr>
              <tr><td class="${td}">Burning electrical smell, smoke or sparks</td><td class="${td}">The maker; 911 if there is fire</td><td class="${td}">Possible motor or controller failure</td></tr>
              <tr><td class="${td}">Model is on a CPSC recall</td><td class="${td}">The number in the recall notice</td><td class="${td}">The remedy is free and comes from the recalling firm</td></tr>
            </tbody>
          </table></div>
          <p>
            When you call the maker, have the model, serial number and purchase date ready, describe the
            shock exactly, and mention any smell, trip or damage. Ask directly whether the model is
            covered by a recall or a service bulletin. If the treadmill is under warranty, opening the
            motor hood or replacing electrical parts yourself can complicate a claim, which is one more
            reason to let the maker send someone. The brand pages in our
            <a href="/treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">treadmill troubleshooting</a>
            hub list support contacts for the major makers.
          </p>
          <p>
            If you bought from a retailer or marketplace and the brand is hard to reach, contact the
            retailer as well. And if you believe the product is unsafe, you can report the incident to
            the CPSC through SaferProducts.gov, its public reporting site. Reports there are how the
            CPSC learns about patterns such as the 58 sparking and melting reports behind the 2022 Matrix
            recall.
          </p>`,
    },
    {
      id: 'check-recall',
      heading: 'How To Check Whether Your Treadmill Is Recalled',
      html: `          <p>
            Checking takes a few minutes and is worth doing for any treadmill that has shocked you,
            smelled hot, or has a cord that looks wrong. It is also worth doing for any second-hand
            machine, because a recalled treadmill can change hands without the new owner ever hearing
            about the notice.
          </p>
          <ol>
            <li><strong>Find the brand, model and serial number.</strong> On many machines the label is
            on the lower front of the frame near the power switch. The Matrix and Vision notices, for
            example, say the serial number is on the lower front crossbar near the power switch and
            includes the letters TM.</li>
            <li><strong>Search cpsc.gov</strong> for the brand and the word treadmill. Read both recalls
            and product safety warnings, because a warning such as the 2026 Sperax one is not listed as
            a recall.</li>
            <li><strong>Compare the serial range,</strong> not just the model name. Recalls often cover
            only certain production dates. The January 2026 Matrix and Vision recall, for instance,
            lists serial ranges per model and covers machines made from June 2007 through January 2024
            that do not have a power cord bracket.</li>
            <li><strong>Check the maker's own recall page</strong> if the notice gives one, and register
            the machine with the maker so that future notices reach you.</li>
            <li><strong>Follow the remedy exactly.</strong> If the notice says stop using it, stop. If it
            says inspect for a bracket or push the cord fully in until the remedy arrives, do that.</li>
          </ol>
          <p>
            Not being on a recall list does not make a shocking treadmill safe. Recalls cover patterns of
            failure across many units; your machine can develop a fault that nobody else's has. The
            steps in the "what to do" section above apply either way.
          </p>`,
    },
    {
      id: 'prevention',
      heading: 'Habits That Keep Electrical Problems From Starting',
      html: `          <p>
            Most of what keeps a treadmill electrically safe is ordinary care, and much of it also cuts
            static and protects the electronics.
          </p>
          <ul>
            <li><strong>Plug straight into a grounded wall outlet</strong>, without a cheater adapter,
            and ideally on a circuit the treadmill does not share with a space heater or other heavy
            load.</li>
            <li><strong>Seat the power cord fully</strong> at the treadmill end, and keep it clear of the
            frame, wheels, incline mechanism and folding hinge.</li>
            <li><strong>Unplug after use</strong> if your manual says so (many do), and always before
            cleaning, moving or folding the machine.</li>
            <li><strong>Keep dust down.</strong> The 2003 Cybex recall was about dust igniting under the
            motor hood. Vacuum around and under the machine; if your manual includes an annual
            motor-area clean, follow its instructions with the treadmill unplugged, or have it done at
            a service visit.</li>
            <li><strong>Keep water away</strong> from the console and motor area, and keep the treadmill
            out of damp spaces.</li>
            <li><strong>Lubricate on schedule.</strong> A dry deck makes the motor work harder and draw
            more current, which shows up as heat, trips and smells.</li>
            <li><strong>Pay attention to change.</strong> A new noise, a new smell, a plug that feels
            warm, or a console that suddenly behaves oddly are all worth a pause before the next run.</li>
          </ul>
          <p>
            For the wider picture, from clothing to the safety key, see our
            <a href="/treadmill-safety-tips/" class="text-[#0F62FE] font-medium">treadmill safety tips</a>.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Why does my treadmill shock me?',
      a: `Usually static: belt friction and rubber soles build a charge on your body that jumps to the metal as one sharp snap. If instead you feel a continuing tingle with the motor running, or a shock before you have walked on it, treat it as an electrical fault, unplug the treadmill and contact the maker.`,
    },
    {
      q: 'How can I tell if a treadmill shock is static or electrical?',
      a: `Static is one instant snap after some time on the belt, and touching the same spot again does nothing. An electrical fault feels like a tingle or buzz that continues while you touch, happens before you have walked, or comes with a smell, a trip or a hot plug. Any of those means stop using it.`,
    },
    {
      q: 'Can a treadmill electrocute you?',
      a: `A properly grounded, undamaged treadmill is designed so that a fault trips the breaker or GFCI rather than energizing the frame. The risk rises when the ground is missing, the cord is damaged or water is involved. The CPSC recalled over 71,000 treadmills in 1998 for a motor short posing electrocution, shock and fire hazards, so it is not impossible.`,
    },
    {
      q: 'Is it normal to feel a tingle on the treadmill handrails?',
      a: `No. A single static snap is normal; a continuing tingle, buzz or vibration-like sensation from the rails or frame is not. Stop the belt, unplug the treadmill, do not use it again until the maker or a technician has checked it, and have the outlet tested by an electrician if it was warm or loose.`,
    },
    {
      q: 'Have treadmills been recalled for electric shock or fire?',
      a: `Yes. The CPSC recalled Pacific Scientific-motored treadmills in November 1998 for shock and fire hazards, Cybex models in 2003 and 2007 for fire, and Matrix and Vision models in 2022, 2024 and January 2026 because the power cord can come loose from its socket and overheat. Check cpsc.gov with your brand and serial number.`,
    },
    {
      q: 'Should I keep using my treadmill if the GFCI keeps tripping?',
      a: `Not if the trip comes with a shock, a smell or a hot plug: that is the protection catching a real fault. Some makers warn that their motors cause nuisance GFCI trips, but that is for the maker and an electrician to sort out. Never bypass a GFCI or run an extension cord to another outlet to avoid it.`,
    },
    {
      q: 'Is it safe to use a treadmill with wet shoes?',
      a: `It is a bad idea. Wet soles slip on a moving belt, and damp shoes and skin conduct current much better if there is a fault. Manuals such as Sole's say never to expose the treadmill to moisture. Dry your shoes, wipe up spills, and unplug the machine if water reaches the console or motor area.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Treadmill Shocks',
  mistakesIntro:
    'Each of these turns a manageable problem into a dangerous one. The fix in every case is to stop guessing and let the right person look at it.',
  mistakes: [
    {
      title: 'Calling every shock static',
      body: 'A mat and a humidifier fix static, not a fault. If the shock continues while you touch, happens before you have walked, or comes with a smell or a trip, the static fixes only delay the real repair. Unplug it and call the maker.',
    },
    {
      title: 'Resetting the breaker or GFCI and carrying on',
      body: 'A trip that coincides with a shock, heat or smell is the protection working. Resetting it and finishing the workout removes the one warning you got. Leave the treadmill unplugged until it has been checked.',
    },
    {
      title: 'Opening the motor hood to look for the problem',
      body: 'Manuals say never to remove covers with the power connected and to leave service to authorized technicians, and a botched repair was itself the cause of a 2007 Cybex fire recall. Note what happened, photograph the cord and outlet, and hand it over.',
    },
    {
      title: 'Using a cheater adapter or a damaged cord',
      body: 'A three-to-two adapter removes the ground that keeps a fault off the frame, and a taped or crushed cord is exactly where the recalled power-cord fires started. Plug straight into a grounded outlet and get a replacement cord from the maker.',
    },
  ],
  relatedHeading: 'Related Electrical and Safety Guides',
  related: [
    {
      kicker: 'Fix',
      title: 'Do Shoes Cause Treadmill Static Shock?',
      blurb: 'Yes: rubber and foam soles charge against the belt and keep the charge on you.',
      url: '/do-shoes-cause-treadmill-static-shock/',
    },
    {
      kicker: 'Parent guide',
      title: 'Why Does My Treadmill Shock Me?',
      blurb: 'Static shock causes and fixes: humidity, mats and grounding.',
      url: '/treadmill-static-shock/',
    },
    {
      kicker: 'Electrical',
      title: 'Treadmill Tripping the Breaker',
      blurb: 'Circuits, GFCI outlets and when a trip is a real fault.',
      url: '/treadmill-trips-breaker/',
    },
    {
      kicker: 'Diagnosis',
      title: 'Treadmill Burning Smell',
      blurb: 'Friction smells versus electrical smells, and when to stop.',
      url: '/treadmill-burning-smell/',
    },
    {
      kicker: 'CPSC',
      title: 'Sperax Walking Pad Recall?',
      blurb: 'The 2026 CPSC warning on four Sperax models, explained.',
      url: '/sperax-walking-pad-recall/',
    },
    {
      kicker: 'Setup',
      title: 'Treadmill Extension Cord',
      blurb: 'Why makers say plug straight into a grounded wall outlet.',
      url: '/treadmill-extension-cord/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">One sharp snap after a few minutes on the belt is static</strong>,
            and it is fixed with humidity, a mat and a grounded outlet. A tingle or buzz while the
            motor runs, a shock before you have walked, a burning smell, a hot plug or a tripping
            GFCI is not static: stop, unplug, and do not use the treadmill until the maker or an
            authorized technician has checked it.`,
    `<strong class="text-white">Real treadmills have been recalled for this</strong>, from the
            1998 motor recall naming shock and electrocution to the January 2026 Matrix and Vision
            power-cord recall. Check your serial number on cpsc.gov, leave electrical repair to the
            maker and electricians, and read our
            <a href="/treadmill-static-shock/" class="text-[#5AA9FF] font-bold no-underline">treadmill static shock</a>
            guide if what you feel is the harmless kind.`,
  ],
};
