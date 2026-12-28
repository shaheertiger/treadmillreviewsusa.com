export default {
  slug: 'ac-vs-dc-treadmill-motor',
  title: 'AC vs DC Treadmill Motor: Which One Do You Actually Need?',
  description:
    'Home treadmills use DC motors and gym machines use AC. How each works, what it means for circuits, noise and maintenance, and the motor specs home buyers should check.',
  crumbLabel: 'AC vs DC Treadmill Motor',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Spec Explainer',
  updated: 'December 2026',
  updatedLong: 'December 28, 2026',
  published: '2026-10-06',
  modified: '2026-12-28',
  socialProof: '1.6k',
  h1: ['AC vs DC', 'Treadmill Motor'],
  standfirst:
    'Almost every home treadmill runs on a DC motor and almost every gym treadmill runs on AC. That split is not a quality ranking — it is two answers to two different jobs, and for most households the question that matters is not which type but how much motor.',
  ctas: [
    { label: 'The Short Answer', href: '#short-answer' },
    { label: 'What to Check Instead', href: '#what-to-care-about' },
  ],
  tags: ['ac vs dc treadmill motor', 'treadmill motor types', 'dc treadmill motor', 'ac treadmill motor', 'brushless dc treadmill'],
  stickyCta: { text: 'What to Check Instead', link: '#what-to-care-about' },
  lead: `The motor type is one of the first lines on a treadmill spec sheet and one of the least
          useful to a home buyer. Nearly every machine you will be choosing between at home uses the
          same kind of motor, and the differences that decide whether it lasts are in the numbers
          printed next to the word "DC", not the word itself.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer: AC or DC?',
      html: `          <p>
            <strong>For a home treadmill, DC is the right motor and the one you will almost
            certainly get.</strong> DC motors run from a standard household outlet, are quieter at
            walking and jogging speeds, respond quickly to speed changes, and cost far less to
            build. AC motors are built for commercial duty — many hours a day, many users, for a
            decade or more — and they bring weight, noise, cost and sometimes a dedicated 20-amp
            circuit with them.
          </p>
          <p>
            AC starts to make sense at home only when the machine will genuinely run for more than
            about two hours a day, or when three or four people are training on it seriously. Below
            that, you are paying for durability you will not use. The
            <a href="/treadmill-horsepower-guide/" class="text-[#0F62FE] font-medium">horsepower guide</a>
            sets out the same threshold.
          </p>
          <p>
            What matters far more for a home buyer is the <strong>continuous horsepower (CHP)</strong>
            rating, whether the manufacturer quotes it at all, how long the motor warranty runs,
            and how heavy the users are. A well-specified DC motor with headroom will outlast a
            marginal one by years, and that difference is much larger than anything the AC or DC
            label tells you on a home machine.
           If you are choosing on build quality alone, our guide to <a href="/which-treadmill-has-the-best-deck-and-motor/" class="text-[#0F62FE] font-medium">which treadmill has the best deck and motor</a> compares continuous motor ratings, roller sizes, deck thickness and motor warranties across nine home treadmills. Home drive motors are not 12-volt parts; our guide to <a href="/treadmill-motor-voltage/" class="text-[#0F62FE] font-medium">treadmill motor voltage</a> lists the 90, 130 and 180 VDC motors makers actually use and where the 12-volt figure comes from. If you are looking at a small walking pad, our guide to <a href="/is-1-hp-enough-for-a-treadmill/" class="text-[#0F62FE] font-medium">whether a 1.0 HP motor is enough for a treadmill</a> compares real 1.0 to 1.5 HP listings by top speed, weight limit and use. The entry model of the range has its own page: our <a href="/livestrong-ls8-0t-treadmill/" class="text-[#0F62FE] font-medium">LiveStrong LS8.0T treadmill</a> guide covers its 325 lb limit, eight programs, warranty and engineering mode from Johnson's own manuals.</p>`,
    },
    {
      id: 'how-dc-works',
      navLabel: 'How a DC Motor Works',
      heading: 'How a DC Treadmill Motor Works',
      html: `          <p>
            Your house supplies alternating current, so a DC treadmill starts by converting it. The
            motor control board — the lower board under the motor hood, separate from the console
            — turns mains AC into direct current and then feeds the motor a controlled voltage. A
            DC motor's speed follows the voltage it receives fairly directly, so the board can
            change belt speed simply by changing what it supplies. That makes speed control
            responsive, smooth and inexpensive to engineer.
          </p>
          <p>
            Most home treadmill motors are permanent-magnet DC motors with brushes. The magnets
            sit in the outer case; the rotating part, the armature, carries the windings; and two
            spring-loaded carbon brushes press against a segmented ring on the shaft called the
            commutator, feeding current into the windings as it turns. The brushes are wear parts,
            which is the main maintenance consequence of the design and is covered further down.
          </p>
          <p>
            DC motors are good at the pattern home training actually consists of: short sessions,
            frequent speed changes, intervals, and long rests between uses. Their weakness is
            sustained high load. Under a <a href="/best-treadmills-for-heavy-runners/" class="text-[#0F62FE] font-medium" data-autolink>heavy runner</a> at speed for a long time, a DC motor and its
            controller both build heat, and heat is what eventually degrades winding insulation and
            electronic components. That is why the continuous rating, and the margin between it and
            the job you are asking of it, matters so much.
          </p>`,
    },
    {
      id: 'how-ac-works',
      navLabel: 'How an AC Motor Works',
      heading: 'How an AC Treadmill Motor Works',
      html: `          <p>
            The AC motors used in commercial treadmills are induction motors. There are no brushes
            and no commutator: the stationary windings create a rotating magnetic field, and that
            field induces current in the rotor, which follows it round. With nothing rubbing to
            transfer current, the main wear parts are the bearings.
          </p>
          <p>
            An induction motor's natural speed is tied to the frequency of its supply rather than
            the voltage, so it cannot be slowed down simply by turning the voltage down the way a
            DC motor can. Commercial machines therefore rely on more elaborate drive electronics
            and drivetrain design to deliver the full range of belt speeds, and the exact approach
            varies by manufacturer. That added complexity is a large part of why AC machines cost
            what they do.
          </p>
          <p>
            What the design buys you is tolerance for continuous work. An AC motor of this type
            runs cool under sustained load, is built to gym duty cycles of many hours a day, and
            has nothing in it that wears by design except bearings. It is also physically larger
            and heavier, which is one reason commercial treadmills typically weigh several hundred
            pounds more than a folding home machine. The commercial-grade motor is only one part of
            that weight, but it is a part that cannot be engineered out.
          </p>`,
    },
    {
      id: 'why-home-dc',
      navLabel: 'Why Home Machines Are DC',
      heading: 'Why Home Treadmills Use DC Motors',
      html: `          <p>
            The reasons are practical, and every one of them happens to favour the buyer.
          </p>
          <p>
            <strong>They run from a normal outlet.</strong> A home treadmill is designed to plug
            into a standard 120-volt household outlet — what most people call 110V. Many
            manufacturers still recommend a dedicated circuit or at least a circuit with nothing
            else heavy on it, but the machine does not normally need special wiring to operate.
          </p>
          <p>
            <strong>They are quieter at home speeds.</strong> At walking and jogging speeds a DC
            motor is a low hum under the hood. On most home machines the footfall and belt noise
            are louder than the motor itself, which is not something you can say of many
            commercial AC machines. A steady hum that follows belt speed is normal on either type; our guide to <a href="/treadmill-humming-noise/" class="text-[#0F62FE] font-medium">treadmill humming noise</a> lists the five hums that are warnings.
          </p>
          <p>
            <strong>They are cheaper and lighter.</strong> The motor and its control board cost
            considerably less to make, and the whole drivetrain is smaller. That is what makes a
            folding machine under a couple of hundred pounds possible at all, and it is a large part
            of why home <a href="/how-much-does-a-treadmill-cost/" class="text-[#0F62FE] font-medium" data-autolink>treadmills cost</a> a fraction of a gym unit.
          </p>
          <p>
            <strong>They suit the duty cycle.</strong> One or two people training for an hour or
            less a day is a light workload for a well-specified DC motor. A good mid-range DC motor
            in a home that maintains it should last many years, which is long enough that motor
            type stops being the deciding factor in the machine's lifespan. Our
            <a href="/how-long-do-treadmill-motors-last/" class="text-[#0F62FE] font-medium">motor lifespan guide</a>
            breaks that down by tier.
          </p>`,
    },
    {
      id: 'why-commercial-ac',
      navLabel: 'Why Gyms Use AC',
      heading: 'Why Commercial Treadmills Use AC Motors',
      html: `          <p>
            A gym treadmill has a fundamentally different life. It may run for twelve or fourteen
            hours a day, with users of every weight, at every speed, back to back with no cooling
            time between them. Over a year that can be more running hours than a home machine sees
            in its whole life.
          </p>
          <p>
            That is a duty-cycle problem, and the AC induction motor is the standard answer to it.
            Because it runs cool under sustained load and has no brushes to replace, it can sit
            near its working output for hours without the heat build-up that would shorten a DC
            motor's life. Downtime costs a gym members and service calls, so a motor that simply
            keeps going is worth a lot more to an operator than it would be to a household.
          </p>
          <p>
            The costs of that design are accepted in a gym because they barely matter there. Gym
            floors are wired for the load, and noise disappears under music and a room full of
            people. Weight is irrelevant once the machine is in place. Purchase price is spread
            across thousands of users. At home every one of those costs lands on one buyer, which
            is why AC remains a niche choice outside institutional settings. Our
            <a href="/commercial-treadmills/" class="text-[#0F62FE] font-medium">commercial treadmills guide</a>
            covers what else changes when you move up to that class.
          </p>`,
    },
    {
      id: 'power-and-circuits',
      navLabel: 'Outlets and Circuits',
      heading: 'Outlets, Circuits and Power Draw',
      html: `          <p>
            This is where AC versus DC turns from a spec-sheet curiosity into a practical
            question, particularly for anyone considering a used gym machine for the garage.
          </p>
          <p>
            A home DC treadmill plugs into a standard 120-volt outlet. Manufacturers vary in what
            they recommend — some ask for a dedicated 15- or 20-amp circuit, others for a circuit
            free of other heavy loads — and the manual is the authority. Larger commercial AC
            machines are more likely to call for a dedicated 20-amp circuit, and some ship with a
            20-amp plug, recognisable by one blade turned sideways, which will not fit a standard
            15-amp receptacle. Some commercial equipment has other electrical requirements
            entirely. Never modify a plug or use an adapter to make it fit. Every machine in our <a href="/best-treadmills-with-ac-motor/" class="text-[#0F62FE] font-medium">best treadmills with an AC motor</a> expects a 20-amp circuit, so check your wiring before you order one. Our guide to <a href="/treadmill-outlet-requirements/" class="text-[#0F62FE] font-medium">treadmill outlet requirements</a> explains how to check it.
          </p>
          <p>
            If a machine you are considering lists a dedicated circuit, budget for an electrician
            before you budget for the treadmill. Running a new circuit to a garage or basement can
            be a meaningful cost, and it is the single most common surprise for people bringing a
            commercial machine home.
          </p>
          <p>
            A machine on a shared or undersized circuit tends to announce itself by tripping the
            breaker at start-up or under load. Our guide to a
            <a href="/treadmill-trips-breaker/" class="text-[#0F62FE] font-medium">treadmill that trips the breaker</a>
            covers how to tell a crowded circuit from a fault, and the
            <a href="/treadmill-surge-protector/" class="text-[#0F62FE] font-medium">surge protector guide</a>
            covers what to plug the machine into. Running cost is a smaller matter than people
            expect for either type; the
            <a href="/treadmill-electricity-usage/" class="text-[#0F62FE] font-medium">electricity usage guide</a>
            has the arithmetic.
          </p>`,
    },
    {
      id: 'brushless-dc',
      heading: 'Brushless DC Motors: The Middle Ground',
      html: `          <p>
            A third type appears on some spec sheets: the brushless DC motor. It is worth
            understanding because it is sometimes marketed as though it were simply a better DC
            motor, which is partly true and partly not the point.
          </p>
          <p>
            A <a href="/best-treadmills-with-brushless-motor/" class="text-[#0F62FE] font-medium" data-autolink>brushless motor</a> does away with the brushes and commutator. Instead, the controller
            switches current between the windings electronically, using sensors or feedback to know
            where the rotor is. The result keeps the DC motor's advantages — fine speed control,
            compact size, quiet running — while removing the main wear part. Brushless motors also
            tend to be efficient, and the lack of brush friction removes one source of noise and
            heat. For how motor choice fits into overall upkeep, see our picks of the <a href="/best-low-maintenance-treadmills/" class="text-[#0F62FE] font-medium">best low-maintenance treadmills</a>.
          </p>
          <p>
            The trade-off is that the controller does more of the work and is more sophisticated,
            so a fault is more likely to mean a board than a pair of brushes. Brushless designs
            show up on a minority of home machines and on some compact walking-focused models, and
            terminology on spec sheets is not always precise, so if it matters to you, confirm with
            the manufacturer what the motor actually is.
          </p>
          <p>
            For buying purposes, treat brushless as a pleasant attribute rather than a reason to
            choose one machine over another. A brushless motor with a weak continuous rating is
            still a weak motor, and a well-rated brushed DC motor with a long warranty remains an
            entirely sound purchase.
          </p>`,
    },
    {
      id: 'maintenance',
      heading: 'Brushes, Maintenance and Lifespan',
      html: `          <p>
            The everyday maintenance of a treadmill is the same whatever the motor type: keep the
            belt lubricated as the manual specifies, keep the belt correctly tensioned, and keep
            dust and carpet fibre out of the <a href="/how-to-vacuum-treadmill-motor-compartment/" class="text-[#0F62FE] font-medium" data-autolink>motor compartment</a>. Friction and heat kill motors far
            more often than age does, and a dry belt-deck interface makes any motor draw more
            current than it should. Our
            <a href="/treadmill-belt-lubrication/" class="text-[#0F62FE] font-medium">lubrication guide</a>
            covers the routine; the site's standing interval is every 40 to 50 hours of use unless
            your manual says otherwise.
          </p>
          <p>
            <strong>Brushed DC motors</strong> add one wear item. Carbon brushes shorten gradually
            and on many motors can be replaced, either by a technician or, where the manual allows,
            by the owner. Worn brushes can show up as intermittent power, hesitation, extra
            sparking visible through vents, or a hot electrical smell. Those symptoms overlap with
            other faults, so treat them as a reason to stop and investigate rather than a
            diagnosis. Our guide to
            <a href="/treadmill-motor-brushes/" class="text-[#0F62FE] font-medium">treadmill motor brushes</a>
            covers inspection and replacement, and the
            <a href="/treadmill-burning-smell/" class="text-[#0F62FE] font-medium">burning smell guide</a>
            covers when to stop using the machine.
          </p>
          <p>
            <strong>AC induction motors</strong> have no brushes, so the routine wear item is the
            bearings, and the drive electronics are the more likely point of failure over a long
            life. Repairs on commercial machines are generally a job for a technician rather than
            the owner.
          </p>
          <p>
            As typical ranges: a budget DC motor lasts roughly three to seven years, a mid-range DC
            motor seven to twelve, and a commercial AC motor fifteen to twenty-five or more.
            Maintenance moves a given motor within its range by years.
          </p>`,
    },
    {
      id: 'noise',
      heading: 'Noise: What You Will Actually Hear',
      html: `          <p>
            People buying for an apartment or a room next to a nursery often ask whether the motor
            type will decide how loud the machine is. It contributes, but less than the other
            sources.
          </p>
          <p>
            On a DC home treadmill, the motor at walking speed is usually a quiet hum, and it rises
            in pitch with speed. The louder sounds are typically footfall through the deck, the belt
            passing over the rollers, and the frame transmitting impact into the floor. A
            well-built deck and a dense mat do more for the household than any motor choice.
          </p>
          <p>
            Commercial AC machines are generally noticeably louder. The drive electronics and
            cooling can produce a whine or hum that is present even at walking pace, and the
            heavier drivetrain adds its own note. In a gym nobody hears it; in a spare bedroom
            above a living room, plenty of people do.
          </p>
          <p>
            If quiet running matters, the motor type is one consideration among several, and the
            higher-impact choices are deck construction, cushioning, a heavier frame and where the
            machine stands. Our
            <a href="/quiet-treadmills/" class="text-[#0F62FE] font-medium">quiet treadmills guide</a>
            covers those. A brushless DC motor removes brush noise, which is a small improvement
            but not one that will change what the people downstairs hear.
          </p>`,
    },
    {
      id: 'what-to-care-about',
      navLabel: 'What Home Buyers Should Check',
      heading: 'What Home Buyers Should Actually Care About',
      html: `          <p>
            Since nearly every home machine is DC, the motor questions worth asking are about
            rating, headroom and cover.
          </p>
          <p>
            <strong>Continuous horsepower, stated as such.</strong> CHP is what the motor can
            sustain without overheating. Peak horsepower is a momentary figure, often 1.5 to 2 times
            the continuous rating, and tells you very little about durability. If a listing only
            gives a peak or an unlabelled "HP" figure, treat the true continuous rating as
            meaningfully lower. As a broad guide, roughly 2.5 CHP suits walking, 3.0 suits regular
            jogging, and 3.5 or more suits daily running, with more needed as user weight rises; the
            <a href="/treadmill-horsepower-guide/" class="text-[#0F62FE] font-medium">horsepower guide</a>
            has the full table. If you want headroom above that, our list of the <a href="/best-4-hp-treadmills/" class="text-[#0F62FE] font-medium">best 4 HP treadmills</a> sorts peak from continuous ratings.
          </p>
          <p>
            <strong>A duty or continuous-use rating.</strong> Some manufacturers state how the
            motor is rated — continuous duty, or a duty rating at a given load. A clear statement is
            a good sign; vagueness on a machine marketed for running is not.
          </p>
          <p>
            <strong>Headroom over your use.</strong> A motor doing a job well within its rating runs
            cooler and lasts longer than one working at its limit. Heavier users and frequent
            runners should buy above the minimum, and our
            <a href="/treadmill-weight-capacity-guide/" class="text-[#0F62FE] font-medium">weight capacity guide</a>
            explains why the user limit and the motor are linked.
          </p>
          <p>
            <strong>The motor warranty.</strong> Long motor warranties are common and useful, but
            read whether labour and the control board are covered, because a motor that outlives
            its controller does not help you much.
          </p>`,
    },
    {
      id: 'when-ac-makes-sense',
      heading: 'When an AC Treadmill Is Worth It at Home',
      html: `          <p>
            There are households where AC is the better purchase, and they are recognisable.
          </p>
          <p>
            <strong>Very high hours.</strong> If the machine will genuinely run for more than about
            two hours a day — a family of serious runners, a user training for long events, or a
            home gym shared between several adults — the continuous-duty design starts to earn its
            premium.
          </p>
          <p>
            <strong>A used commercial machine at the right price.</strong> Ex-gym treadmills come
            onto the used market regularly, and the motor is often the part with the most life left
            in it. The things to check are everything around the motor: the circuit it needs, the
            plug type, the condition of the belt and deck, the console, parts availability and who
            will service it. Delivery is a real cost at these weights. Our
            <a href="/new-vs-used-treadmill/" class="text-[#0F62FE] font-medium">new vs used guide</a>
            covers the inspection.
          </p>
          <p>
            <strong>Somewhere noise does not matter.</strong> A detached garage or a basement with
            nobody below is a good home for a machine that hums.
          </p>
          <p>
            For everyone else — one or two people walking, jogging and running an hour or less a
            day — a well-rated DC treadmill is not a compromise. It is the motor designed for that
            job, and the money saved is better spent on <a href="/treadmill-belt-size-guide/" class="text-[#0F62FE] font-medium" data-autolink>deck length</a>, cushioning or a longer
            warranty.
          </p>`,
    },
    {
      id: 'spec-sheet',
      heading: 'Reading the Motor Line on a Spec Sheet',
      html: `          <p>
            A few patterns are worth recognising when you compare listings.
          </p>
          <p>
            <strong>"3.0 CHP DC motor"</strong> is the most useful form: a continuous figure and a
            motor type. You can compare it directly with other machines and with the horsepower
            guide.
          </p>
          <p>
            <strong>"4.0 HP motor"</strong> with no qualifier is ambiguous. On budget machines an
            unlabelled figure is frequently a peak rating, and the continuous number is lower. Look
            for it in the manual or ask the seller; if nobody will say, assume the less flattering
            reading.
          </p>
          <p>
            <strong>"AC motor"</strong> on a machine at a home-treadmill price deserves a second
            look. Commercial AC drivetrains are expensive, and they generally appear on machines
            well above the mainstream home price range. Confirm what the listing means, including
            whether the AC reference is to the drive motor or to something else, such as the
            incline motor, which is a separate, smaller motor and not what this comparison is about.
          </p>
          <p>
            <strong>"Brushless"</strong> is a genuine feature but not a rating. It tells you how the
            motor is commutated, not how hard it can work.
          </p>
          <p>
            <strong>"Lifetime motor warranty"</strong> is worth having and worth reading. Check
            whether it is limited to the motor itself, whether it requires registration, and whether
            it covers labour.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Is an AC or DC treadmill motor better?',
      a: `Neither is better in general; they suit different jobs. DC motors are the right choice for home use — they run from a standard outlet, are quieter at home speeds and cost far less. AC motors are built for commercial duty cycles of many hours a day and are louder, heavier and pricier. AC is worth it at home only with very high daily use.`,
    },
    {
      q: 'Why do home treadmills use DC motors?',
      a: `Because DC motors run from a standard 120-volt household outlet, give smooth and responsive speed control, are quieter at walking and jogging speeds, and are much cheaper and lighter to build. One or two people training for an hour or less a day is a light workload for a well-rated DC motor.`,
    },
    {
      q: 'Do AC treadmills need a special outlet?',
      a: `Often, yes. Larger commercial AC treadmills are more likely to require a dedicated 20-amp circuit, and some ship with a 20-amp plug that has one blade turned sideways and will not fit a standard 15-amp receptacle. Check the manual and electrical label, have an electrician install the correct circuit, and never modify the plug or use an adapter.`,
    },
    {
      q: 'What is a brushless DC treadmill motor?',
      a: `A DC motor with no brushes or commutator; the controller switches current between the windings electronically instead. It keeps the DC motor's quiet running and fine speed control while removing the main wear part. It is a genuine feature but not a power rating, so judge it by its continuous horsepower like any other motor.`,
    },
    {
      q: 'Do DC treadmill motors need maintenance?',
      a: `Mostly the same maintenance as any treadmill: lubricate the belt as the manual specifies, keep tension correct and keep dust out of the motor compartment. Brushed DC motors also have carbon brushes that wear slowly and can be replaced on many motors. Always unplug the machine at the wall before opening the motor hood.`,
    },
    {
      q: 'How long does a DC treadmill motor last compared with AC?',
      a: `As typical ranges, a budget DC motor lasts roughly three to seven years and a mid-range DC motor seven to twelve, while a commercial AC motor can run fifteen to twenty-five years or more. Maintenance, user weight and how hard the motor works relative to its continuous rating move any motor within its range.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Comparing Treadmill Motors',
  mistakesIntro:
    'Most motor mistakes come from reading the wrong number, or from buying a type of motor for a job it was not designed for.',
  mistakes: [
    {
      title: 'Comparing peak horsepower',
      body: 'Peak horsepower is a momentary figure, often 1.5 to 2 times the continuous rating, and it says almost nothing about durability. Compare continuous horsepower, and if a listing only gives an unlabelled HP number, assume the continuous figure is meaningfully lower until someone confirms otherwise.',
    },
    {
      title: 'Buying a commercial AC machine without checking the circuit',
      body: 'Commercial treadmills are more likely to need a dedicated 20-amp circuit and may ship with a plug that will not fit a standard outlet. Find out before delivery, budget for an electrician if needed, and never modify the plug or use an adapter to make it fit.',
    },
    {
      title: 'Paying for AC durability you will not use',
      body: 'For one or two people training an hour or less a day, an AC treadmill buys years of capacity the household will never consume and adds noise, weight and cost every session. The money is usually better spent on a stronger DC motor, a longer deck or a better warranty.',
    },
    {
      title: 'Treating the motor as the only thing that wears',
      body: 'Motors usually die of heat caused by friction, not of age. A dry belt, an over-tight or slipping belt and a motor compartment full of carpet fibre will shorten any motor, AC or DC. Lubrication, correct tension and a clean compartment protect the motor more than its type does.',
    },
  ],
  relatedHeading: 'Related Buying Guides',
  related: [
    {
      kicker: 'Spec Explainer',
      title: 'Treadmill Horsepower Guide',
      blurb: 'CHP, peak HP and the figure to buy for your weight and pace.',
      url: '/treadmill-horsepower-guide/',
    },
    {
      kicker: 'Lifespan',
      title: 'How Long Do Treadmill Motors Last?',
      blurb: 'Typical years and running hours by motor tier, and what shortens them.',
      url: '/how-long-do-treadmill-motors-last/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Commercial Treadmills',
      blurb: 'What changes when you move up to gym-grade machines.',
      url: '/commercial-treadmills/',
    },
    {
      kicker: 'Repairs',
      title: 'Treadmill Motor Replacement Cost',
      blurb: 'Motor prices by brand, labour, and when to replace.',
      url: '/treadmill-motor-replacement-cost/',
    },
    {
      kicker: 'Motors',
      title: 'Best 3 HP Treadmills',
      blurb: 'Continuous vs peak, labelled pick by pick.',
      url: '/best-3-hp-treadmills/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Buy DC for home use.</strong> It runs from a normal outlet, is
            quieter at home speeds and costs far less, and a well-rated DC motor comfortably handles
            one or two people training an hour or less a day. AC earns its place only with very high
            daily hours, several serious users, or a well-priced used gym machine and the circuit to
            run it.`,
    `What decides a home motor's life is <strong class="text-white">continuous horsepower with
            headroom</strong>, a clear warranty and basic maintenance. Check the
            <a href="/treadmill-horsepower-guide/" class="text-[#5AA9FF] font-bold no-underline">horsepower guide</a>
            for the figure to buy at your weight and pace.`,
  ],
};
