const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'do-shoes-cause-treadmill-static-shock',
  title: 'Do Shoes Cause Treadmill Static Shock? Soles, Socks and 6 Fixes',
  description:
    'Yes: rubber and foam soles charge against the belt and keep the charge on you. Humidity of 30% to 50%, a grounded outlet and 4 other fixes help most.',
  crumbLabel: 'Do Shoes Cause Static Shock?',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 11, 2026',
  published: '2026-12-11',
  modified: '2026-12-11',
  h1: ['Do Shoes Cause', 'Treadmill Static Shock?'],
  standfirst:
    'Partly, yes. Your soles rub and separate from the belt thousands of times a session, which builds charge, and rubber and foam are insulators, so that charge stays on you until your finger meets metal. Changing shoes can help a little; dry air and grounding usually matter more.',
  ctas: [
    { label: 'Sole Materials Table', href: '#sole-materials' },
    { label: 'What Actually Helps', href: '#what-helps' },
  ],
  tags: ['treadmill static shock shoes', 'do shoes cause static', 'rubber soles static', 'heel grounder treadmill', 'treadmill static shock'],
  stickyCta: { text: 'See What Actually Helps', link: '#what-helps' },
  lead: `If the zap only seems to come with one pair of trainers, you are not imagining it. Footwear
          is one of the two surfaces that make the charge on a treadmill, and it is also the
          insulating layer that stops that charge leaking away. This page goes deeper on that one
          question: what your soles, socks and insoles actually do, what the ESD industry uses
          instead, why a heel grounder is not the cure it looks like on a treadmill belt, and which
          fixes are worth your time. Every figure comes from a source we read on 11 December 2026.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Shoes do not cause treadmill static on their own, but they are half of the
            charge-making pair and the main reason the charge stays on your body: rubber and foam
            soles insulate you from the deck, so the charge waits for your hand to reach the
            console.</strong> Our main guide to
            <a href="/treadmill-static-shock/" class="${a}">treadmill static shock</a> covers every
            cause; this page stays on footwear.
          </p>
          <ul>
            <li><strong>What the shoes do:</strong> the ESD Association describes charge building
            "as shoe soles contact and then separate from the floor surface". A belt does that to
            your soles continuously.</li>
            <li><strong>What makes a pair worse:</strong> <a href="/landice-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Landice</a> says worn-down shoes
            "dramatically increase the chance of static buildup", and Johnson Health Tech lists
            trying a different pair of shoes among its static fixes.</li>
            <li><strong>What matters more:</strong> humidity. The ESD Association's own figures
            show walking on carpet making about 35,000 volts at 10% to 25% humidity and about
            1,500 volts at 65% to 90%. The EPA's ideal indoor band is 30% to 50%.</li>
            <li><strong>What does not fix it:</strong> socks over your shoes (a slip hazard on a
            moving belt), a heel grounder on the belt itself (it needs a grounded floor to work),
            or wet shoes.</li>
            <li><strong>When it is not static:</strong> a tingle while standing still, a
            continuous buzz or a burning smell is an electrical problem, not your shoes. Unplug
            and see <a href="/treadmill-electric-shock-vs-static/" class="${a}">electric shock vs static</a>.</li>
          </ul>
          <p>
            The rest of this page explains why, with a table of sole materials and options, and a
            ranked list of what helps. If you only want the fixes, jump to
            <a href="#what-helps" class="${a}">what actually helps</a>.
          </p>`,
    },
    {
      id: 'how-shoes-charge',
      heading: 'How Your Shoes Charge You Up on a Treadmill',
      navLabel: 'How shoes charge you',
      html: `          <p>
            Static on a treadmill is triboelectric charging. The ESD Association defines it in one
            line: "Creating electrostatic charge by contact and separation of materials is known as
            triboelectric charging." Two different materials touch, electrons move from one to the
            other, and when they pull apart each keeps the imbalance. The association lists what
            sets the amount: the area of contact, the material types, the speed of contact and
            separation, and humidity, among other factors.
          </p>
          <p>
            Run through that list with a treadmill in mind and it is easy to see why the machine is
            such a good generator. Your soles press flat onto the belt over a large area. They peel
            off it again on every stride, at a speed the motor keeps steady. The belt itself is
            also rubbing over the deck underneath. And a treadmill session is long: a 30-minute
            walk is thousands of contacts and separations in a row, compared with a few dozen steps
            across a room.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Why the charge ends up on you</h3>
          <p>
            Making a charge is only half the story. The other half is whether it can leave. The
            ESD Association's introduction puts it plainly for insulators: on an insulating
            surface, "electrons cannot easily flow across the insulative material's surface, and
            both charges may remain in place for a very long time." For conductors it adds that
            "as long as the conductor is isolated from other conductors or ground, the static charge
            will remain on the conductor."
          </p>
          <p>
            Your body is the conductor in that sentence. AlphaLab's triboelectric table notes that
            skin is conductive. Your soles are the insulator that isolates you. So the charge
            spreads over your body and sits there until something conductive and grounded comes
            close enough: the metal handrail, the console, the frame. Then it all goes at once
            through the small patch of skin that touches first, which is why a fingertip feels it
            so sharply. The association's own summary is that "an ESD event can occur when any
            charged conductor (including the human body) discharges to an item."
          </p>
          <p>
            That is the honest answer to "do my trainers charge me up and give me static shocks?"
            The trainers and the belt charge you together, and the trainers keep you charged. Take
            away either the generation or the insulation and the shocks shrink.
          </p>`,
    },
    {
      id: 'how-much',
      heading: 'How Much Charge Walking Makes, and Why Humidity Swamps the Shoe',
      navLabel: 'How much charge',
      html: `          <p>
            The ESD Association publishes a short table of typical static voltages for everyday
            actions at low and high relative humidity. Two rows are about walking, which is the
            closest thing to a treadmill in it. These are walking-on-floor figures, not treadmill
            measurements, and we have not found a published treadmill equivalent, so treat them as
            a guide to scale rather than a prediction for your machine.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Action (ESD Association, Table 1)</th>
                <th class="${th}">10% to 25% relative humidity</th>
                <th class="${th}">65% to 90% relative humidity</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Walking across carpet</td><td class="${td}">35,000 V</td><td class="${td}">1,500 V</td></tr>
              <tr><td class="${td}">Walking across vinyl tile</td><td class="${td}">12,000 V</td><td class="${td}">250 V</td></tr>
              <tr><td class="${td}">Chair with urethane foam</td><td class="${td}">18,000 V</td><td class="${td}">1,500 V</td></tr>
              <tr><td class="${td}">Worker at bench</td><td class="${td}">6,000 V</td><td class="${td}">100 V</td></tr>
            </tbody>
          </table></div>
          <p>
            Two things stand out. First, the drop from dry air to humid air is enormous: more than
            twentyfold for carpet and nearly fiftyfold for vinyl in this table. Second, the
            association adds that "static charge generation still occurs even at high relative
            humidity." Humid air does not stop your shoes making charge; it lets the charge leak
            away before it gets large enough to jump.
          </p>
          <p>
            That is why changing shoes is usually the smaller lever. Within the same dry room, one
            pair may charge you a little more than another. Raising the humidity changes the whole
            column. Treadmill makers agree on the order: SOLE says that when indoor humidity "drops
            below about 30%, static electricity becomes far more aggressive" and that below 30% in
            winter, "static problems will return no matter what other precautions you take." The
            US EPA's mould guide recommends keeping indoor humidity below 60%, "ideally between 30
            and 50 percent".
          </p>
          <p>
            The table also hints at why the voltages feel so out of proportion to the harm. A
            static zap is a very large voltage but a tiny amount of charge released in an instant.
            It is unpleasant and can upset a console, but it is a different thing from mains
            current, which is covered further down.
          </p>`,
    },
    {
      id: 'sole-materials',
      heading: 'Sole Materials and Footwear Options Compared',
      navLabel: 'Sole materials table',
      html: `          <p>
            People ask whether a particular sole, sock or insole makes things better or worse. The
            honest answer is that no source we found measures running-shoe soles on a treadmill
            belt. What does exist is AlphaLab's triboelectric table, which ranks how strongly
            insulating materials charge when rubbed against a reference (clean wool), in
            nanocoulombs per joule; a positive number tends to charge positive and a negative
            number negative. The bigger the gap between two materials, the more charge they tend to
            swap. The table below combines that ranking with what treadmill makers and ESD bodies
            say about each option. Where nobody states an effect, we say so.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Material or option</th>
                <th class="${th}">What the source says</th>
                <th class="${th}">Likely effect on treadmill static</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Natural (latex) rubber</td><td class="${td}">AlphaLab: -105 nC/J, strongly negative</td><td class="${td}">An insulator that charges readily; keeps charge on you</td></tr>
              <tr><td class="${td}">Styrene-butadiene rubber (SBR)</td><td class="${td}">AlphaLab: -35 nC/J</td><td class="${td}">Still an insulator; less strongly charging in the table than latex</td></tr>
              <tr><td class="${td}">EVA rubber</td><td class="${td}">AlphaLab: -55 nC/J (listed as filled EVA for gaskets, not shoe foam)</td><td class="${td}">Insulating; shoe-grade EVA foam is not measured in the table</td></tr>
              <tr><td class="${td}">Polyurethane foam</td><td class="${td}">AlphaLab: +60 nC/J, "tends to charge positive"</td><td class="${td}">Insulating; charges the opposite way to rubber</td></tr>
              <tr><td class="${td}">Worn-down outsoles</td><td class="${td}">Landice: worn shoes "dramatically increase the chance of static buildup"</td><td class="${td}">Worse; check the tread and replace if worn</td></tr>
              <tr><td class="${td}">A different pair</td><td class="${td}">Johnson Health Tech: "try a different pair of shoes"; G&amp;G Fitness: test shoes to find ones that build less</td><td class="${td}">Sometimes better; trial and error</td></tr>
              <tr><td class="${td}">Cotton socks (inside the shoe)</td><td class="${td}">AlphaLab: cotton +5 nC/J, "slightly conductive (depends on humidity)"</td><td class="${td}">Small; the sole, not the sock, is the insulating layer</td></tr>
              <tr><td class="${td}">Nylon or polyester clothing</td><td class="${td}">Landice and SOLE: synthetics build charge faster; cotton or merino preferred</td><td class="${td}">A minor lever worth pulling alongside shoes</td></tr>
              <tr><td class="${td}">ESD footwear or heel grounders</td><td class="${td}">ESD Association and Desco: work only with grounded ESD flooring</td><td class="${td}">No help on the belt; useful only on a grounded mat beside it</td></tr>
              <tr><td class="${td}">Bare feet</td><td class="${td}">JLL T350 manual: "DO NOT use with bare feet"</td><td class="${td}">Not an option on a moving belt</td></tr>
              <tr><td class="${td}">Wet shoes</td><td class="${td}">JLL T350 manual: keep the belt "clean and dry at all times"</td><td class="${td}">Do not; a slip and electrical-safety risk, not a static fix</td></tr>
            </tbody>
          </table></div>
          <p>
            Two cautions about reading the AlphaLab numbers. They describe a material rubbed
            against wool under lab conditions (about 72&deg;F and 35% humidity, per the page), not a
            shoe on a belt, and the belt's own material varies by machine and is rarely stated by
            the maker. So the table tells you that every common sole material is an insulator that
            charges, not that one foam is the answer. Second, a shoe is several materials: an
            outsole, a midsole foam, a fabric upper and an insole. The part that touches the belt
            and the part that insulates you are both the sole.
          </p>
          <p>
            Insoles fall into the same gap. Nobody we found publishes figures for how a foam or
            gel insole changes treadmill static. In principle an insole adds another insulating
            layer inside an already insulating shoe, so it is unlikely to change much either way.
            Choose insoles for fit and comfort, as covered in our guide to the
            <a href="/best-walking-shoes-for-treadmill/" class="${a}">best walking shoes for the treadmill</a>,
            not for static.
          </p>`,
    },
    {
      id: 'socks',
      heading: 'Cotton Socks Over Shoes: Does It Stop Treadmill Static Shock?',
      navLabel: 'Socks over shoes',
      html: `          <p>
            The trick of pulling cotton socks over your shoes turns up as advice for icy pavements
            and, now and then, for static. On a treadmill it is a bad idea for a simple reason:
            socks on a moving <a href="/treadmill-belt-slipping/" class="text-[#0F62FE] font-medium" data-autolink>belt slip</a>. The JLL T350 treadmill manual is typical of the safety
            pages in treadmill manuals: "Use sports clothes and gym shoes," and "DO NOT use with
            bare feet." A sock over a shoe gives you the grip of a sock with the bulk of a shoe.
          </p>
          <p>
            It would not do much for static either. Cotton, per AlphaLab, is only slightly
            conductive, and its conductivity depends on humidity, the same humidity that would fix
            the problem on its own. A layer of fabric over an insulating sole does not connect you
            to anything grounded. The treadmill belt is not a grounded surface in the first place.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What socks inside the shoe do</h3>
          <p>
            Ordinary socks matter less than people think. The sole is the insulating layer, and a
            sock sits on the wrong side of it. The one place socks do come into it is with ESD heel
            grounders, covered next: Desco says its foot grounders "rely upon the perspiration in
            the shoe to sustain electrical contact between the conductive grounding tab and the
            body", so a normal sock does not block them. Choose socks for blisters and fit, and
            change synthetic workout tops for cotton if you want a small static gain from clothing.
          </p>`,
    },
    {
      id: 'esd-footwear',
      heading: 'ESD Shoes and Heel Grounders: Why They Do Little on a Treadmill',
      navLabel: 'ESD shoes and grounders',
      html: `          <p>
            Electronics factories solved the shoe problem decades ago, so it is natural to ask
            whether their kit works on a treadmill. The method is described in the ESD
            Association's fundamentals: "Personnel are grounded via wrist straps or a
            flooring/footwear system." The second option is "achieved by using ESD control flooring
            systems in conjunction with ESD control footwear," and the association adds that
            "insulative footwear, casters, or wheels must be avoided" where sensitive parts are
            handled.
          </p>
          <p>
            Note the pairing. ESD footwear is only half of a system. The other half is a floor that
            is itself connected to ground. The association's limit is that the resistance to
            ground "including the person, footwear and floor must be less than 1.0 x 10<sup>9</sup>"
            ohms, and that a person walking on the system must build less than 100 volts in its
            standard walking test.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What a heel grounder is</h3>
          <p>
            A heel grounder (or foot grounder) is the cheap way to make an ordinary shoe act like
            ESD footwear. Desco's technical bulletin TB-2020 describes it as a strap that provides
            "a continuous ground path between the operator and a properly grounded ESD protected
            flooring." A conductive tab tucks inside the shoe under the foot, and a rubber cup goes
            round the heel. Desco recommends wearing one on both feet, a current-limiting one or
            two megohm resistor in series, and use with floors of less than 1 x 10<sup>9</sup> ohms.
            Its 07515 heel grounder sheet lists a 2 megohm resistor and a resistance to ground of
            10<sup>6</sup> to 10<sup>7</sup> ohms, and says two straps are recommended to stay
            grounded "when one foot is off the floor."
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Item</th>
                <th class="${th}">Figure stated</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Person + footwear + floor to ground</td><td class="${td}">Less than 1.0 x 10<sup>9</sup> ohms</td><td class="${td}">ESD Association, Part 3</td></tr>
              <tr><td class="${td}">Walking body voltage on the system</td><td class="${td}">Less than 100 V</td><td class="${td}">ESD Association, Part 3</td></tr>
              <tr><td class="${td}">Floor for use with foot grounders</td><td class="${td}">Less than 1 x 10<sup>9</sup> ohms</td><td class="${td}">Desco TB-2020</td></tr>
              <tr><td class="${td}">Heel grounder resistor</td><td class="${td}">1 or 2 megohm, current limiting</td><td class="${td}">Desco TB-2020, 07515 sheet</td></tr>
              <tr><td class="${td}">Heel grounder resistance to ground</td><td class="${td}">10<sup>6</sup> to 10<sup>7</sup> ohms</td><td class="${td}">Desco 07515 sheet</td></tr>
              <tr><td class="${td}">"Conductive" floor</td><td class="${td}">Under 1 million ohms</td><td class="${td}">NIH Technical Bulletin, July 2018</td></tr>
              <tr><td class="${td}">"Static dissipative" floor</td><td class="${td}">1 million to 1 billion ohms</td><td class="${td}">NIH Technical Bulletin, July 2018</td></tr>
            </tbody>
          </table></div>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Why it does not help on the belt</h3>
          <p>
            Desco's 07515 sheet is explicit: the "operator is grounded when foot is in contact with
            grounded dissipative or conductive flooring." A treadmill belt is not that. It is a
            loop of material running over a deck and rollers, and no treadmill maker we have read
            sells the belt as a grounded ESD floor. Strap a heel grounder on and walk, and the tab
            under your foot connects you to the inside of your shoe and the strap's resistor, with
            nothing grounded on the far side. The charge still has nowhere to go.
          </p>
          <p>
            There is also a practical reason to keep straps off the belt. A rubber cup and a loose
            tab around the heel on a moving belt is one more thing to catch or trip on. Our
            <a href="/best-anti-static-treadmill-mats/" class="${a}">anti-static treadmill mats guide</a>
            describes the one setup where a heel grounder makes sense: a grounded ESD mat on the
            floor where you step off, with the strap put on before you step down, so the charge has
            a route from you through the strap and mat to the ground cord.
          </p>
          <p>
            Desco adds two cautions that apply at home too. Its foot grounders "will not reduce or
            increase your risk of receiving electric shock when using or working on electrical
            equipment," and its UL-listed grounders are rated at 250 VAC and not recommended where
            higher voltages are possible. A heel grounder is a static tool. It is not protection
            against a faulty treadmill.
          </p>`,
    },
    {
      id: 'rubber-mat',
      heading: 'Why a Rubber Treadmill Mat Still Lets Static Build',
      navLabel: 'Rubber mats',
      html: `          <p>
            One of the most common follow-up questions is why shocks continue after buying a rubber
            <a href="/do-you-need-a-treadmill-mat/" class="text-[#0F62FE] font-medium" data-autolink>treadmill mat</a>. The mat does a real job, just not the shoe job. Landice says a treadmill
            on carpet is "far more prone to static build up" and recommends a rubber mat underneath
            to reduce it. Johnson Health Tech gives the same advice for carpet-borne static. Both
            are about separating the machine from the carpet.
          </p>
          <p>
            The charge made between your soles and the belt happens above the mat. Rubber is an
            insulator, so it neither creates nor drains that charge: the machine stands on it and
            you stand on the belt. With a rubber mat in place you remove the carpet's contribution,
            but the shoe-and-belt pair is still working, and your soles still keep the result on
            you. That is why makers put the mat on a list with humidity, clothing, shoes and the
            outlet, not on its own.
          </p>
          <p>
            A grounded anti-static (ESD) mat is a different product. It is dissipative and has a
            cord to a grounded point, and it drains charge from whatever conducts to it. In
            ordinary trainers, though, your soles still insulate you from it, which is where heel
            grounders or bare feet come back in, as set out above.
          </p>`,
    },
    {
      id: 'what-helps',
      heading: 'What Actually Helps: Fixes Ranked by Impact',
      navLabel: 'What actually helps',
      html: `          <p>
            Put the footwear advice in order and it looks like this. The first three fix most
            shocks; the shoe changes are worth doing but rarely enough on their own in a dry
            winter room.
          </p>
          <ol>
            <li><strong>Raise the humidity.</strong> Measure first with a hygrometer, then run a
            humidifier to bring the room into the EPA's 30% to 50% band. SOLE recommends the same
            30% to 50% range, and the JLL T350 manual suggests a humidifier for the static that dry
            air causes. Keep mist off the console and motor hood.</li>
            <li><strong>Check the outlet and plug straight in.</strong> Landice requires plugging
            directly into a dedicated outlet and lists surge protectors and extension cords among
            static sources; SOLE recommends a properly grounded three-prong outlet checked yearly
            with a tester. Our guide on
            <a href="/how-to-ground-a-treadmill/" class="${a}">how to ground a treadmill</a> takes you
            through it.</li>
            <li><strong>Discharge on the frame before you touch the console.</strong> Touch a metal
            part of the frame with a key or the back of your knuckle when stepping on or off, or at
            a walking pace. The charge goes, but through the key rather than your fingertip. Never
            reach awkwardly while running.</li>
            <li><strong>Look at your shoes.</strong> Check the tread and retire worn pairs, as
            Landice advises, and try a different pair, as Johnson Health Tech suggests. If one pair
            reliably comes with shocks and another does not, keep the quieter pair for the
            treadmill.</li>
            <li><strong>Swap synthetic clothes for cotton or merino.</strong> Landice names
            polyester, spandex and acrylic as fibres that build static "much faster"; SOLE suggests
            cotton or merino and anti-static spray on clothing in dry months.</li>
            <li><strong>Mind your skin and the floor.</strong> Landice lists dehydration and dry
            skin as a source and suggests drinking more water and moisturising dry areas. On
            carpet, put a rubber mat under the machine.</li>
          </ol>
          <p>
            Notice what is not on the list: buying special shoes. ESD footwear exists for
            workplaces, but the ESD Association describes it as one half of a flooring/footwear
            system, designed to work with grounded floors, not with a treadmill belt. G&amp;G Fitness mentions static dissipating
            shoes "that have enough shock absorption" as an option, which is the catch: comfort
            and cushioning for treadmill miles come first, and the fixes above work without them.
          </p>`,
    },
    {
      id: 'wet-shoes',
      heading: 'Wet Shoes on a Treadmill: Slipping and Electrical Safety',
      navLabel: 'Wet shoes',
      html: `          <p>
            Damp air helps with static, so it is tempting to think damp shoes would too. They do
            not, and they bring two separate problems. The first is grip: a wet sole on a moving
            belt is a slip waiting to happen, and the JLL T350 manual tells owners to "keep the
            running belt clean and dry at all times." The second is electrical. The same manual
            says "DO NOT operate electrically powered treadmills in damp or wet locations" and
            "keep water and liquids away from electrical parts."
          </p>
          <p>
            Wet skin and wet socks conduct far better than dry skin behind a rubber sole. That does
            not create a fault, but if there is one, water makes you a better path for it. So the
            rules are simple:
          </p>
          <ul>
            <li>Dry your shoes or change them before stepping on after coming in from rain or
            snow.</li>
            <li>Wipe sweat off the belt edges and rails after each session rather than letting it
            pool.</li>
            <li>Keep drinks in a closed bottle in the holder, not on the console.</li>
            <li>Never use a treadmill in a wet basement or garage, or after it has been
            flooded, until the maker or a technician has checked it.</li>
          </ul>
          <p>
            Our page on <a href="/treadmill-electric-shock-vs-static/" class="${a}">treadmill electric shock vs static</a>
            covers what treadmill manuals say about water and shock in more detail.
          </p>`,
    },
    {
      id: 'not-static',
      heading: 'Is It Your Shoes or an Electrical Fault?',
      navLabel: 'Static or a fault?',
      html: `          <p>
            Shoes can explain a crisp single zap when you touch metal. They cannot explain a shock
            that behaves like current. SOLE lists the signs that point to an internal electrical
            problem instead: shocks "even when standing still on the belt", a shock that "feels
            continuous rather than like a single zap", circuit breakers that trip repeatedly when
            the treadmill runs, and a <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium" data-autolink>burning smell</a> or scorch marks near the motor or console. Its
            instruction for any of those is to unplug the treadmill and stop using it.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you notice</th>
                <th class="${th}">Shoes and static</th>
                <th class="${th}">Possible electrical fault</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">When it happens</td><td class="${td}">When you touch the console or rail after walking a while</td><td class="${td}">Even standing still on the belt</td></tr>
              <tr><td class="${td}">How it feels</td><td class="${td}">A single sharp snap</td><td class="${td}">A continuous tingle or buzz</td></tr>
              <tr><td class="${td}">Season</td><td class="${td}">Worse in dry, heated winter months</td><td class="${td}">Any time of year</td></tr>
              <tr><td class="${td}">Changes with shoes or clothing</td><td class="${td}">Often</td><td class="${td}">No</td></tr>
              <tr><td class="${td}">Other signs</td><td class="${td}">Console may reset when zapped</td><td class="${td}">Breaker trips, burning smell, scorch marks</td></tr>
              <tr><td class="${td}">What to do</td><td class="${td}">Humidity, grounding, shoes, clothing</td><td class="${td}">Unplug, stop using, call the maker or a technician</td></tr>
            </tbody>
          </table></div>
          <p>
            A useful test: if the shock changes when you change shoes, clothing or room humidity,
            it is static. If it does not care about any of those, stop experimenting with footwear
            and get the machine and outlet checked.
          </p>`,
    },
    {
      id: 'choosing-shoes',
      heading: 'Choosing Treadmill Shoes With Static in Mind',
      navLabel: 'Choosing shoes',
      html: `          <p>
            Because the common sole materials are insulators, changing brands or foams is unlikely
            to eliminate static on its own. What you can control is condition and consistency.
          </p>
          <ul>
            <li><strong>Keep a clean treadmill pair.</strong> The JLL manual asks owners to check
            shoes for dust or hard particles that can damage the belt. A pair kept for indoor use
            stays cleaner and lets you compare static across sessions fairly.</li>
            <li><strong>Replace on schedule.</strong> Landice links worn shoes to more static, and
            worn cushioning is a comfort problem anyway. Our guide on
            <a href="/how-often-to-replace-running-shoes/" class="${a}">how often to replace running shoes</a>
            gives the usual mileage ranges.</li>
            <li><strong>Test pairs one at a time.</strong> Change only the shoes for a few sessions
            in the same room conditions. If shocks drop, keep that pair for the treadmill.</li>
            <li><strong>Pick for fit first.</strong> Cushioning, width and heel-to-toe drop matter
            far more to your feet than a small difference in static. Choose comfort, then manage
            static with humidity and grounding.</li>
          </ul>
          <p>
            If you are shopping, our roundup of the
            <a href="/best-walking-shoes-for-treadmill/" class="${a}">best walking shoes for treadmill use</a>
            covers fit, cushioning and incline walking.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Do my trainers charge me up and give me static shocks?',
      a: `They do half the work. Charge builds as your soles touch and separate from the belt, and rubber or foam soles insulate you so the charge stays on your body until you touch metal. Dry air makes it far worse; the ESD Association's figures show walking voltages falling more than twentyfold from dry to humid air.`,
    },
    {
      q: 'Will wearing cotton socks over my shoes stop treadmill static shock?',
      a: `No, and it is unsafe on a moving belt because socks slip. Cotton is only slightly conductive, and the belt is not a grounded surface, so the sock gives the charge nowhere to go. Treadmill manuals such as the JLL T350's tell you to wear gym shoes.`,
    },
    {
      q: 'Do rubber soles cause static on a treadmill?',
      a: `Rubber soles both help make the charge and stop it draining away, because rubber is an insulator. AlphaLab's triboelectric table puts natural rubber strongly on the negative side. Foam soles are insulators too, so swapping one trainer for another usually changes things only a little.`,
    },
    {
      q: 'Do heel grounders work on a treadmill?',
      a: `Not on the belt. Desco says a foot grounder only grounds you when your foot is on grounded dissipative or conductive flooring, and a treadmill belt is not that. A grounder can help on a grounded ESD mat where you step off, put on before you step down.`,
    },
    {
      q: 'Why does my rubber treadmill mat still generate static?',
      a: `The mat separates the treadmill from the carpet, which Landice and Johnson Health Tech recommend, but the charge between your shoes and the belt is made above it. Rubber is an insulator, so it does not drain that charge. Humidity and a grounded outlet are still needed.`,
    },
    {
      q: 'Is it safe to use a treadmill in wet shoes?',
      a: `No. Wet soles slip on a moving belt, and treadmill manuals such as the JLL T350's say to keep the belt clean and dry and not to use the machine in damp or wet locations. Water also makes you a better path for current if there is ever a fault.`,
    },
    {
      q: 'What shoes are best to avoid treadmill static?',
      a: `No mainstream running or walking shoe is made to stop static. Use a clean, unworn pair kept for the treadmill, since Landice says worn shoes increase static, and try a different pair if one seems worse. Then fix humidity and grounding, which matter more.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Blaming the Shoes',
  mistakesIntro:
    'Footwear is a real factor, which is why it gets over-blamed. These four mistakes either waste money or add a new risk.',
  mistakes: [
    {
      title: 'Buying new shoes before measuring humidity',
      body: 'A new pair of trainers costs far more than a hygrometer and rarely fixes a dry winter room. The ESD Association figures show humidity changing walking voltages more than twentyfold. Measure first; if the room is below 30%, a humidifier is the fix.',
    },
    {
      title: 'Wearing socks over shoes or going barefoot',
      body: 'Both trade a nuisance for a fall or a friction burn. Treadmill manuals tell you to wear gym shoes and not to use the machine barefoot. Neither option grounds you to anything, because the belt is not a grounded surface.',
    },
    {
      title: 'Wearing heel grounders on the belt',
      body: 'A heel grounder needs a grounded ESD floor under your foot to do anything, per Desco. On the belt it is just a strap with a loose tab near a moving surface. Keep it for a grounded mat beside the machine, and put it on after your workout.',
    },
    {
      title: 'Treating a continuous tingle as a shoe problem',
      body: 'Shoes explain a single snap at the console. A buzz while standing still, a shock that does not change with shoes or clothing, breaker trips or a burning smell point to an electrical fault. Unplug and get the machine and outlet checked.',
    },
  ],
  relatedHeading: 'Related Static and Safety Guides',
  related: [
    {
      kicker: 'Troubleshooting',
      title: 'Treadmill Static Shock',
      blurb: 'Every cause of treadmill static and the full fix list, from humidity to grounding.',
      url: '/treadmill-static-shock/',
    },
    {
      kicker: 'Safety',
      title: 'Treadmill Electric Shock vs Static',
      blurb: 'Five signs a shock is a real electrical fault, and what to do right now.',
      url: '/treadmill-electric-shock-vs-static/',
    },
    {
      kicker: 'How-To',
      title: 'How to Ground a Treadmill',
      blurb: 'Six steps from the makers\' manuals, outlet testing and static kits.',
      url: '/how-to-ground-a-treadmill/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Anti-Static Treadmill Mats',
      blurb: 'Grounded ESD mats and heel grounders, and where to put them.',
      url: '/best-anti-static-treadmill-mats/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Best Walking Shoes for the Treadmill',
      blurb: 'Six current picks for fit, cushioning and incline walking.',
      url: '/best-walking-shoes-for-treadmill/',
    },
    {
      kicker: 'Safety',
      title: 'Can You Walk Barefoot on a Treadmill?',
      blurb: 'Why manuals say shoes, and what barefoot walking risks.',
      url: '/can-you-walk-barefoot-on-a-treadmill/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Shoes are half of treadmill static: your soles and the belt make
            the charge, and rubber and foam soles keep it on you</strong> until your hand meets the
            console. Worn-down shoes make it worse, and a different pair sometimes helps, but no
            ordinary trainer stops it. Socks over shoes, bare feet and heel grounders on the belt
            are not fixes.`,
    `Fix the room first: get humidity into the 30% to 50% band, plug straight into a grounded
            outlet, touch the frame with a key before the console, then sort out shoes and clothing.
            If the shock ignores all of that, it is not your shoes; see our
            <a href="/treadmill-static-shock/" class="text-[#5AA9FF] font-bold no-underline">treadmill static shock</a>
            guide and get the machine checked.`,
  ],
};
