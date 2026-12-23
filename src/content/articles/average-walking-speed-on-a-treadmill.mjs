const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'average-walking-speed-on-a-treadmill',
  title: 'Average Walking Speed on a Treadmill: mph and km/h by Age and Sex',
  description:
    'The average adult walks at about 2.5 to 3 mph (4 to 4.8 km/h), and a brisk treadmill walk is 3 to 3.5 mph. Speeds by age and for women, from gait research.',
  crumbLabel: 'Average Walking Speed',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Training',
  updated: 'December 2026',
  updatedLong: 'December 22, 2026',
  published: '2026-12-07',
  modified: '2026-12-22',
  socialProof: '1.1k',
  h1: ['Average Walking Speed', 'on a Treadmill'],
  standfirst:
    'The average adult walks at roughly 2.5 to 3 mph (about 4 to 4.8 km/h) when nobody is asking them to hurry, and most people pick a slightly slower speed on a treadmill than on the ground. A brisk treadmill walk for most adults is about 3 to 3.5 mph, or 4.8 to 5.6 km/h.',
  ctas: [
    { label: 'Speeds by Age', href: '#by-age' },
    { label: 'Speeds for Women', href: '#women-men' },
  ],
  tags: ['average walking speed', 'normal walking speed treadmill', 'walking speed by age', 'brisk walking km/h', 'walking speed for women'],
  stickyCta: { text: 'See Walking Speeds by Age', link: '#by-age' },
  lead: `"Average walking speed" sounds like a single number you could look up. It is not, quite.
          Researchers measure it in three different ways, the answers differ by up to about half a
          mile per hour depending on the method, and the number most people quote online is rarely
          the one that matters on a treadmill. This page sets out what the published gait research
          actually found, by age and by sex, in both mph and km/h, explains why your treadmill
          speed is likely to sit a little below your pavement speed, and shows how to turn an
          average into a setting that suits you.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>The average normal walking speed for adults is roughly 2.5 to 3 mph (4 to
            4.8 km/h), and on a treadmill most people settle about 0.3 mph slower than they walk
            outdoors.</strong> A brisk treadmill walk, the moderate-intensity pace most workouts
            ask for, is usually about 3 to 3.5 mph (4.8 to 5.6 km/h).
          </p>
          <ul>
            <li><strong>Everyday walking, adults 45 to 79:</strong> about 2.56 mph (4.1 km/h) on
            average, measured by wrist sensors on more than 73,000 UK Biobank participants
            (Chan and colleagues, <em>Sensors</em>, 2024).</li>
            <li><strong>Comfortable pace over a measured course, adults 20 to 79:</strong> about
            2.85 to 3.27 mph (4.6 to 5.3 km/h) depending on age and sex (Bohannon, <em>Age and
            Ageing</em>, 1997).</li>
            <li><strong>Women:</strong> typically a little slower than men of the same age, about
            2.5 mph against 2.65 mph in everyday walking in the UK Biobank data, largely because
            of height and stride.</li>
            <li><strong>On a treadmill:</strong> in a 2017 study, healthy adults chose a preferred
            speed roughly 9 to 10% slower on the belt than on the ground, even after practice.</li>
            <li><strong>Brisk walking:</strong> the CDC counts walking at 2.5 mph or faster as
            moderate intensity; for most adults on a treadmill, brisk lands at 3 to 3.5 mph.</li>
          </ul>
          <p>
            Those are averages of large groups. Your own normal speed depends on your height,
            fitness, age and how used you are to a moving belt. If you want the practical version
            of this question, which speed to set for a workout, our guide to
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed to walk on a treadmill</a>
            walks you through the talk test in five minutes. This page goes deeper on what
            "average" and "normal" actually mean, and where you sit.
          </p>`,
    },
    {
      id: 'what-research-says',
      heading: 'What Is the Normal Walking Speed? What the Research Measured',
      html: `          <p>
            The reason you see different "average walking speeds" quoted in different places is
            that they come from different kinds of measurement. None of them is wrong; they answer
            slightly different questions. The table below sets four well-known sources side by
            side, converted from metres per second (the unit gait researchers use) into mph and
            km/h.
           For sourced figures by age group, from 16,315 recreational 10K runners, see our guide to the <a href="/average-jogging-speed-by-age/" class="text-[#0F62FE] font-medium">average jogging speed by age</a>. If you are starting at a higher body weight, our guide to <a href="/treadmill-walking-when-overweight/" class="text-[#0F62FE] font-medium">treadmill walking when overweight</a> sets out an 8-week plan that starts with 5-minute walks and uses incline instead of speed.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Source and method</th>
                <th class="${th}">Who</th>
                <th class="${th}">Average speed</th>
                <th class="${th}">mph</th>
                <th class="${th}">km/h</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Chan, Lord and Brodie, <em>Sensors</em> 2024: wrist sensor, usual speed in daily life</td><td class="${td}">73,438 UK Biobank adults, 45 to 79</td><td class="${td}">1.15 m/s</td><td class="${td}">2.56</td><td class="${td}">4.1</td></tr>
              <tr><td class="${td}">Same study: maximal daily-life walking speed</td><td class="${td}">Same group</td><td class="${td}">1.49 m/s</td><td class="${td}">3.34</td><td class="${td}">5.4</td></tr>
              <tr><td class="${td}">Bohannon, <em>Age and Ageing</em> 1997: comfortable pace over 7.62 m of floor</td><td class="${td}">230 healthy volunteers, 20 to 79</td><td class="${td}">1.27 to 1.46 m/s</td><td class="${td}">2.85 to 3.27</td><td class="${td}">4.6 to 5.3</td></tr>
              <tr><td class="${td}">Bohannon and Williams Andrews, <em>Physiotherapy</em> 2011: meta-analysis of normal pace over 3 to 30 m</td><td class="${td}">23,111 healthy adults from 41 studies</td><td class="${td}">0.94 to 1.43 m/s</td><td class="${td}">2.11 to 3.21</td><td class="${td}">3.4 to 5.2</td></tr>
              <tr><td class="${td}">Studenski et al., <em>JAMA</em> 2011: usual gait speed</td><td class="${td}">34,485 adults 65 and over, mean age 73.5</td><td class="${td}">0.92 m/s</td><td class="${td}">2.06</td><td class="${td}">3.3</td></tr>
            </tbody>
          </table></div>
          <p>
            Conversions: 1 m/s is 2.237 mph or 3.6 km/h. Ranges in the Bohannon rows run from the
            slowest age-and-sex group in each study to the fastest, as reported in the abstracts.
          </p>
          <p>
            <strong>Short lab walks give higher numbers.</strong> When a researcher asks someone to
            walk "at your normal, comfortable pace" down a hallway with a stopwatch running, people
            walk with a bit of purpose. That is why the Bohannon 1997 figures, around 2.85 to
            3.27 mph, sit close to the popular "3 mph" rule of thumb.
          </p>
          <p>
            <strong>Real life gives lower numbers.</strong> The UK Biobank study measured how fast
            people actually walked while going about their week, with all the pottering, shopping
            and crossing the kitchen that involves. The usual speed there was about 2.56 mph. The
            "maximal" figure from the same sensors, about 3.34 mph, is the speed of people's
            quickest sustained walks during the week, which is closer to what a treadmill workout
            asks for.
          </p>
          <p>
            <strong>Older groups bring the average down.</strong> The Studenski figure of about
            2.06 mph comes from adults aged 65 and over, with an average age of 73.5, many of them
            living with ordinary age-related health conditions. It is a good reference for that
            age group, not for adults in general.
          </p>
          <p>
            So when somebody says "the average walking speed is 3 mph", they are quoting
            something close to a comfortable, purposeful walk in a healthy adult. That is a fair
            summary, as long as you know it is a deliberate walking pace and not the speed of
            everyday shuffling around.
          </p>`,
    },
    {
      id: 'by-age',
      heading: 'Average Walking Speed by Age',
      html: `          <p>
            Walking speed changes slowly with age. The clearest recent figures come from the UK
            Biobank sensor study, which split its 73,438 participants into four age bands and
            reported both usual and maximal daily-life walking speed for each.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Age group</th>
                <th class="${th}">Usual speed</th>
                <th class="${th}">Usual, mph / km/h</th>
                <th class="${th}">Maximal speed</th>
                <th class="${th}">Maximal, mph / km/h</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">45 to 54</td><td class="${td}">1.18 m/s</td><td class="${td}">2.63 / 4.2</td><td class="${td}">1.52 m/s</td><td class="${td}">3.41 / 5.5</td></tr>
              <tr><td class="${td}">55 to 64</td><td class="${td}">1.15 m/s</td><td class="${td}">2.58 / 4.2</td><td class="${td}">1.50 m/s</td><td class="${td}">3.36 / 5.4</td></tr>
              <tr><td class="${td}">65 to 74</td><td class="${td}">1.13 m/s</td><td class="${td}">2.52 / 4.1</td><td class="${td}">1.48 m/s</td><td class="${td}">3.30 / 5.3</td></tr>
              <tr><td class="${td}">75 to 79</td><td class="${td}">1.11 m/s</td><td class="${td}">2.47 / 4.0</td><td class="${td}">1.45 m/s</td><td class="${td}">3.25 / 5.2</td></tr>
              <tr><td class="${td}">All, 45 to 79</td><td class="${td}">1.15 m/s</td><td class="${td}">2.56 / 4.1</td><td class="${td}">1.49 m/s</td><td class="${td}">3.34 / 5.4</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Chan, Lord and Brodie, "Daily-Life Walking Speed, Quality and Quantity
            Derived from a Wrist Motion Sensor: Large-Scale Normative Data for Middle-Aged and
            Older Adults", <em>Sensors</em>, 2024 (participants with at least five full days of
            wear). Converted from centimetres per second and rounded.
          </p>
          <p>
            <strong>What the table shows.</strong> Between the mid-forties and the late seventies,
            the average everyday walking speed in this group fell by only about 0.16 mph, and the
            maximal speed by a similar amount. That is a much gentler decline than many people
            expect. A healthy 75-year-old's usual pace is, on average, not far off a 50-year-old's.
          </p>
          <p>
            <strong>Younger adults.</strong> The UK Biobank study did not include anyone under 45.
            For younger adults, the best-known reference is the 2011 Bohannon and Williams Andrews
            meta-analysis, which found the fastest normal pace in men aged 40 to 49, at a mean of
            1.43 m/s, or about 3.2 mph (5.2 km/h). In Bohannon's 1997 study of adults aged 20 to
            79, the fastest comfortable speed was also in men in their forties, at 1.46 m/s, or
            about 3.3 mph. In other words, people in their twenties and thirties do not walk
            noticeably faster than people in their forties when they are walking normally; the
            decline tends to show from later middle age.
          </p>
          <p>
            <strong>The oldest adults.</strong> The 2011 meta-analysis found the slowest average
            pace in women aged 80 to 99, at 0.94 m/s, or about 2.1 mph (3.4 km/h). For a
            decade-by-decade breakdown of walking speeds in the sixties, seventies and eighties,
            and how to turn them into a safe starting speed on the belt, see our guide to
            <a href="/treadmill-speed-for-seniors/" class="text-[#0F62FE] font-medium">treadmill speed for seniors</a>.
          </p>
          <p>
            <strong>Maximum speed falls faster.</strong> Bohannon's 1997 study also asked people to
            walk as fast as they safely could. Mean maximum speed ranged from 2.53 m/s (about
            5.7 mph) in men in their twenties to 1.75 m/s (about 3.9 mph) in women in their
            seventies. So while comfortable pace changes little with age, the top end of what
            people can walk drops considerably. On a treadmill, that matters most for
            fast-walking intervals, not for an ordinary brisk walk.
          </p>`,
    },
    {
      id: 'women-men',
      heading: 'Normal Walking Speed on a Treadmill for Women',
      html: `          <p>
            Women walk a little slower than men, on average, at every age in the major data sets.
            The gap is real but small, and most of it comes down to height and stride length
            rather than fitness.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Measure</th>
                <th class="${th}">Women</th>
                <th class="${th}">Men</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Usual daily-life speed, ages 45 to 79</td><td class="${td}">1.11 m/s (2.49 mph, 4.0 km/h)</td><td class="${td}">1.19 m/s (2.65 mph, 4.3 km/h)</td><td class="${td}">Chan et al., 2024</td></tr>
              <tr><td class="${td}">Maximal daily-life speed, ages 45 to 79</td><td class="${td}">1.46 m/s (3.25 mph, 5.2 km/h)</td><td class="${td}">1.54 m/s (3.44 mph, 5.5 km/h)</td><td class="${td}">Chan et al., 2024</td></tr>
              <tr><td class="${td}">Slowest group, comfortable pace</td><td class="${td}">Women in their 70s: 1.27 m/s (2.85 mph)</td><td class="${td}">n/a</td><td class="${td}">Bohannon, 1997</td></tr>
              <tr><td class="${td}">Fastest group, comfortable pace</td><td class="${td}">n/a</td><td class="${td}">Men in their 40s: 1.46 m/s (3.27 mph)</td><td class="${td}">Bohannon, 1997</td></tr>
              <tr><td class="${td}">Slowest group, normal pace meta-analysis</td><td class="${td}">Women 80 to 99: 0.94 m/s (2.11 mph)</td><td class="${td}">n/a</td><td class="${td}">Bohannon and Williams Andrews, 2011</td></tr>
            </tbody>
          </table></div>
          <p>
            The abstracts for the two Bohannon papers report only the slowest and fastest groups,
            which is why the table gives those rather than every decade.
          </p>
          <p>
            <strong>Why women tend to walk slower.</strong> Bohannon's 1997 study found that
            comfortable walking speed correlated with height and with leg strength as well as with
            age. Taller people take longer steps, so at the same cadence they cover more ground.
            The UK Biobank data point the same way from another angle: women in that study had a
            slightly higher median cadence (about 102 steps per minute against 100 for men) yet a
            lower walking speed, which means shorter strides were doing the work.
          </p>
          <p>
            <strong>What that means on a treadmill.</strong> For a woman of average height, a
            normal everyday pace on the belt is likely to be around 2.2 to 2.6 mph (3.5 to
            4.2 km/h), once you allow for the treadmill effect explained below. A brisk walk
            typically lands at about 3 to 3.4 mph (4.8 to 5.5 km/h). A taller woman may sit higher
            than that, a shorter man lower; height matters more than sex.
          </p>
          <p>
            <strong>Age 40s and 50s.</strong> Several of the queries that bring people to this
            page ask about brisk walking for women in their forties. The UK Biobank figures for
            all adults aged 45 to 54 were a usual speed of about 2.63 mph and a maximal speed of
            about 3.41 mph. Women's averages sit a little under those all-adult figures. For most
            women in their forties, a brisk treadmill walk at about 3 to 3.5 mph, with a little
            incline if you want more work, is a sensible starting point, adjusted with the talk
            test.
          </p>
          <p>
            None of this is a standard you have to meet. A speed only matters as a way of
            producing the effort you want, and the effort is the same whether it arrives at 2.9
            or 3.4 mph.
          </p>`,
    },
    {
      id: 'treadmill-vs-ground',
      heading: 'Is Treadmill Walking Speed the Same as Walking Speed?',
      html: `          <p>
            Not quite. Most people choose a slower speed on a treadmill than they walk on solid
            ground, and that is worth knowing before you set the belt to "average".
          </p>
          <p>
            <strong>The evidence.</strong> A 2017 study by Malatesta, Canepa and Menendez Fernandez
            in the <em>European Journal of Applied Physiology</em> compared preferred walking
            speed on the ground and on a treadmill in 25 healthy, physically active adults aged 66
            to 80 and 20 young adults aged 20 to 30, after the participants had been given time to
            get used to the treadmill.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Group</th>
                <th class="${th}">Preferred speed on the ground</th>
                <th class="${th}">Preferred speed on the treadmill</th>
                <th class="${th}">Difference</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Older adults, 66 to 80</td><td class="${td}">1.45 m/s (3.24 mph, 5.2 km/h)</td><td class="${td}">1.31 m/s (2.93 mph, 4.7 km/h)</td><td class="${td}">about 0.31 mph slower</td></tr>
              <tr><td class="${td}">Young adults, 20 to 30</td><td class="${td}">1.37 m/s (3.06 mph, 4.9 km/h)</td><td class="${td}">1.25 m/s (2.80 mph, 4.5 km/h)</td><td class="${td}">about 0.27 mph slower</td></tr>
            </tbody>
          </table></div>
          <p>
            Both groups walked significantly slower on the treadmill, by about 9 to 10%. On the
            belt they also spent slightly longer with both feet on the ground and struck the
            ground with a flatter foot, small changes the authors described as "safety-related"
            adaptations. Notice too that the active older adults in this study walked at least as
            fast as the young ones, a reminder that fitness and habit matter more than the number
            of birthdays.
          </p>
          <p>
            <strong>Why the belt slows people down.</strong> You cannot vary your pace by feel the
            way you do outdoors, the belt does not stop if you stumble, there is a front hood and a
            rear edge to keep track of, and there is no scenery going past to tell your brain you
            are moving. All of that nudges people toward a more cautious stride. For more on the
            differences, see our page on whether
            <a href="/is-walking-on-a-treadmill-the-same-as-walking-outside/" class="text-[#0F62FE] font-medium">walking on a treadmill is the same as walking outside</a>.
          </p>
          <p>
            <strong>The practical rule.</strong> Take your normal outdoor walking speed and expect
            your comfortable treadmill speed to be about 0.2 to 0.3 mph (0.3 to 0.5 km/h) lower,
            at least at first. If your everyday pace outdoors is around 3 mph, a speed of about 2.7
            to 2.8 mph on the treadmill will probably feel like the same walk. The gap often
            narrows as you get used to the machine.
          </p>
          <p>
            <strong>The effort is not lower.</strong> At walking speeds, the lack of air
            resistance on a treadmill makes very little difference to how hard the walk is. A
            given speed on the belt is close to the same work as that speed on flat ground; it
            just feels faster.
          </p>`,
    },
    {
      id: 'brisk-kmh',
      heading: 'Brisk Walking Treadmill Speed in mph and km/h',
      html: `          <p>
            Many treadmills, especially ones sold outside the US or switched to metric, display
            km/h. Here are the walking speed bands from our main guide, with metric equivalents and
            the time each speed takes to cover a mile and a kilometre.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Speed (mph)</th>
                <th class="${th}">Speed (km/h)</th>
                <th class="${th}">Minutes per mile</th>
                <th class="${th}">Minutes per km</th>
                <th class="${th}">Typical description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">2.0</td><td class="${td}">3.2</td><td class="${td}">30:00</td><td class="${td}">18:38</td><td class="${td}">Slow, warm-up or desk walking</td></tr>
              <tr><td class="${td}">2.5</td><td class="${td}">4.0</td><td class="${td}">24:00</td><td class="${td}">14:55</td><td class="${td}">Easy; the CDC's lower threshold for brisk walking</td></tr>
              <tr><td class="${td}">3.0</td><td class="${td}">4.8</td><td class="${td}">20:00</td><td class="${td}">12:26</td><td class="${td}">Comfortable to brisk for most adults</td></tr>
              <tr><td class="${td}">3.5</td><td class="${td}">5.6</td><td class="${td}">17:09</td><td class="${td}">10:39</td><td class="${td}">Brisk for most adults</td></tr>
              <tr><td class="${td}">4.0</td><td class="${td}">6.4</td><td class="${td}">15:00</td><td class="${td}">9:19</td><td class="${td}">Fast walking or power walking</td></tr>
              <tr><td class="${td}">4.5</td><td class="${td}">7.2</td><td class="${td}">13:20</td><td class="${td}">8:17</td><td class="${td}">Very fast; many people would rather jog</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>So brisk walking on a metric treadmill is roughly 4.8 to 5.6 km/h</strong> for
            most adults, with 4 km/h as the floor the CDC uses and around 6.4 km/h as the point
            where walking becomes a power walk. If you need the full metric table, including
            running speeds and race times, our
            <a href="/treadmill-speed-chart-km-h/" class="text-[#0F62FE] font-medium">treadmill speed chart in km/h</a>
            has it.
          </p>
          <p>
            <strong>Where does "2.5 mph" come from?</strong> The CDC's page on measuring physical
            activity intensity lists "walking briskly (2.5 miles per hour or faster)" as an example
            of moderate-intensity activity. That is a floor, not a target: it is set low enough to
            include most of the population. The same page says that during moderate-intensity
            activity you can talk but not sing, and describes moderate effort as about 5 or 6 on a
            0 to 10 scale where 10 is maximal effort. For many adults, that effort arrives
            somewhere between 3 and 3.5 mph rather than at 2.5.
          </p>
          <p>
            <strong>Steps per minute as a check.</strong> A 2018 narrative review in the
            <em>British Journal of Sports Medicine</em> by Tudor-Locke and colleagues concluded
            that about 100 steps per minute or more is a consistent rule of thumb for
            moderate-intensity walking in adults. If you count your steps for 15 seconds at your
            "brisk" speed and multiply by four, you should be at or above 100. Interestingly, the
            UK Biobank participants' median cadence in daily life was almost exactly 101 steps per
            minute, which shows how close ordinary purposeful walking sits to the moderate line.
          </p>`,
    },
    {
      id: 'find-your-average',
      heading: 'How to Find Your Own Average Walking Speed',
      html: `          <p>
            Group averages tell you what is typical. To set a treadmill well, you want your own
            number. Here are two ways to get it, one outdoors and one on the machine.
          </p>
          <p>
            <strong>Method 1: time a known distance outdoors.</strong> Find a measured distance:
            a running track (one lap of the inside lane is 400 metres), a marked path, or a route
            you have measured on a map. Walk it at your normal pace without trying to hurry and
            time it. Then convert:
          </p>
          <ul>
            <li><strong>Over a mile:</strong> speed in mph = 60 ÷ minutes taken. A 20-minute mile
            is 3 mph; a 24-minute mile is 2.5 mph.</li>
            <li><strong>Over 400 metres:</strong> speed in km/h = 24 ÷ minutes taken. A 5-minute
            lap is 4.8 km/h (3 mph); a 6-minute lap is 4 km/h (2.5 mph).</li>
            <li><strong>Over a kilometre:</strong> speed in km/h = 60 ÷ minutes taken. A
            12-minute kilometre is 5 km/h, or about 3.1 mph.</li>
          </ul>
          <p>
            Take about 0.2 to 0.3 mph off the result for your first treadmill sessions, as
            explained above.
          </p>
          <p>
            <strong>Method 2: find it on the treadmill.</strong> After a three-minute warm-up at a
            slow speed, raise the belt by 0.1 mph (or 0.2 km/h) every 30 seconds. Stop raising it
            at the first speed where you notice you are walking "on purpose" rather than strolling.
            That is roughly your everyday pace on the belt. Keep going and you will find the speed
            where talking in full sentences starts to take effort: that is your brisk pace. Our
            guide to <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed to walk on a treadmill</a>
            sets this out as a full talk test with easy, brisk and fast speeds.
          </p>
          <p>
            <strong>Do it on a flat belt.</strong> Set the incline to 0 or 1% for this. A raised
            deck makes every speed harder, so you would find a lower "normal" speed that only
            applies at that grade.
          </p>
          <p>
            <strong>Check the console.</strong> Home treadmill speed readouts are usually close but
            not exact. If your treadmill number and your outdoor number do not seem to match, our
            guide to <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">checking whether your treadmill speed is accurate</a>
            shows how to time the belt with a strip of tape and a stopwatch.
          </p>`,
    },
    {
      id: 'distance-time',
      heading: 'How Far You Walk at an Average Speed',
      html: `          <p>
            Another way to picture average walking speed is distance covered in a session. These
            figures assume a steady speed on a correctly calibrated machine.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Speed</th>
                <th class="${th}">In 30 minutes</th>
                <th class="${th}">In 45 minutes</th>
                <th class="${th}">In 60 minutes</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">2.0 mph (3.2 km/h)</td><td class="${td}">1.0 mi (1.6 km)</td><td class="${td}">1.5 mi (2.4 km)</td><td class="${td}">2.0 mi (3.2 km)</td></tr>
              <tr><td class="${td}">2.5 mph (4.0 km/h)</td><td class="${td}">1.25 mi (2.0 km)</td><td class="${td}">1.9 mi (3.0 km)</td><td class="${td}">2.5 mi (4.0 km)</td></tr>
              <tr><td class="${td}">3.0 mph (4.8 km/h)</td><td class="${td}">1.5 mi (2.4 km)</td><td class="${td}">2.25 mi (3.6 km)</td><td class="${td}">3.0 mi (4.8 km)</td></tr>
              <tr><td class="${td}">3.5 mph (5.6 km/h)</td><td class="${td}">1.75 mi (2.8 km)</td><td class="${td}">2.6 mi (4.2 km)</td><td class="${td}">3.5 mi (5.6 km)</td></tr>
              <tr><td class="${td}">4.0 mph (6.4 km/h)</td><td class="${td}">2.0 mi (3.2 km)</td><td class="${td}">3.0 mi (4.8 km)</td><td class="${td}">4.0 mi (6.4 km)</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>A 5K at average walking speeds.</strong> A 5-kilometre walk (3.1 miles) takes
            about 75 minutes at 2.5 mph, about 62 minutes at 3 mph and about 53 minutes at 3.5 mph.
            That is a useful reality check for anyone planning a charity walk: at a typical
            everyday pace, a 5K is more than an hour on your feet.
          </p>
          <p>
            <strong>Matching the guidelines.</strong> The CDC's adult guideline is at least 150
            minutes of moderate-intensity activity a week, such as 30 minutes a day on five days,
            and it gives brisk walking as an example. At a brisk 3 to 3.5 mph, 150 minutes adds up
            to roughly 7.5 to 8.75 miles (12 to 14 km) a week. At an everyday 2.5 mph it is about
            6.25 miles, but whether that counts as moderate depends on your effort, which is where
            the talk test comes in. For how to build up the minutes, see
            <a href="/how-long-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">how long you should walk on a treadmill</a>.
          </p>
          <p>
            For per-mile times at any speed from 2 to 10 mph, our page on
            <a href="/how-long-is-a-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">how long a mile takes on a treadmill</a>
            has the full table.
          </p>`,
    },
    {
      id: 'is-your-speed-normal',
      heading: 'Is My Walking Speed Normal? When Slow Is Worth Mentioning',
      html: `          <p>
            Most people who look up average walking speed want to know whether theirs is
            normal. For the great majority, the answer is yes: the spread around every average in
            the tables above is wide, and walking a few tenths of a mile per hour slower or faster
            than the mean says very little on its own.
          </p>
          <p>
            <strong>Why researchers care about it.</strong> Walking speed is one of the measures
            clinicians use to get a broad picture of how well an older person is moving, because a
            comfortable walk depends on the heart, lungs, muscles, joints and balance together. The
            best-known evidence is Studenski and colleagues' 2011 study in <em>JAMA</em>, which
            pooled nine cohort studies covering 34,485 adults aged 65 and over. Usual gait speed was
            associated with survival in every study, with each 0.1 m/s (about 0.22 mph) faster
            linked to a lower risk of death over follow-up. That is an association across large
            groups, measured on the ground, not a prediction for any one person, and it says
            nothing about treadmill speed specifically.
          </p>
          <p>
            <strong>What is worth raising with a doctor.</strong> A noticeable change matters more
            than a number. If your normal walking pace has slowed clearly over months without an
            obvious reason, if you have become unsteady, or if walking at a pace you used to manage
            now brings on chest discomfort, unusual breathlessness, dizziness or leg pain, talk to
            your doctor before pushing the speed up. A physical therapist can also measure your gait
            speed properly and suggest what to work on.
          </p>
          <p>
            <strong>Can you get faster?</strong> Bohannon's 1997 study found that comfortable
            walking speed correlated with leg strength, particularly at the hip, as well as with age
            and height. That fits with common advice to combine walking with strength work, which
            the CDC guidelines already recommend on two or more days a week. On the treadmill
            itself, regular brisk walking, retesting your speeds every couple of months, and
            <a href="/what-incline-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">adding a little incline</a>
            rather than forcing speed are the usual ways people progress.
          </p>
          <p>
            This site reviews treadmills and explains how to use them. It is not medical advice;
            if you have a heart condition, balance problems or a history of falls, ask your doctor
            or physical therapist what walking speed and intensity suit you.
          </p>`,
    },
    {
      id: 'machine',
      heading: 'Average Speed and Your Treadmill or Walking Pad',
      html: `          <p>
            Almost every motorised treadmill covers the full range of average walking speeds, so
            the machine rarely limits a walker. A few details are still worth checking.
          </p>
          <p>
            <strong>Starting speed.</strong> Most home treadmills start the belt at a slow walking
            speed, often well under the 2 to 2.5 mph range of a slow everyday walk. That is good
            for stepping on safely and warming up. If you are buying for an older or less steady
            walker, a low starting speed and long handrails matter more than top speed; our guide to
            <a href="/best-treadmills-for-seniors/" class="text-[#0F62FE] font-medium">treadmills for seniors</a>
            covers those features.
          </p>
          <p>
            <strong>Speed steps.</strong> Buttons usually move in 0.1 mph or 0.1 km/h steps. A
            0.1 km/h step is smaller than a 0.1 mph step (about 0.06 mph), so metric consoles let
            you fine-tune a walk more precisely.
          </p>
          <p>
            <strong>Walking pads.</strong> Under-desk walking pads are built around walking speeds,
            and many top out somewhere around 4 mph, which covers average and brisk walking but can
            cap fast-walking intervals. Check the stated maximum on the listing if that matters to
            you. Our <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium">best walking pads</a>
            guide compares them.
          </p>
          <p>
            <strong>Unit mix-ups.</strong> If an "average" speed of 3 feels absurdly slow, your
            console may be in km/h. 3 km/h is under 2 mph. Our
            <a href="/treadmill-speed-chart-km-h/" class="text-[#0F62FE] font-medium">km/h speed chart</a>
            explains how to tell which unit you are seeing.
          </p>`,
    },
    {
      id: 'verdict',
      heading: 'The Verdict',
      html: `          <p>
            <strong>The average adult walks at about 2.5 to 3 mph (4 to 4.8 km/h)</strong>: about
            2.56 mph in everyday life across adults aged 45 to 79, and closer to 3 mph when asked to
            walk at a comfortable pace over a measured course. Women average a little slower than
            men, mainly because of height. The decline with age is gentle until later life.
          </p>
          <p>
            On a treadmill, expect your normal speed to sit 0.2 to 0.3 mph below your outdoor pace
            at first, and aim for about 3 to 3.5 mph (4.8 to 5.6 km/h) when you want a brisk,
            moderate-intensity walk. Use the averages to get your bearings, then find your own
            speeds with a stopwatch or the talk test.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is the normal walking speed on a treadmill?',
      a: `For most adults, a normal everyday pace on a treadmill is roughly 2.3 to 2.8 mph (3.7 to 4.5 km/h), slightly below the 2.5 to 3 mph people typically walk outdoors. In a 2017 study, adults chose a preferred speed about 9 to 10% slower on the belt than on the ground. A brisk treadmill walk is usually about 3 to 3.5 mph.`,
    },
    {
      q: 'What is the normal walking speed on a treadmill for women?',
      a: `Women walk slightly slower than men on average, mainly because of height and stride. In UK Biobank sensor data, women aged 45 to 79 averaged about 2.49 mph in everyday walking against 2.65 mph for men, with quickest walks around 3.25 mph. On a treadmill, many women find a normal pace around 2.2 to 2.6 mph and a brisk pace around 3 to 3.4 mph.`,
    },
    {
      q: 'What is brisk walking speed on a treadmill in km/h?',
      a: `For most adults, brisk walking on a treadmill is about 4.8 to 5.6 km/h (3 to 3.5 mph). The CDC uses 2.5 mph, about 4 km/h, as the lower threshold for brisk walking, but most people need a little more speed to reach a moderate effort where they can talk but not sing.`,
    },
    {
      q: 'Is treadmill walking speed the same as walking speed outside?',
      a: `The effort at a given speed is very similar, but most people choose a slower speed on a treadmill. In a 2017 study in the European Journal of Applied Physiology, both younger and older adults picked a treadmill speed about 0.3 mph slower than their preferred outdoor pace, even after getting used to the belt.`,
    },
    {
      q: 'What is the average walking speed by age?',
      a: `In UK Biobank data, average everyday walking speed was about 2.63 mph at 45 to 54, 2.58 mph at 55 to 64, 2.52 mph at 65 to 74 and 2.47 mph at 75 to 79. A 2011 meta-analysis found normal pace ranged from about 3.2 mph in men in their 40s to about 2.1 mph in women aged 80 to 99.`,
    },
    {
      q: 'Is 3.5 mph a good walking speed on a treadmill?',
      a: `Yes. 3.5 mph (5.6 km/h, a 17-minute mile) is a brisk pace for most adults and is above the average everyday walking speed in every age group in the large studies. If you can hold it for 30 minutes while still talking in sentences, it is a solid moderate-intensity walk; if you cannot talk, slow down or reduce the incline.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Average Walking Speed',
  mistakesIntro:
    'Averages are useful for orientation. These are the ways they most often lead treadmill walkers astray.',
  mistakes: [
    {
      title: 'Setting the belt to your outdoor pace on day one',
      body: 'Most people choose a slower speed on a treadmill than on the ground, about 0.3 mph slower in a 2017 study. Start a couple of tenths below your normal outdoor pace, settle in for a few minutes, then raise the speed in 0.1 mph steps if it feels too easy.',
    },
    {
      title: 'Treating the everyday average as a workout speed',
      body: 'The average daily-life walking speed of about 2.5 mph includes all the slow walking people do around the house and shops. For a moderate-intensity workout, most adults need to be nearer 3 to 3.5 mph, or to add incline. Use the talk test to check: you should be able to talk, but not sing.',
    },
    {
      title: 'Comparing yourself with averages for a different height or sex',
      body: 'Taller people walk faster at the same effort because their stride is longer, which accounts for most of the gap between men and women. A shorter walker at 2.9 mph can be working exactly as hard as a taller one at 3.4 mph. Compare your speed with your own past sessions, not with a table.',
    },
    {
      title: 'Trusting the console over a stopwatch',
      body: 'Home treadmill speed readouts are usually close but not exact, and two machines set to the same number can feel different. If your treadmill speed and your timed outdoor walk do not line up, check the belt speed with tape and a stopwatch before deciding you are slow or fast.',
    },
  ],
  relatedHeading: 'Related Walking Speed Guides',
  related: [
    {
      kicker: 'Training',
      title: 'What Speed Should I Walk on a Treadmill?',
      blurb: 'Easy, brisk and fast speeds, and the five-minute talk test to find yours.',
      url: '/what-speed-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Seniors',
      title: 'What Speed Should a Senior Walk?',
      blurb: 'Walking speeds in the 60s, 70s and 80s, and a safe starting speed on the belt.',
      url: '/treadmill-speed-for-seniors/',
    },
    {
      kicker: 'Reference',
      title: 'Treadmill Speed Chart in km/h',
      blurb: 'Pace per km, mph equivalents and 5K times from 3 to 20 km/h.',
      url: '/treadmill-speed-chart-km-h/',
    },
    {
      kicker: 'Explainer',
      title: 'Is Treadmill Walking the Same as Outside?',
      blurb: 'Wind, belt, balance and calories: where treadmill walking differs.',
      url: '/is-walking-on-a-treadmill-the-same-as-walking-outside/',
    },
    {
      kicker: 'Reference',
      title: 'How Long Is a Mile on a Treadmill?',
      blurb: 'Minutes per mile at every speed from 2 to 10 mph.',
      url: '/how-long-is-a-mile-on-a-treadmill/',
    },
    {
      kicker: 'Workouts',
      title: 'Treadmill Walking Workouts',
      blurb: 'Structured walking sessions to plug your own speeds into.',
      url: '/treadmill-walking-workouts/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The average adult walks at about 2.5 to 3 mph (4 to 4.8 km/h)</strong>,
            women a little slower than men, and the decline with age is gentle until the late
            seventies and beyond. On a treadmill, most people settle 0.2 to 0.3 mph below their
            outdoor pace.`,
    `For a workout, aim for a brisk 3 to 3.5 mph (4.8 to 5.6 km/h) and let the talk test
            decide the exact number. Our guide to
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#5AA9FF] font-bold no-underline">what speed to walk on a treadmill</a>
            shows how to find your easy, brisk and fast speeds in five minutes.`,
  ],
};
