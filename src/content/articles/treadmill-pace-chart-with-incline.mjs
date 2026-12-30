const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-pace-chart-with-incline',
  title: 'Treadmill Pace Chart With Incline: Flat-Pace Equivalents, 0-15%',
  description:
    'By the ACSM equation, each 1% incline equals about 4.5% more flat speed: 6 mph at 5% feels like an 8:10 flat mile, at 10% a 6:54. Chart for 3-10 mph.',
  crumbLabel: 'Treadmill Pace Chart With Incline',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Reference',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-07',
  modified: '2026-12-30',
  h1: ['Treadmill Pace Chart With Incline:', 'Your Equivalent Flat Pace'],
  standfirst:
    'Incline does not change the pace on the console; it changes the effort. By the ACSM running equation, every 1% of grade is worth about 4.5% more flat speed, so 6 mph at 5% costs the same as an 8:10 mile on the flat and 6 mph at 10% the same as a 6:54 mile. The charts below give that equivalent flat pace for every speed from 3 to 10 mph at every grade from 0 to 15%.',
  ctas: [
    { label: 'Running Chart 0-7%', href: '#chart-0-to-7' },
    { label: 'Running Chart 8-15%', href: '#chart-8-to-15' },
    { label: 'Walking Chart', href: '#walking-chart' },
  ],
  tags: [
    'treadmill pace chart with incline',
    'treadmill speed chart with incline',
    'incline equivalent pace',
    'grade adjusted pace',
    'ACSM running equation',
  ],
  stickyCta: { text: 'See the Incline Pace Chart', link: '#chart-0-to-7' },
  lead: `A flat pace chart answers one question: how long does a mile take at this speed? Once
          the deck tilts, the useful question changes. A 10-minute mile at 8% still takes ten
          minutes, but it does not feel like a 10-minute mile, and nobody training for a flat race
          wants to guess how much harder it is. This page puts a number on it. Every cell below
          is calculated from a published equation, the formula is shown so you can check it, and
          the limits of the method are spelled out, because an equivalence chart is only as good
          as the assumptions behind it.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>On a treadmill, the pace on the console stays the same when you add incline,
            but the effort rises: by the American College of Sports Medicine (ACSM) running
            equation, each 1% of grade makes a run cost about as much as running 4.5% faster on
            the flat.</strong> Equivalent flat pace = 60 &divide; (mph &times; (1 + 4.5 &times;
            grade)), with grade as a decimal (5% = 0.05).
          </p>
          <ul>
            <li><strong>6 mph (10:00/mile):</strong> 2% &asymp; 9:10 flat, 5% &asymp; 8:10, 10%
            &asymp; 6:54, 15% &asymp; 5:58.</li>
            <li><strong>7 mph (8:34/mile):</strong> 1% &asymp; 8:12, 4% &asymp; 7:16, 8% &asymp;
            6:18.</li>
            <li><strong>8 mph (7:30/mile):</strong> 2% &asymp; 6:53, 4% &asymp; 6:21, 6% &asymp;
            5:54.</li>
            <li><strong>3 mph walk:</strong> 10% is about 7.4 METs, roughly a 14:17 flat jog; 15%
            is about 9.5 METs, roughly a 10:49 flat run (ACSM walking equation).</li>
            <li><strong>A second published method</strong> (Minetti and colleagues, 2002) rates
            grade more expensive still: about 1.66&times; flat speed at 10% against the ACSM
            figure of 1.45&times;. Treat the ACSM chart as the conservative estimate.</li>
          </ul>
          <p>
            These are average estimates for someone running or walking hands-free. Your own
            heart rate is the final word. If you only need speed converted to pace without
            incline, our
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill speed chart</a>
            has every speed from 2 to 12 mph in minutes per mile and km/h, and if you have a heart
            condition or are new to exercise, check with your doctor before using steep grades.
          </p>`,
    },
    {
      id: 'the-formula',
      heading: 'The Formula Behind Every Cell',
      html: `          <p>
            Every number on this page comes from the ACSM metabolic equations, which estimate
            steady-state oxygen use (VO<sub>2</sub>, in millilitres per kilogram per minute)
            from treadmill speed and grade. They appear in the ACSM's <em>Guidelines for
            Exercise Testing and Prescription</em> and are reproduced in, among other places, a
            2020 validation study by Jang and colleagues in the <em>Journal of Clinical
            Medicine</em>, which calls them the most widely used regression equations of their
            kind. Speed is in metres per minute (1 mph = 26.8 m/min) and grade is a decimal.
           On the treadmills you meet in gyms, the incline figure is a percent grade, and our guide to <a href="/gym-treadmill-incline-settings/" class="text-[#0F62FE] font-medium">gym treadmill incline settings</a> lists the range for each <a href="/technogym-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Technogym</a>, Life Fitness, Precor, Matrix and Star Trac model, from 15% to 25%, with the degrees at the top setting. For full-size machines that climb to exactly 15%, our guide to the <a href="/best-treadmills-with-15-percent-incline/" class="text-[#0F62FE] font-medium">best treadmills with 15% incline</a> compares seven from $299.99 to $2,799.99, with what 15% means in degrees and feet climbed per mile.</p>
          <ul>
            <li><strong>Running:</strong> VO<sub>2</sub> = 0.2 &times; speed + 0.9 &times; speed
            &times; grade + 3.5</li>
            <li><strong>Walking:</strong> VO<sub>2</sub> = 0.1 &times; speed + 1.8 &times; speed
            &times; grade + 3.5</li>
          </ul>
          <p>
            The 3.5 is resting oxygen use, one MET. To find the flat speed that costs the same as
            an inclined run, set the running equation at 0% equal to the running equation at your
            grade and solve. The resting term cancels and so does the 0.2, which leaves a clean
            result:
          </p>
          <p>
            <strong>Equivalent flat speed = treadmill speed &times; (1 + 4.5 &times; grade)</strong>
          </p>
          <p>
            and therefore <strong>equivalent flat pace (min/mile) = 60 &divide; equivalent flat
            speed</strong>. Notice what is missing: body weight and speed itself. Under this
            equation the grade multiplier is the same at 5 mph and at 10 mph, which is why one
            factor (4.5% per 1% of grade) covers the whole running chart.
          </p>
          <p>
            <strong>Worked example.</strong> You run at 6.5 mph on a 4% grade. 6.5 &times; (1 +
            4.5 &times; 0.04) = 6.5 &times; 1.18 = 7.67 mph. 60 &divide; 7.67 = 7.82 minutes,
            which is 7:49 per mile. The console says 9:14; the effort is closer to a 7:49 mile on
            a flat belt.
          </p>
          <p>
            Walking is different. The walking equation charges grade twice as heavily (1.8
            against 0.9) but counts speed at half the rate (0.1 against 0.2), so its multiplier
            is 1 + 18 &times; grade on net cost, and a walk at grade quickly costs more than any
            flat walk can. That is why the walking chart further down is expressed in METs and in
            the flat running pace that costs the same, rather than as an equivalent flat walk.
          </p>
          <p>
            The tables were generated by a short script rather than typed by hand, so every cell
            follows the same formula and the same rounding: pace is rounded to the nearest second,
            METs to one decimal place.
          </p>`,
    },
    {
      id: 'chart-0-to-7',
      heading: 'Running Pace Chart With Incline: 0 to 7%',
      html: `          <p>
            Find your treadmill speed on the left and your grade along the top. The cell is the
            flat-belt pace per mile that costs the same oxygen, by the ACSM running equation. The
            first column, 0%, is simply the pace on your console.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[640px] w-full text-sm">
              <thead><tr><th class="${th}">Treadmill speed (pace)</th><th class="${th}">0%</th><th class="${th}">1%</th><th class="${th}">2%</th><th class="${th}">3%</th><th class="${th}">4%</th><th class="${th}">5%</th><th class="${th}">6%</th><th class="${th}">7%</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>4.5 mph (13:20) *</strong></td><td class="${td}">13:20</td><td class="${td}">12:46</td><td class="${td}">12:14</td><td class="${td}">11:45</td><td class="${td}">11:18</td><td class="${td}">10:53</td><td class="${td}">10:30</td><td class="${td}">10:08</td></tr>
                <tr><td class="${td}"><strong>5.0 mph (12:00)</strong></td><td class="${td}">12:00</td><td class="${td}">11:29</td><td class="${td}">11:01</td><td class="${td}">10:34</td><td class="${td}">10:10</td><td class="${td}">9:48</td><td class="${td}">9:27</td><td class="${td}">9:08</td></tr>
                <tr><td class="${td}"><strong>5.5 mph (10:55)</strong></td><td class="${td}">10:55</td><td class="${td}">10:26</td><td class="${td}">10:01</td><td class="${td}">9:37</td><td class="${td}">9:15</td><td class="${td}">8:54</td><td class="${td}">8:35</td><td class="${td}">8:18</td></tr>
                <tr><td class="${td}"><strong>6.0 mph (10:00)</strong></td><td class="${td}">10:00</td><td class="${td}">9:34</td><td class="${td}">9:10</td><td class="${td}">8:49</td><td class="${td}">8:28</td><td class="${td}">8:10</td><td class="${td}">7:52</td><td class="${td}">7:36</td></tr>
                <tr><td class="${td}"><strong>6.5 mph (9:14)</strong></td><td class="${td}">9:14</td><td class="${td}">8:50</td><td class="${td}">8:28</td><td class="${td}">8:08</td><td class="${td}">7:49</td><td class="${td}">7:32</td><td class="${td}">7:16</td><td class="${td}">7:01</td></tr>
                <tr><td class="${td}"><strong>7.0 mph (8:34)</strong></td><td class="${td}">8:34</td><td class="${td}">8:12</td><td class="${td}">7:52</td><td class="${td}">7:33</td><td class="${td}">7:16</td><td class="${td}">7:00</td><td class="${td}">6:45</td><td class="${td}">6:31</td></tr>
                <tr><td class="${td}"><strong>7.5 mph (8:00)</strong></td><td class="${td}">8:00</td><td class="${td}">7:39</td><td class="${td}">7:20</td><td class="${td}">7:03</td><td class="${td}">6:47</td><td class="${td}">6:32</td><td class="${td}">6:18</td><td class="${td}">6:05</td></tr>
                <tr><td class="${td}"><strong>8.0 mph (7:30)</strong></td><td class="${td}">7:30</td><td class="${td}">7:11</td><td class="${td}">6:53</td><td class="${td}">6:36</td><td class="${td}">6:21</td><td class="${td}">6:07</td><td class="${td}">5:54</td><td class="${td}">5:42</td></tr>
                <tr><td class="${td}"><strong>8.5 mph (7:04)</strong></td><td class="${td}">7:04</td><td class="${td}">6:45</td><td class="${td}">6:29</td><td class="${td}">6:13</td><td class="${td}">5:59</td><td class="${td}">5:46</td><td class="${td}">5:33</td><td class="${td}">5:22</td></tr>
                <tr><td class="${td}"><strong>9.0 mph (6:40)</strong></td><td class="${td}">6:40</td><td class="${td}">6:23</td><td class="${td}">6:07</td><td class="${td}">5:52</td><td class="${td}">5:39</td><td class="${td}">5:27</td><td class="${td}">5:15</td><td class="${td}">5:04</td></tr>
                <tr><td class="${td}"><strong>9.5 mph (6:19)</strong></td><td class="${td}">6:19</td><td class="${td}">6:03</td><td class="${td}">5:48</td><td class="${td}">5:34</td><td class="${td}">5:21</td><td class="${td}">5:09</td><td class="${td}">4:58</td><td class="${td}">4:48</td></tr>
                <tr><td class="${td}"><strong>10.0 mph (6:00)</strong></td><td class="${td}">6:00</td><td class="${td}">5:44</td><td class="${td}">5:30</td><td class="${td}">5:17</td><td class="${td}">5:05</td><td class="${td}">4:54</td><td class="${td}">4:43</td><td class="${td}">4:34</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-sm text-gray-500">
            * The ACSM running equation is intended for speeds above about 5 mph; below that it
            applies only if you are genuinely jogging rather than walking fast, so treat the 4.5
            mph row as approximate.
          </p>
          <p>
            Two patterns are worth noticing. First, low grades are cheap: 1% takes roughly 20 to
            30 seconds off the equivalent mile at easy running speeds, which is the same size of
            effect as speeding up by about a quarter of a mile per hour. Second, the effect in
            seconds shrinks as speed rises, for the same reason it does on the flat chart. At 5
            mph a 4% grade is worth almost two minutes per mile; at 10 mph it is worth 55 seconds.
            The percentage is constant, the clock time is not.
          </p>
          <p>
            Most runners' useful zone sits in this table. A 1 to 2% grade is a common everyday
            setting, 3 to 5% is a steady hill, and 6 to 7% is a hard sustained climb for most
            people at running speed.
          </p>`,
    },
    {
      id: 'chart-8-to-15',
      heading: 'Running Pace Chart With Incline: 8 to 15%',
      html: `          <p>
            The same calculation at steeper grades. These are the settings used for hill repeats,
            and the bottom right of the table quickly leaves the range anyone can hold for long.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[640px] w-full text-sm">
              <thead><tr><th class="${th}">Treadmill speed (pace)</th><th class="${th}">8%</th><th class="${th}">9%</th><th class="${th}">10%</th><th class="${th}">11%</th><th class="${th}">12%</th><th class="${th}">13%</th><th class="${th}">14%</th><th class="${th}">15%</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>4.5 mph (13:20) *</strong></td><td class="${td}">9:48</td><td class="${td}">9:29</td><td class="${td}">9:12</td><td class="${td}">8:55</td><td class="${td}">8:39</td><td class="${td}">8:25</td><td class="${td}">8:11</td><td class="${td}">7:58</td></tr>
                <tr><td class="${td}"><strong>5.0 mph (12:00)</strong></td><td class="${td}">8:49</td><td class="${td}">8:32</td><td class="${td}">8:17</td><td class="${td}">8:02</td><td class="${td}">7:48</td><td class="${td}">7:34</td><td class="${td}">7:22</td><td class="${td}">7:10</td></tr>
                <tr><td class="${td}"><strong>5.5 mph (10:55)</strong></td><td class="${td}">8:01</td><td class="${td}">7:46</td><td class="${td}">7:31</td><td class="${td}">7:18</td><td class="${td}">7:05</td><td class="${td}">6:53</td><td class="${td}">6:42</td><td class="${td}">6:31</td></tr>
                <tr><td class="${td}"><strong>6.0 mph (10:00)</strong></td><td class="${td}">7:21</td><td class="${td}">7:07</td><td class="${td}">6:54</td><td class="${td}">6:41</td><td class="${td}">6:30</td><td class="${td}">6:19</td><td class="${td}">6:08</td><td class="${td}">5:58</td></tr>
                <tr><td class="${td}"><strong>6.5 mph (9:14)</strong></td><td class="${td}">6:47</td><td class="${td}">6:34</td><td class="${td}">6:22</td><td class="${td}">6:10</td><td class="${td}">6:00</td><td class="${td}">5:49</td><td class="${td}">5:40</td><td class="${td}">5:31</td></tr>
                <tr><td class="${td}"><strong>7.0 mph (8:34)</strong></td><td class="${td}">6:18</td><td class="${td}">6:06</td><td class="${td}">5:55</td><td class="${td}">5:44</td><td class="${td}">5:34</td><td class="${td}">5:24</td><td class="${td}">5:16</td><td class="${td}">5:07</td></tr>
                <tr><td class="${td}"><strong>7.5 mph (8:00)</strong></td><td class="${td}">5:53</td><td class="${td}">5:42</td><td class="${td}">5:31</td><td class="${td}">5:21</td><td class="${td}">5:12</td><td class="${td}">5:03</td><td class="${td}">4:54</td><td class="${td}">4:47</td></tr>
                <tr><td class="${td}"><strong>8.0 mph (7:30)</strong></td><td class="${td}">5:31</td><td class="${td}">5:20</td><td class="${td}">5:10</td><td class="${td}">5:01</td><td class="${td}">4:52</td><td class="${td}">4:44</td><td class="${td}">4:36</td><td class="${td}">4:29</td></tr>
                <tr><td class="${td}"><strong>8.5 mph (7:04)</strong></td><td class="${td}">5:11</td><td class="${td}">5:01</td><td class="${td}">4:52</td><td class="${td}">4:43</td><td class="${td}">4:35</td><td class="${td}">4:27</td><td class="${td}">4:20</td><td class="${td}">4:13</td></tr>
                <tr><td class="${td}"><strong>9.0 mph (6:40)</strong></td><td class="${td}">4:54</td><td class="${td}">4:45</td><td class="${td}">4:36</td><td class="${td}">4:28</td><td class="${td}">4:20</td><td class="${td}">4:12</td><td class="${td}">4:05</td><td class="${td}">3:59</td></tr>
                <tr><td class="${td}"><strong>9.5 mph (6:19)</strong></td><td class="${td}">4:39</td><td class="${td}">4:30</td><td class="${td}">4:21</td><td class="${td}">4:13</td><td class="${td}">4:06</td><td class="${td}">3:59</td><td class="${td}">3:52</td><td class="${td}">3:46</td></tr>
                <tr><td class="${td}"><strong>10.0 mph (6:00)</strong></td><td class="${td}">4:25</td><td class="${td}">4:16</td><td class="${td}">4:08</td><td class="${td}">4:01</td><td class="${td}">3:54</td><td class="${td}">3:47</td><td class="${td}">3:41</td><td class="${td}">3:35</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-sm text-gray-500">
            * Approximate: below about 5 mph the running equation applies only to a true jog.
          </p>
          <p>
            Read the steep end with care. An equivalent flat pace of 4:30 per mile is not
            something most runners could hold for more than a few seconds, and the cells around
            and below that figure describe oxygen demands that exceed what most people can supply
            aerobically. The equation does not know that. It predicts steady-state oxygen cost,
            so where the demand outruns your fitness, the cell tells you only that the effort
            will be short and very hard, not that you will settle into it. In practice, speeds of
            8 mph and above at 10% or more are interval territory, measured in tens of seconds.
          </p>
          <p>
            For grade itself, the percent on the console is rise over run, not degrees: 15% is
            8.5 degrees. Our guide to
            <a href="/treadmill-incline-percent-vs-degrees/" class="text-[#0F62FE] font-medium">treadmill incline percent vs degrees</a>
            converts every setting, and
            <a href="/what-is-12-incline-on-a-treadmill/" class="text-[#0F62FE] font-medium">what 12 incline on a treadmill means</a>
            covers the single most common steep setting in detail.
          </p>`,
    },
    {
      id: 'walking-chart',
      heading: 'Treadmill Speed Chart With Incline for Walking: 3 to 4 mph',
      html: `          <p>
            Walking at grade is where the treadmill earns its reputation, and it needs its own
            chart, because the walking equation behaves differently. Each row is a grade; for each
            walking speed you get the estimated METs (multiples of resting energy use) and the
            flat running pace with the same oxygen cost, by the ACSM running equation.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[640px] w-full text-sm">
              <thead><tr><th class="${th}">Grade</th><th class="${th}">3.0 mph METs</th><th class="${th}">= flat run</th><th class="${th}">3.5 mph METs</th><th class="${th}">= flat run</th><th class="${th}">4.0 mph METs &dagger;</th><th class="${th}">= flat run</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>0%</strong></td><td class="${td}">3.3</td><td class="${td}">walk</td><td class="${td}">3.7</td><td class="${td}">walk</td><td class="${td}">4.1</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>1%</strong></td><td class="${td}">3.7</td><td class="${td}">walk</td><td class="${td}">4.2</td><td class="${td}">walk</td><td class="${td}">4.6</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>2%</strong></td><td class="${td}">4.1</td><td class="${td}">walk</td><td class="${td}">4.6</td><td class="${td}">walk</td><td class="${td}">5.2</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>3%</strong></td><td class="${td}">4.5</td><td class="${td}">walk</td><td class="${td}">5.1</td><td class="${td}">walk</td><td class="${td}">5.7</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>4%</strong></td><td class="${td}">5.0</td><td class="${td}">walk</td><td class="${td}">5.6</td><td class="${td}">walk</td><td class="${td}">6.3</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>5%</strong></td><td class="${td}">5.4</td><td class="${td}">walk</td><td class="${td}">6.1</td><td class="${td}">walk</td><td class="${td}">6.8</td><td class="${td}">walk</td></tr>
                <tr><td class="${td}"><strong>6%</strong></td><td class="${td}">5.8</td><td class="${td}">walk</td><td class="${td}">6.6</td><td class="${td}">walk</td><td class="${td}">7.4</td><td class="${td}">14:25 *</td></tr>
                <tr><td class="${td}"><strong>7%</strong></td><td class="${td}">6.2</td><td class="${td}">walk</td><td class="${td}">7.1</td><td class="${td}">walk</td><td class="${td}">7.9</td><td class="${td}">13:16 *</td></tr>
                <tr><td class="${td}"><strong>8%</strong></td><td class="${td}">6.6</td><td class="${td}">walk</td><td class="${td}">7.5</td><td class="${td}">14:03 *</td><td class="${td}">8.5</td><td class="${td}">12:18 *</td></tr>
                <tr><td class="${td}"><strong>9%</strong></td><td class="${td}">7.0</td><td class="${td}">walk</td><td class="${td}">8.0</td><td class="${td}">13:05 *</td><td class="${td}">9.0</td><td class="${td}">11:27</td></tr>
                <tr><td class="${td}"><strong>10%</strong></td><td class="${td}">7.4</td><td class="${td}">14:17 *</td><td class="${td}">8.5</td><td class="${td}">12:15 *</td><td class="${td}">9.6</td><td class="${td}">10:43</td></tr>
                <tr><td class="${td}"><strong>11%</strong></td><td class="${td}">7.8</td><td class="${td}">13:25 *</td><td class="${td}">9.0</td><td class="${td}">11:30</td><td class="${td}">10.1</td><td class="${td}">10:04</td></tr>
                <tr><td class="${td}"><strong>12%</strong></td><td class="${td}">8.3</td><td class="${td}">12:39 *</td><td class="${td}">9.5</td><td class="${td}">10:51</td><td class="${td}">10.7</td><td class="${td}">9:30</td></tr>
                <tr><td class="${td}"><strong>13%</strong></td><td class="${td}">8.7</td><td class="${td}">11:59</td><td class="${td}">10.0</td><td class="${td}">10:16</td><td class="${td}">11.2</td><td class="${td}">8:59</td></tr>
                <tr><td class="${td}"><strong>14%</strong></td><td class="${td}">9.1</td><td class="${td}">11:22</td><td class="${td}">10.4</td><td class="${td}">9:44</td><td class="${td}">11.8</td><td class="${td}">8:31</td></tr>
                <tr><td class="${td}"><strong>15%</strong></td><td class="${td}">9.5</td><td class="${td}">10:49</td><td class="${td}">10.9</td><td class="${td}">9:16</td><td class="${td}">12.3</td><td class="${td}">8:06</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-sm text-gray-500">
            "walk" means the cost is lower than a jog of about 4 mph, so there is no sensible flat
            running equivalent. * Between 4 and 5 mph the running equation applies only to a true
            jog. &dagger; The ACSM walking equation is intended for about 1.9 to 3.7 mph, so the
            4.0 mph columns are an extrapolation.
          </p>
          <p>
            The useful landmarks: a 3 mph walk crosses 6 METs between 6 and 7% grade (5.8 and 6.2 METs),
            the level the US Physical Activity Guidelines class as vigorous. At 10% it reaches about
            7.4 METs, the cost of a flat jog at about 4.2 mph (14:17 per mile). By 13% it matches
            a 12:00 flat mile, and at 15% it is roughly a 10:49 mile. A brisk 3.5 mph walk gets
            there sooner: about 8.5 METs at 10%, roughly a 12:15 flat mile, and about 10.9 METs
            at 15%.
          </p>
          <p>
            These figures agree with our other pages: at 3 mph, 12% costs about two and a half
            times as much as walking on the flat, and 10% is comfortably vigorous. For the
            bigger trade-offs of impact, joints and training effect, see
            <a href="/incline-walking-vs-running/" class="text-[#0F62FE] font-medium">incline walking vs running</a>.
          </p>`,
    },
    {
      id: 'match-flat-pace',
      heading: 'What Speed to Set on an Incline to Match Your Flat Pace',
      html: `          <p>
            The reverse question is just as common: your plan says to run an easy 10:00 mile or a
            tempo at 8:00, and you want to do it on a hill without making the session harder. Divide
            the flat speed by (1 + 4.5 &times; grade). The table gives the treadmill speed in mph,
            rounded to the 0.1 mph steps a console uses.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[680px] w-full text-sm">
              <thead><tr><th class="${th}">Flat pace to match</th><th class="${th}">1%</th><th class="${th}">2%</th><th class="${th}">4%</th><th class="${th}">6%</th><th class="${th}">8%</th><th class="${th}">10%</th><th class="${th}">12%</th><th class="${th}">15%</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>12:00 (5.0 mph)</strong></td><td class="${td}">4.8</td><td class="${td}">4.6</td><td class="${td}">4.2</td><td class="${td}">3.9</td><td class="${td}">3.7</td><td class="${td}">3.4</td><td class="${td}">3.2</td><td class="${td}">3.0</td></tr>
                <tr><td class="${td}"><strong>11:00 (5.5 mph)</strong></td><td class="${td}">5.2</td><td class="${td}">5.0</td><td class="${td}">4.6</td><td class="${td}">4.3</td><td class="${td}">4.0</td><td class="${td}">3.8</td><td class="${td}">3.5</td><td class="${td}">3.3</td></tr>
                <tr><td class="${td}"><strong>10:00 (6.0 mph)</strong></td><td class="${td}">5.7</td><td class="${td}">5.5</td><td class="${td}">5.1</td><td class="${td}">4.7</td><td class="${td}">4.4</td><td class="${td}">4.1</td><td class="${td}">3.9</td><td class="${td}">3.6</td></tr>
                <tr><td class="${td}"><strong>9:00 (6.7 mph)</strong></td><td class="${td}">6.4</td><td class="${td}">6.1</td><td class="${td}">5.6</td><td class="${td}">5.2</td><td class="${td}">4.9</td><td class="${td}">4.6</td><td class="${td}">4.3</td><td class="${td}">4.0</td></tr>
                <tr><td class="${td}"><strong>8:30 (7.1 mph)</strong></td><td class="${td}">6.8</td><td class="${td}">6.5</td><td class="${td}">6.0</td><td class="${td}">5.6</td><td class="${td}">5.2</td><td class="${td}">4.9</td><td class="${td}">4.6</td><td class="${td}">4.2</td></tr>
                <tr><td class="${td}"><strong>8:00 (7.5 mph)</strong></td><td class="${td}">7.2</td><td class="${td}">6.9</td><td class="${td}">6.4</td><td class="${td}">5.9</td><td class="${td}">5.5</td><td class="${td}">5.2</td><td class="${td}">4.9</td><td class="${td}">4.5</td></tr>
                <tr><td class="${td}"><strong>7:30 (8.0 mph)</strong></td><td class="${td}">7.7</td><td class="${td}">7.3</td><td class="${td}">6.8</td><td class="${td}">6.3</td><td class="${td}">5.9</td><td class="${td}">5.5</td><td class="${td}">5.2</td><td class="${td}">4.8</td></tr>
                <tr><td class="${td}"><strong>7:00 (8.6 mph)</strong></td><td class="${td}">8.2</td><td class="${td}">7.9</td><td class="${td}">7.3</td><td class="${td}">6.7</td><td class="${td}">6.3</td><td class="${td}">5.9</td><td class="${td}">5.6</td><td class="${td}">5.1</td></tr>
                <tr><td class="${td}"><strong>6:30 (9.2 mph)</strong></td><td class="${td}">8.8</td><td class="${td}">8.5</td><td class="${td}">7.8</td><td class="${td}">7.3</td><td class="${td}">6.8</td><td class="${td}">6.4</td><td class="${td}">6.0</td><td class="${td}">5.5</td></tr>
                <tr><td class="${td}"><strong>6:00 (10.0 mph)</strong></td><td class="${td}">9.6</td><td class="${td}">9.2</td><td class="${td}">8.5</td><td class="${td}">7.9</td><td class="${td}">7.4</td><td class="${td}">6.9</td><td class="${td}">6.5</td><td class="${td}">6.0</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            So a 9:00 easy run (6.7 mph on the flat) becomes 5.6 mph at 4% or 4.6 mph at 10%, and
            an 8:00 tempo (7.5 mph) becomes 6.4 mph at 4%. The lower right of the table
            drops into walking speeds: matching a 12:00 jog at 10% only needs 3.4 mph, at which
            point most people will walk, and the walking equation, which costs grade more
            heavily, takes over. If that happens, you are working harder than the table says, so
            nudge the speed down rather than up.
          </p>
          <p>
            This is the logic behind an equal-effort hill session: keep the effort of your flat
            run and swap some of the speed for grade. It trains the climbing muscles and spreads
            the load differently, without turning an easy day into a hard one.
          </p>`,
    },
    {
      id: 'walking-targets',
      heading: 'How Much Incline Makes a Walk as Hard as a Jog',
      html: `          <p>
            For walkers, the practical question is the opposite: how steep must I go to reach a
            given effort without running? Solving the walking equation for grade gives the table
            below. The last column shows the flat running pace with the same METs, where one
            exists.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[620px] w-full text-sm">
              <thead><tr><th class="${th}">Target</th><th class="${th}">Grade at 2.5 mph</th><th class="${th}">Grade at 3.0 mph</th><th class="${th}">Grade at 3.5 mph</th><th class="${th}">Same METs as a flat run at</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>4 METs</strong></td><td class="${td}">3.2%</td><td class="${td}">1.7%</td><td class="${td}">0.7%</td><td class="${td}">below jogging speed</td></tr>
                <tr><td class="${td}"><strong>5 METs</strong></td><td class="${td}">6.1%</td><td class="${td}">4.1%</td><td class="${td}">2.7%</td><td class="${td}">below jogging speed</td></tr>
                <tr><td class="${td}"><strong>6 METs</strong></td><td class="${td}">9.0%</td><td class="${td}">6.5%</td><td class="${td}">4.8%</td><td class="${td}">below jogging speed</td></tr>
                <tr><td class="${td}"><strong>7 METs</strong></td><td class="${td}">11.9%</td><td class="${td}">9.0%</td><td class="${td}">6.9%</td><td class="${td}">below jogging speed</td></tr>
                <tr><td class="${td}"><strong>8 METs</strong></td><td class="${td}">14.8%</td><td class="${td}">11.4%</td><td class="${td}">9.0%</td><td class="${td}">13:08 *</td></tr>
                <tr><td class="${td}"><strong>9 METs</strong></td><td class="${td}">18% (beyond 15%)</td><td class="${td}">13.8%</td><td class="${td}">11.0%</td><td class="${td}">11:29</td></tr>
                <tr><td class="${td}"><strong>10 METs</strong></td><td class="${td}">21% (beyond 15%)</td><td class="${td}">16% (beyond 15%)</td><td class="${td}">13.1%</td><td class="${td}">10:13</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-sm text-gray-500">
            Grades are the ACSM walking-equation estimate; "beyond 15%" means the target needs more
            grade than most treadmills offer at that speed. * Between 4 and 5 mph the running
            equation applies only to a true jog.
          </p>
          <p>
            Read across the 8-MET row: 3 mph at about 11.4%, or 3.5 mph at 9%, costs about the
            same as a flat jog at roughly 13 minutes per mile. That is the arithmetic behind the
            popular steep-walk workouts. It also shows the limit: at a slow 2.5 mph, even 15%
            only just reaches 8 METs, so for walkers who want running-level effort, a little more
            speed helps as much as more grade.
          </p>
          <p>
            One reason incline walking feels harder than its METs suggest for some people is
            calf and Achilles load: at 12 to 15% the ankles work at a steep angle for every step.
            Build grade over a few weeks, and keep your hands off the rails so the numbers mean
            what they say.
          </p>`,
    },
    {
      id: 'two-methods',
      heading: 'What Each 1% Is Worth: The ACSM and Minetti Methods Compared',
      html: `          <p>
            The ACSM equation is not the only published answer. Minetti and colleagues measured
            the energy cost of running on a treadmill at grades from &minus;45% to +45% and
            published a fitted curve for the cost of running per metre (<em>Journal of Applied
            Physiology</em>, 2002): C<sub>r</sub> = 155.4i<sup>5</sup> &minus;
            30.4i<sup>4</sup> &minus; 43.3i<sup>3</sup> + 46.3i<sup>2</sup> + 19.5i + 3.6, in
            joules per kilogram per metre, where i is the gradient as a decimal. Dividing
            C<sub>r</sub> at your grade by C<sub>r</sub> on the flat gives a second
            flat-speed factor. Here are both, with the ACSM walking cost for comparison.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[560px] w-full text-sm">
              <thead><tr><th class="${th}">Grade</th><th class="${th}">Degrees</th><th class="${th}">Running: flat-speed factor (ACSM)</th><th class="${th}">Running: flat-speed factor (Minetti 2002)</th><th class="${th}">3 mph walk: oxygen cost vs flat (ACSM)</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>0%</strong></td><td class="${td}">0.0&deg;</td><td class="${td}">1.00&times;</td><td class="${td}">1.00&times;</td><td class="${td}">1.00&times;</td></tr>
                <tr><td class="${td}"><strong>1%</strong></td><td class="${td}">0.6&deg;</td><td class="${td}">1.04&times;</td><td class="${td}">1.06&times;</td><td class="${td}">1.13&times;</td></tr>
                <tr><td class="${td}"><strong>2%</strong></td><td class="${td}">1.1&deg;</td><td class="${td}">1.09&times;</td><td class="${td}">1.11&times;</td><td class="${td}">1.25&times;</td></tr>
                <tr><td class="${td}"><strong>3%</strong></td><td class="${td}">1.7&deg;</td><td class="${td}">1.14&times;</td><td class="${td}">1.17&times;</td><td class="${td}">1.38&times;</td></tr>
                <tr><td class="${td}"><strong>4%</strong></td><td class="${td}">2.3&deg;</td><td class="${td}">1.18&times;</td><td class="${td}">1.24&times;</td><td class="${td}">1.50&times;</td></tr>
                <tr><td class="${td}"><strong>5%</strong></td><td class="${td}">2.9&deg;</td><td class="${td}">1.23&times;</td><td class="${td}">1.30&times;</td><td class="${td}">1.63&times;</td></tr>
                <tr><td class="${td}"><strong>6%</strong></td><td class="${td}">3.4&deg;</td><td class="${td}">1.27&times;</td><td class="${td}">1.37&times;</td><td class="${td}">1.75&times;</td></tr>
                <tr><td class="${td}"><strong>7%</strong></td><td class="${td}">4.0&deg;</td><td class="${td}">1.31&times;</td><td class="${td}">1.44&times;</td><td class="${td}">1.88&times;</td></tr>
                <tr><td class="${td}"><strong>8%</strong></td><td class="${td}">4.6&deg;</td><td class="${td}">1.36&times;</td><td class="${td}">1.51&times;</td><td class="${td}">2.00&times;</td></tr>
                <tr><td class="${td}"><strong>9%</strong></td><td class="${td}">5.1&deg;</td><td class="${td}">1.41&times;</td><td class="${td}">1.58&times;</td><td class="${td}">2.13&times;</td></tr>
                <tr><td class="${td}"><strong>10%</strong></td><td class="${td}">5.7&deg;</td><td class="${td}">1.45&times;</td><td class="${td}">1.66&times;</td><td class="${td}">2.25&times;</td></tr>
                <tr><td class="${td}"><strong>11%</strong></td><td class="${td}">6.3&deg;</td><td class="${td}">1.50&times;</td><td class="${td}">1.73&times;</td><td class="${td}">2.38&times;</td></tr>
                <tr><td class="${td}"><strong>12%</strong></td><td class="${td}">6.8&deg;</td><td class="${td}">1.54&times;</td><td class="${td}">1.81&times;</td><td class="${td}">2.50&times;</td></tr>
                <tr><td class="${td}"><strong>13%</strong></td><td class="${td}">7.4&deg;</td><td class="${td}">1.58&times;</td><td class="${td}">1.89&times;</td><td class="${td}">2.63&times;</td></tr>
                <tr><td class="${td}"><strong>14%</strong></td><td class="${td}">8.0&deg;</td><td class="${td}">1.63&times;</td><td class="${td}">1.98&times;</td><td class="${td}">2.76&times;</td></tr>
                <tr><td class="${td}"><strong>15%</strong></td><td class="${td}">8.5&deg;</td><td class="${td}">1.67&times;</td><td class="${td}">2.06&times;</td><td class="${td}">2.88&times;</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            At low grades the two methods nearly agree: 1.09&times; against 1.11&times; at 2%.
            They diverge as the hill steepens. At 10% the Minetti curve rates a run about 66%
            more expensive than the flat, the ACSM equation 45%. At 15% the gap is 2.06&times;
            against 1.67&times;. The walking column is a different measure, total oxygen cost
            relative to a flat 3 mph walk, and it shows why grade punishes walkers more than
            runners in percentage terms.
          </p>
          <p>
            Applied to real speeds, the difference looks like this. Each cell shows the
            equivalent flat pace by Minetti first and ACSM second.
          </p>
          <div class="not-prose overflow-x-auto my-8">
            <table class="min-w-[720px] w-full text-sm">
              <thead><tr><th class="${th}">Treadmill speed</th><th class="${th}">2%</th><th class="${th}">4%</th><th class="${th}">6%</th><th class="${th}">8%</th><th class="${th}">10%</th><th class="${th}">12%</th><th class="${th}">15%</th></tr></thead>
              <tbody>
                <tr><td class="${td}"><strong>5.0 mph (12:00)</strong></td><td class="${td}">10:47 / 11:01</td><td class="${td}">9:42 / 10:10</td><td class="${td}">8:46 / 9:27</td><td class="${td}">7:57 / 8:49</td><td class="${td}">7:14 / 8:17</td><td class="${td}">6:37 / 7:48</td><td class="${td}">5:49 / 7:10</td></tr>
                <tr><td class="${td}"><strong>6.0 mph (10:00)</strong></td><td class="${td}">8:59 / 9:10</td><td class="${td}">8:05 / 8:28</td><td class="${td}">7:18 / 7:52</td><td class="${td}">6:38 / 7:21</td><td class="${td}">6:02 / 6:54</td><td class="${td}">5:31 / 6:30</td><td class="${td}">4:51 / 5:58</td></tr>
                <tr><td class="${td}"><strong>7.0 mph (8:34)</strong></td><td class="${td}">7:42 / 7:52</td><td class="${td}">6:56 / 7:16</td><td class="${td}">6:16 / 6:45</td><td class="${td}">5:41 / 6:18</td><td class="${td}">5:10 / 5:55</td><td class="${td}">4:44 / 5:34</td><td class="${td}">4:10 / 5:07</td></tr>
                <tr><td class="${td}"><strong>8.0 mph (7:30)</strong></td><td class="${td}">6:44 / 6:53</td><td class="${td}">6:04 / 6:21</td><td class="${td}">5:29 / 5:54</td><td class="${td}">4:58 / 5:31</td><td class="${td}">4:31 / 5:10</td><td class="${td}">4:08 / 4:52</td><td class="${td}">3:38 / 4:29</td></tr>
                <tr><td class="${td}"><strong>9.0 mph (6:40)</strong></td><td class="${td}">5:59 / 6:07</td><td class="${td}">5:24 / 5:39</td><td class="${td}">4:52 / 5:15</td><td class="${td}">4:25 / 4:54</td><td class="${td}">4:01 / 4:36</td><td class="${td}">3:41 / 4:20</td><td class="${td}">3:14 / 3:59</td></tr>
                <tr><td class="${td}"><strong>10.0 mph (6:00)</strong></td><td class="${td}">5:23 / 5:30</td><td class="${td}">4:51 / 5:05</td><td class="${td}">4:23 / 4:43</td><td class="${td}">3:59 / 4:25</td><td class="${td}">3:37 / 4:08</td><td class="${td}">3:18 / 3:54</td><td class="${td}">2:55 / 3:35</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Which is right? Neither is exact for you. The ACSM equation is a linear rule designed
            for exercise testing and prescription. Minetti's curve was fitted to measurements
            from 10 runners in that study plus earlier data, and it rests on direct
            measurements of running up much steeper grades than the ACSM rule was built for. We use the ACSM figures as the main chart because they
            are the conventional reference and the more conservative estimate. If a grade feels
            harder than the ACSM chart suggests, the Minetti column is a reasonable explanation,
            not a sign that you are unfit.
          </p>`,
    },
    {
      id: 'outdoor-hills',
      heading: 'Treadmill Incline vs Flat Road and Outdoor Hills',
      html: `          <p>
            The charts compare an inclined belt with a flat belt. A flat road is slightly
            different, mainly because outdoors you push through still air. Jones and Doust
            (<em>Journal of Sports Sciences</em>, 1996) found that a 1% treadmill grade most
            accurately matched the oxygen cost of level outdoor running at speeds between 2.92
            and 5.0 metres per second, roughly 6.5 to 11 mph, over runs of about five minutes.
          </p>
          <p>
            So, at those speeds, a practical shortcut: <strong>to read the chart as an outdoor
            road pace, use the column one grade to the left.</strong> If you run 7.5 mph at 5%,
            the 5% cell (6:32) is your equivalent flat-belt pace and the 4% cell (6:47) is closer
            to your equivalent flat-road pace. Below about 6.5 mph the air-resistance effect is
            small enough to ignore.
          </p>
          <p>
            Outdoor hills use the same measure as the treadmill: road and trail grades are rise
            over run in percent, so a 6% road sign and a 6% belt describe the same slope. The
            differences are elsewhere. A real hill eventually ends, usually with a descent that
            the treadmill never makes you run; the surface varies; and a treadmill belt pulls the
            ground under you, which changes how you push off. A 6% treadmill grade held for 20
            minutes is a much longer climb than most runners meet on a road, so it is a good
            strength stimulus but not a like-for-like copy of a hilly course.
          </p>
          <p>
            If you want an hour of treadmill running to resemble a rolling outdoor route, vary
            the grade rather than holding one number. Our
            <a href="/treadmill-hill-workout/" class="text-[#0F62FE] font-medium">treadmill hill workout</a>
            guide has structured sessions.
          </p>`,
    },
    {
      id: 'limits',
      heading: 'Where the Chart Is Wrong',
      html: `          <p>
            An equivalence chart turns a messy physiological question into a tidy grid, so it is
            worth being precise about where it fails.
          </p>
          <ul>
            <li><strong>It describes an average person.</strong> The equations predict typical
            oxygen cost per kilogram. Running economy varies widely between individuals, and
            <a href="/best-treadmills-for-heavy-runners/" class="text-[#0F62FE] font-medium" data-autolink>heavier runners</a>, beginners and people with long or short strides will sit above or
            below the estimate.</li>
            <li><strong>It assumes no handrails.</strong> Holding or leaning on the rails takes
            weight off the legs while the console still shows the full grade. Every cell on this
            page is wrong the moment you grip.</li>
            <li><strong>The walk-to-run gap.</strong> The walking equation is meant for about
            1.9 to 3.7 mph and the running equation for above 5 mph (or slower if truly jogging),
            so the band between, which is exactly where many incline walkers and slow joggers
            train, is covered by neither. Cells in that band are marked.</li>
            <li><strong>Steady state only.</strong> The equations estimate the oxygen cost once
            your breathing has settled, after the first few minutes. They say nothing about
            sprints or very short reps, and where the demand exceeds your aerobic ceiling the
            number is a measure of how hard, not a pace you can hold.</li>
            <li><strong>Known overestimation.</strong> Studies comparing the equations with
            measured oxygen uptake find they can overestimate. Jang and colleagues (2020) found
            the ACSM equation overestimated VO<sub>2</sub>max by 20% in men and 16% in women
            with coronary artery disease during exercise testing. The relative comparisons on
            this page are more robust than any single absolute MET value.</li>
            <li><strong>Calibration.</strong> If your treadmill's speed or incline reads high or
            low, every cell shifts with it. Our guide to
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">checking treadmill speed accuracy</a>
            shows how to time the belt.</li>
          </ul>
          <p>
            None of this makes the chart useless. It makes it a starting setting, to be adjusted
            by heart rate and breathing.
          </p>`,
    },
    {
      id: 'using-it',
      heading: 'How to Use the Incline Pace Chart in a Workout',
      html: `          <p>
            Four ways the chart earns its place in a training week:
          </p>
          <ol>
            <li><strong>Easy run, lower speed.</strong> If faster running bothers your shins or
            knees, drop the speed and add grade to keep the effort. A 10:00 easy run (6 mph)
            becomes 5.1 mph at 4% or 4.7 mph at 6%, by the reverse table.</li>
            <li><strong>Tempo without a fast belt.</strong> A home treadmill that tops out at 8
            or 10 mph can still deliver a fast-effort session: 7 mph at 5% is roughly a 7:00 flat
            mile by the ACSM chart.</li>
            <li><strong>Hill repeats with a known effort.</strong> Choose the grade, then use the
            8 to 15% table to see what flat pace each rep resembles. Keep the reps short where the
            cell is faster than your 5K pace.</li>
            <li><strong>Incline walking as a run substitute.</strong> Use the walking chart: a 3
            to 3.5 mph walk at 10 to 15% sits in the 7 to 11 MET range, comparable to a flat jog,
            with lower impact per step.</li>
          </ol>
          <p>
            Two practical rules apply to all four. First, change one variable at a time: raise
            the grade, hold the speed for a few minutes, and see how your breathing responds
            before you change anything else. Second, keep the console's pace and your
            equivalent pace separate in your log, because your watch and app will record the
            belt pace, not the effort. If your machine's incline is listed in levels rather than
            percent, the console figure may not be a grade at all; check the manual before
            reading it against this chart.
          </p>
          <p>
            For the time-and-distance side of a session, such as how long a mile takes at a given
            speed, the incline makes no difference: 7% incline at 1.5 mph is still a 40-minute
            mile, and 3 mph at 12% is still a 20-minute mile. Only the work changes.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is a treadmill pace chart with incline?',
      a: `It is a chart that shows how hard a given treadmill speed is at each grade, expressed as the flat pace with the same effort. On this page every cell is calculated from the ACSM running equation, under which each 1% of grade is worth about 4.5% more flat speed. For example, 6 mph at 5% is about an 8:10 flat mile.`,
    },
    {
      q: 'Does incline change your pace on a treadmill?',
      a: `No. The pace on the console depends only on belt speed: 6 mph is a 10:00 mile at 0% or 15%. What incline changes is the work you do, because you are lifting your body as well as moving forward. That is why the equivalent flat pace on this chart is faster than the console pace.`,
    },
    {
      q: 'How do you calculate running mph based on incline?',
      a: `Multiply your treadmill speed by (1 + 4.5 × grade), with grade as a decimal. That gives the flat speed with the same oxygen cost by the ACSM running equation. For 7 mph at 4%: 7 × 1.18 = 8.26 mph, which is about a 7:16 flat mile. Divide 60 by the result to get minutes per mile.`,
    },
    {
      q: 'What treadmill incline equals outdoor running?',
      a: `About 1%. Jones and Doust (1996) found a 1% grade matched the oxygen cost of level outdoor running at roughly 6.5 to 11 mph, mainly by making up for the missing air resistance. At slower speeds the difference is small. To read this page's chart as an outdoor road pace at those speeds, use the column one grade to the left.`,
    },
    {
      q: 'Is walking at 3 mph on 12% incline the same as running?',
      a: `In energy cost it comes close to a slow jog. By the ACSM walking equation, 3 mph at 12% is about 8.3 METs, roughly the cost of a flat jog at about 4.7 mph (a 12:39 mile). At 15% it is about 9.5 METs, close to a 10:49 flat mile. Impact and training effect still differ from running.`,
    },
    {
      q: 'How accurate is an incline equivalent pace chart?',
      a: `It is a reasonable average, not a personal measurement. A second published method (Minetti and colleagues, 2002) rates steep grades more costly than the ACSM equation, for example 1.66 times flat speed at 10% rather than 1.45. Body weight, running economy, handrail use and machine calibration all move the true figure, so confirm with heart rate.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Incline Pace Charts',
  mistakesIntro: `Each of these makes the chart look wrong when the chart is not the problem.`,
  mistakes: [
    {
      title: 'Logging the equivalent pace as your real pace',
      body: `The belt moved at the console pace. A 10:00 mile at 10% is still a 10:00 mile in distance and time; the 6:54 figure is an effort estimate. Log both, clearly labelled, or your mileage and race predictions will drift. Compare like with like: incline sessions with incline sessions.`,
    },
    {
      title: 'Holding the rails at steep grades',
      body: `Every cell assumes you carry your own weight. Gripping or leaning on the handrails at 10 to 15% can remove a large share of the work while the console keeps showing the grade. If you cannot walk or run the grade hands-free, drop it by 2 to 3% until you can.`,
    },
    {
      title: 'Treating the steep cells as paces to hold',
      body: `An equivalent flat pace of 4:30 a mile does not mean you can run at that effort for a mile. The equation estimates steady-state oxygen cost, and at fast speeds on steep grades the demand is beyond most people's aerobic ceiling. Use those combinations for short reps with full recoveries.`,
    },
    {
      title: 'Using the running table for a walk',
      body: `At walking speeds the walking equation applies, and it charges grade twice as heavily. Reading 3.5 mph at 12% from the running table underestimates the cost. Use the walking chart for anything you walk, and the running charts only for genuine jogging and running.`,
    },
  ],
  relatedHeading: 'Related Pace and Incline Guides',
  related: [
    {
      kicker: 'Parent Guide',
      title: 'Treadmill Speed Chart',
      blurb: 'Every speed from 2 to 12 mph in minutes per mile and km/h, with race-goal speeds.',
      url: '/treadmill-pace-and-speed-chart/',
    },
    {
      kicker: 'Grade',
      title: 'Treadmill Incline: Percent vs Degrees',
      blurb: 'Why 15% is only 8.5 degrees, and how to convert any setting.',
      url: '/treadmill-incline-percent-vs-degrees/',
    },
    {
      kicker: 'Steep Walking',
      title: 'What Is 12 Incline on a Treadmill?',
      blurb: 'What the most common steep setting means in degrees, height and effort.',
      url: '/what-is-12-incline-on-a-treadmill/',
    },
    {
      kicker: 'Compare',
      title: 'Incline Walking vs Running',
      blurb: 'Calories, impact and training effect, and when each makes more sense.',
      url: '/incline-walking-vs-running/',
    },
    {
      kicker: 'Effort',
      title: 'What Are METs on a Treadmill?',
      blurb: 'The unit behind the walking chart, and what the console figure means.',
      url: '/what-are-mets-on-a-treadmill/',
    },
    {
      kicker: 'Workouts',
      title: 'Treadmill Hill Workout',
      blurb: 'Structured incline sessions for walkers and runners.',
      url: '/treadmill-hill-workout/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Incline leaves the pace on the console unchanged and raises the
            effort: by the ACSM running equation, each 1% of grade is worth about 4.5% more flat
            speed.</strong> Equivalent flat pace = 60 &divide; (mph &times; (1 + 4.5 &times;
            grade)), so 6 mph at 5% is roughly an 8:10 flat mile and at 10% roughly a 6:54.`,
    `For walks, use the walking chart: 3 mph at 10 to 15% is about 7.4 to 9.5 METs, comparable
            to a slow flat jog. Treat every figure as an average estimate, keep your hands off the
            rails, and let heart rate settle the difference. For speed-to-pace conversion on the
            flat, see the
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#5AA9FF] font-bold no-underline">treadmill speed chart</a>.`,
  ],
};
