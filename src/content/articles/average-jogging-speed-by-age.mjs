const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'average-jogging-speed-by-age',
  title: 'Average Jogging Speed by Age on a Treadmill: 5.1 to 7.3 mph',
  description:
    'Recreational 10K runners averaged 7.3 mph (men) and 6.1 mph (women) at 18-23, falling to 5.8 and 5.1 mph at 65+. Easy treadmill jogs sit slower than that.',
  crumbLabel: 'Average Jogging Speed by Age',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Training',
  updated: 'December 2026',
  updatedLong: 'December 23, 2026',
  published: '2026-12-22',
  modified: '2026-12-23',
  socialProof: '1.1k',
  h1: ['Average Jogging Speed by Age', 'on a Treadmill'],
  standfirst:
    'In a study of 16,315 recreational 10K runners in Oslo, the average race pace fell from about 7.3 mph for men and 6.1 mph for women aged 18 to 23 to about 5.8 and 5.1 mph at 65 and over. Those are race averages; an easy treadmill jog is slower, and the talk test tells you how much.',
  ctas: [
    { label: 'Speeds by Age', href: '#speeds-by-age' },
    { label: 'Find Your Jogging Pace', href: '#find-your-pace' },
  ],
  tags: ['average jogging speed by age', 'average running speed by age', 'jogging pace by age', 'treadmill jogging speed', 'talk test'],
  stickyCta: { text: 'See Jogging Speeds by Age', link: '#speeds-by-age' },
  lead: `People search for an average jogging speed by age because they want a yardstick: is 5 mph
          slow for a 45-year-old, is 6 mph realistic at 60, what should the console say when the
          belt is set to "a jog"? There is no official table, and most charts online do not say
          where their numbers come from. What does exist is published research on thousands of
          ordinary race finishers, broken down by age group. This page uses only those studies,
          names each one, converts their paces to treadmill miles per hour, and then explains why
          your everyday easy jog should sit below them.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Among recreational 10K runners, the average race pace slows from about 7.3 mph
            (8:16 per mile) for men and 6.1 mph (9:55 per mile) for women aged 18 to 23, to about
            5.8 mph (10:23) for men and 5.1 mph (11:42) for women aged 65 and over.</strong> Those
            figures come from 16,315 finishers of the Oslo 10K between 2015 and 2018 (Cuk and
            colleagues, <em>Medicina</em>, 2021), converted from minutes per kilometre. An easy,
            conversational jog on a treadmill is slower than race pace for almost everyone.
          </p>
          <ul>
            <li><strong>20s and 30s:</strong> 10K race averages of about 6.0 to 6.1 mph for women
            and 6.9 to 7.3 mph for men in the Oslo data.</li>
            <li><strong>40s and early 50s:</strong> about 5.7 to 5.8 mph for women and 6.6 to 6.9
            mph for men.</li>
            <li><strong>55 to 64:</strong> about 5.3 to 5.4 mph for women and 6.2 to 6.4 mph for
            men.</li>
            <li><strong>65 and over:</strong> about 5.1 mph for women and 5.8 mph for men.</li>
            <li><strong>Slowest jog:</strong> the speed at which people switch from walking to
            running was about 4.3 to 4.4 mph in a 2010 study, and it was much the same in adults
            averaging 24 and 64 years old.</li>
          </ul>
          <p>
            So for most people a comfortable treadmill jog sits somewhere between that switch
            point of a little over 4 mph and the race average for their age group. Where you land
            depends far more on training than on birthday. If you are new to vigorous exercise or
            have a heart, lung, joint or metabolic condition, talk to your doctor before you start
            jogging. If you are still at the walking stage, our guide on
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed should I walk on a treadmill</a>
            covers easy, brisk and fast walking speeds and the point where a walk turns into a jog.
          </p>`,
    },
    {
      id: 'speeds-by-age',
      heading: 'Average Jogging Speed by Age: 10K Data From 16,315 Runners',
      html: `          <p>
            The most useful age-by-age running data for everyday joggers comes from mass road
            races, because they are full of ordinary people rather than athletes. A 10K is the
            closest fit: long enough that nobody sprints it, short enough that plenty of casual
            runners enter. Ivan Cuk, Pantelis Nikolaidis, Elias Villiger and Beat Knechtle
            analysed the official results of the Oslo 10K from 2015 to 2018 (9,932 women and 6,383
            men) and published the average pace of each age group, for the first half, the second
            half and the whole race. The table below takes their whole-race averages and converts
            them into the units a treadmill console shows.
           If the number on the console looks alarming at an easy pace, our guide to <a href="/heart-rate-too-high-on-treadmill/" class="text-[#0F62FE] font-medium">why your heart rate is so high on the treadmill</a> covers the nine common causes, from a warm room with no fan to a misreading <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium" data-autolink>grip sensor</a>, and when to stop.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Age group</th>
                <th class="${th}">Women: mph (min/mile)</th>
                <th class="${th}">Women: avg 10K time</th>
                <th class="${th}">Men: mph (min/mile)</th>
                <th class="${th}">Men: avg 10K time</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">18 to 23</td><td class="${td}">6.1 mph (9:55)</td><td class="${td}">61:36</td><td class="${td}">7.3 mph (8:16)</td><td class="${td}">51:19</td></tr>
              <tr><td class="${td}">24 to 34</td><td class="${td}">6.0 mph (10:01)</td><td class="${td}">62:14</td><td class="${td}">7.0 mph (8:32)</td><td class="${td}">53:01</td></tr>
              <tr><td class="${td}">35 to 39*</td><td class="${td}">5.9 mph (10:13)</td><td class="${td}">63:32</td><td class="${td}">6.9 mph (8:40)</td><td class="${td}">53:51</td></tr>
              <tr><td class="${td}">40 to 44</td><td class="${td}">5.8 mph (10:20)</td><td class="${td}">64:11</td><td class="${td}">6.9 mph (8:42)</td><td class="${td}">54:03</td></tr>
              <tr><td class="${td}">45 to 49</td><td class="${td}">5.8 mph (10:22)</td><td class="${td}">64:24</td><td class="${td}">6.7 mph (9:00)</td><td class="${td}">55:53</td></tr>
              <tr><td class="${td}">50 to 54</td><td class="${td}">5.7 mph (10:32)</td><td class="${td}">65:24</td><td class="${td}">6.6 mph (9:09)</td><td class="${td}">56:52</td></tr>
              <tr><td class="${td}">55 to 59</td><td class="${td}">5.4 mph (11:08)</td><td class="${td}">69:11</td><td class="${td}">6.4 mph (9:25)</td><td class="${td}">58:28</td></tr>
              <tr><td class="${td}">60 to 64</td><td class="${td}">5.3 mph (11:19)</td><td class="${td}">70:17</td><td class="${td}">6.2 mph (9:41)</td><td class="${td}">60:13</td></tr>
              <tr><td class="${td}">65 and over</td><td class="${td}">5.1 mph (11:42)</td><td class="${td}">72:39</td><td class="${td}">5.8 mph (10:23)</td><td class="${td}">64:31</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Cuk I, Nikolaidis PT, Villiger E, Knechtle B. "Pacing in Long-Distance Running:
            Sex and Age Differences in 10-km Race and Marathon", <em>Medicina</em>, 2021, Table 1
            (whole-race mean pace in min/km). The conversions to mph, minutes per mile and 10K time
            are our own arithmetic. *The paper labels this band "34–39".
          </p>
          <p>
            <strong>What the table shows.</strong> The decline is gentle through the forties and
            steeper after the mid-fifties. Between the 18-to-23 group and the 50-to-54 group, the
            average woman slowed by about 0.4 mph and the average man by about 0.7 mph. From
            50 to 54 to 60 to 64 it fell by about another 0.4 mph for both sexes. At every age the men's
            average was faster, by about 0.7 to 1.2 mph.
          </p>
          <p>
            <strong>What it does not show.</strong> These are averages of very different people.
            The standard deviation in every group was more than a minute per kilometre, which is
            roughly 1.7 to 2.1 minutes per mile. In plain terms, the age groups overlap heavily:
            plenty of older runners finished ahead of plenty of younger ones. The
            table describes a crowd, not you.
          </p>
          <p>
            <strong>Race pace is not jogging pace.</strong> Everyone in the table was racing, with
            a bib, a crowd and a finish clock. The same people on an ordinary Tuesday jog would
            mostly run slower. The studies here do not measure how much slower, so we do not put a
            number on it; the section on finding your own pace shows how to work it out for
            yourself. For a full speed-to-pace conversion beyond this table, see our
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill pace and speed chart</a>.
          </p>
          <p>
            <strong>People slowed during the race, too.</strong> Both men and women ran the second
            half of the 10K more slowly than the first in every age group. For a 65-plus woman the
            average went from 7:03.6 per kilometre in the first half to 7:28.2 in the second; for
            a man aged 18 to 23, from 5:03.1 to 5:12.7. That fade is part of the averages above,
            which is one more reason to treat them as a whole-race figure rather than a steady
            cruising speed.
          </p>`,
    },
    {
      id: 'marathon-data',
      heading: 'What Half-Marathon and Marathon Data Add',
      html: `          <p>
            Longer races give a second view of the same pattern, from runners who train more
            seriously. Three studies are worth knowing, because each answers a slightly different
            question.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Stockholm Marathon: the age curve for 312,342 men</h3>
          <p>
            Niklas Lehto of Luleå University of Technology analysed every male finisher of the
            Stockholm Marathon from 1979 to 2014, 312,342 runners in all (<em>Journal of Sport and
            Health Science</em>, 2016). The average finishing time at each age followed a smooth
            U-shaped curve. The fastest average came at 34.3 years, at 234.8 minutes, and the
            published model adds about 0.042 minutes multiplied by the square of the number of
            years you are from that age. Ten years either side of the peak, at 24 or 44, the
            average was only about 4.2 minutes slower, a change of 1.8%. Age explained just 4.5%
            of the variation in finishing times; the author concluded that other factors, such as
            training, affect performance more.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Age</th>
                <th class="${th}">Model average marathon time</th>
                <th class="${th}">Average pace (min/mile)</th>
                <th class="${th}">Treadmill speed</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">20</td><td class="${td}">about 4 h 03 min</td><td class="${td}">9:17</td><td class="${td}">about 6.5 mph</td></tr>
              <tr><td class="${td}">30</td><td class="${td}">about 3 h 56 min</td><td class="${td}">8:59</td><td class="${td}">about 6.7 mph</td></tr>
              <tr><td class="${td}">40</td><td class="${td}">about 3 h 56 min</td><td class="${td}">9:00</td><td class="${td}">about 6.7 mph</td></tr>
              <tr><td class="${td}">50</td><td class="${td}">about 4 h 05 min</td><td class="${td}">9:21</td><td class="${td}">about 6.4 mph</td></tr>
              <tr><td class="${td}">60</td><td class="${td}">about 4 h 23 min</td><td class="${td}">10:01</td><td class="${td}">about 6.0 mph</td></tr>
              <tr><td class="${td}">70</td><td class="${td}">about 4 h 48 min</td><td class="${td}">11:00</td><td class="${td}">about 5.5 mph</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Lehto N, "Effects of age on marathon finishing time among male amateur runners
            in Stockholm Marathon 1979–2014", <em>J Sport Health Sci</em>, 2016. The times are our
            own calculation from the paper's published curve (peak 234.8 minutes at 34.3 years,
            quadratic term 0.042), which was fitted to runners aged 18 to 75. Men only; the study
            did not include women.
          </p>
          <p>
            Notice that these marathon paces are close to, and at some ages faster than, the Oslo
            10K averages, even though a marathon is four times as long. That is not a mistake. A
            marathon field is a self-selected group of people who trained for months; a 10K field
            includes many more occasional runners. It is a good illustration of why "average
            speed by age" depends heavily on who is being averaged.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Ljubljana half marathon: youngest vs oldest</h3>
          <p>
            Pantelis Nikolaidis, Ivan Cuk, Thomas Rosemann and Beat Knechtle looked at the 2017
            Ljubljana half marathon and marathon (<em>International Journal of Environmental
            Research and Public Health</em>, 2019). Across 7,258 half-marathon finishers, the
            under-25 group was fastest at 3.08 metres per second (about 6.9 mph) and the over-54
            group slowest at 2.89 m/s (about 6.5 mph). By sex, women under 25 averaged 2.83 m/s
            (about 6.3 mph, 9:29 per mile) and women over 54 averaged 2.63 m/s (about 5.9 mph,
            10:12); men under 25 averaged 3.25 m/s (about 7.3 mph, 8:15) and men over 54 averaged
            2.99 m/s (about 6.7 mph, 8:58). The authors describe the effect of age group on speed
            as small.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">GöteborgsVarvet: when the average runner is fastest</h3>
          <p>
            Beat Knechtle and Pantelis Nikolaidis analysed 138,616 finishers of the GöteborgsVarvet
            half marathon in Sweden from 2014 to 2016 (<em>Research in Sports Medicine</em>, 2018).
            The fastest average times came in women under 35 and aged 35 to 39, and in men aged 35
            to 39. That matches the Stockholm finding: among recreational runners, the late thirties
            are not a decline, and the twenties are not automatically the peak.
          </p>
          <p>
            <strong>The common thread.</strong> In every one of these data sets the oldest group
            was the slowest on average, but the gap from the fastest group was modest, a few tenths
            of a mile per hour to about a mile per hour, and much smaller than the spread between
            runners of the same age.
          </p>`,
    },
    {
      id: 'easy-jog',
      heading: 'Why Your Easy Jog Should Be Slower Than Race Averages',
      html: `          <p>
            The figures above answer "how fast do people of my age run when they race?". Most
            treadmill jogging is not racing. It is a steady 20 to 45 minutes that you want to be
            able to repeat two days later. That calls for a lower speed, and there are two useful
            research markers for where the lower end sits.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The floor: where walking turns into jogging</h3>
          <p>
            Paulo Farinatti and Walace Monteiro measured the walk-run transition speed, the speed
            at which people spontaneously switch from walking to running as a treadmill speeds up,
            in 26 volunteers: a younger group averaging 24 years and an older group averaging 64
            (<em>European Journal of Applied Physiology</em>, 2010). The transition speed was 7.04
            km/h in the younger group and 6.84 km/h in the older group, which is about 4.4 and 4.3
            mph, and the difference was not significant.
          </p>
          <p>
            That is a useful finding for anyone searching by age: <strong>the slowest jog is
            roughly the same at 24 and at 64</strong>, a little over 4 mph. What did differ was the
            cost. When running at that speed, the older group's heart rate, breathing and rating of
            perceived exertion were higher than the younger group's, and their oxygen uptake rose
            more when they switched from walking to running. In other words, the same slow jog was
            relatively harder work for the older adults. That is worth remembering if you are
            starting to jog in your sixties: a speed that a younger person calls easy may already
            be a solid workout for you.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">The ceiling: your age group's race average</h3>
          <p>
            The Oslo and Ljubljana averages are what people of your age and sex held for 10K or a
            half marathon while racing. For an easy jog you would expect to be somewhere below that
            figure, unless you train more than the typical entrant. That gives a sensible working
            window:
          </p>
          <ul>
            <li><strong>Bottom of the window:</strong> about 4 to 4.5 mph, around the walk-run
            transition. Many beginners jog here, often with walking breaks.</li>
            <li><strong>Top of the window:</strong> the 10K average for your age group in the
            first table. If your easy jog is already at or above it, you are fitter than the
            average race entrant your age.</li>
            <li><strong>Where you sit inside it:</strong> decided by the talk test, not by the
            table. This window is our reading of the two data sets, not a figure that any single
            study published.</li>
          </ul>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What the Compendium says about jogging</h3>
          <p>
            The 2024 Adult Compendium of Physical Activities (Herrmann and colleagues, <em>Journal of
            Sport and Health Science</em>, 2024), which lists the energy cost of activities for
            adults aged 19 to 59, gives "jogging, general, self-selected pace" a value of 7.5 <a href="/what-are-mets-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>METs</a>.
            Its running entries include 6.5 METs at 4 to 4.2 mph (13 minutes per mile), 8.5 METs at
            5.0 to 5.2 mph (12 minutes per mile) and 9.3 METs at 6 to 6.3 mph (10 minutes per
            mile). The CDC classes anything at 6.0 METs or more as vigorous, so by that measure even
            a 4 mph jog counts as vigorous activity for an adult of average fitness. A separate
            Older Adult Compendium (Willis and colleagues, 2024) now gives values measured in adults
            aged 60 and over, because their resting metabolic rate is lower.
          </p>`,
    },
    {
      id: 'pace-table',
      heading: 'Treadmill Jogging Pace Table: mph, Minutes per Mile and 5K Time',
      html: `          <p>
            Treadmills in the US show speed in miles per hour, while race results and <a href="/best-running-watches-for-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>running
            watches</a> usually show pace in minutes per mile or per kilometre. The conversion is plain
            arithmetic: 60 divided by the speed in mph gives minutes per mile. The table covers the
            range that the research above suggests most joggers use, from the walk-run switch to a
            brisk recreational race pace.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Treadmill speed</th>
                <th class="${th}">Pace per mile</th>
                <th class="${th}">km/h</th>
                <th class="${th}">Pace per km</th>
                <th class="${th}">5K time</th>
                <th class="${th}">10K time</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">4.0 mph</td><td class="${td}">15:00</td><td class="${td}">6.4</td><td class="${td}">9:19</td><td class="${td}">46:36</td><td class="${td}">1:33:12</td></tr>
              <tr><td class="${td}">4.3 mph</td><td class="${td}">13:57</td><td class="${td}">6.9</td><td class="${td}">8:40</td><td class="${td}">43:21</td><td class="${td}">1:26:42</td></tr>
              <tr><td class="${td}">4.5 mph</td><td class="${td}">13:20</td><td class="${td}">7.2</td><td class="${td}">8:17</td><td class="${td}">41:25</td><td class="${td}">1:22:51</td></tr>
              <tr><td class="${td}">4.8 mph</td><td class="${td}">12:30</td><td class="${td}">7.7</td><td class="${td}">7:46</td><td class="${td}">38:50</td><td class="${td}">1:17:40</td></tr>
              <tr><td class="${td}">5.0 mph</td><td class="${td}">12:00</td><td class="${td}">8.0</td><td class="${td}">7:27</td><td class="${td}">37:17</td><td class="${td}">1:14:34</td></tr>
              <tr><td class="${td}">5.2 mph</td><td class="${td}">11:32</td><td class="${td}">8.4</td><td class="${td}">7:10</td><td class="${td}">35:51</td><td class="${td}">1:11:42</td></tr>
              <tr><td class="${td}">5.5 mph</td><td class="${td}">10:55</td><td class="${td}">8.9</td><td class="${td}">6:47</td><td class="${td}">33:54</td><td class="${td}">1:07:47</td></tr>
              <tr><td class="${td}">5.8 mph</td><td class="${td}">10:21</td><td class="${td}">9.3</td><td class="${td}">6:26</td><td class="${td}">32:08</td><td class="${td}">1:04:17</td></tr>
              <tr><td class="${td}">6.0 mph</td><td class="${td}">10:00</td><td class="${td}">9.7</td><td class="${td}">6:13</td><td class="${td}">31:04</td><td class="${td}">1:02:08</td></tr>
              <tr><td class="${td}">6.2 mph</td><td class="${td}">9:41</td><td class="${td}">10.0</td><td class="${td}">6:01</td><td class="${td}">30:04</td><td class="${td}">1:00:08</td></tr>
              <tr><td class="${td}">6.5 mph</td><td class="${td}">9:14</td><td class="${td}">10.5</td><td class="${td}">5:44</td><td class="${td}">28:41</td><td class="${td}">57:21</td></tr>
              <tr><td class="${td}">6.8 mph</td><td class="${td}">8:49</td><td class="${td}">10.9</td><td class="${td}">5:29</td><td class="${td}">27:25</td><td class="${td}">54:50</td></tr>
              <tr><td class="${td}">7.0 mph</td><td class="${td}">8:34</td><td class="${td}">11.3</td><td class="${td}">5:20</td><td class="${td}">26:38</td><td class="${td}">53:16</td></tr>
              <tr><td class="${td}">7.3 mph</td><td class="${td}">8:13</td><td class="${td}">11.7</td><td class="${td}">5:06</td><td class="${td}">25:32</td><td class="${td}">51:04</td></tr>
              <tr><td class="${td}">7.5 mph</td><td class="${td}">8:00</td><td class="${td}">12.1</td><td class="${td}">4:58</td><td class="${td}">24:51</td><td class="${td}">49:43</td></tr>
            </tbody>
          </table></div>
          <p>
            Times assume a perfectly steady pace for the whole distance. Real runs rarely look like
            that, and the console's distance is only as accurate as its calibration.
          </p>
          <p>
            <strong>How to use it with the age data.</strong> Find your age group's 10K average in
            the first table, then find that speed here. For a 47-year-old woman, the Oslo average
            was about 5.8 mph, a 10:21 mile and a 10K of a little over 64 minutes. If her
            comfortable treadmill jog is 5.0 mph, she is jogging about 0.8 mph under the race
            average for her age, which is a perfectly normal place for an easy run to sit. One
            speed comes up so often that it has its own guide:
            <a href="/what-speed-is-a-10-minute-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed is a 10-minute mile on a treadmill</a>
            (6.0 mph), which also covers km/h consoles.
          </p>`,
    },
    {
      id: 'find-your-pace',
      heading: 'How to Find Your Own Jogging Speed: Talk Test and Effort Scale',
      html: `          <p>
            Averages tell you what is typical. Your own easy jogging speed comes from your body,
            and the simplest way to find it is the talk test that the CDC describes: during
            moderate-intensity activity you can talk but not sing, and during vigorous activity
            you cannot say more than a few words without pausing for breath. The CDC also uses a 0
            to 10 effort scale, where 0 is sitting and 10 is maximal effort; moderate activity is
            a 5 or 6, and vigorous activity begins at 7 or 8.
          </p>
          <p>
            Jogging is listed by the CDC as a vigorous-intensity example. For an easy jog you want
            the bottom of that zone: breathing clearly harder, speaking in short phrases is
            possible, and you could keep going for a long time.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">A 15-minute treadmill test</h3>
          <ol>
            <li><strong>Warm up for 5 minutes</strong> walking at a brisk pace, roughly 3 to 3.5
            mph, at 0 or <a href="/treadmill-vs-running-outside/" class="text-[#0F62FE] font-medium" data-autolink>1% incline</a>.</li>
            <li><strong>Start jogging at 4.0 mph</strong>, or at the speed where walking starts to
            feel awkward. That is near the walk-run transition for most adults.</li>
            <li><strong>Every minute, add 0.2 mph.</strong> At each step, say a sentence out loud
            and rate your effort from 0 to 10.</li>
            <li><strong>Note the speed where you rate it 7</strong> and can still say a short
            phrase without gasping. That is your easy jogging speed for now.</li>
            <li><strong>Note the speed where speaking becomes a few words at a time.</strong> That
            is roughly the top of your vigorous range; you do not need to stay there.</li>
            <li><strong>Walk for 3 to 5 minutes</strong> to cool down before stopping the
            belt.</li>
          </ol>
          <p>
            Compare your easy speed with your age group's average in the Oslo table. If it is well
            below, that is normal for someone who jogs for health rather than races. If it is
            close to or above, you are already fitter than the typical race entrant your age, and
            you probably have room to run your easy days a little slower.
          </p>
          <p>
            Repeat the test every four to six weeks. Changes in your easy speed at the same effort
            are a much better measure of progress than any age table. If you prefer heart-rate
            zones, note that age-based maximum heart rate formulas are estimates and that some
            medicines, including beta blockers, change the heart-rate response to exercise; your
            breathing is a more reliable guide if that applies to you.
          </p>`,
    },
    {
      id: 'treadmill-vs-outdoor',
      heading: 'Is Jogging Speed on a Treadmill the Same as Outdoors?',
      html: `          <p>
            Almost all the age data on this page was collected on roads. On a treadmill there is
            no air resistance and the belt does some of the work of keeping you moving, so a given
            speed can cost slightly less energy than the same speed outside.
          </p>
          <p>
            The best-known test of this is a 1996 study by Andrew Jones and Jonathan Doust in the
            <em>Journal of Sports Sciences</em>. Nine trained male runners ran at six speeds from
            2.92 to 5.0 metres per second (about 6.5 to 11.2 mph) outdoors on a level road and on a
            treadmill at 0%, 1%, 2% and 3% grade, while their oxygen uptake was measured. The
            authors concluded that a 1% treadmill grade most accurately reflected the energy cost
            of outdoor running across that range.
          </p>
          <p>
            Two details matter for joggers. First, the slowest speed in that study was about 6.5
            mph, faster than the average race pace of many age groups in the Oslo table. Second,
            at the two slowest speeds (about 6.5 and 7.4 mph), road running was not significantly
            different from the treadmill at either 0% or 1%. So the 1% rule was tested on trained
            men running at a decent clip; at an easy jog of 4 to 6 mph the difference is likely to
            be small, but the study does not measure it. Our page on
            <a href="/should-you-run-at-1-percent-incline/" class="text-[#0F62FE] font-medium">whether you should run at 1% incline</a>
            covers the rule in more detail.
          </p>
          <p>
            <strong>What this means in practice:</strong> if you want to compare your treadmill
            jog with your age group's road race average, setting 1% is a reasonable habit, and
            it will not make an easy jog meaningfully harder. If you simply want to jog at a
            steady effort, 0% is fine, and the talk test will put you at the right speed
            either way.
          </p>
          <p>
            <strong>The console can be off too.</strong> Treadmill speed is set by the
            manufacturer's calibration rather than measured from your stride, so two machines
            showing 5.5 mph may not be running at exactly the same speed. That matters more for
            comparisons with race data than for training on one machine, where consistency is what
            counts.
          </p>`,
    },
    {
      id: 'by-decade',
      heading: 'Jogging in Your 20s, 40s, 60s and 70s: What Changes',
      html: `          <p>
            The research above gives a clear picture: the average recreational runner gets a
            little slower with each decade, especially after the mid-fifties, but the slowdown is
            small compared with the difference between someone who trains and someone who does
            not. Here is what that means at different ages.
          </p>
          <p>
            <strong>20s and 30s.</strong> In both Stockholm and GöteborgsVarvet the fastest
            average times came in the mid-to-late thirties, not the early twenties. If you are 25
            and slower than the table, it is a training question, not an age one. Start at a
            jog-walk mix if you are new, and let easy speed rise with consistency.
          </p>
          <p>
            <strong>40s and early 50s.</strong> The Oslo averages drop by only a few tenths of a
            mile per hour across this span. Most people who keep jogging will see little change
            from age alone. Recovery between harder sessions is where many runners in this age
            group notice a difference first, so keep easy days genuinely easy.
          </p>
          <p>
            <strong>55 to 64.</strong> The averages fall faster here: in Oslo, about 0.4 mph
            between the 50-to-54 and 60-to-64 groups. A returning runner should expect to jog
            slower than they did decades ago and should build up gradually. The 2010 walk-run
            study is a good reminder that the same speed is relatively harder work in this age
            group, so judge effort by breathing, not by the number you used to see on the
            console.
          </p>
          <p>
            <strong>65 and over.</strong> The CDC's guidelines for adults 65 and older are the same
            150 minutes of moderate or 75 minutes of vigorous activity a week as for younger
            adults, plus muscle strengthening on at least two days and activities that improve
            balance. Jogging is one way to get the vigorous minutes, not a requirement; brisk or
            incline walking counts too. On a treadmill, clip the safety key on, start at a walk,
            and treat any jog as a series of short intervals at first. Our guide to
            <a href="/treadmill-speed-for-seniors/" class="text-[#0F62FE] font-medium">treadmill speed for seniors</a>
            covers walking speeds, starting slowly and when to use incline instead of speed.
          </p>
          <p>
            <strong>At any age, talk to your doctor first</strong> if you are new to vigorous
            exercise, have been inactive for a long time, or have a heart, lung, metabolic or joint
            condition, and stop and get checked if you feel chest pain, unusual breathlessness or
            dizziness. This site reviews equipment; it is not giving medical advice. A doctor or
            physical therapist can tell you what intensity suits you.
          </p>`,
    },
    {
      id: 'how-much',
      heading: 'How Much Jogging Counts Toward Weekly Activity Goals?',
      html: `          <p>
            The CDC's guidance for adults is at least 150 minutes of moderate-intensity activity a
            week, or 75 minutes of vigorous-intensity activity, or an equivalent mix, plus
            muscle-strengthening activity on two or more days. Jogging or running is the CDC's own
            example of vigorous activity, so each minute of jogging counts roughly double a minute
            of brisk walking toward that target.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Weekly plan</th>
                <th class="${th}">Jogging minutes</th>
                <th class="${th}">Brisk walking minutes</th>
                <th class="${th}">Meets the 150/75 guideline?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">3 jogs of 25 minutes</td><td class="${td}">75</td><td class="${td}">0</td><td class="${td}">Yes (75 vigorous)</td></tr>
              <tr><td class="${td}">2 jogs of 20 minutes + 3 walks of 25 minutes</td><td class="${td}">40</td><td class="${td}">75</td><td class="${td}">Yes (40 × 2 + 75 = 155 moderate-equivalent)</td></tr>
              <tr><td class="${td}">5 walk-jog sessions: 10 jog + 15 walk</td><td class="${td}">50</td><td class="${td}">75</td><td class="${td}">Yes (50 × 2 + 75 = 175)</td></tr>
              <tr><td class="${td}">2 jogs of 15 minutes</td><td class="${td}">30</td><td class="${td}">0</td><td class="${td}">Not yet (60 moderate-equivalent)</td></tr>
            </tbody>
          </table></div>
          <p>
            The "two moderate minutes for one vigorous minute" equivalence is the usual way of
            reading the CDC's 150 or 75 minutes; the plans are examples, not prescriptions.
          </p>
          <p>
            The point for age-based comparisons is that the health guideline is about time and
            effort, not speed. A 68-year-old jogging at 4.5 mph and a 28-year-old jogging at 6.5
            mph can both be doing vigorous activity, because intensity is relative to the person.
            The CDC makes exactly this point: an activity that is vigorous for someone of average
            fitness may be only moderate for a very fit person. If you are walking rather than
            jogging, our guide to
            <a href="/average-walking-speed-on-a-treadmill/" class="text-[#0F62FE] font-medium">average walking speed on a treadmill</a>
            sets out typical walking speeds by age.
          </p>`,
    },
    {
      id: 'progress',
      heading: 'How to Raise Your Jogging Speed Safely at Any Age',
      html: `          <p>
            None of the studies on this page tested training methods, so this section is general
            guidance rather than research findings. It is the same advice whether you are 30 or 70;
            only the starting point changes.
          </p>
          <ul>
            <li><strong>Change one thing at a time.</strong> Add time or speed in a given week, not
            both. On a treadmill, 0.1 to 0.2 mph is a sensible step.</li>
            <li><strong>Keep most jogs easy.</strong> If you rate every run 8 out of 10, you are
            racing your own workouts. Most of your weekly minutes should pass the talk test.</li>
            <li><strong>Use walk breaks without guilt.</strong> Alternating a few minutes of
            jogging with a minute or two of walking lets you accumulate more jogging time than
            running continuously, and it is how most beginner plans start.</li>
            <li><strong>Add a short faster segment once a week</strong> only after several weeks
            of regular easy jogging, and only if you have no joint pain.</li>
            <li><strong>Re-test with the 15-minute test</strong> every month or so. If your easy
            speed rises at the same effort, you are getting fitter, whatever the age table
            says.</li>
            <li><strong>Respect pain.</strong> Sharp or worsening pain in a joint, shin or foot is
            a reason to stop and get it checked, not to slow down and carry on.</li>
          </ul>
          <p>
            Remember that the Stockholm data found age explained only 4.5% of the differences in
            marathon times. Training, health and body size explain far more. That is good news:
            most of what decides your jogging speed is something you can influence.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is the average jogging speed by age?',
      a: `In the Oslo 10K (2015 to 2018), average race pace was about 7.3 mph for men and 6.1 mph for women aged 18 to 23, about 6.6 and 5.7 mph at 50 to 54, and about 5.8 and 5.1 mph at 65 and over (Cuk and colleagues, Medicina, 2021). Those are race averages; an easy everyday jog is usually slower.`,
    },
    {
      q: 'What is a good jogging speed on a treadmill?',
      a: `A good easy jogging speed is the fastest one at which you can still speak in short phrases, which is about a 7 on a 0 to 10 effort scale. For most adults that falls between about 4 mph, near the walk-run transition, and the 10K race average for their age group, roughly 5 to 7 mph.`,
    },
    {
      q: 'Is 5 mph a good jogging speed?',
      a: `Yes. 5 mph is a 12-minute mile, and the 2024 Adult Compendium lists running at 5.0 to 5.2 mph at 8.5 METs, which is vigorous by the CDC's definition. It sits just below the Oslo 10K race average for women aged 65 and over (about 5.1 mph), so as an easy jog it is reasonable at any age.`,
    },
    {
      q: 'What is the average running speed for a 50 year old?',
      a: `In the Oslo 10K data, runners aged 50 to 54 averaged about 6.6 mph (9:09 per mile) for men and 5.7 mph (10:32 per mile) for women. Calculated from Lehto's Stockholm Marathon model, a 50-year-old man's average marathon pace was about 6.4 mph. Individual runners vary by well over a mile per hour either way.`,
    },
    {
      q: 'What is the average jogging speed for a 60 year old?',
      a: `Oslo 10K runners aged 60 to 64 averaged about 6.2 mph for men and 5.3 mph for women while racing. An easy jog is usually below that, and the slowest jog, the walk-run transition, was about 4.3 mph in a 2010 study of adults averaging 64 years old. Check with your doctor before starting if you are new to vigorous exercise.`,
    },
    {
      q: 'At what speed does walking become jogging?',
      a: `In Farinatti and Monteiro's 2010 study, people switched from walking to running at about 7.04 km/h (4.4 mph) in a group averaging 24 years and 6.84 km/h (4.3 mph) in a group averaging 64 years, and the difference was not significant. Taller people often walk comfortably a little faster before they need to jog.`,
    },
    {
      q: 'Should I set the treadmill to 1% incline when jogging?',
      a: `A 1% grade best matched outdoor energy cost in Jones and Doust's 1996 study of trained men running at about 6.5 to 11.2 mph. At the two slowest speeds, 0% and 1% were both close to road running. For easy jogging, 1% is a reasonable habit if you want to compare with road paces, but 0% is fine for steady training.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Jogging Speed by Age',
  mistakesIntro:
    'Most mistakes come from treating a group average as a personal target, or race pace as everyday pace.',
  mistakes: [
    {
      title: 'Treating race averages as easy pace',
      body: 'The age tables on this page come from people racing a 10K or half marathon. Setting the treadmill to your age group\'s race average for every run means racing every workout. Use the talk test to find an easy speed, which for most people is below the race average.',
    },
    {
      title: 'Jumping straight to the table speed',
      body: 'Starting a first jog at 6 mph because the chart says so is a common way to end up gasping after three minutes. Begin near the walk-run switch, around 4 to 4.5 mph, and add 0.2 mph at a time over weeks rather than minutes.',
    },
    {
      title: 'Using an old personal best as a target',
      body: 'A pace you held at 30 is not a fair target at 60. In the Oslo data, average 10K race pace was about 0.8 mph (women) to 1.1 mph (men) slower at 60 to 64 than at 18 to 23. Build from where you are today and measure progress against your own last test.',
    },
    {
      title: 'Skipping the doctor check when starting late',
      body: 'Jogging is vigorous activity. Starting it in your fifties, sixties or later after years of inactivity, or with a heart, lung, metabolic or joint condition, is a reason to talk to your doctor first. It is usually a short conversation, and it is worth having before the first run, not after a symptom.',
    },
  ],
  relatedHeading: 'Related Speed and Pace Guides',
  related: [
    {
      kicker: 'Walking',
      title: 'What Speed Should I Walk on a Treadmill?',
      blurb: 'Easy, brisk and fast walking speeds, the talk test, and where walking turns into a jog.',
      url: '/what-speed-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Running',
      title: 'What Speed Should I Run on a Treadmill?',
      blurb: 'Easy, steady and race speeds by experience level, with a 10-minute test to find yours.',
      url: '/what-speed-should-i-run-on-a-treadmill/',
    },
    {
      kicker: 'Beginners',
      title: 'How to Start Running on a Treadmill',
      blurb: 'A gradual first plan with walk breaks, starting speeds and how to build up.',
      url: '/how-to-start-running-on-a-treadmill/',
    },
    {
      kicker: 'Conversions',
      title: 'Treadmill Speed Chart in km/h',
      blurb: 'Kilometres per hour converted to mph and pace for metric consoles.',
      url: '/treadmill-speed-chart-km-h/',
    },
    {
      kicker: 'Walking',
      title: 'Average Walking Speed on a Treadmill',
      blurb: 'Typical walking speeds by age and sex, and how a treadmill pace compares.',
      url: '/average-walking-speed-on-a-treadmill/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Recreational 10K runners in Oslo averaged about 7.3 mph (men) and
            6.1 mph (women) at 18 to 23, slowing gently through the forties and more quickly after
            the mid-fifties to about 5.8 and 5.1 mph at 65 and over.</strong> Half-marathon and
            marathon data show the same shape, with the fastest averages often in the late thirties
            and age explaining only a small share of the differences between runners.`,
    `Those are race paces. For an everyday treadmill jog, start near the walk-run switch of
            about 4 to 4.5 mph, which was much the same at 24 and 64, and use the talk test to find
            the speed you can hold while speaking in short phrases. Compare yourself with your own
            last test rather than with the table, and talk to your doctor before starting if
            vigorous exercise is new to you.`,
  ],
};
