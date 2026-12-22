const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'treadmill-speed-chart-km-h',
  title: 'Treadmill Speed Chart km/h: Pace per km, mph and 5K Times',
  description:
    'Treadmill speed chart in km/h: 6 km/h is a 10:00 km (3.7 mph), 10 km/h a 6:00 km and 30-minute 5K, 12 km/h a 5:00 km. Every speed from 3 to 20 km/h.',
  crumbLabel: 'Treadmill Speed Chart km/h',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Reference',
  updated: 'December 2026',
  updatedLong: 'December 22, 2026',
  published: '2026-12-07',
  modified: '2026-12-22',
  socialProof: '1.1k',
  h1: ['Treadmill Speed Chart km/h:', 'Pace per km, mph and Race Times'],
  standfirst:
    'Minutes per kilometre is 60 divided by km/h: 6 km/h is a 10:00 km, 10 km/h is a 6:00 km and 12 km/h is a 5:00 km. The chart below converts every treadmill speed from 3 to 20 km/h to pace per km, pace per mile and mph, with the time for 1 km, 5 km, 10 km and a half marathon.',
  ctas: [
    { label: 'The km/h Chart', href: '#the-chart' },
    { label: '6 km/h in mph', href: '#six-km-h' },
    { label: 'Switch km/h and mph', href: '#switch-units' },
  ],
  tags: [
    'treadmill speed chart km/h',
    'km/h to min per km',
    'km/h to mph treadmill',
    'metric treadmill pace chart',
    'treadmill units setting',
  ],
  stickyCta: { text: 'See the km/h Chart', link: '#the-chart' },
  lead: `Most of the world reads a treadmill in kilometres per hour, and most running apps,
          watches and race distances are metric too. Yet the treadmills sold in the US ship set to
          miles per hour, and most speed charts online start from mph. This page starts from the
          other end: the number on a metric console, what pace it gives you per kilometre and per
          mile, how long each distance takes, and how to switch a console between the two units
          when the manual allows it.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>On a treadmill set to km/h, your pace per kilometre is 60 divided by the speed:
            6 km/h is a 10:00 kilometre, 10 km/h is a 6:00 kilometre and 12 km/h is a 5:00
            kilometre.</strong> To get mph, divide km/h by 1.609 (or multiply by 0.62), so 6 km/h
            is 3.7 mph and 10 km/h is 6.2 mph.
          </p>
          <ul>
            <li><strong>Walking: about 3 to 6.5 km/h.</strong> The CDC counts walking at 2.5 mph
            (4.0 km/h) or faster as brisk, moderate-intensity walking.</li>
            <li><strong>Walk-run switch: about 6.5 to 8 km/h.</strong> Most adults break into a
            jog somewhere in this band.</li>
            <li><strong>Easy running: about 8 to 10.5 km/h</strong> (7:30 to 5:43 per km) for
            most recreational runners.</li>
            <li><strong>Anchors:</strong> 10 km/h runs a 5 km in 30:00 and a 10 km in 1:00:00;
            12 km/h runs a 5 km in 25:00; 15 km/h runs a 5 km in 20:00.</li>
            <li><strong>6 km/h on a US (mph) treadmill</strong> is 3.73 mph: set 3.7.</li>
          </ul>
          <p>
            This page is the metric companion to our main
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill speed chart</a>,
            which starts from mph and covers incline, METs and goal paces per mile. If you only
            need the mile anchors, <a href="/what-speed-is-a-10-minute-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed is a 10-minute mile on a treadmill</a>
            has them: 6.0 mph, which is 9.66 km/h. Every number on this page was calculated from
            the exact definition of a mile (1.609344 km) and rounded at the last step, so it will
            match a calculator to the second.
          </p>`,
    },
    {
      id: 'the-chart',
      heading: 'Treadmill Speed Chart in km/h: 3 to 20 km/h',
      html: `          <p>
            Find the number on your console in the left-hand column and read across. The pace
            columns tell you how long one kilometre and one mile take at that speed; the mph column
            is what the same belt speed would read on a machine set to imperial units. Rows run
            in 0.5 km/h steps, which is the step most metric training plans use; your console will
            usually adjust in 0.1 km/h steps between them. If a ProForm seems to stop short of its top speed, our guide to a <a href="/proform-treadmill-wont-speed-up/" class="text-[#0F62FE] font-medium">ProForm treadmill that won’t speed up</a> explains how a console set to km/h can look like a fault.
           For sourced figures by age group, from 16,315 recreational 10K runners, see our guide to the <a href="/average-jogging-speed-by-age/" class="text-[#0F62FE] font-medium">average jogging speed by age</a>.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[460px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">km/h</th><th class="${th}">Min / km</th><th class="${th}">Min / mile</th><th class="${th}">mph</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>3.0</strong></td><td class="${td}">20:00</td><td class="${td}">32:11</td><td class="${td}">1.86</td></tr>
              <tr><td class="${td}"><strong>3.5</strong></td><td class="${td}">17:09</td><td class="${td}">27:35</td><td class="${td}">2.17</td></tr>
              <tr><td class="${td}"><strong>4.0</strong></td><td class="${td}">15:00</td><td class="${td}">24:08</td><td class="${td}">2.49</td></tr>
              <tr><td class="${td}"><strong>4.5</strong></td><td class="${td}">13:20</td><td class="${td}">21:27</td><td class="${td}">2.80</td></tr>
              <tr><td class="${td}"><strong>5.0</strong></td><td class="${td}">12:00</td><td class="${td}">19:19</td><td class="${td}">3.11</td></tr>
              <tr><td class="${td}"><strong>5.5</strong></td><td class="${td}">10:55</td><td class="${td}">17:33</td><td class="${td}">3.42</td></tr>
              <tr><td class="${td}"><strong>6.0</strong></td><td class="${td}">10:00</td><td class="${td}">16:06</td><td class="${td}">3.73</td></tr>
              <tr><td class="${td}"><strong>6.5</strong></td><td class="${td}">9:14</td><td class="${td}">14:51</td><td class="${td}">4.04</td></tr>
              <tr><td class="${td}"><strong>7.0</strong></td><td class="${td}">8:34</td><td class="${td}">13:48</td><td class="${td}">4.35</td></tr>
              <tr><td class="${td}"><strong>7.5</strong></td><td class="${td}">8:00</td><td class="${td}">12:52</td><td class="${td}">4.66</td></tr>
              <tr><td class="${td}"><strong>8.0</strong></td><td class="${td}">7:30</td><td class="${td}">12:04</td><td class="${td}">4.97</td></tr>
              <tr><td class="${td}"><strong>8.5</strong></td><td class="${td}">7:04</td><td class="${td}">11:22</td><td class="${td}">5.28</td></tr>
              <tr><td class="${td}"><strong>9.0</strong></td><td class="${td}">6:40</td><td class="${td}">10:44</td><td class="${td}">5.59</td></tr>
              <tr><td class="${td}"><strong>9.5</strong></td><td class="${td}">6:19</td><td class="${td}">10:10</td><td class="${td}">5.90</td></tr>
              <tr><td class="${td}"><strong>10.0</strong></td><td class="${td}">6:00</td><td class="${td}">9:39</td><td class="${td}">6.21</td></tr>
              <tr><td class="${td}"><strong>10.5</strong></td><td class="${td}">5:43</td><td class="${td}">9:12</td><td class="${td}">6.52</td></tr>
              <tr><td class="${td}"><strong>11.0</strong></td><td class="${td}">5:27</td><td class="${td}">8:47</td><td class="${td}">6.84</td></tr>
              <tr><td class="${td}"><strong>11.5</strong></td><td class="${td}">5:13</td><td class="${td}">8:24</td><td class="${td}">7.15</td></tr>
              <tr><td class="${td}"><strong>12.0</strong></td><td class="${td}">5:00</td><td class="${td}">8:03</td><td class="${td}">7.46</td></tr>
              <tr><td class="${td}"><strong>12.5</strong></td><td class="${td}">4:48</td><td class="${td}">7:43</td><td class="${td}">7.77</td></tr>
              <tr><td class="${td}"><strong>13.0</strong></td><td class="${td}">4:37</td><td class="${td}">7:26</td><td class="${td}">8.08</td></tr>
              <tr><td class="${td}"><strong>13.5</strong></td><td class="${td}">4:27</td><td class="${td}">7:09</td><td class="${td}">8.39</td></tr>
              <tr><td class="${td}"><strong>14.0</strong></td><td class="${td}">4:17</td><td class="${td}">6:54</td><td class="${td}">8.70</td></tr>
              <tr><td class="${td}"><strong>14.5</strong></td><td class="${td}">4:08</td><td class="${td}">6:40</td><td class="${td}">9.01</td></tr>
              <tr><td class="${td}"><strong>15.0</strong></td><td class="${td}">4:00</td><td class="${td}">6:26</td><td class="${td}">9.32</td></tr>
              <tr><td class="${td}"><strong>15.5</strong></td><td class="${td}">3:52</td><td class="${td}">6:14</td><td class="${td}">9.63</td></tr>
              <tr><td class="${td}"><strong>16.0</strong></td><td class="${td}">3:45</td><td class="${td}">6:02</td><td class="${td}">9.94</td></tr>
              <tr><td class="${td}"><strong>16.5</strong></td><td class="${td}">3:38</td><td class="${td}">5:51</td><td class="${td}">10.25</td></tr>
              <tr><td class="${td}"><strong>17.0</strong></td><td class="${td}">3:32</td><td class="${td}">5:41</td><td class="${td}">10.56</td></tr>
              <tr><td class="${td}"><strong>17.5</strong></td><td class="${td}">3:26</td><td class="${td}">5:31</td><td class="${td}">10.87</td></tr>
              <tr><td class="${td}"><strong>18.0</strong></td><td class="${td}">3:20</td><td class="${td}">5:22</td><td class="${td}">11.18</td></tr>
              <tr><td class="${td}"><strong>18.5</strong></td><td class="${td}">3:15</td><td class="${td}">5:13</td><td class="${td}">11.50</td></tr>
              <tr><td class="${td}"><strong>19.0</strong></td><td class="${td}">3:09</td><td class="${td}">5:05</td><td class="${td}">11.81</td></tr>
              <tr><td class="${td}"><strong>19.5</strong></td><td class="${td}">3:05</td><td class="${td}">4:57</td><td class="${td}">12.12</td></tr>
              <tr><td class="${td}"><strong>20.0</strong></td><td class="${td}">3:00</td><td class="${td}">4:50</td><td class="${td}">12.43</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>The formulas.</strong> Minutes per km = 60 ÷ km/h. Minutes per mile = 96.56 ÷
            km/h (that is 60 × 1.609344). mph = km/h ÷ 1.609344. For mental arithmetic, km/h × 0.6
            gets you within about 4% of mph at every treadmill speed, and km/h ÷ 1.6 within a
            fraction of a percent.
          </p>
          <p>
            <strong>Four rows worth memorising.</strong> 6 km/h is a 10-minute kilometre, 10 km/h is
            a 6-minute kilometre, 12 km/h is a 5-minute kilometre and 15 km/h is a 4-minute
            kilometre. Notice the symmetry in the first two: speed and pace swap, because 6 × 10 =
            60. The same is true of 7.5 km/h and 8:00 per km, and of 12 km/h and 5:00. Anything
            else can be estimated from those anchors.
          </p>
          <p>
            <strong>Why the pace column shrinks unevenly.</strong> Going from 5 to 5.5 km/h takes
            more than a minute off every kilometre; going from 15 to 15.5 km/h takes off only 8
            seconds. The dial moves evenly; the clock does not. That matters when a plan tells you
            to "add 0.5" and you wonder why it feels like so much at walking pace and so little
            when you are running hard. There is more on this further down.
          </p>`,
    },
    {
      id: 'distance-times',
      heading: 'How Long 1 km, 5 km, 10 km and a Half Marathon Take at Each km/h',
      html: `          <p>
            The question behind most speed searches is not really "what pace is this?" but "how
            long will this take me?" This table answers it for whole-number speeds from 3 to 20
            km/h. The times assume you hold the speed from the first step to the last, with no
            warm-up and no pauses, so a real session with a slower first few minutes will come in
            a little longer.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">km/h</th><th class="${th}">1 km</th><th class="${th}">5 km</th><th class="${th}">10 km</th><th class="${th}">Half marathon</th><th class="${th}">Marathon</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>3</strong></td><td class="${td}">20:00</td><td class="${td}">1:40:00</td><td class="${td}">3:20:00</td><td class="${td}">7:01:57</td><td class="${td}">14:03:54</td></tr>
              <tr><td class="${td}"><strong>4</strong></td><td class="${td}">15:00</td><td class="${td}">1:15:00</td><td class="${td}">2:30:00</td><td class="${td}">5:16:28</td><td class="${td}">10:32:56</td></tr>
              <tr><td class="${td}"><strong>5</strong></td><td class="${td}">12:00</td><td class="${td}">1:00:00</td><td class="${td}">2:00:00</td><td class="${td}">4:13:10</td><td class="${td}">8:26:20</td></tr>
              <tr><td class="${td}"><strong>6</strong></td><td class="${td}">10:00</td><td class="${td}">50:00</td><td class="${td}">1:40:00</td><td class="${td}">3:30:58</td><td class="${td}">7:01:57</td></tr>
              <tr><td class="${td}"><strong>7</strong></td><td class="${td}">8:34</td><td class="${td}">42:51</td><td class="${td}">1:25:43</td><td class="${td}">3:00:50</td><td class="${td}">6:01:40</td></tr>
              <tr><td class="${td}"><strong>8</strong></td><td class="${td}">7:30</td><td class="${td}">37:30</td><td class="${td}">1:15:00</td><td class="${td}">2:38:14</td><td class="${td}">5:16:28</td></tr>
              <tr><td class="${td}"><strong>9</strong></td><td class="${td}">6:40</td><td class="${td}">33:20</td><td class="${td}">1:06:40</td><td class="${td}">2:20:39</td><td class="${td}">4:41:18</td></tr>
              <tr><td class="${td}"><strong>10</strong></td><td class="${td}">6:00</td><td class="${td}">30:00</td><td class="${td}">1:00:00</td><td class="${td}">2:06:35</td><td class="${td}">4:13:10</td></tr>
              <tr><td class="${td}"><strong>11</strong></td><td class="${td}">5:27</td><td class="${td}">27:16</td><td class="${td}">54:33</td><td class="${td}">1:55:05</td><td class="${td}">3:50:09</td></tr>
              <tr><td class="${td}"><strong>12</strong></td><td class="${td}">5:00</td><td class="${td}">25:00</td><td class="${td}">50:00</td><td class="${td}">1:45:29</td><td class="${td}">3:30:58</td></tr>
              <tr><td class="${td}"><strong>13</strong></td><td class="${td}">4:37</td><td class="${td}">23:05</td><td class="${td}">46:09</td><td class="${td}">1:37:22</td><td class="${td}">3:14:45</td></tr>
              <tr><td class="${td}"><strong>14</strong></td><td class="${td}">4:17</td><td class="${td}">21:26</td><td class="${td}">42:51</td><td class="${td}">1:30:25</td><td class="${td}">3:00:50</td></tr>
              <tr><td class="${td}"><strong>15</strong></td><td class="${td}">4:00</td><td class="${td}">20:00</td><td class="${td}">40:00</td><td class="${td}">1:24:23</td><td class="${td}">2:48:47</td></tr>
              <tr><td class="${td}"><strong>16</strong></td><td class="${td}">3:45</td><td class="${td}">18:45</td><td class="${td}">37:30</td><td class="${td}">1:19:07</td><td class="${td}">2:38:14</td></tr>
              <tr><td class="${td}"><strong>17</strong></td><td class="${td}">3:32</td><td class="${td}">17:39</td><td class="${td}">35:18</td><td class="${td}">1:14:28</td><td class="${td}">2:28:55</td></tr>
              <tr><td class="${td}"><strong>18</strong></td><td class="${td}">3:20</td><td class="${td}">16:40</td><td class="${td}">33:20</td><td class="${td}">1:10:20</td><td class="${td}">2:20:39</td></tr>
              <tr><td class="${td}"><strong>19</strong></td><td class="${td}">3:09</td><td class="${td}">15:47</td><td class="${td}">31:35</td><td class="${td}">1:06:37</td><td class="${td}">2:13:15</td></tr>
              <tr><td class="${td}"><strong>20</strong></td><td class="${td}">3:00</td><td class="${td}">15:00</td><td class="${td}">30:00</td><td class="${td}">1:03:18</td><td class="${td}">2:06:35</td></tr>
            </tbody>
          </table></div>
          <p>
            Distances used: 5 km, 10 km, 21.0975 km for the half marathon and 42.195 km for the
            marathon, the official race distances. The 1 km column is the same as pace per
            kilometre in the main chart, repeated so you can read a whole row without jumping
            between tables.
          </p>
          <p>
            Three things stand out. First, <strong>10 km/h is the round-number row</strong>: a
            30-minute 5 km, a 1-hour 10 km and a half marathon just over 2 hours (2:06:35). Second,
            <strong>walking speeds turn race distances into long sessions</strong>: at a brisk 6
            km/h a 5 km walk takes 50 minutes and a 10 km walk 1 hour 40. Third, <strong>the
            marathon column is a reminder of scale</strong>: at 12 km/h, a pace that runs a
            25-minute 5 km, the full distance takes 3:30:58 even with no slowdown at all.
          </p>`,
    },
    {
      id: 'six-km-h',
      heading: 'What Setting on a Treadmill Is 6 km per Hour?',
      html: `          <p>
            <strong>On a treadmill set to km/h, 6 km/h is simply 6.0. On a treadmill set to mph, 6
            km/h is 3.73 mph, so set 3.7.</strong> That is a brisk walk for most adults: a
            10-minute kilometre, a 16:06 mile, 3 km in 30 minutes and 6 km in an hour. For how that compares with everyday walking, see our guide to <a href="/average-walking-speed-on-a-treadmill/" class="text-[#0F62FE] font-medium">average walking speed on a treadmill</a> in mph and km/h.
          </p>
          <p>
            The question comes up because a lot of walking advice, physiotherapy plans and
            programmes written outside the US give speeds in km/h, while American machines show
            mph. The table below gives the mph setting for common km/h targets. US consoles step
            in 0.1 mph, so the setting is the nearest tenth, and the last two columns show the
            speed and pace you actually get at that setting.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Target km/h</th><th class="${th}">Exact mph</th><th class="${th}">Set on a mph console</th><th class="${th}">That gives (km/h)</th><th class="${th}">Min / km you get</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>3</strong></td><td class="${td}">1.86</td><td class="${td}">1.9</td><td class="${td}">3.06</td><td class="${td}">19:37 (target 20:00)</td></tr>
              <tr><td class="${td}"><strong>4</strong></td><td class="${td}">2.49</td><td class="${td}">2.5</td><td class="${td}">4.02</td><td class="${td}">14:55 (target 15:00)</td></tr>
              <tr><td class="${td}"><strong>5</strong></td><td class="${td}">3.11</td><td class="${td}">3.1</td><td class="${td}">4.99</td><td class="${td}">12:02 (target 12:00)</td></tr>
              <tr><td class="${td}"><strong>6</strong></td><td class="${td}">3.73</td><td class="${td}">3.7</td><td class="${td}">5.95</td><td class="${td}">10:05 (target 10:00)</td></tr>
              <tr><td class="${td}"><strong>7</strong></td><td class="${td}">4.35</td><td class="${td}">4.3</td><td class="${td}">6.92</td><td class="${td}">8:40 (target 8:34)</td></tr>
              <tr><td class="${td}"><strong>8</strong></td><td class="${td}">4.97</td><td class="${td}">5.0</td><td class="${td}">8.05</td><td class="${td}">7:27 (target 7:30)</td></tr>
              <tr><td class="${td}"><strong>9</strong></td><td class="${td}">5.59</td><td class="${td}">5.6</td><td class="${td}">9.01</td><td class="${td}">6:39 (target 6:40)</td></tr>
              <tr><td class="${td}"><strong>10</strong></td><td class="${td}">6.21</td><td class="${td}">6.2</td><td class="${td}">9.98</td><td class="${td}">6:01 (target 6:00)</td></tr>
              <tr><td class="${td}"><strong>11</strong></td><td class="${td}">6.84</td><td class="${td}">6.8</td><td class="${td}">10.94</td><td class="${td}">5:29 (target 5:27)</td></tr>
              <tr><td class="${td}"><strong>12</strong></td><td class="${td}">7.46</td><td class="${td}">7.5</td><td class="${td}">12.07</td><td class="${td}">4:58 (target 5:00)</td></tr>
              <tr><td class="${td}"><strong>13</strong></td><td class="${td}">8.08</td><td class="${td}">8.1</td><td class="${td}">13.04</td><td class="${td}">4:36 (target 4:37)</td></tr>
              <tr><td class="${td}"><strong>14</strong></td><td class="${td}">8.70</td><td class="${td}">8.7</td><td class="${td}">14.00</td><td class="${td}">4:17 (target 4:17)</td></tr>
              <tr><td class="${td}"><strong>15</strong></td><td class="${td}">9.32</td><td class="${td}">9.3</td><td class="${td}">14.97</td><td class="${td}">4:01 (target 4:00)</td></tr>
              <tr><td class="${td}"><strong>16</strong></td><td class="${td}">9.94</td><td class="${td}">9.9</td><td class="${td}">15.93</td><td class="${td}">3:46 (target 3:45)</td></tr>
              <tr><td class="${td}"><strong>18</strong></td><td class="${td}">11.18</td><td class="${td}">11.2</td><td class="${td}">18.02</td><td class="${td}">3:20 (target 3:20)</td></tr>
            </tbody>
          </table></div>
          <p>
            The rounding never moves you more than about 0.08 km/h from the target, which is a few
            seconds per kilometre at running speeds and up to about 20 seconds per kilometre at the
            slowest walking speeds. If your plan gives a pace you must not miss, such as a race goal, round the mph
            setting up rather than to the nearest tenth.
          </p>
          <p>
            The quick rule for any walking speed: <strong>km/h × 0.62 = mph</strong>. 4 km/h is
            about 2.5 mph, 5 km/h about 3.1 mph, 6 km/h about 3.7 mph, 7 km/h about 4.3 mph. For
            what those walking speeds feel like and which one to choose, see
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed should I walk on a treadmill</a>.
          </p>`,
    },
    {
      id: 'pace-to-speed',
      heading: 'Pace per km to Treadmill Speed: What to Set for a Given min/km',
      html: `          <p>
            If your plan, watch or running app gives you a pace such as 6:15 per km and you need a
            number to type into the console, work the other way: <strong>km/h = 60 ÷ minutes per
            km</strong>, with the seconds converted to a decimal first (6:15 is 6.25 minutes, so
            60 ÷ 6.25 = 9.6 km/h). The table does it for every 15 seconds from 3:00 to 9:00 per
            km.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[540px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Pace / km</th><th class="${th}">Exact km/h</th><th class="${th}">Set (km/h, rounded up)</th><th class="${th}">mph</th><th class="${th}">Same pace / mile</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>3:00</strong></td><td class="${td}">20.00</td><td class="${td}">20.0</td><td class="${td}">12.43</td><td class="${td}">4:50</td></tr>
              <tr><td class="${td}"><strong>3:15</strong></td><td class="${td}">18.46</td><td class="${td}">18.5</td><td class="${td}">11.47</td><td class="${td}">5:14</td></tr>
              <tr><td class="${td}"><strong>3:30</strong></td><td class="${td}">17.14</td><td class="${td}">17.2</td><td class="${td}">10.65</td><td class="${td}">5:38</td></tr>
              <tr><td class="${td}"><strong>3:45</strong></td><td class="${td}">16.00</td><td class="${td}">16.0</td><td class="${td}">9.94</td><td class="${td}">6:02</td></tr>
              <tr><td class="${td}"><strong>4:00</strong></td><td class="${td}">15.00</td><td class="${td}">15.0</td><td class="${td}">9.32</td><td class="${td}">6:26</td></tr>
              <tr><td class="${td}"><strong>4:15</strong></td><td class="${td}">14.12</td><td class="${td}">14.2</td><td class="${td}">8.77</td><td class="${td}">6:50</td></tr>
              <tr><td class="${td}"><strong>4:30</strong></td><td class="${td}">13.33</td><td class="${td}">13.4</td><td class="${td}">8.28</td><td class="${td}">7:15</td></tr>
              <tr><td class="${td}"><strong>4:45</strong></td><td class="${td}">12.63</td><td class="${td}">12.7</td><td class="${td}">7.85</td><td class="${td}">7:39</td></tr>
              <tr><td class="${td}"><strong>5:00</strong></td><td class="${td}">12.00</td><td class="${td}">12.0</td><td class="${td}">7.46</td><td class="${td}">8:03</td></tr>
              <tr><td class="${td}"><strong>5:15</strong></td><td class="${td}">11.43</td><td class="${td}">11.5</td><td class="${td}">7.10</td><td class="${td}">8:27</td></tr>
              <tr><td class="${td}"><strong>5:30</strong></td><td class="${td}">10.91</td><td class="${td}">11.0</td><td class="${td}">6.78</td><td class="${td}">8:51</td></tr>
              <tr><td class="${td}"><strong>5:45</strong></td><td class="${td}">10.43</td><td class="${td}">10.5</td><td class="${td}">6.48</td><td class="${td}">9:15</td></tr>
              <tr><td class="${td}"><strong>6:00</strong></td><td class="${td}">10.00</td><td class="${td}">10.0</td><td class="${td}">6.21</td><td class="${td}">9:39</td></tr>
              <tr><td class="${td}"><strong>6:15</strong></td><td class="${td}">9.60</td><td class="${td}">9.6</td><td class="${td}">5.97</td><td class="${td}">10:04</td></tr>
              <tr><td class="${td}"><strong>6:30</strong></td><td class="${td}">9.23</td><td class="${td}">9.3</td><td class="${td}">5.74</td><td class="${td}">10:28</td></tr>
              <tr><td class="${td}"><strong>6:45</strong></td><td class="${td}">8.89</td><td class="${td}">8.9</td><td class="${td}">5.52</td><td class="${td}">10:52</td></tr>
              <tr><td class="${td}"><strong>7:00</strong></td><td class="${td}">8.57</td><td class="${td}">8.6</td><td class="${td}">5.33</td><td class="${td}">11:16</td></tr>
              <tr><td class="${td}"><strong>7:15</strong></td><td class="${td}">8.28</td><td class="${td}">8.3</td><td class="${td}">5.14</td><td class="${td}">11:40</td></tr>
              <tr><td class="${td}"><strong>7:30</strong></td><td class="${td}">8.00</td><td class="${td}">8.0</td><td class="${td}">4.97</td><td class="${td}">12:04</td></tr>
              <tr><td class="${td}"><strong>7:45</strong></td><td class="${td}">7.74</td><td class="${td}">7.8</td><td class="${td}">4.81</td><td class="${td}">12:28</td></tr>
              <tr><td class="${td}"><strong>8:00</strong></td><td class="${td}">7.50</td><td class="${td}">7.5</td><td class="${td}">4.66</td><td class="${td}">12:52</td></tr>
              <tr><td class="${td}"><strong>8:15</strong></td><td class="${td}">7.27</td><td class="${td}">7.3</td><td class="${td}">4.52</td><td class="${td}">13:17</td></tr>
              <tr><td class="${td}"><strong>8:30</strong></td><td class="${td}">7.06</td><td class="${td}">7.1</td><td class="${td}">4.39</td><td class="${td}">13:41</td></tr>
              <tr><td class="${td}"><strong>8:45</strong></td><td class="${td}">6.86</td><td class="${td}">6.9</td><td class="${td}">4.26</td><td class="${td}">14:05</td></tr>
              <tr><td class="${td}"><strong>9:00</strong></td><td class="${td}">6.67</td><td class="${td}">6.7</td><td class="${td}">4.14</td><td class="${td}">14:29</td></tr>
            </tbody>
          </table></div>
          <p>
            The "set" column rounds the exact speed <em>up</em> to the next 0.1 km/h, so that
            holding the setting gives you the pace or slightly faster, never slower. Where the
            exact figure is already a round tenth (5:00 per km is exactly 12.0 km/h) no rounding is
            needed. The mph column is for anyone following a metric plan on a US machine; round
            it up to the next tenth for the same reason.
          </p>
          <p>
            Two worked examples from real searches: <strong>5:20 per km</strong> is 11.25 km/h
            (set 11.3) or 6.99 mph (set 7.0); <strong>4:00 per km</strong> is exactly 15.0 km/h or
            9.32 mph (set 9.4 to be safe). And in the other direction, a console reading of
            <strong>9.2 km/h</strong> is a 6:31 kilometre and a 10:30 mile, while
            <strong>19 km/h</strong> is a 3:09 kilometre, faster than many home treadmills can go.
          </p>`,
    },
    {
      id: 'goal-times',
      heading: 'km/h Settings for 5 km, 10 km, Half Marathon and Marathon Goal Times',
      html: `          <p>
            Race goals are usually round numbers of minutes, and most of them do not land on a
            round km/h. The table gives the exact speed for common goals, the 0.1 km/h setting
            that gets you there (always rounded up) and the finish time that setting actually
            produces if you hold it from start to finish.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Goal</th><th class="${th}">Pace / km</th><th class="${th}">Exact km/h</th><th class="${th}">Set (km/h)</th><th class="${th}">Finish at that setting</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>5 km in 20:00</strong></td><td class="${td}">4:00</td><td class="${td}">15.00</td><td class="${td}">15.0</td><td class="${td}">20:00</td></tr>
              <tr><td class="${td}"><strong>5 km in 25:00</strong></td><td class="${td}">5:00</td><td class="${td}">12.00</td><td class="${td}">12.0</td><td class="${td}">25:00</td></tr>
              <tr><td class="${td}"><strong>5 km in 30:00</strong></td><td class="${td}">6:00</td><td class="${td}">10.00</td><td class="${td}">10.0</td><td class="${td}">30:00</td></tr>
              <tr><td class="${td}"><strong>5 km in 35:00</strong></td><td class="${td}">7:00</td><td class="${td}">8.57</td><td class="${td}">8.6</td><td class="${td}">34:53</td></tr>
              <tr><td class="${td}"><strong>5 km in 40:00</strong></td><td class="${td}">8:00</td><td class="${td}">7.50</td><td class="${td}">7.5</td><td class="${td}">40:00</td></tr>
              <tr><td class="${td}"><strong>5 km in 45:00</strong></td><td class="${td}">9:00</td><td class="${td}">6.67</td><td class="${td}">6.7</td><td class="${td}">44:47</td></tr>
              <tr><td class="${td}"><strong>10 km in 45:00</strong></td><td class="${td}">4:30</td><td class="${td}">13.33</td><td class="${td}">13.4</td><td class="${td}">44:47</td></tr>
              <tr><td class="${td}"><strong>10 km in 50:00</strong></td><td class="${td}">5:00</td><td class="${td}">12.00</td><td class="${td}">12.0</td><td class="${td}">50:00</td></tr>
              <tr><td class="${td}"><strong>10 km in 1:00:00</strong></td><td class="${td}">6:00</td><td class="${td}">10.00</td><td class="${td}">10.0</td><td class="${td}">1:00:00</td></tr>
              <tr><td class="${td}"><strong>10 km in 1:10:00</strong></td><td class="${td}">7:00</td><td class="${td}">8.57</td><td class="${td}">8.6</td><td class="${td}">1:09:46</td></tr>
              <tr><td class="${td}"><strong>10 km in 1:20:00</strong></td><td class="${td}">8:00</td><td class="${td}">7.50</td><td class="${td}">7.5</td><td class="${td}">1:20:00</td></tr>
              <tr><td class="${td}"><strong>Half marathon in 1:30:00</strong></td><td class="${td}">4:16</td><td class="${td}">14.06</td><td class="${td}">14.1</td><td class="${td}">1:29:47</td></tr>
              <tr><td class="${td}"><strong>Half marathon in 1:45:00</strong></td><td class="${td}">4:59</td><td class="${td}">12.06</td><td class="${td}">12.1</td><td class="${td}">1:44:37</td></tr>
              <tr><td class="${td}"><strong>Half marathon in 2:00:00</strong></td><td class="${td}">5:41</td><td class="${td}">10.55</td><td class="${td}">10.6</td><td class="${td}">1:59:25</td></tr>
              <tr><td class="${td}"><strong>Half marathon in 2:15:00</strong></td><td class="${td}">6:24</td><td class="${td}">9.38</td><td class="${td}">9.4</td><td class="${td}">2:14:40</td></tr>
              <tr><td class="${td}"><strong>Half marathon in 2:30:00</strong></td><td class="${td}">7:07</td><td class="${td}">8.44</td><td class="${td}">8.5</td><td class="${td}">2:28:55</td></tr>
              <tr><td class="${td}"><strong>Marathon in 4:00:00</strong></td><td class="${td}">5:41</td><td class="${td}">10.55</td><td class="${td}">10.6</td><td class="${td}">3:58:50</td></tr>
              <tr><td class="${td}"><strong>Marathon in 5:00:00</strong></td><td class="${td}">7:07</td><td class="${td}">8.44</td><td class="${td}">8.5</td><td class="${td}">4:57:51</td></tr>
            </tbody>
          </table></div>
          <p>
            The rows where the setting and the goal match exactly (25:00, 30:00 and 40:00 for 5 km;
            50:00, 1:00:00 and 1:20:00 for 10 km) are the ones where the exact speed is already a
            round tenth. Everywhere else, the rounded-up setting finishes a few seconds to just
            over a minute under the goal, which is a sensible margin for the time you lose
            speeding up from a standing start.
          </p>
          <p>
            Treadmill race-pace practice has one trap: the belt will not let you fade. If a goal
            pace feels manageable for 10 minutes on the machine, that is useful information, but
            it is not proof you can hold it outdoors over the full distance, where wind, hills and
            turns all cost time. The main <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill pace chart</a>
            explains why treadmill and road paces differ and when a <a href="/treadmill-vs-running-outside/" class="text-[#0F62FE] font-medium" data-autolink>1% incline</a> is worth setting.
          </p>`,
    },
    {
      id: 'speed-bands',
      heading: 'Walking, Jogging and Running Speeds in km/h',
      html: `          <p>
            The same speed bands our main chart uses for mph, converted to km/h. They describe
            what each band typically represents for a reasonably fit adult; your own easy pace may
            sit a band higher or lower depending on height, fitness and age.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Band (km/h)</th><th class="${th}">Same band (mph)</th><th class="${th}">Pace / km</th><th class="${th}">Who typically uses it</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>1.6&ndash;3.2 km/h</strong></td><td class="${td}">1&ndash;2 mph</td><td class="${td}">37:17&ndash;18:38</td><td class="${td}">First sessions, rehab, walking at a standing desk</td></tr>
              <tr><td class="${td}"><strong>3.2&ndash;4.8 km/h</strong></td><td class="${td}">2&ndash;3 mph</td><td class="${td}">18:38&ndash;12:26</td><td class="${td}">Everyday walking, many older walkers, walking pads</td></tr>
              <tr><td class="${td}"><strong>4.8&ndash;6.4 km/h</strong></td><td class="${td}">3&ndash;4 mph</td><td class="${td}">12:26&ndash;9:19</td><td class="${td}">Brisk fitness walking, incline walking</td></tr>
              <tr><td class="${td}"><strong>6.4&ndash;8.0 km/h</strong></td><td class="${td}">4&ndash;5 mph</td><td class="${td}">9:19&ndash;7:27</td><td class="${td}">Power walking or a slow jog: the walk-run switch</td></tr>
              <tr><td class="${td}"><strong>8.0&ndash;10.5 km/h</strong></td><td class="${td}">5&ndash;6.5 mph</td><td class="${td}">7:27&ndash;5:44</td><td class="${td}">Easy running for most recreational runners</td></tr>
              <tr><td class="${td}"><strong>10.5&ndash;13.7 km/h</strong></td><td class="${td}">6.5&ndash;8.5 mph</td><td class="${td}">5:44&ndash;4:23</td><td class="${td}">Steady and tempo running for regular runners</td></tr>
              <tr><td class="${td}"><strong>13.7&ndash;19.3 km/h</strong></td><td class="${td}">8.5&ndash;12 mph</td><td class="${td}">4:23&ndash;3:06</td><td class="${td}">Intervals, strides and sprints</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Walking (about 3 to 6.5 km/h).</strong> The CDC's examples of
            moderate-intensity activity include "walking briskly (2.5 miles per hour or faster)",
            which is 4.0 km/h. Most adults walking for fitness settle somewhere between 4.5 and
            6 km/h on the flat; above about 6.5 km/h walking starts to feel awkward for anyone of
            average height.
          </p>
          <p>
            <strong>The walk-run switch (about 6.5 to 8 km/h).</strong> Somewhere in this band most
            people find a slow jog easier than a fast walk and break into a run without deciding
            to. Taller walkers with long strides switch later, shorter walkers earlier. Power
            walkers at 7 km/h often find that 7.5 km/h jogging feels easier, not harder.
          </p>
          <p>
            <strong>Easy running (about 8 to 10.5 km/h).</strong> This is where most recreational
            runners spend most of their time: 7:30 down to about 5:43 per kilometre. A good check
            is the talk test: in full sentences, you are easy; in short phrases, you are steady.
          </p>
          <p>
            <strong>Steady, tempo and intervals (10.5 km/h and up).</strong> 10.5 to 13.7 km/h
            covers most steady and tempo running for regular runners; faster than that is interval
            and sprint work for most people. If you need the top of the range, check the machine
            first: most home running treadmills top out around 19 km/h (12 mph), and <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pads</a>
            usually stop far lower. Our guide to <a href="/how-fast-do-treadmills-go/" class="text-[#0F62FE] font-medium">how fast treadmills go</a>
            compares top speeds by machine type.
          </p>`,
    },
    {
      id: 'mph-or-kmh',
      heading: 'Is My Treadmill Showing km/h or mph?',
      html: `          <p>
            Many consoles show only a bare number beside the word "speed", which is how people end
            up asking whether 8.2 on their treadmill means mph or km/h. It matters: 8.2 mph is 13.2
            km/h, a 4:33 kilometre, while 8.2 km/h is 5.1 mph, a 7:19 kilometre. One is a hard run,
            the other a gentle jog. Four checks settle it in under a minute.
          </p>
          <ol>
            <li><strong>Time one unit of distance.</strong> Consoles switch the distance readout
            along with the speed; the Sole F80, F83 and <a href="/sole-f85-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F85</a> manual, for example, says the distance
            window shows miles, or kilometres "if the treadmill is set to metric". Walk at your
            normal easy pace and time how long the readout takes to go from 0 to 1.0. About 12
            minutes means kilometres; about 19 to 20 minutes means miles.</li>
            <li><strong>Check the top speed.</strong> Hold the speed-up key. A machine that stops
            at 10, 11 or 12 is very likely in mph; one that keeps climbing to 16, 18 or 20 is
            in km/h, because those numbers in mph would be far beyond a home treadmill.</li>
            <li><strong>Walk at a pace you know.</strong> An easy walk for most adults is about 3
            mph or about 5 km/h. If 3 feels like a stroll you are in mph; if 3 feels painfully
            slow and 5 feels right you are in km/h.</li>
            <li><strong>Look for a label or LED.</strong> Some consoles print MPH or KM/H beside
            the window or light a small indicator. The Schwinn 860 manual describes its units
            screen showing "KM for metric or MILES for English Imperial"; the Weslo CT58 shows an
            "E" or an "M".</li>
          </ol>
          <p>
            Treadmills sold in the US normally come set to mph. The <a href="/landice-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Landice</a> L10 manual, for
            example, says its display shows English units (mph) by default, and the treadmill repair site
            Treadmill Doctor notes that machines "are set to run in MPH from the factory" and "can
            be changed to KPH". If a US machine suddenly shows kilometres, someone has usually
            changed the setting in a service menu, or the console has been reset; the next section
            shows how the units are changed on several machines.
          </p>`,
    },
    {
      id: 'switch-units',
      heading: 'How to Switch a Treadmill Between km/h and mph',
      html: `          <p>
            There is no universal button. Most consoles hide the units option in a maintenance,
            engineering or calibration menu reached by holding a key combination, precisely so
            that it cannot be changed by accident mid-workout. The steps below are quoted or
            closely paraphrased from each maker's own owner's manual for the model named; they are
            not interchangeable between brands, and often not even between models of the same
            brand. Find your exact model number (usually on a sticker near the motor hood or the
            frame) and check its manual before pressing anything.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Machine (manual)</th><th class="${th}">Where the setting lives</th><th class="${th}">Steps in the manual</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>Sole F80 / F83 / F85</strong> (owner's manual)</td><td class="${td}">Maintenance menu, Functions, Units</td><td class="${td}">Press and hold Start, Stop and Enter together until the display shows "Engineering mode" (or maintenance menu), press Enter, scroll with the Fast/Slow keys to Functions, press Enter, scroll to Units and choose English or Metric.</td></tr>
              <tr><td class="${td}"><strong>Schwinn 860</strong> (owner's manual)</td><td class="${td}">Engineering Mode</td><td class="${td}">Hold Stop and Speed Up for 5 seconds; press Enter/Reset twice (the display shows KM or MILES); use the up/down keys to choose; press Enter/Reset to set, then Enter/Reset twice to return to the main display.</td></tr>
              <tr><td class="${td}"><strong>Vision Fitness Deluxe console</strong> (owner's manual)</td><td class="${td}">User Engineering Mode</td><td class="${td}">During any program setup, hold Speed Down and Enter for 5 seconds; the units screen shows MI or KM; use the Speed arrows to toggle; press and hold Enter to save; press Stop to exit.</td></tr>
              <tr><td class="${td}"><strong>Weslo CT58</strong> (user's manual)</td><td class="${td}">Key-in start-up</td><td class="${td}">Remove the key, hold Stop while inserting the key, release Stop; the display shows E (English) or M (metric); press Speed Up to change it; remove and reinsert the key.</td></tr>
              <tr><td class="${td}"><strong>Keys Fitness HT500</strong> (owner's manual)</td><td class="${td}">Calibration mode switch</td><td class="${td}">With power off at the console (not unplugged) and the safety key on, press the calibration switch on the back of the console once with a pencil eraser; CL11 appears in the time window; press Speed +/- to choose; press Power to accept.</td></tr>
            </tbody>
          </table></div>
          <p>
            <strong>Read the warnings that come with it.</strong> The <a href="/vision-fitness-treadmills/" class="text-[#0F62FE] font-medium" data-autolink>Vision Fitness</a> manual warns
            that changing units "does affect the stored value of weight and clears any stored user
            programs", so write your custom programs down first. On the Sole F80, F83 and F85 the
            units choice also appears inside the calibration procedure, which ends with an
            automatic calibration in which, the manual warns, "the speed will start up without
            warning, so do not stand on the belt"; use the maintenance menu route instead unless
            you mean to calibrate. Keys Fitness and Treadmill Doctor both describe reaching a
            switch on the console circuit board, and Treadmill Doctor warns against letting metal
            touch the board, which is why the manual says to use the eraser end of a pencil.
          </p>
          <p>
            <strong>Touchscreen and app consoles.</strong> On machines with a touchscreen, the
            units option is normally in a settings or profile screen rather than a hidden menu,
            and on app-controlled walking pads it is usually a setting in the app. We have not
            listed steps for those because the menus change with software updates; the current
            manual or the app's settings page is the place to look.
          </p>
          <p>
            <strong>Changing units changes nothing mechanical.</strong> The belt, motor and
            roller are the same; only the numbers on the display are converted. If your machine
            reads fast or slow in mph it will read fast or slow by the same proportion in km/h.
            To check the belt itself, see
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">is my treadmill speed accurate</a>,
            and for what a full recalibration involves, our
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration guide</a>.
          </p>`,
    },
    {
      id: 'step-sizes',
      heading: 'Why 0.1 km/h and 0.1 mph Are Not the Same Step',
      html: `          <p>
            A console set to km/h usually moves in 0.1 km/h steps; one set to mph moves in 0.1 mph
            steps. Because a mile is 1.609 km, <strong>a 0.1 mph step is 0.16 km/h</strong>, about
            60% bigger. That is why metric consoles can hit a target pace more precisely, and why a
            mph setting rounded to the nearest tenth sometimes misses a metric target by a few
            seconds per kilometre.
          </p>
          <p>
            The bigger effect is the one the chart shows: an equal step in speed is a very unequal
            step in pace, because pace is 60 divided by speed.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[460px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Change</th><th class="${th}">Pace before</th><th class="${th}">Pace after</th><th class="${th}">Saved per km</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>5 to 5.5 km/h</strong></td><td class="${td}">12:00</td><td class="${td}">10:55</td><td class="${td}">65 s</td></tr>
              <tr><td class="${td}"><strong>10 to 10.5 km/h</strong></td><td class="${td}">6:00</td><td class="${td}">5:43</td><td class="${td}">17 s</td></tr>
              <tr><td class="${td}"><strong>15 to 15.5 km/h</strong></td><td class="${td}">4:00</td><td class="${td}">3:52</td><td class="${td}">8 s</td></tr>
            </tbody>
          </table></div>
          <p>
            At walking speed, 0.5 km/h changes your kilometre by over a minute; at fast running
            speed, by under 10 seconds. In practice that means walkers should progress in small
            steps (0.1 to 0.2 km/h at a time), while runners following a pace plan can move the
            speed in larger jumps without overshooting. It also means "add 1 km/h" in a plan is a
            much bigger change for a walker than for a runner.
          </p>`,
    },
    {
      id: 'walking-distance',
      heading: 'Walking in km/h: Distance in 30, 45 and 60 Minutes',
      html: `          <p>
            Walkers usually think in minutes rather than pace. At any speed in km/h,
            <strong>distance in an hour equals the speed</strong>, half the speed in 30 minutes
            and three-quarters of it in 45. The table spells it out for common walking speeds.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[480px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">Walking km/h</th><th class="${th}">30 minutes</th><th class="${th}">45 minutes</th><th class="${th}">60 minutes</th><th class="${th}">Time per km</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>3</strong></td><td class="${td}">1.5 km</td><td class="${td}">2.25 km</td><td class="${td}">3 km</td><td class="${td}">20:00</td></tr>
              <tr><td class="${td}"><strong>4</strong></td><td class="${td}">2 km</td><td class="${td}">3 km</td><td class="${td}">4 km</td><td class="${td}">15:00</td></tr>
              <tr><td class="${td}"><strong>5</strong></td><td class="${td}">2.5 km</td><td class="${td}">3.75 km</td><td class="${td}">5 km</td><td class="${td}">12:00</td></tr>
              <tr><td class="${td}"><strong>6</strong></td><td class="${td}">3 km</td><td class="${td}">4.5 km</td><td class="${td}">6 km</td><td class="${td}">10:00</td></tr>
              <tr><td class="${td}"><strong>7</strong></td><td class="${td}">3.5 km</td><td class="${td}">5.25 km</td><td class="${td}">7 km</td><td class="${td}">8:34</td></tr>
              <tr><td class="${td}"><strong>8</strong></td><td class="${td}">4 km</td><td class="${td}">6 km</td><td class="${td}">8 km</td><td class="${td}">7:30</td></tr>
            </tbody>
          </table></div>
          <p>
            Those distances are what the belt covers. Steps per kilometre vary with height and
            stride length, so the step count your tracker shows for the same session will differ
            from someone else's. Our guide to
            <a href="/how-long-is-a-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">how long a mile is on a treadmill</a>
            covers distance readouts and why a console's distance and a <a href="/best-fitness-trackers/" class="text-[#0F62FE] font-medium" data-autolink>wrist tracker</a>'s often
            disagree.
          </p>
          <p>
            If you are walking for health rather than distance, the minutes matter more than the
            kilometres. A brisk walk at 4.5 to 6 km/h counts as moderate-intensity activity, and
            when a speed becomes easy, adding a little incline usually makes a walk harder more
            comfortably than adding speed does.
          </p>`,
    },
    {
      id: 'reps',
      heading: 'Track Reps on a Treadmill: 200 m, 400 m, 1 km and 1 mile in km/h',
      html: `          <p>
            Interval sessions are often written as distances, such as 6 × 400 m or 5 × 1 km. On a
            metric console you can read the distance directly; the table gives the time each rep
            takes at common speeds, so you can also run them by the clock and watch the time
            rather than the distance readout.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[460px] w-full text-sm border-collapse">
            <thead>
              <tr><th class="${th}">km/h</th><th class="${th}">200 m</th><th class="${th}">400 m</th><th class="${th}">1 km</th><th class="${th}">1 mile</th></tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>6</strong></td><td class="${td}">2:00</td><td class="${td}">4:00</td><td class="${td}">10:00</td><td class="${td}">16:06</td></tr>
              <tr><td class="${td}"><strong>8</strong></td><td class="${td}">1:30</td><td class="${td}">3:00</td><td class="${td}">7:30</td><td class="${td}">12:04</td></tr>
              <tr><td class="${td}"><strong>10</strong></td><td class="${td}">1:12</td><td class="${td}">2:24</td><td class="${td}">6:00</td><td class="${td}">9:39</td></tr>
              <tr><td class="${td}"><strong>12</strong></td><td class="${td}">1:00</td><td class="${td}">2:00</td><td class="${td}">5:00</td><td class="${td}">8:03</td></tr>
              <tr><td class="${td}"><strong>14</strong></td><td class="${td}">0:51</td><td class="${td}">1:43</td><td class="${td}">4:17</td><td class="${td}">6:54</td></tr>
              <tr><td class="${td}"><strong>16</strong></td><td class="${td}">0:45</td><td class="${td}">1:30</td><td class="${td}">3:45</td><td class="${td}">6:02</td></tr>
            </tbody>
          </table></div>
          <p>
            A 400 m rep at 12 km/h takes exactly 2:00, which makes 12 km/h a handy reference for
            interval maths: every 1 km/h above it shaves a few seconds off each 400 m. If your
            console reports miles, 400 m is about 0.25 on the distance readout and 1 km is about
            0.62. Our <a href="/treadmill-interval-workouts/" class="text-[#0F62FE] font-medium">treadmill interval workouts</a>
            guide covers how to set rep pace and recovery.
          </p>`,
    },
    {
      id: 'verdict',
      heading: 'The Numbers to Remember',
      html: `          <p>
            <strong>Pace per km = 60 ÷ km/h, and mph = km/h × 0.62.</strong> 6 km/h is a 10:00
            kilometre and 3.7 mph; 10 km/h is a 6:00 kilometre, a 30-minute 5 km and 6.2 mph; 12
            km/h is a 5:00 kilometre and a 25-minute 5 km.
          </p>
          <p>
            If you are unsure which unit your console shows, check the distance window and the
            top speed before anything else. If you want to change it, find your model's manual:
            the setting is almost always in a maintenance or engineering menu, the key
            combination differs by machine, and on some consoles it clears stored programs.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What setting on a treadmill is 6 km per hour?',
      a: `On a treadmill set to km/h, simply 6.0. On a treadmill set to mph, 6 km/h is 3.73 mph, so set 3.7. Either way it is a brisk walk: a 10-minute kilometre, a 16:06 mile and 3 km in 30 minutes.`,
    },
    {
      q: 'How do I convert treadmill km/h to pace per km?',
      a: `Divide 60 by the speed in km/h. 10 km/h is a 6:00 kilometre, 12 km/h a 5:00 kilometre and 15 km/h a 4:00 kilometre. To go the other way, divide 60 by the pace in minutes (with the seconds as a decimal): 6:15 per km is 6.25 minutes, and 60 ÷ 6.25 = 9.6 km/h.`,
    },
    {
      q: 'What is 5 to 6 km/h on a treadmill?',
      a: `A comfortable to brisk walk for most adults. 5 km/h is a 12:00 kilometre (3.1 mph) and 6 km/h a 10:00 kilometre (3.7 mph). Both are above the 4.0 km/h (2.5 mph) the CDC gives as an example of brisk, moderate-intensity walking.`,
    },
    {
      q: 'What is 15 km/h on a treadmill in mph?',
      a: `15 km/h is 9.32 mph, a 4:00 kilometre and a 6:26 mile. Held for 5 km it gives a 20:00 finish, and for 10 km a 40:00 finish. On a mph console, set 9.4 to be sure of a 4:00 kilometre.`,
    },
    {
      q: 'Are treadmill speeds in mph or km/h?',
      a: `Either, depending on how the console is set. Treadmills sold in the US normally ship in mph, and most can be switched to km/h in a maintenance or engineering menu. If you are unsure, check whether the distance window counts miles or kilometres, or hold the speed-up key: a top speed of 16 or more usually means km/h.`,
    },
    {
      q: 'How do I change my treadmill from km/h to mph?',
      a: `Look up your model's owner's manual. On many machines the units setting is in a hidden menu: on the Sole F80, F83 and F85 it is under Functions in the maintenance menu (hold Start, Stop and Enter), and on the Schwinn 860 it is in Engineering Mode (hold Stop and Speed Up for 5 seconds). Key combinations differ between brands and models, and some consoles clear stored programs when you change units.`,
    },
    {
      q: 'What km/h is a 30-minute 5K on a treadmill?',
      a: `Exactly 10 km/h, which is a 6:00 kilometre (6.21 mph). A 25-minute 5K is exactly 12 km/h and a 20-minute 5K exactly 15 km/h. A 35-minute 5K needs 8.57 km/h, so set 8.6.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With a km/h Treadmill',
  mistakesIntro:
    'Most of these come from treating km/h and mph as interchangeable, or a speed step as a pace step.',
  mistakes: [
    {
      title: 'Following a metric plan on an mph console without converting',
      body: 'A plan that says 8 km/h means 5.0 mph, not 8 mph, which is a hard run at 4:40 per kilometre. Before the session, convert each speed with km/h × 0.62 or the table on this page, and write the mph settings down so you are not doing arithmetic mid-run.',
    },
    {
      title: 'Rounding a goal pace down',
      body: 'A 2-hour half marathon needs 10.55 km/h. Setting 10.5 finishes in about 2:00:33, just over the goal. Round goal speeds up to the next 0.1 km/h (10.6 here, for 1:59:25) so the setting builds in a small margin rather than a small deficit.',
    },
    {
      title: 'Changing units through the calibration route by accident',
      body: 'On some machines the units option sits inside a calibration procedure that runs the belt automatically. The Sole F80, F83 and F85 manual warns the speed will start without warning. Use the maintenance or settings menu where the manual offers one, and stay off the belt while in any service menu.',
    },
    {
      title: 'Expecting the same 0.5 km/h step to feel the same at every speed',
      body: 'At 5 km/h, 0.5 km/h takes 65 seconds off each kilometre; at 15 km/h it takes 8. Walkers should progress in 0.1 to 0.2 km/h steps, and anyone following a pace plan should set the speed from the pace table rather than adding a fixed amount.',
    },
  ],
  relatedHeading: 'Related Speed and Pace Guides',
  related: [
    {
      kicker: 'Training',
      title: 'What Does Speed 10 Mean on a Treadmill?',
      blurb: 'Speed 10 on a US treadmill is 10 mph, a 6:00 mile.',
      url: '/what-does-speed-10-mean-on-a-treadmill/',
    },
    {
      kicker: 'Parent Chart',
      title: 'Treadmill Speed Chart: mph to Pace',
      blurb: 'Every speed from 2 to 12 mph in pace per mile and km/h, with incline and METs.',
      url: '/treadmill-pace-and-speed-chart/',
    },
    {
      kicker: 'Running',
      title: 'What Speed Is a 10-Minute Mile?',
      blurb: '6.0 mph, or 9.66 km/h, with 5K and 10K times for nearby paces.',
      url: '/what-speed-is-a-10-minute-mile-on-a-treadmill/',
    },
    {
      kicker: 'Walking',
      title: 'What Speed Should I Walk on a Treadmill?',
      blurb: 'Average walking speed, the talk test and speeds for weight loss and older walkers.',
      url: '/what-speed-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Accuracy',
      title: 'Is My Treadmill Speed Accurate?',
      blurb: 'How to check the belt against a stopwatch, whichever unit the console shows.',
      url: '/is-my-treadmill-speed-accurate/',
    },
    {
      kicker: 'Top Speed',
      title: 'How Fast Do Treadmills Go?',
      blurb: 'Top speeds by machine type, from walking pads to running treadmills.',
      url: '/how-fast-do-treadmills-go/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">On a km/h treadmill, pace per kilometre is 60 ÷ speed: 6 km/h is
            a 10:00 km, 10 km/h a 6:00 km and 12 km/h a 5:00 km.</strong> Divide by 1.609 (or
            multiply by 0.62) for mph, so 6 km/h is 3.7 mph on a US console.`,
    `Use the tables to turn a metric plan into settings, round goal speeds up, and check
            which unit your console is in before you trust any number on it. To change units,
            follow your own model's manual; for the mph side of the same conversions, see the
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#5AA9FF] font-bold no-underline">treadmill speed chart</a>.`,
  ],
};
