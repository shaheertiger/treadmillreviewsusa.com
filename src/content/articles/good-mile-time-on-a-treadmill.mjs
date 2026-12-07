const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

// USATF Masters Long Distance Running 2025 road age standards for the 1 mile, in seconds
// (Alan Jones / Tom Bernhard, approved 10 Jan 2025; MaleRoadStd2025.xlsx and
// FemaleRoadStd2025.xlsx, AgeStdSec sheets). Every time on this page is derived from these.
const AGES = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80];
const STD = {
  men: { 20: 227, 25: 227, 30: 228, 35: 236, 40: 244, 45: 254, 50: 264, 55: 275, 60: 287, 65: 301, 70: 315, 75: 339, 80: 376 },
  women: { 20: 253, 25: 253, 30: 253, 35: 255, 40: 260, 45: 268, 50: 282, 55: 298, 60: 316, 65: 336, 70: 359, 75: 386, 80: 417 },
};
const LEVELS = [0.4, 0.5, 0.6, 0.7];

const clock = (sec) => {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const mph = (sec) => (3600 / sec).toFixed(1);

const ageRows = (sex) =>
  AGES.map((age) => {
    const s = STD[sex][age];
    const cells = LEVELS.map(
      (p) => `<td class="${td}">${clock(s / p)} <span class="text-gray-400">(${mph(s / p)} mph)</span></td>`,
    ).join('');
    return `<tr><td class="${td} font-bold">${age}</td><td class="${td}">${clock(s)}</td>${cells}</tr>`;
  }).join('\n              ');

const ageTable = (sex) => `<div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Age</th>
                <th class="${th}">100% standard</th>
                <th class="${th}">40% (solid start)</th>
                <th class="${th}">50% (good)</th>
                <th class="${th}">60% (strong)</th>
                <th class="${th}">70% (very strong)</th>
              </tr>
            </thead>
            <tbody>
              ${ageRows(sex)}
            </tbody>
          </table></div>`;

export default {
  slug: 'good-mile-time-on-a-treadmill',
  title: 'What Is a Good Mile Time on a Treadmill? By Age and Level',
  description:
    'A good treadmill mile for a 20 to 30 year old is about 7:35 for men and 8:26 for women (50% age grade). Mile times and mph settings by age from 20 to 80.',
  crumbLabel: 'Good Mile Time on a Treadmill',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Training',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-12-07',
  modified: '2026-12-07',
  socialProof: '1.1k',
  h1: ['What Is a Good Mile Time', 'on a Treadmill?'],
  standfirst:
    'For a man aged 20 to 30, a mile in about 7:35 (7.9 mph) is a good recreational time and 9:30 (6.3 mph) is a solid first goal; for a woman the same marks are about 8:26 (7.1 mph) and 10:32 (5.7 mph). The targets get slower with age, and the tables below give them for every five years from 20 to 80.',
  ctas: [
    { label: 'Mile Times by Age', href: '#by-age' },
    { label: 'Times by Level', href: '#by-level' },
    { label: 'Run a Mile Test', href: '#mile-test' },
  ],
  tags: [
    'good mile time treadmill',
    'average mile time by age',
    'treadmill mile pace chart',
    'mile time by age and sex',
    'age graded mile',
  ],
  stickyCta: { text: 'See Mile Times by Age', link: '#by-age' },
  lead: `"Good" is the hard word in this question. A 9-minute mile is a fine achievement for a
          55-year-old woman in her first year of running and an easy jog for a 25-year-old who
          races. So this page does not give one number. It uses the age-grading standards that USA
          Track &amp; Field's masters long-distance council publishes for the road mile, turns them
          into target times for each age and sex, and then converts every time into the speed to
          set on a treadmill.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A good mile time on a treadmill for a recreational adult runner is roughly 7:35
            to 9:30 for men and 8:30 to 10:30 for women in their 20s and 30s, which is a treadmill
            setting of about 6.3 to 7.9 mph for men and 5.7 to 7.1 mph for women.</strong> Those
            ranges are the 40% and 50% marks on the USATF 2025 road age-grading standards for the
            mile, and they get slower as you age.
          </p>
          <ul>
            <li><strong>A solid first goal (40% age grade):</strong> about 9:28 for a man of 20 to
            30 and 10:32 for a woman; about 10:10 and 10:50 at 40; about 12:00 and 13:10 at 60.</li>
            <li><strong>A good recreational time (50%):</strong> about 7:35 for men and 8:26 for
            women of 20 to 30; 8:08 and 8:40 at 40; 9:34 and 10:32 at 60.</li>
            <li><strong>A strong club-runner time (60%):</strong> about 6:18 for men and 7:02 for
            women of 20 to 30; 7:58 and 8:47 at 60.</li>
            <li><strong>Brand new to running?</strong> Finishing a mile without walking is the first
            milestone. At 30% of the standard, a 20-year-old man runs about 12:37 (4.8 mph) and a
            woman about 14:03 (4.3 mph), and both are perfectly respectable starts.</li>
            <li><strong>Set the treadmill to 1% incline</strong> if you want the time to match what
            you would run outdoors on flat ground. A study in the Journal of Sports Sciences found
            1% best matched the energy cost of road running.</li>
          </ul>
          <p>
            To turn any mile time into a treadmill setting, or the reverse, use our
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill pace chart</a>.
            This page answers the next question: which of those times counts as good for you. The
            site reviews equipment and does not give medical advice. If you have a heart, lung or
            joint condition, or have not exercised in a long time, talk to your doctor before
            running a timed mile.
          </p>`,
    },
    {
      id: 'by-age',
      heading: 'Good Mile Times by Age: Men',
      html: `          <p>
            The table below takes the USATF Masters Long Distance Running Council's 2025 road
            standard for the 1 mile at each age (the "100% standard" column, roughly the best time
            anyone of that age and sex has been expected to run) and shows the time that equals
            40%, 50%, 60% and 70% of it. The figure in brackets is the treadmill speed in mph that
            produces that mile time. Speeds are rounded to one decimal place, the step most
            treadmill consoles use; round up rather than down if you want to be sure of the time.
          </p>
          ${ageTable('men')}
          <p>
            Read across a row to see the spread at one age, and down a column to see how a fixed
            level of fitness relative to your age slows by the decade. A man who runs a 7:34 mile
            at 25 and an 8:48 mile at 50 has, on this scale, kept exactly the same standing: both
            are 50% performances. That is the point of age-grading. It removes the unfair
            comparison between your current self and your younger self, or between you and a
            runner 30 years younger.
          </p>
          <p>
            The standards barely move between 20 and 30 and then slow at an increasing rate: about
            8 seconds per five years in the late 30s, 10 to 14 seconds in the 40s and 50s, and more
            than 20 seconds per five years after 70. The 100% times at the youngest ages (3:47) sit
            at the very top of the sport; nobody needs to compare themselves with that column, it is
            only there to show where the percentages come from.
          </p>`,
    },
    {
      id: 'by-age-women',
      heading: 'Good Mile Times by Age: Women',
      html: `          <p>
            The women's table works the same way, from the USATF 2025 women's road standard for
            the mile. The standard holds at 4:13 from 20 to 30, then slows more gently than the
            men's through the 30s and more steeply from the 50s on.
          </p>
          ${ageTable('women')}
          <p>
            One useful consequence: because the women's standard slows more slowly in the late 30s
            and 40s, the gap between the men's and women's tables narrows in middle age. At 25 the
            50% times are 7:34 and 8:26, a 52-second gap. At 45 they are 8:28 and 8:56, a 28-second
            gap. From the 50s onward the women's standard slows faster and the gap widens again.
          </p>
          <p>
            If you are between the ages shown, the real standard changes a little every year; the
            calculator linked in the sources at the end of this page, maintained by Howard Grubb,
            gives the exact figure for your age. The five-year rows above are close enough for
            setting a goal.
          </p>`,
    },
    {
      id: 'age-grading',
      heading: 'How These Numbers Work (and What They Are Not)',
      html: `          <p>
            Age-grading started with tables compiled for masters athletes in 1989 by National
            Masters News and the World Association of Veteran Athletes. The current road tables
            were developed by Alan Jones and Rex Harvey from 2002 onward, refreshed in 2010, 2015
            and 2020, and the 2025 version was approved by USATF's Masters Long Distance Running
            Council on 10 January 2025. For each distance and each single year of age they give a
            standard time built from the best performances on record.
          </p>
          <p>
            Your age-grade percentage is simply the standard divided by your time. If the standard
            for your age is 4:24 (264 seconds, a 50-year-old man) and you run 8:48 (528 seconds),
            you score 264 &divide; 528 = 50%. Work it backwards and you get the target times in the
            tables: time = standard &divide; percentage.
          </p>
          <p>
            Three things to keep in mind:
          </p>
          <ul>
            <li><strong>The labels are ours.</strong> "Solid start", "good", "strong" and "very
            strong" are this site's plain-English descriptions of the percentages, chosen for
            recreational runners. They are not official USATF categories.</li>
            <li><strong>It is not a population average.</strong> There is no official survey of how
            fast American adults run a mile, and plenty of healthy adults do not run at all. The
            tables tell you how your time compares with the best performances for your age, which
            is a fairer yardstick than an average of whoever happened to be measured.</li>
            <li><strong>It is built on road racing.</strong> The standards are for a flat, measured
            road mile. A treadmill mile is close, but not identical, for reasons covered further
            down.</li>
          </ul>
          <p>
            Age-grading is also how you compare different distances. A 50% mile and a 50% 5K are
            equivalent efforts on the same scale, so if your mile grades much higher than your 5K,
            your speed is ahead of your endurance, and the reverse means you have more endurance
            than top-end speed.
          </p>`,
    },
    {
      id: 'by-level',
      heading: 'Mile Times by Level, With Treadmill Speeds',
      html: `          <p>
            If age tables feel abstract, here is the same scale described by where a runner usually
            is in their training, using a 30-year-old as the example. Shift the times slower using
            the age tables above if you are older.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Level (age grade)</th>
                <th class="${th}">Man, 30</th>
                <th class="${th}">Woman, 30</th>
                <th class="${th}">What it usually looks like</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td} font-bold">First continuous mile (about 30%)</td><td class="${td}">12:40 &middot; 4.7 mph</td><td class="${td}">14:03 &middot; 4.3 mph</td><td class="${td}">Weeks into a run-walk plan; the goal is not stopping</td></tr>
              <tr><td class="${td} font-bold">Solid start (40%)</td><td class="${td}">9:30 &middot; 6.3 mph</td><td class="${td}">10:32 &middot; 5.7 mph</td><td class="${td}">A few months of regular running, two or three times a week</td></tr>
              <tr><td class="${td} font-bold">Good (50%)</td><td class="${td}">7:36 &middot; 7.9 mph</td><td class="${td}">8:26 &middot; 7.1 mph</td><td class="${td}">A consistent recreational runner who does some faster work</td></tr>
              <tr><td class="${td} font-bold">Strong (60%)</td><td class="${td}">6:20 &middot; 9.5 mph</td><td class="${td}">7:02 &middot; 8.5 mph</td><td class="${td}">A committed club runner with structured speed sessions</td></tr>
              <tr><td class="${td} font-bold">Very strong (70%)</td><td class="${td}">5:26 &middot; 11.1 mph</td><td class="${td}">6:01 &middot; 10.0 mph</td><td class="${td}">Wins age-group awards at local races</td></tr>
              <tr><td class="${td} font-bold">Elite (80% and above)</td><td class="${td}">4:45 &middot; 12.6 mph</td><td class="${td}">5:16 &middot; 11.4 mph</td><td class="${td}">Competitive at a high level; beyond most home treadmills</td></tr>
            </tbody>
          </table></div>
          <p>
            The "what it usually looks like" column is a rough editorial guide, not data. Two
            people with identical training can land a whole level apart because of body weight,
            build and running history. Treat the levels as the next rung to aim for, not a verdict
            on you.
          </p>
          <p>
            Notice the speeds in the top rows. Many home treadmills top out at 10 or 12 mph, so a
            70% mile for a young man (11.1 mph) is near the limit of the belt, and an 80% mile is
            beyond most of them. If you are chasing those times, check your machine's maximum speed
            before you plan a session around it. For the slower end, our guide to
            <a href="/what-speed-should-i-run-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed to run on a treadmill</a>
            sets out easy, steady and hard speeds for each level of runner.
          </p>`,
    },
    {
      id: 'treadmill-vs-road',
      heading: 'Is a Treadmill Mile the Same as a Road Mile?',
      html: `          <p>
            Close, but a flat treadmill mile is a little easier. Outdoors you push air out of the
            way; on a treadmill you are standing still in the room and there is no headwind from
            your own movement. Andrew Jones and Jonathan Doust measured this in a 1996 study in the
            <em>Journal of Sports Sciences</em> ("A 1% treadmill grade most accurately reflects the
            energetic cost of outdoor running"). Nine trained male runners ran six-minute bouts at
            speeds from 2.92 to 5.0 metres per second, about 6.5 to 11.2 mph, on a treadmill at 0%,
            1%, 2% and 3% grade and on a level road.
          </p>
          <p>
            The authors concluded that a 1% grade made the oxygen cost of treadmill running equal
            to road running across that speed range, over runs of about five minutes. At the slower
            speeds tested, 0% and 1% were both statistically indistinguishable from the road; at
            4.17 and 4.58 m/s (about 9.3 and 10.2 mph), 0% was measurably easier than running
            outside.
          </p>
          <p>
            For a mile time, that leads to a simple rule:
          </p>
          <ul>
            <li><strong>To compare with a road or track mile,</strong> run your treadmill mile at
            <a href="/treadmill-vs-running-outside/" class="text-[#0F62FE] font-medium" data-autolink>1% incline</a>. That is the closest match the research supports.</li>
            <li><strong>At 0%,</strong> expect your treadmill mile to be slightly flattering,
            especially if you are fast. The gap is small at jogging speed and grows as speed
            rises, because air resistance grows with speed.</li>
            <li><strong>Above 1%,</strong> you are running uphill. Any time you record is harder
            than the equivalent road mile, which is good training but not a fair comparison.</li>
          </ul>
          <p>
            The other variable is the treadmill itself. Console speed depends on the belt and
            roller calibration, and a machine that reads 7.0 mph while really running at 6.8 mph
            will hand you a mile time that is about 3% too fast. If your treadmill mile and your
            track mile disagree by more than you would expect, our guide to
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">checking treadmill speed accuracy</a>
            shows how to count belt revolutions and work out the real speed. The research behind
            the 1% setting is covered in more depth in
            <a href="/should-you-run-at-1-percent-incline/" class="text-[#0F62FE] font-medium">should you run at 1% incline</a>.
          </p>`,
    },
    {
      id: 'set-the-speed',
      heading: 'What Speed to Set for a Target Mile Time',
      html: `          <p>
            Once you have a target from the tables, you need the speed. The formula is mph = 60
            &divide; minutes per mile. Below are the speeds for common goal times, rounded to the
            0.1 mph steps most consoles use, with the actual mile time that setting produces.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Goal mile</th>
                <th class="${th}">Exact speed</th>
                <th class="${th}">Set the treadmill to</th>
                <th class="${th}">Mile time at that setting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td} font-bold">15:00</td><td class="${td}">4.00 mph</td><td class="${td}">4.0</td><td class="${td}">15:00</td></tr>
              <tr><td class="${td} font-bold">13:00</td><td class="${td}">4.62 mph</td><td class="${td}">4.7</td><td class="${td}">12:46</td></tr>
              <tr><td class="${td} font-bold">12:00</td><td class="${td}">5.00 mph</td><td class="${td}">5.0</td><td class="${td}">12:00</td></tr>
              <tr><td class="${td} font-bold">11:00</td><td class="${td}">5.45 mph</td><td class="${td}">5.5</td><td class="${td}">10:55</td></tr>
              <tr><td class="${td} font-bold">10:00</td><td class="${td}">6.00 mph</td><td class="${td}">6.0</td><td class="${td}">10:00</td></tr>
              <tr><td class="${td} font-bold">9:30</td><td class="${td}">6.32 mph</td><td class="${td}">6.4</td><td class="${td}">9:23</td></tr>
              <tr><td class="${td} font-bold">9:00</td><td class="${td}">6.67 mph</td><td class="${td}">6.7</td><td class="${td}">8:57</td></tr>
              <tr><td class="${td} font-bold">8:30</td><td class="${td}">7.06 mph</td><td class="${td}">7.1</td><td class="${td}">8:27</td></tr>
              <tr><td class="${td} font-bold">8:00</td><td class="${td}">7.50 mph</td><td class="${td}">7.5</td><td class="${td}">8:00</td></tr>
              <tr><td class="${td} font-bold">7:30</td><td class="${td}">8.00 mph</td><td class="${td}">8.0</td><td class="${td}">7:30</td></tr>
              <tr><td class="${td} font-bold">7:00</td><td class="${td}">8.57 mph</td><td class="${td}">8.6</td><td class="${td}">6:59</td></tr>
              <tr><td class="${td} font-bold">6:30</td><td class="${td}">9.23 mph</td><td class="${td}">9.3</td><td class="${td}">6:27</td></tr>
              <tr><td class="${td} font-bold">6:00</td><td class="${td}">10.00 mph</td><td class="${td}">10.0</td><td class="${td}">6:00</td></tr>
              <tr><td class="${td} font-bold">5:30</td><td class="${td}">10.91 mph</td><td class="${td}">11.0</td><td class="${td}">5:27</td></tr>
            </tbody>
          </table></div>
          <p>
            Where the exact speed falls between two settings, the table rounds up so you finish
            at or just under the goal. At walking and jogging speeds a single 0.1 mph step changes
            the mile by roughly 15 to 40 seconds; above 8 mph it changes it by only 4 to 6 seconds, which is
            why fast runners can fine-tune their pace far more precisely than beginners. For a
            fuller table from 2 to 12 mph in both miles and kilometres, see the
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill speed chart</a>,
            and for one popular target in detail, our page on
            <a href="/what-speed-is-a-10-minute-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed a 10-minute mile is</a>.
          </p>`,
    },
    {
      id: 'mile-test',
      heading: 'How to Run a Fair Mile Test on a Treadmill',
      html: `          <p>
            The tables are only useful if your own time is honest. A treadmill makes a timed mile
            easy to repeat, which is its great advantage over the road, as long as you run it the
            same way each time. A simple protocol:
          </p>
          <ol>
            <li><strong>Pick the day.</strong> Test after an easy or rest day, not the day after a
            long run or a hard session. Eat as you would before any run.</li>
            <li><strong>Set 1% incline</strong> before you start, so the result compares with an
            outdoor mile, and leave it there for the whole test.</li>
            <li><strong>Warm up for 10 minutes.</strong> Walk for 3 to 4 minutes, jog easily for 5,
            then add two or three 20-second pick-ups to near your goal speed with a minute of easy
            jogging between them.</li>
            <li><strong>Start the mile from a jog,</strong> not a standing start. Reset the distance
            readout or note the current distance, then raise the speed to your planned pace in one
            go.</li>
            <li><strong>Pace the first half conservatively.</strong> Run the first half mile at the
            speed for your goal time, or 0.1 to 0.2 mph slower. If you feel good at the halfway
            mark, raise the speed in small steps.</li>
            <li><strong>Hands off the rails.</strong> Holding on changes your stride and your effort,
            and the time stops meaning anything.</li>
            <li><strong>Record the time and the settings</strong> (speed changes and incline) when
            the console reaches one mile, then cool down for 5 to 10 minutes at a walk or very easy
            jog.</li>
          </ol>
          <p>
            Because you control the speed, a treadmill mile is really a series of decisions about
            when to speed up. The most common failure is setting the goal speed in the first minute
            and then hanging on. Even pacing, or a slightly faster second half, almost always gives
            the best time.
          </p>
          <p>
            Repeat the test every four to eight weeks, not every week. Fitness changes slowly, and
            a weekly all-out mile mostly measures how tired you are. If you have a heart condition,
            high blood pressure or another condition that affects exercise, ask your doctor whether
            an all-out effort is appropriate before you try one. Our guide to <a href="/treadmill-walking-for-high-blood-pressure/" class="text-[#0F62FE] font-medium">treadmill walking for high blood pressure</a> covers walking pace and session length for that situation.
          </p>`,
    },
    {
      id: 'improve',
      heading: 'How to Get a Faster Mile on the Treadmill',
      html: `          <p>
            Most runners improve their mile simply by running more often and more consistently.
            Specific speed work speeds that up once you have a base. The CDC recommends that adults
            get 150 minutes a week of moderate-intensity activity or 75 minutes of vigorous activity
            such as jogging or running, plus at least two days of muscle-strengthening activity;
            that is a sensible frame for a mile-focused week too.
          </p>
          <p>
            A simple structure for a runner who already runs three times a week:
          </p>
          <ul>
            <li><strong>One interval session.</strong> After a warm-up, run 6 to 8 repeats of 400
            metres (about a quarter mile, or 0.25 on the console) at 0.3 to 0.5 mph faster than your
            goal mile speed, with 1 to 2 minutes of walking or easy jogging between. As the
            repeats get easier, add one, then raise the speed by 0.1 mph.</li>
            <li><strong>One steady run.</strong> 20 to 30 minutes at a speed where you can talk in
            short sentences, typically 1 to 1.5 mph slower than your mile pace.</li>
            <li><strong>One easy or longer run.</strong> Conversational pace, gradually extending
            the time. Endurance is what lets you hold your pace through the third quarter of the
            mile, where most tests fall apart.</li>
            <li><strong>Strength twice a week.</strong> Squats, lunges, calf raises and core work.
            They will not show up as seconds in the first month, but they help you tolerate more
            running.</li>
          </ul>
          <p>
            Increase one thing at a time: more repeats, slightly faster repeats, or a longer easy
            run, never all three in the same week. If you are starting from scratch, follow a
            run-walk plan first; our guide to
            <a href="/how-to-start-running-on-a-treadmill/" class="text-[#0F62FE] font-medium">starting running on a treadmill</a>
            lays out the first eight weeks. Your first goal is the continuous mile; the 40% time
            comes after that.
          </p>`,
    },
    {
      id: 'walking-mile',
      heading: 'What Is a Good Walking Mile Time?',
      html: `          <p>
            Not everyone searching this is a runner. If you walk on a treadmill, the same 60
            &divide; mph arithmetic gives your mile time, and the useful benchmarks are about speed
            rather than age-grading, because the running tables above do not apply to walking.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Treadmill speed</th>
                <th class="${th}">Mile time</th>
                <th class="${th}">Pace description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td} font-bold">2.0 mph</td><td class="${td}">30:00</td><td class="${td}">Slow, recovery walk</td></tr>
              <tr><td class="${td} font-bold">2.5 mph</td><td class="${td}">24:00</td><td class="${td}">Comfortable stroll</td></tr>
              <tr><td class="${td} font-bold">3.0 mph</td><td class="${td}">20:00</td><td class="${td}">Ordinary walking pace</td></tr>
              <tr><td class="${td} font-bold">3.5 mph</td><td class="${td}">17:09</td><td class="${td}">Brisk walk</td></tr>
              <tr><td class="${td} font-bold">4.0 mph</td><td class="${td}">15:00</td><td class="${td}">Fast walk</td></tr>
              <tr><td class="${td} font-bold">4.5 mph</td><td class="${td}">13:20</td><td class="${td}">Power walk; many people jog here</td></tr>
            </tbody>
          </table></div>
          <p>
            A walking mile in 15 to 20 minutes (3 to 4 mph) is a reasonable target for most healthy
            adults. Under 15 minutes is a fast walk that many people find more comfortable as a slow
            jog. If walking is your exercise, adding incline raises the effort without raising the
            speed, which is easier on the joints than pushing toward a jog. Older walkers and anyone
            with balance concerns will find suitable starting speeds in our guide to
            <a href="/treadmill-speed-for-seniors/" class="text-[#0F62FE] font-medium">treadmill speed for seniors</a>.
          </p>`,
    },
    {
      id: 'calories-per-mile',
      heading: 'Does a Faster Mile Burn More Calories?',
      html: `          <p>
            Less than you might expect. Running faster burns calories faster per minute, but you
            also finish the mile sooner. The 2024 Adult Compendium of Physical Activities lists
            <a href="/what-are-mets-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>MET values</a> (multiples of resting energy use) for running at set speeds. Multiplying METs
            by body weight in kilograms and by hours gives an estimate of calories, and the result
            per mile is surprisingly flat across speeds.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Speed</th>
                <th class="${th}">Mile time</th>
                <th class="${th}">METs (Compendium)</th>
                <th class="${th}">Calories per mile, 154 lb (70 kg)</th>
                <th class="${th}">Calories per mile, 200 lb (91 kg)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td} font-bold">5.0 mph</td><td class="${td}">12:00</td><td class="${td}">8.5</td><td class="${td}">119</td><td class="${td}">155</td></tr>
              <tr><td class="${td} font-bold">6.0 mph</td><td class="${td}">10:00</td><td class="${td}">9.3</td><td class="${td}">109</td><td class="${td}">141</td></tr>
              <tr><td class="${td} font-bold">7.5 mph</td><td class="${td}">8:00</td><td class="${td}">11.8</td><td class="${td}">110</td><td class="${td}">143</td></tr>
              <tr><td class="${td} font-bold">9.0 mph</td><td class="${td}">6:40</td><td class="${td}">13.0</td><td class="${td}">101</td><td class="${td}">131</td></tr>
              <tr><td class="${td} font-bold">10.0 mph</td><td class="${td}">6:00</td><td class="${td}">14.8</td><td class="${td}">104</td><td class="${td}">135</td></tr>
            </tbody>
          </table></div>
          <p>
            These are estimates from standard MET values, not measurements of any individual, and
            your real burn depends on your weight, efficiency and fitness. The practical point
            holds, though: for a given distance, calories change little with pace, so if burning
            energy is your aim, covering more miles matters more than covering them faster. Speed
            work earns its place by making you fitter, not by burning much more per mile.
          </p>`,
    },
    {
      id: 'mile-and-beyond',
      heading: 'What Your Mile Time Says About Longer Runs',
      html: `          <p>
            Because the age-grading tables cover every road distance on one scale, your mile time
            gives a rough idea of what a matching 5K or 10K would be, although most runners grade
            lower at longer distances unless they train specifically for endurance. A runner whose
            mile grades at 50% but whose 5K grades at 40% has speed to spare and should spend more
            time on longer, steady runs. One whose 5K grades higher than the mile is the opposite:
            plenty of endurance, little top speed, and the interval session above will pay off
            fastest.
          </p>
          <p>
            On the treadmill this is easy to put into practice. Your mile test speed becomes the
            anchor for every other session: easy runs well below it, steady runs about 1 to 1.5
            mph below, and intervals just above. For converting a mile pace into 5K and 10K
            durations, see
            <a href="/how-long-is-a-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">how long a mile takes on a treadmill</a>,
            which also covers how far you get in 20, 30 or 60 minutes at each speed.
          </p>
          <p>
            Finally, keep the comparison fair to yourself. Your first timed mile is a baseline, not
            a grade. Most runners who keep at it improve noticeably over the first months, and the
            age tables mean you can keep setting meaningful targets for decades: a 60-year-old man
            who runs 9:34 has matched, in age-graded terms, a 25-year-old running 7:34.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is a good mile time on a treadmill for a beginner?',
      a: `Running the whole mile without stopping is the first milestone, at whatever speed. After that, a solid first goal is the 40% age-grade mark: about 9:30 (6.3 mph) for a man of 20 to 30 and 10:32 (5.7 mph) for a woman, and about 12:00 and 13:10 at 60. Run it at 1% incline to compare with an outdoor mile.`,
    },
    {
      q: 'What is a good mile time by age?',
      a: `Using the USATF 2025 road standards, a good recreational mile (50% age grade) is about 7:35 for men and 8:26 for women at 20 to 30, 8:08 and 8:40 at 40, 8:48 and 9:24 at 50, 9:34 and 10:32 at 60, and 10:30 and 11:58 at 70. The full tables above give every five years from 20 to 80.`,
    },
    {
      q: 'Is a 10 minute mile on a treadmill good?',
      a: `For most adults who are not regular racers, yes. A 10:00 mile is 6.0 mph. It is just slower than the 40% age-grade mark for a man in his 20s (9:28) and faster than that mark for a woman of the same age (10:32) and for men from about 40. For men from 65 and women from 60, it is a 50% performance or better.`,
    },
    {
      q: 'Is it easier to run a mile on a treadmill?',
      a: `Slightly, at 0% incline, because there is no air resistance. Jones and Doust (Journal of Sports Sciences, 1996) found a 1% grade made treadmill running cost the same energy as level road running at about 6.5 to 11 mph. Console speed errors can also flatter or penalise your time.`,
    },
    {
      q: 'What speed is an 8 minute mile on a treadmill?',
      a: `7.5 mph. Divide 60 by the mile time in minutes: 60 &divide; 8 = 7.5. On the age tables, an 8:00 mile is better than a 50% performance for a man from about 40 and for a woman of any adult age.`,
    },
    {
      q: 'What is the average mile time on a treadmill?',
      a: `There is no official national average, and any average depends heavily on who was measured. Rather than an average, the age-grading tables on this page compare your time with the best performances for your age and sex, which is a fairer way to judge whether a time is good.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Judging Your Mile Time',
  mistakesIntro:
    'Two of these make the number look better or worse than it is. The other two are why most first mile tests come out slower than they should.',
  mistakes: [
    {
      title: 'Comparing yourself with a young runner\'s time',
      body: 'A 9:34 mile at 60 is the same age-graded performance as 7:34 at 25. Judging a 50-year-old\'s mile against a 25-year-old\'s target makes a good result look poor. Use the row for your age in the tables, and compare percentages, not raw times.',
    },
    {
      title: 'Running the test at 0% and calling it a road mile',
      body: 'At 0% incline there is no air resistance, so a treadmill mile is slightly easier than one outdoors, more so at faster speeds. Set 1% for the whole test if you want a time that compares with the track or road, and use the same setting every time you retest.',
    },
    {
      title: 'Setting the goal speed in the first minute and hanging on',
      body: 'Starting at full goal pace, or faster, is how most treadmill mile tests fall apart in the third quarter. Run the first half at goal speed or 0.1 to 0.2 mph slower and raise the speed in small steps once you are past halfway.',
    },
    {
      title: 'Testing every week',
      body: 'An all-out mile is tiring and fitness changes slowly. Weekly tests mostly measure fatigue and tempt you to skip the easy running that actually makes you faster. Retest every four to eight weeks, after an easy day, with the same warm-up.',
    },
  ],
  relatedHeading: 'Related Pace and Speed Guides',
  related: [
    {
      kicker: 'Reference',
      title: 'Treadmill Speed Chart',
      blurb: 'Every speed from 2 to 12 mph as pace per mile and km/h.',
      url: '/treadmill-pace-and-speed-chart/',
    },
    {
      kicker: 'Training',
      title: 'What Speed Should I Run On?',
      blurb: 'Easy, steady and hard treadmill speeds by level, 4 to 10 mph.',
      url: '/what-speed-should-i-run-on-a-treadmill/',
    },
    {
      kicker: 'Reference',
      title: 'How Long Is a Mile on a Treadmill?',
      blurb: 'Time per mile at each speed, plus 5K, 10K and 10,000 steps.',
      url: '/how-long-is-a-mile-on-a-treadmill/',
    },
    {
      kicker: 'Training',
      title: 'Should You Run at 1% Incline?',
      blurb: 'The research behind the 1% setting and when it matters.',
      url: '/should-you-run-at-1-percent-incline/',
    },
    {
      kicker: 'Reference',
      title: 'What Speed Is a 10-Minute Mile?',
      blurb: '6.0 mph, and how it feels for different runners.',
      url: '/what-speed-is-a-10-minute-mile-on-a-treadmill/',
    },
    {
      kicker: 'Training',
      title: 'How to Start Running on a Treadmill',
      blurb: 'An eight-week run-walk plan to your first continuous mile and beyond.',
      url: '/how-to-start-running-on-a-treadmill/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">A good treadmill mile depends on your age and sex: for a
            recreational runner of 20 to 30 it is about 7:35 (7.9 mph) for men and 8:26 (7.1 mph)
            for women, with 9:30 and 10:32 as solid first goals.</strong> Those are the 50% and 40%
            marks on USATF's 2025 road age-grading standards, and they slow steadily with age, to
            about 9:34 and 10:32 at the 50% level at 60.`,
    `Run your test at 1% incline so it matches an outdoor mile, pace the first half
            conservatively, and retest every month or two rather than every week. Use the
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#5AA9FF] font-bold no-underline">treadmill speed chart</a>
            to turn your next target into a setting, and judge progress by your age-graded
            percentage, not by the clock alone.`,
  ],
};
