const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'gym-treadmill-incline-settings',
  title: 'Gym Treadmill Incline Settings: What 6% Means, Brand by Brand',
  description:
    'On a gym treadmill, 6 incline means a 6% grade: 6 feet of rise per 100 feet, about 3.4 degrees. Ranges for Technogym, Life Fitness, Precor, Matrix and more.',
  crumbLabel: 'Gym Treadmill Incline Settings',
  breadcrumb: { name: 'Buying Guides', url: '/guides/' },
  kicker: 'Guide',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-24',
  modified: '2026-12-30',
  socialProof: '1.1k',
  h1: ['Gym Treadmill Incline Settings:', 'What the Numbers Mean'],
  standfirst:
    'On the commercial treadmills you meet in gyms, the incline number is almost always a percent grade. A 6 means 6 feet of climb for every 100 feet of belt travel, an angle of about 3.4 degrees, and most club machines top out at 15%, with some reaching 18%, 20% or 25%.',
  ctas: [
    { label: 'Ranges by Brand', href: '#brand-ranges' },
    { label: 'Levels vs Percent', href: '#levels' },
  ],
  tags: ['gym treadmill incline settings', 'technogym incline percent', 'gym treadmill incline 6%', 'commercial treadmill incline range', 'incline levels vs percent'],
  stickyCta: { text: 'See Incline Ranges by Brand', link: '#brand-ranges' },
  lead: `Step onto a treadmill at the gym and the incline window will read something like 0.0, 4.5
          or 12. There is rarely a "%" sign next to it and never a word of explanation, so it is fair
          to wonder what the number actually is: percent, degrees, or some level the maker invented.
          This page answers that for the machines you are most likely to find in a US club, from
          Technogym, Life Fitness, Precor, Matrix, Star Trac, Cybex and Woodway, using the makers'
          own product pages and manuals as we read them on 24 December 2026. It shows each model's
          range, what the top setting works out to in degrees, how to read a figure like 6%, and
          what is going on when a console asks you to pick a "level" instead.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>On a gym treadmill the incline number is a percent grade: a reading of 6 means a
            6% slope, where the belt climbs 6 feet for every 100 feet it travels horizontally, which
            is an angle of about 3.4 degrees.</strong> Every commercial maker we checked quotes its
            incline in percent, and the console shows the same figure while you walk.
          </p>
          <ul>
            <li><strong>The common ceiling is 15%</strong> (about 8.5 degrees): <a href="/life-fitness-integrity-series-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Life Fitness
            Integrity</a>+ and Symbio, Precor TRM 500, Matrix Endurance and Lifestyle, Technogym Run
            Personal and Excite+ Run (Connect 300 and Live 10 700 versions).</li>
            <li><strong>Some club machines go higher:</strong> 18% on the Matrix Performance and the
            <a href="/technogym-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Technogym</a> Excite+ Run Live 22 7000, 20% on the Matrix Performance Plus and the Star Trac
            8TRx and FreeRunner 10TRx, 25% on the Technogym Skillrun.</li>
            <li><strong>A few go below zero:</strong> the <a href="/precor-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Precor TRM</a> 800 line runs from -3% to 15%
            and the Skillrun from -3% to +25%. A minus number is a downhill slope.</li>
            <li><strong>Workout "levels" are not incline percent.</strong> On a Life Fitness
            Integrity console, level 1 to 20 picks a range of hills; level 8, for example, varies
            between 0.0% and 6.4%.</li>
            <li><strong>To get degrees</strong>, take the inverse tangent of the grade: 6% is
            atan(0.06) = 3.43 degrees, 15% is 8.53 degrees, 20% is 11.31 degrees.</li>
          </ul>
          <p>
            The arithmetic behind those conversions, and a full chart from 1% to 40%, is on our page
            on <a href="/treadmill-incline-percent-vs-degrees/" class="text-[#0F62FE] font-medium">treadmill incline percent vs degrees</a>.
            This page sticks to the machines themselves: which numbers each gym brand uses, how far
            each model goes, and how to read the console.
          </p>`,
    },
    {
      id: 'reading-six-percent',
      heading: 'How to Read "6" on a Gym Treadmill',
      html: `          <p>
            Percent grade is rise divided by run, times 100. "Run" here means horizontal distance,
            not the length of the belt. So a 6% incline means that if you could walk the slope for
            100 feet of horizontal distance, you would finish 6 feet higher than you started. Over a
            horizontal mile (5,280 feet) the same 6% slope gains about 317 feet. That is the number
            the console means when it shows 6.0, whether the maker prints a % sign or not.
           For full-size machines that climb to exactly 15%, our guide to the <a href="/best-treadmills-with-15-percent-incline/" class="text-[#0F62FE] font-medium">best treadmills with 15% incline</a> compares seven from $299.99 to $2,799.99, with what 15% means in degrees and feet climbed per mile.</p>
          <p>
            Degrees measure something different: the angle between the deck and the floor. The two
            are linked by trigonometry, angle = atan(grade / 100), and at treadmill grades the
            degree figure is always much smaller than the percent figure. That is why a 15% maximum
            sounds steep but is only 8.5 degrees, and why "15 degrees" (about 26.8%) would be beyond
            almost every gym treadmill except an incline trainer. The table below works the
            arithmetic for the settings you are most likely to use on a club machine.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Console reading</th>
                <th class="${th}">Rise per 100 ft (horizontal)</th>
                <th class="${th}">Rise per horizontal mile</th>
                <th class="${th}">Angle in degrees</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1.0</td><td class="${td}">1 ft</td><td class="${td}">53 ft</td><td class="${td}">0.57°</td></tr>
              <tr><td class="${td}">2.0</td><td class="${td}">2 ft</td><td class="${td}">106 ft</td><td class="${td}">1.15°</td></tr>
              <tr><td class="${td}">3.0</td><td class="${td}">3 ft</td><td class="${td}">158 ft</td><td class="${td}">1.72°</td></tr>
              <tr><td class="${td}">4.0</td><td class="${td}">4 ft</td><td class="${td}">211 ft</td><td class="${td}">2.29°</td></tr>
              <tr><td class="${td}">5.0</td><td class="${td}">5 ft</td><td class="${td}">264 ft</td><td class="${td}">2.86°</td></tr>
              <tr><td class="${td}">6.0</td><td class="${td}">6 ft</td><td class="${td}">317 ft</td><td class="${td}">3.43°</td></tr>
              <tr><td class="${td}">8.0</td><td class="${td}">8 ft</td><td class="${td}">422 ft</td><td class="${td}">4.57°</td></tr>
              <tr><td class="${td}">10.0</td><td class="${td}">10 ft</td><td class="${td}">528 ft</td><td class="${td}">5.71°</td></tr>
              <tr><td class="${td}">12.0</td><td class="${td}">12 ft</td><td class="${td}">634 ft</td><td class="${td}">6.84°</td></tr>
              <tr><td class="${td}">15.0</td><td class="${td}">15 ft</td><td class="${td}">792 ft</td><td class="${td}">8.53°</td></tr>
              <tr><td class="${td}">18.0</td><td class="${td}">18 ft</td><td class="${td}">950 ft</td><td class="${td}">10.20°</td></tr>
              <tr><td class="${td}">20.0</td><td class="${td}">20 ft</td><td class="${td}">1,056 ft</td><td class="${td}">11.31°</td></tr>
              <tr><td class="${td}">25.0</td><td class="${td}">25 ft</td><td class="${td}">1,320 ft</td><td class="${td}">14.04°</td></tr>
            </tbody>
          </table></div>
          <p>
            Our arithmetic: rise per mile is 5,280 × grade ÷ 100, rounded to the nearest foot;
            degrees are atan(grade ÷ 100), rounded to two places. The belt length makes no
            difference: a 60-inch deck and a 68-inch deck at 6% sit at the same angle, the longer
            one simply lifts its front end a little higher.
          </p>
          <p>
            <strong>A practical way to picture 6%.</strong> If you stand at the back of the deck,
            the front roller of a typical 60-inch commercial belt at 6% sits roughly 3.6 inches
            higher than the rear one (60 × sin 3.43°). You can see it, but it does not look
            dramatic. It feels a lot steeper than it looks once you start walking, because you are
            lifting your whole body that 6 feet for every 100 feet you cover, step after step. For
            the same idea worked across 0 to 40% in inches and feet, see our
            <a href="/treadmill-incline-chart/" class="text-[#0F62FE] font-medium">treadmill incline chart</a>.
          </p>`,
    },
    {
      id: 'brand-ranges',
      heading: 'Gym Treadmill Incline Ranges by Brand and Model',
      navLabel: 'Ranges by Brand',
      html: `          <p>
            The table below lists the commercial treadmills you are most likely to meet in a US
            gym, and a few premium home models from the same makers, with the incline range each
            maker states. Where the maker's page gives only a maximum, we show only the maximum; we
            have not filled in a minimum it does not state. "Display unit" is what the maker quotes;
            on every model here that is percent grade. The degrees column is our own arithmetic on
            the stated maximum.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Brand and model</th>
                <th class="${th}">Incline range</th>
                <th class="${th}">Unit quoted</th>
                <th class="${th}">Degrees at max</th>
                <th class="${th}">Source, date</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Technogym Skillrun</td><td class="${td}">-3% to +25%</td><td class="${td}">% gradient</td><td class="${td}">14.04°</td><td class="${td}">technogym.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Technogym Excite+ Run (Live 22 7000)</td><td class="${td}">up to 18%</td><td class="${td}">%</td><td class="${td}">10.20°</td><td class="${td}">technogym.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Technogym Excite+ Run (Connect 300, Live 10 700)</td><td class="${td}">up to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">technogym.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Technogym Run Personal (home)</td><td class="${td}">15% max</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">technogym.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Technogym MyRun (home)</td><td class="${td}">0 to 12%</td><td class="${td}">%</td><td class="${td}">6.84°</td><td class="${td}">technogym.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Life Fitness Integrity+</td><td class="${td}">15% (max)</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">lifefitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Life Fitness Integrity Series (CLST, older)</td><td class="${td}">0% to 15% in 0.1% steps</td><td class="${td}">% (elevation)</td><td class="${td}">8.53°</td><td class="${td}">Owner's manual via ManualsLib, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Life Fitness Symbio Runner</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">lifefitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Life Fitness Atmos</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">lifefitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Precor TRM 800 line (TRM 885, 835 and others)</td><td class="${td}">-3% to 15%</td><td class="${td}">% grade</td><td class="${td}">8.53° (-1.72° at -3%)</td><td class="${td}">TRM 885.v2 service manual via ManualsLib, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Precor TRM 500 line (TRM 581, 531)</td><td class="${td}">0% to 15% in 0.5% steps</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">precor.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Matrix Performance Plus</td><td class="${td}">0 to 20%</td><td class="${td}">%</td><td class="${td}">11.31°</td><td class="${td}">matrixfitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Matrix Performance</td><td class="${td}">0 to 18%</td><td class="${td}">%</td><td class="${td}">10.20°</td><td class="${td}">matrixfitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Matrix Endurance</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">matrixfitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Matrix Lifestyle</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">matrixfitness.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Star Trac 8TRx</td><td class="${td}">0 to 20%</td><td class="${td}">%</td><td class="${td}">11.31°</td><td class="${td}">corehandf.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Star Trac FreeRunner 10TRx</td><td class="${td}">0 to 20%</td><td class="${td}">%</td><td class="${td}">11.31°</td><td class="${td}">corehandf.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Star Trac 6TR</td><td class="${td}">15% max</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">corehandf.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Cybex 770T</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">Owner's manual, per our Cybex page (4 Dec 2026)</td></tr>
              <tr><td class="${td}">Woodway Ridgerunner</td><td class="${td}">up to 35%</td><td class="${td}">%</td><td class="${td}">19.29°</td><td class="${td}">woodway.com, 24 Dec 2026</td></tr>
              <tr><td class="${td}">Woodway 4Front, Mercury</td><td class="${td}">0 to 15%</td><td class="${td}">%</td><td class="${td}">8.53°</td><td class="${td}">Retailer figures, per our Woodway page (21 Dec 2026)</td></tr>
              <tr><td class="${td}">NordicTrack Commercial 1250 and 1750 (home)</td><td class="${td}">-3% to 12%</td><td class="${td}">%</td><td class="${td}">6.84° (-1.72° at -3%)</td><td class="${td}">NordicTrack figures, per our reviews (21 Dec 2026)</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>What the table shows.</strong> Fifteen percent is the default ceiling for gym
            treadmills, just as it is for most home machines. The models that go further are the
            flagship or performance lines: Matrix's Performance (18%) and Performance Plus (20%),
            <a href="/star-trac-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Star Trac</a>'s 8TRx and FreeRunner (20%), Technogym's top Excite+ Run console version (18%)
            and its Skillrun (25%). Woodway's Ridgerunner, at up to 35%, is closer to an incline
            trainer than a standard club treadmill.
          </p>
          <p>
            <strong>Gaps we left open.</strong> Precor's current TRM 800 and TRM 600 product pages
            name the models and their top speeds but give no incline range, so the TRM 800 figure
            comes from the TRM 885.v2 service manual, which says the lift "must be in range, -3% to
            15% grade before the lift motor will move." Precor's figures for the current TRM 600
            line were not on its page, so we have left it out. Life Fitness's Integrity+ page gives
            15% as the incline figure without a minimum; its Hammer Strength HD Tread page lists no
            incline at all. Woodway's own product pages for the 4Front and Mercury showed no spec
            figures when we fetched them, so those rows rely on retailer figures summarised on our
            Woodway treadmill guide.
            <a href="/cybex-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Cybex</a>'s own site did not load for us on 24 December. Star Trac's 4TR page lists no
            incline. If your gym has one of these, the console itself is the quickest check: raise
            the incline to the top and read the number.
          </p>
          <p>
            <strong>The NordicTrack Commercial line is a home range.</strong> Despite the name, the
            Commercial 1250, 1750, 2450 and 2950 are residential treadmills sold for home use. They
            appear in the table because people search for them alongside club machines, and because
            their -3% to 12% range is a common source of confusion when someone tries to copy a 15%
            gym workout at home.
          </p>`,
    },
    {
      id: 'technogym',
      heading: 'Technogym: What the Incline Numbers Are in %',
      navLabel: 'Technogym in %',
      html: `          <p>
            Technogym is the brand people most often ask about, partly because its consoles are
            the least chatty about units. The answer is straightforward: Technogym quotes incline in
            percent on every treadmill page we read, and the number on the console is that
            percentage. A Technogym reading of 6 means a 6% gradient, about 3.4 degrees.
          </p>
          <ul>
            <li><strong>Excite+ Run</strong> (the familiar club treadmill): Technogym's page says the
            Connect 300 and Live 10 700 console versions go "up to a 15% incline", and the Live 22
            7000 version "up to an 18% incline". Top speeds are 22 km/h and 25 km/h respectively.
            The page gives no minimum and mentions no decline.</li>
            <li><strong>Skillrun</strong> (the performance treadmill some gyms use for sled pushes
            and sprints): "Gradient from +25% to -3%", with speeds "up to 18.6 mph". This is the one
            Technogym treadmill on our list with a downhill setting.</li>
            <li><strong>Run Personal</strong> (a premium home model): "Incline range: 15% (max)", and
            the page says "the incline goes up to 15% to simulate hill training".</li>
            <li><strong>MyRun</strong> (compact home model): "MyRun's incline can range from 0 to 12%
            and can be controlled by your tablet."</li>
          </ul>
          <p>
            Two quirks are worth knowing. First, Technogym is an Italian company and many of its
            pages and consoles default to km/h for speed; a gym can switch units, so if the speed
            looks odd (a "10" that feels like a jog), the console may be in km/h. Incline is not
            affected by that setting; percent is percent. Second, several Technogym manuals describe
            a joystick "for changing the treadmill speed and gradient during the exercise" on the
            upper Excite versions, so on those machines you may be nudging the gradient with a
            thumb control rather than pressing a button labelled incline.
          </p>
          <p>
            For Technogym's home range, prices and warranty, see our
            Technogym treadmill guide.
          </p>`,
    },
    {
      id: 'levels',
      heading: 'When the Console Shows Levels, Not Percent',
      navLabel: 'Levels vs Percent',
      html: `          <p>
            The one place gym treadmills do use a number that is not a percent is in their built-in
            workouts. Hill, interval and random programs usually ask you to choose a "level", and
            that level is not an incline setting. It selects a family of hills.
          </p>
          <p>
            The clearest explanation we found is in the operation manual for the Life Fitness
            Integrity Series treadmill (the CLST console). It says: "The word 'level' refers to a
            range of incline percentages." The treadmill "features 20 levels, with Level 1 having
            the lowest average incline grade and Level 20 having the highest," and "within each
            level are seven incline percentages, or hills." The manual gives the range for each
            level:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Workout level</th>
                <th class="${th}">Incline varies between</th>
                <th class="${th}">Workout level</th>
                <th class="${th}">Incline varies between</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1</td><td class="${td}">0.0% to 1.5%</td><td class="${td}">11</td><td class="${td}">2.0% to 8.5%</td></tr>
              <tr><td class="${td}">2</td><td class="${td}">0.0% to 2.2%</td><td class="${td}">12</td><td class="${td}">3.0% to 9.2%</td></tr>
              <tr><td class="${td}">3</td><td class="${td}">0.0% to 2.9%</td><td class="${td}">13</td><td class="${td}">3.5% to 9.9%</td></tr>
              <tr><td class="${td}">4</td><td class="${td}">0.0% to 3.6%</td><td class="${td}">14</td><td class="${td}">5.0% to 10.6%</td></tr>
              <tr><td class="${td}">5</td><td class="${td}">0.0% to 4.3%</td><td class="${td}">15</td><td class="${td}">5.5% to 11.3%</td></tr>
              <tr><td class="${td}">6</td><td class="${td}">0.0% to 5.0%</td><td class="${td}">16</td><td class="${td}">6.5% to 12.0%</td></tr>
              <tr><td class="${td}">7</td><td class="${td}">0.0% to 5.7%</td><td class="${td}">17</td><td class="${td}">7.0% to 12.7%</td></tr>
              <tr><td class="${td}">8</td><td class="${td}">0.0% to 6.4%</td><td class="${td}">18</td><td class="${td}">8.0% to 13.4%</td></tr>
              <tr><td class="${td}">9</td><td class="${td}">0.5% to 7.1%</td><td class="${td}">19</td><td class="${td}">8.7% to 14.1%</td></tr>
              <tr><td class="${td}">10</td><td class="${td}">1.5% to 7.8%</td><td class="${td}">20</td><td class="${td}">9.0% to 15.0%</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Life Fitness Integrity Series operation manual, "Maximizing Workouts" section
            (read via ManualsLib, 24 December 2026). That manual covers the earlier Integrity
            console; the current Integrity+ consoles may differ, so treat this as an example of how
            levels work rather than a key for every Life Fitness machine.
          </p>
          <p>
            <strong>How to read it.</strong> Pick level 6 in a hill workout on that console and the
            deck does not sit at 6%. It moves between flat and 5.0% as the program runs through its
            hills. Level 20 is the only one that reaches the treadmill's 15% maximum, and even it
            starts at 9%. The same manual notes that in the workout profile window, "the number of
            lit rows within a column corresponds to an incline percentage": in level 5, one lit row
            is 0.0% and a full column of seven is 4.3%. The bars are a picture of the hills, not a
            readout of degrees.
          </p>
          <p>
            <strong>What the incline window shows meanwhile.</strong> The same console's message
            center "displays calories, distance, time, incline, speed and heart rate" during a
            workout, and the Integrity specification lists elevation in percent in 0.1% steps. So
            even inside a level-based program, the incline figure on screen is the current percent
            grade. If you want to know exactly how steep a program is at any moment, read the
            incline number, not the level.
          </p>
          <p>
            Other makers' programs work on the same principle, but each sets its own level tables
            and we have not found them for every brand. If your gym's treadmill shows a level in a
            program and a separate incline figure, the incline figure is the one that means percent.
            For the residential version of the same confusion, where a home machine sold with "15
            levels" may not mean 15%, see our explainer on
            <a href="/what-does-incline-mean-on-a-treadmill/" class="text-[#0F62FE] font-medium">what incline means on a treadmill</a>.
          </p>`,
    },
    {
      id: 'why-percent',
      heading: 'Why Gyms Use Percent Instead of Degrees',
      html: `          <p>
            Every maker in our table quotes incline in percent. Precor's TRM 885 service manual even
            uses the phrase "% grade" in its lift checks, and Technogym calls it "gradient". There
            are good practical reasons for this, none of them mysterious.
          </p>
          <ul>
            <li><strong>It matches how slopes are described outdoors.</strong> Road and trail
            gradients are given as percent grade, so a 6% treadmill setting corresponds directly to
            a 6% hill on a road sign. A degree figure would need converting first.</li>
            <li><strong>It gives finer steps.</strong> Across a treadmill's range, one degree is
            about 1.75 percentage points. Precor's TRM 500 adjusts "in 0.5% increments" and the
            Integrity Series in 0.1% steps. Expressed in degrees, those steps would be fractions
            like 0.29 and 0.06 degrees, which nobody wants to read off a console.</li>
            <li><strong>Exercise maths uses grade.</strong> The standard equations used in exercise
            testing to estimate the energy cost of walking and running on a treadmill take
            fractional grade as their input, so a percent reading plugs straight in. Our parent
            page on percent vs degrees covers that background.</li>
            <li><strong>Bigger numbers feel more useful.</strong> A range of 0 to 15 gives a member
            more distinct settings to choose between than 0 to 8.5, at the same physical slope.</li>
          </ul>
          <p>
            The flip side is that people who think in degrees overestimate how steep the deck
            really is. A 15% club treadmill is 8.53 degrees; a 20% Matrix Performance Plus or Star
            Trac 8TRx is 11.31 degrees; even the 25% Technogym Skillrun is only 14.04 degrees. If
            you ever see a gym treadmill described as "15 degrees", it almost certainly means 15%.
          </p>`,
    },
    {
      id: 'decline',
      heading: 'Decline: What a Minus Number Means',
      html: `          <p>
            A few gym treadmills can tilt the deck below flat, and their consoles show a negative
            number for it. A reading of -3 is a 3% downhill: the belt drops 3 feet for every 100
            feet of horizontal travel, an angle of about -1.72 degrees. Among the makers we checked:
          </p>
          <ul>
            <li><strong>Precor TRM 800 line:</strong> -3% to 15% grade, per the TRM 885.v2 service
            manual. These are common in larger clubs, so if you have seen a minus number on a
            Precor, this is why.</li>
            <li><strong>Technogym Skillrun:</strong> "+25% to -3%" gradient.</li>
            <li><strong>NordicTrack Commercial 1250 and 1750:</strong> -3% to 12% (home machines,
            from NordicTrack's figures as given in our reviews).</li>
          </ul>
          <p>
            The Life Fitness, Matrix and Star Trac pages we read list ranges starting at 0%, and
            the Technogym Excite+ Run page mentions no decline, so on those machines the lowest
            setting is flat. A deck that reads 0.0 on those treadmills is level.
          </p>
          <p>
            Two practical notes. Downhill walking feels different from walking on the flat, and
            some people notice it in the thighs or knees, so start with short spells, and if you
            have a knee problem, ask your doctor or physical therapist before you use decline
            regularly.
            And if your gym treadmill seems to start at a negative number when you press start,
            check the incline window before you set off; a previous user may have left it there.
          </p>`,
    },
    {
      id: 'chains',
      heading: 'Planet Fitness and Other Chains: Which Numbers to Expect',
      navLabel: 'Planet Fitness and Chains',
      html: `          <p>
            Big gym chains rarely say which treadmill model is in which club, and fleets change as
            equipment is replaced. As our guide to
            <a href="/what-treadmills-do-gyms-use/" class="text-[#0F62FE] font-medium">what treadmills gyms use</a>
            explains, Planet Fitness's own annual report says franchisees must buy Planet
            Fitness-branded equipment, which the company sources from third-party manufacturers.
            Life Fitness's support pages describe Planet Fitness versions of its consoles. That
            means the treadmill in your local Planet Fitness may carry the club's purple branding
            but be built by one of the makers in our table.
          </p>
          <p>
            What does not change is the unit. Every commercial maker we checked quotes incline in
            percent, so whatever the badge on the motor hood, a reading of 6 on a chain gym
            treadmill is a 6% grade. What can change from club to club is the ceiling: one Planet
            Fitness or LA Fitness may have 15% machines while another has a row of 20% performance
            models. We have not found a public source that lists the incline range for any chain's
            fleet, so we do not give one.
          </p>
          <p>
            <strong>To find out what your gym's treadmill is:</strong> look at the maker's name and
            model number on the motor hood, the side of the console or the serial plate near the
            base of the frame, then compare it with the table above. If the model is not there,
            raise the incline to the top during a walk and read the maximum on the console. That
            number is the treadmill's maximum percent grade.
          </p>
          <p>
            Gold's Gym is a special case. The <a href="/golds-gym-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Gold's Gym treadmills</a> sold at mass retailers were
            home machines built under licence by ICON (now iFIT), not the machines in Gold's Gym
            clubs, and the home models
            we covered on our Gold's Gym treadmill page
            have lower ceilings (two independent reviews agree on 10% for the model we covered).
            A Gold's Gym club treadmill is whatever commercial brand that club bought.
          </p>`,
    },
    {
      id: 'home-match',
      heading: 'Matching a Gym Incline Setting at Home',
      html: `          <p>
            Because both gym and home treadmills normally use percent grade, a setting carries over
            directly: 6% on a Matrix at the gym is the same slope as 6% on a home treadmill that
            also quotes percent. The things that trip people up are the ceiling and the label.
          </p>
          <ul>
            <li><strong>Check the home machine's maximum.</strong> A club workout that climbs to 15%
            will not fit on a home treadmill that stops at 10% or 12%, such as the NordicTrack
            Commercial 1250 and 1750 (-3% to 12%) or the Technogym MyRun (0 to 12%).</li>
            <li><strong>Check whether the home console shows percent or levels.</strong> Some
            budget home machines and walking pads number their incline in levels that do not equal
            percent. If yours says "levels" anywhere in the manual, look for a conversion before you
            assume 6 is 6%.</li>
            <li><strong>Make up for a lower ceiling with time or speed, not handrails.</strong> If
            your home treadmill tops out below your gym's setting, walking a little faster or a
            little longer at the highest grade it offers is a closer match than gripping the rails
            on a steeper slope.</li>
          </ul>
          <p>
            If you are choosing a home treadmill to match the gym, the deciding figures are the
            same ones in our table: the maximum grade, whether it offers decline, and the belt
            length. Our guide to
            <a href="/commercial-treadmills/" class="text-[#0F62FE] font-medium">commercial treadmills</a>
            covers club-grade machines you can buy for a home gym.
          </p>`,
    },
    {
      id: 'which-setting',
      heading: 'Which Gym Incline Setting to Use',
      html: `          <p>
            Knowing what the number means is half the question; the other half is which number to
            pick. As a rough map, using only the arithmetic and the machine ranges above:
          </p>
          <ul>
            <li><strong>0.5 to 1%:</strong> 0.29 to 0.57 degrees. A barely visible tilt that many
            runners use as a default on a gym treadmill.</li>
            <li><strong>2 to 5%:</strong> 1.15 to 2.86 degrees. A gentle to moderate hill for
            walking; still easy to walk without the rails.</li>
            <li><strong>6 to 10%:</strong> 3.43 to 5.71 degrees. Steep enough that a brisk walk
            becomes real work.</li>
            <li><strong>12 to 15%:</strong> 6.84 to 8.53 degrees. The top of the range on most club
            machines; hard to walk for long without leaning on the rails.</li>
            <li><strong>18 to 25%:</strong> 10.20 to 14.04 degrees. Available only on performance
            models such as the Matrix Performance, Star Trac 8TRx and Technogym Skillrun.</li>
          </ul>
          <p>
            Raise incline in small steps and go back down if you find yourself gripping the rails,
            which takes weight off your legs and undoes much of the point of the climb. Build up
            over weeks rather than jumping to the top; calf soreness is a common sign of doing too
            much too soon. If you have a heart condition, high blood pressure, or a knee, hip
            or back problem, ask your doctor or a physical therapist what grade suits you before
            using the steeper settings. For starting points by goal and fitness, see our guide to
            <a href="/what-incline-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what incline to walk on a treadmill</a>.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Is gym treadmill incline in percent or degrees?',
      a: `Percent. Every commercial maker we checked, including Technogym, Life Fitness, Precor, Matrix, Star Trac and Woodway, quotes incline as percent grade, and the console number is that percentage. A reading of 15 is 15%, about 8.5 degrees, not 15 degrees.`,
    },
    {
      q: 'What does 6% incline on a gym treadmill mean?',
      a: `It means the deck rises 6 feet for every 100 feet of horizontal travel, an angle of about 3.43 degrees. Over a horizontal mile that is about 317 feet of climb. On a 60-inch belt the front roller sits roughly 3.6 inches above the rear one.`,
    },
    {
      q: 'What are the incline numbers on a Technogym treadmill in percent?',
      a: `They are already percent. Technogym's pages give the Excite+ Run up to 15% (Connect 300, Live 10 700) or 18% (Live 22 7000), the Skillrun from -3% to +25%, the Run Personal 15% maximum and the MyRun 0 to 12%. A Technogym console reading of 8 means an 8% gradient.`,
    },
    {
      q: 'What is the maximum incline on a gym treadmill?',
      a: `Most club treadmills stop at 15%. Performance models go higher: 18% on the Matrix Performance, 20% on the Matrix Performance Plus and Star Trac 8TRx, and 25% on the Technogym Skillrun. Woodway's Ridgerunner goes up to 35%, which is incline-trainer territory.`,
    },
    {
      q: 'What does level mean on a gym treadmill program?',
      a: `In built-in workouts a level picks a range of hills, not one incline. In the Life Fitness Integrity Series manual, level 8 varies between 0.0% and 6.4% and level 20 between 9.0% and 15.0%. The separate incline readout still shows the current percent grade.`,
    },
    {
      q: 'Why does my gym treadmill show a negative incline?',
      a: `Some models can tilt below flat. The Precor TRM 800 line runs from -3% to 15% grade and the Technogym Skillrun from -3% to +25%. A -3 reading is a 3% downhill, about -1.72 degrees.`,
    },
    {
      q: 'Is 15 incline on a gym treadmill the same as 15 at home?',
      a: `Yes, if both machines quote percent grade, which most do. Check your home treadmill's manual, though: some budget machines number incline in levels that do not equal percent, and many home models stop at 10% or 12%.`,
    },
  ],
  mistakesHeading: 'Common Mistakes Reading Gym Treadmill Incline',
  mistakesIntro:
    'Most mix-ups come from reading the wrong number on the console, or assuming every machine stops at the same place.',
  mistakes: [
    {
      title: 'Reading the incline as degrees',
      body: 'A 15 on a gym treadmill is 15% grade, which is 8.53 degrees. Treating it as 15 degrees makes the machine sound almost twice as steep as it is and makes outdoor comparisons wrong. Convert with atan(grade ÷ 100) if you need the angle.',
    },
    {
      title: 'Taking the program level for the incline',
      body: 'Choosing level 10 in a hill workout does not set 10%. On the Life Fitness Integrity Series, level 10 moves between 1.5% and 7.8%. Read the incline window for the actual grade at any moment.',
    },
    {
      title: 'Assuming every gym treadmill stops at 15%',
      body: 'Matrix Performance (18%), Matrix Performance Plus and Star Trac 8TRx (20%) and the Technogym Skillrun (25%) all go further, and some Precors go down to -3%. Check the model before planning a workout around one ceiling.',
    },
    {
      title: 'Copying a gym setting to a home machine without checking its units',
      body: 'Most home treadmills use percent, but some budget machines and walking pads use levels, and many stop at 10% or 12%. Confirm the home console\'s unit and maximum in its manual before you copy a gym incline workout.',
    },
  ],
  relatedHeading: 'Related Incline Guides',
  related: [
    {
      kicker: 'Reference',
      title: 'Treadmill Incline: Percent vs Degrees',
      blurb: 'The conversion maths, a full chart and why consoles use percent.',
      url: '/treadmill-incline-percent-vs-degrees/',
    },
    {
      kicker: 'Chart',
      title: 'Treadmill Incline Chart: 0 to 40%',
      blurb: 'Every grade in degrees, inches of deck rise and feet climbed.',
      url: '/treadmill-incline-chart/',
    },
    {
      kicker: 'Training',
      title: 'What Incline Should I Walk On?',
      blurb: 'Starting grades by goal and fitness, and how to build up.',
      url: '/what-incline-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Buying',
      title: 'Commercial Treadmills',
      blurb: 'Club-grade machines you can buy for a home gym.',
      url: '/commercial-treadmills/',
    },
    {
      kicker: 'Brands',
      title: 'What Treadmills Do Gyms Use?',
      blurb: 'The commercial makers in US gyms, and how to identify your club\'s machine.',
      url: '/what-treadmills-do-gyms-use/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">On a gym treadmill the incline number is a percent grade: 6
            means 6 feet of rise per 100 feet, about 3.4 degrees.</strong> Every commercial maker we
            checked quotes percent. Most club machines stop at 15% (8.53 degrees); Matrix, Star Trac
            and Technogym performance models reach 18% to 25%, and some Precor and Technogym
            treadmills go down to -3%.`,
    `Program levels are the one exception: they choose a range of hills rather than a single
            grade, so read the incline window for the real figure. For the full conversion from
            percent to degrees, see our
            <a href="/treadmill-incline-percent-vs-degrees/" class="text-[#5AA9FF] font-bold no-underline">treadmill incline percent vs degrees</a>
            guide, and ask your doctor or physical therapist before using the steepest settings if
            you have a heart or joint condition.`,
  ],
};
