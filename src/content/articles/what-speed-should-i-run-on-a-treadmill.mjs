const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

export default {
  slug: 'what-speed-should-i-run-on-a-treadmill',
  title: 'What Speed Should I Run on a Treadmill? 4 to 10 mph by Level',
  description:
    'Most beginners run 4 to 5.5 mph, regular runners do easy runs at 5 to 6.5 mph and fast runners 7 mph plus. Speeds by level, goal and race time.',
  crumbLabel: 'What Speed Should I Run?',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Training',
  updated: 'December 2026',
  updatedLong: 'December 22, 2026',
  published: '2026-12-07',
  modified: '2026-12-22',
  socialProof: '1.1k',
  h1: ['What Speed Should I Run', 'on a Treadmill?'],
  standfirst:
    'Most beginners run comfortably at 4 to 5.5 mph, people who run regularly do their easy runs at about 5 to 6.5 mph, and faster runners train at 7 mph and above. The right number for you is the speed that gives the effort the session calls for, and a ten-minute test on your own machine will find it.',
  ctas: [
    { label: 'Speeds by Level', href: '#by-level' },
    { label: 'Find Your Speed', href: '#find-your-speed' },
  ],
  tags: ['treadmill running speed', 'what speed to run on a treadmill', 'jogging speed treadmill', 'easy run pace', 'treadmill race pace'],
  stickyCta: { text: 'Find Your Running Speed', link: '#find-your-speed' },
  lead: `"What speed should I run at?" has a different answer for every runner and every
          session, which is why charts that give one number tend to leave people either crawling
          or hanging on to the rails. What does hold for everyone is the method: pick the effort
          the session is meant to have, then find the belt speed that produces it on your machine
          today. This page gives you the typical speeds for each level and goal, the conversions
          to pace and kilometres, the race-time maths and a simple test, so you can set the belt
          with some confidence instead of guessing.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Most beginners should run at about 4 to 5.5 mph (15:00 to 10:55 per mile),
            people who already run regularly usually do easy runs at about 5 to 6.5 mph, and
            experienced runners train at 7 mph and faster.</strong> Within those ranges, choose
            the speed at which you can still talk in short sentences for easy running.
          </p>
          <ul>
            <li><strong>Brand-new runner:</strong> jog at 4 to 5 mph in short bouts with walking
            breaks at 3 to 3.5 mph. A slow jog that you can repeat is the right speed.</li>
            <li><strong>Running 20 to 30 minutes without stopping:</strong> easy runs typically
            land between 4.5 and 6 mph.</li>
            <li><strong>Regular recreational runner:</strong> easy runs at roughly 5 to 6.5 mph,
            with harder intervals or tempo work 0.5 to 2 mph faster.</li>
            <li><strong>Experienced or competitive runner:</strong> easy runs from about 6.5 to
            8 mph and faster sessions well above that.</li>
            <li><strong>Treadmill setting:</strong> 0 to 1% incline. The 1% habit matters most
            once you run faster than about 7 mph (see below).</li>
          </ul>
          <p>
            If you are still deciding between a brisk walk and a jog, start with our guide to
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed should I walk on a treadmill</a>,
            which explains why most people switch from walking to jogging around 4 to 4.5 mph.
            This page picks up from there. For every speed converted to minutes per mile and
            kilometres, see the
            <a href="/treadmill-pace-and-speed-chart/" class="text-[#0F62FE] font-medium">treadmill pace and speed chart</a>.
            Running is vigorous exercise: if you have a heart, lung, joint or blood pressure
            condition, are pregnant, or have not exercised for a long time, talk to your doctor
            before you start. This site reviews equipment and does not give medical advice.
          </p>`,
    },
    {
      id: 'by-level',
      heading: 'Treadmill Running Speed by Level',
      html: `          <p>
            The table below gives typical treadmill speeds for each stage of a running life. These
            are general training ranges, not measurements or norms from a study: height, weight,
            age, fitness, heat and how you slept all move the number by several tenths of a mile
            per hour. Use the column that matches your experience as a starting point, then adjust
            by feel.
           For sourced figures by age group, from 16,315 recreational 10K runners, see our guide to the <a href="/average-jogging-speed-by-age/" class="text-[#0F62FE] font-medium">average jogging speed by age</a>.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Level</th>
                <th class="${th}">Easy run speed</th>
                <th class="${th}">Pace per mile</th>
                <th class="${th}">Harder efforts</th>
                <th class="${th}">Walk breaks</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">First weeks (run/walk)</td><td class="${td}">4.0 to 5.0 mph</td><td class="${td}">15:00 to 12:00</td><td class="${td}">None yet</td><td class="${td}">3.0 to 3.5 mph</td></tr>
              <tr><td class="${td}">Can run 30 min</td><td class="${td}">4.5 to 6.0 mph</td><td class="${td}">13:20 to 10:00</td><td class="${td}">Short strides 0.5 mph faster</td><td class="${td}">Optional</td></tr>
              <tr><td class="${td}">Regular runner</td><td class="${td}">5.0 to 6.5 mph</td><td class="${td}">12:00 to 9:14</td><td class="${td}">6.0 to 8.0 mph</td><td class="${td}">Between intervals</td></tr>
              <tr><td class="${td}">Experienced runner</td><td class="${td}">6.5 to 8.0 mph</td><td class="${td}">9:14 to 7:30</td><td class="${td}">8.0 to 10.0 mph</td><td class="${td}">Jog recoveries</td></tr>
              <tr><td class="${td}">Competitive runner</td><td class="${td}">7.5 mph and up</td><td class="${td}">8:00 and faster</td><td class="${td}">10 mph and up</td><td class="${td}">Jog recoveries</td></tr>
            </tbody>
          </table></div>
          <p>
            Notice how wide the ranges are and how much they overlap. A 5 ft 2 in beginner and a
            6 ft 3 in beginner can be doing exactly the same workout at 4.3 and 5.4 mph, because
            the taller runner covers more ground with each stride. Neither is "better". The same
            is true of a 30-year-old and a 65-year-old who both started this year.
          </p>
          <p>
            The column people skip is the one that matters most: easy running. Most of the
            running anyone does, from beginners to marathoners, is meant to be at an easy,
            conversational speed. Harder sessions are the seasoning, not the meal. If every run
            you do sits at the top of your range, the speed is too fast for most of them.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What does "beginner" actually mean here?</h3>
          <p>
            In this table a beginner is someone who cannot yet run 20 to 30 minutes without a walk
            break, whatever their age or how fit they are in other sports. A cyclist or rower with
            a strong heart may find 6 mph easy on the lungs and still get sore shins after three
            runs, because bones and tendons adapt to running more slowly than the cardiovascular
            system does. If you are new to running, start in the first row even if you feel you
            could go faster, and move up when your legs, not just your breathing, say you are
            ready. Our guide on
            <a href="/how-to-start-running-on-a-treadmill/" class="text-[#0F62FE] font-medium">how to start running on a treadmill</a>
            lays out the first eight weeks.
          </p>`,
    },
    {
      id: 'jogging-vs-running',
      heading: 'What Speed Is Jogging vs Running on a Treadmill?',
      html: `          <p>
            There is no official line between jogging and running. In everyday use, "jogging"
            means running slowly and comfortably, and on a treadmill that usually covers roughly
            4 to 6 mph (15:00 to 10:00 per mile). "Running" is used for anything faster, though
            plenty of people call every speed above a walk running, and they are not wrong.
          </p>
          <p>
            What does have a physical boundary is walking versus running. Somewhere around 4 to
            4.5 mph, most people find that walking becomes strained and inefficient, and breaking
            into a jog feels easier even though it is a bigger bounce. Below that, walking is the
            cheaper gait. That is why our walking guide puts the upper end of fast walking at
            about 4.5 mph and why most beginner run plans start the jogging intervals at 4 mph or
            a little above.
          </p>
          <p>
            The 2024 Adult Compendium of Physical Activities, the reference table researchers use
            to assign energy costs to activities, reflects the same overlap. It lists "jogging,
            2.6 to 3.7 mph" as a separate, very light entry (3.3 <a href="/what-are-mets-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>METs</a>) and starts its "running"
            entries at 4 to 4.2 mph (13 minutes per mile). In other words, even the reference book
            treats a 4 mph trot as running for energy purposes.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Is 4 mph a jog?</h3>
          <p>
            For many people, yes: 4 mph is a 15-minute mile and a very common first jogging speed
            on a treadmill. For tall people with a long stride, 4 mph can still be a fast walk.
            Try both gaits at 4 mph for a minute each; whichever feels more natural is the right
            one for you at that speed. If you jog at 4 mph and your feet are clipping the motor
            hood or the belt feels short, the issue is usually stride length, not speed; our
            <a href="/treadmill-running-form/" class="text-[#0F62FE] font-medium">treadmill running form guide</a>
            covers foot placement.
          </p>`,
    },
    {
      id: 'find-your-speed',
      heading: 'How to Find Your Running Speed in 10 Minutes',
      html: `          <p>
            A chart can only guess. This short test reads your effort directly, and it only needs
            the speed buttons. Do it on a day when you feel normal, not the morning after a hard
            session.
          </p>
          <ol>
            <li><strong>Warm up for five minutes.</strong> Walk at 3 to 3.5 mph on a flat belt
            (0 or 1%), finishing with a minute of brisk walking.</li>
            <li><strong>Start jogging at a low speed.</strong> Beginners start at 4 mph; anyone who
            already runs 30 minutes starts at 5 mph.</li>
            <li><strong>Raise the speed by 0.2 mph every minute.</strong> Keep your stride relaxed
            and your hands off the rails.</li>
            <li><strong>Talk at the end of each minute.</strong> Say a couple of full sentences out
            loud, or count to twenty.</li>
            <li><strong>Note the last comfortable speed.</strong> The last speed at which you could
            still say those sentences without gasping is your easy running speed for now.</li>
            <li><strong>Keep going two or three more steps if you like.</strong> The speed at which
            you can only manage a few words at a time is close to your tempo or "comfortably
            hard" speed.</li>
            <li><strong>Cool down.</strong> Drop to a walk for three to five minutes.</li>
          </ol>
          <p>
            The test uses the same talk test public health bodies use to separate effort levels.
            The CDC puts it this way: a person doing moderate-intensity activity "can talk, but not
            sing", and a person doing vigorous-intensity activity "cannot say more than a few words
            without pausing for a breath." Easy running sits around the boundary between the two
            for most people; tempo running is clearly in the second.
          </p>
          <p>
            Write your easy speed down and repeat the test every four to six weeks. As you get
            fitter, the same effort will arrive at a higher speed, which is the most honest
            progress report you will get from a treadmill.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Using the 0 to 10 effort scale instead</h3>
          <p>
            If talking on a treadmill feels silly, rate the effort out of 10, where 0 is sitting
            still and 10 is an all-out sprint. The CDC describes moderate effort as "5 or 6 on a
            scale of 0 to 10" and says vigorous effort "begins at a 7 or 8". Easy runs should feel
            about 5 to 6, steady runs about 7, intervals 8 to 9. If you rate an easy run 7 or
            more, slow down by 0.3 to 0.5 mph.
          </p>
          <p>
            Heart rate is a third option if you wear a chest strap. It is more precise than the
            <a href="/treadmill-heart-rate-not-working/" class="text-[#0F62FE] font-medium" data-autolink>grip sensors</a> on most consoles, but formula-based maximums can be well off for an
            individual. Our guide to
            <a href="/treadmill-heart-rate-zones/" class="text-[#0F62FE] font-medium">treadmill heart rate zones</a>
            explains how far to trust the numbers.
          </p>`,
    },
    {
      id: 'by-goal',
      heading: 'What Speed to Run for Each Type of Session',
      html: `          <p>
            Once you know your easy speed, every other session can be set relative to it. That is
            more reliable than copying a fixed number from a plan, because it moves with your
            fitness. The table uses a runner whose easy speed is 5.5 mph (10:55 per mile) as a
            worked example; shift every figure up or down by the gap between their easy speed and
            yours.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Session</th>
                <th class="${th}">Speed vs easy</th>
                <th class="${th}">Example (easy = 5.5 mph)</th>
                <th class="${th}">How it feels</th>
                <th class="${th}">How much of your week</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Recovery run</td><td class="${td}">0.3 to 0.5 mph slower</td><td class="${td}">5.0 to 5.2 mph</td><td class="${td}">Very easy, full chat</td><td class="${td}">After hard days</td></tr>
              <tr><td class="${td}">Easy run</td><td class="${td}">Your easy speed</td><td class="${td}">5.5 mph</td><td class="${td}">Short sentences, 5-6 out of 10</td><td class="${td}">Most of it</td></tr>
              <tr><td class="${td}">Long run</td><td class="${td}">Easy or 0.2 mph slower</td><td class="${td}">5.3 to 5.5 mph</td><td class="${td}">Easy, gets harder late</td><td class="${td}">Once a week</td></tr>
              <tr><td class="${td}">Steady / tempo</td><td class="${td}">0.5 to 1.0 mph faster</td><td class="${td}">6.0 to 6.5 mph</td><td class="${td}">Comfortably hard, a few words</td><td class="${td}">0 to 1 session</td></tr>
              <tr><td class="${td}">Intervals (2 to 5 min)</td><td class="${td}">1.0 to 1.5 mph faster</td><td class="${td}">6.5 to 7.0 mph</td><td class="${td}">Hard, 8 out of 10</td><td class="${td}">0 to 1 session</td></tr>
              <tr><td class="${td}">Short repeats / strides (20 to 60 s)</td><td class="${td}">1.5 to 2.5 mph faster</td><td class="${td}">7.0 to 8.0 mph</td><td class="${td}">Fast but controlled</td><td class="${td}">A few, after easy runs</td></tr>
            </tbody>
          </table></div>
          <p>
            Two rules keep this working. First, beginners need nothing but easy running and walk
            breaks for the first couple of months; tempo runs and intervals come after you can run
            30 minutes comfortably. Second, never make every session a hard one. A week of five
            runs that are all "a bit hard" leaves you tired without the benefits of either true
            easy running or true speed work.
          </p>
          <p>
            For structured fast sessions with warm-ups and recoveries written out, see our
            <a href="/treadmill-interval-workouts/" class="text-[#0F62FE] font-medium">treadmill interval workouts</a>.
            If your goal is low-intensity aerobic base, our
            <a href="/zone-2-training-on-a-treadmill/" class="text-[#0F62FE] font-medium">zone 2 training on a treadmill</a>
            guide explains why that speed often feels embarrassingly slow, and why that is fine.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">What speed should I run for weight loss?</h3>
          <p>
            Whichever speed you can sustain long enough and often enough. Calories rise with speed
            (see the energy table below), but a pace that leaves you too sore to run again for four
            days burns less across a week than an easy pace you repeat four times. For most people
            aiming at weight loss, easy runs plus walking on an incline are the sustainable mix.
          </p>`,
    },
    {
      id: 'energy-cost',
      heading: 'How Hard Is Each Speed? METs and Calories',
      html: `          <p>
            Exercise scientists describe effort in METs, multiples of the energy you burn sitting
            still. The CDC classes activity that "burns 3 to 5.9 METs" as moderate and "6.0 METs or
            more" as vigorous, and it lists jogging or running as a standard example of vigorous
            activity. The 2024 Adult Compendium of Physical Activities gives a MET value for each
            running speed. Here are its figures with a rough calorie estimate for 30 minutes,
            using the standard approximation calories = METs &times; body weight in kg &times;
            hours.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Speed (Compendium entry)</th>
                <th class="${th}">Pace per mile</th>
                <th class="${th}">METs</th>
                <th class="${th}">30 min, 70 kg (154 lb)</th>
                <th class="${th}">30 min, 90 kg (198 lb)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">4 to 4.2 mph</td><td class="${td}">about 15:00</td><td class="${td}">6.5</td><td class="${td}">about 228 kcal</td><td class="${td}">about 292 kcal</td></tr>
              <tr><td class="${td}">4.3 to 4.8 mph</td><td class="${td}">about 13:00</td><td class="${td}">7.8</td><td class="${td}">about 273 kcal</td><td class="${td}">about 351 kcal</td></tr>
              <tr><td class="${td}">5.0 to 5.2 mph</td><td class="${td}">about 12:00</td><td class="${td}">8.5</td><td class="${td}">about 298 kcal</td><td class="${td}">about 382 kcal</td></tr>
              <tr><td class="${td}">5.5 to 5.8 mph</td><td class="${td}">about 10:45</td><td class="${td}">9.0</td><td class="${td}">about 315 kcal</td><td class="${td}">about 405 kcal</td></tr>
              <tr><td class="${td}">6 to 6.3 mph</td><td class="${td}">about 10:00</td><td class="${td}">9.3</td><td class="${td}">about 326 kcal</td><td class="${td}">about 419 kcal</td></tr>
              <tr><td class="${td}">7 mph</td><td class="${td}">8:34</td><td class="${td}">11.0</td><td class="${td}">about 385 kcal</td><td class="${td}">about 495 kcal</td></tr>
              <tr><td class="${td}">8 mph</td><td class="${td}">7:30</td><td class="${td}">12.0</td><td class="${td}">about 420 kcal</td><td class="${td}">about 540 kcal</td></tr>
              <tr><td class="${td}">9 mph</td><td class="${td}">6:40</td><td class="${td}">13.0</td><td class="${td}">about 455 kcal</td><td class="${td}">about 585 kcal</td></tr>
              <tr><td class="${td}">10 mph</td><td class="${td}">6:00</td><td class="${td}">14.8</td><td class="${td}">about 518 kcal</td><td class="${td}">about 666 kcal</td></tr>
            </tbody>
          </table></div>
          <p>
            Three things follow. Every running speed from 4 mph up is vigorous by the CDC's MET
            definition, so even a slow jog counts double toward weekly activity targets compared
            with moderate exercise: the CDC's adult guideline is 150 minutes of moderate or
            "75 minutes of vigorous-intensity" activity a week, or an equivalent combination,
            and it names jogging or running as its vigorous example. That means about 25 minutes
            of easy running three times a week meets the aerobic guideline on its own.
          </p>
          <p>
            Second, calories per minute rise with speed, but calories per mile change much less,
            because faster runs end sooner. Running a mile costs roughly the same whether you jog
            it or run it hard; going faster mainly lets you do more miles in the same time.
          </p>
          <p>
            Third, these are population averages. Your real figure depends on your body, your
            running economy and how accurate your treadmill's speed readout is. Our page on
            <a href="/treadmill-calories-burned/" class="text-[#0F62FE] font-medium">treadmill calories burned</a>
            covers why console calorie counts often disagree with each other.
          </p>`,
    },
    {
      id: 'race-pace',
      heading: 'Treadmill Speed for 5K, 10K, Half and Marathon Goal Times',
      html: `          <p>
            If you are training for a race, the useful question is what belt speed equals your
            goal time. The table below is straight arithmetic (distance divided by time), rounded
            to the 0.1 mph steps most consoles use. A 5K is 3.107 miles, a 10K 6.214 miles, a half
            marathon 13.109 miles and a marathon 26.219 miles.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Race</th>
                <th class="${th}">Goal time</th>
                <th class="${th}">Treadmill speed</th>
                <th class="${th}">Pace per mile</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">5K</td><td class="${td}">45:00</td><td class="${td}">4.1 mph</td><td class="${td}">14:29</td></tr>
              <tr><td class="${td}">5K</td><td class="${td}">40:00</td><td class="${td}">4.7 mph</td><td class="${td}">12:52</td></tr>
              <tr><td class="${td}">5K</td><td class="${td}">35:00</td><td class="${td}">5.3 mph</td><td class="${td}">11:16</td></tr>
              <tr><td class="${td}">5K</td><td class="${td}">30:00</td><td class="${td}">6.2 mph</td><td class="${td}">9:39</td></tr>
              <tr><td class="${td}">5K</td><td class="${td}">25:00</td><td class="${td}">7.5 mph</td><td class="${td}">8:03</td></tr>
              <tr><td class="${td}">5K</td><td class="${td}">20:00</td><td class="${td}">9.3 mph</td><td class="${td}">6:26</td></tr>
              <tr><td class="${td}">10K</td><td class="${td}">1:10:00</td><td class="${td}">5.3 mph</td><td class="${td}">11:16</td></tr>
              <tr><td class="${td}">10K</td><td class="${td}">1:00:00</td><td class="${td}">6.2 mph</td><td class="${td}">9:39</td></tr>
              <tr><td class="${td}">10K</td><td class="${td}">50:00</td><td class="${td}">7.5 mph</td><td class="${td}">8:03</td></tr>
              <tr><td class="${td}">Half marathon</td><td class="${td}">2:30:00</td><td class="${td}">5.2 mph</td><td class="${td}">11:27</td></tr>
              <tr><td class="${td}">Half marathon</td><td class="${td}">2:00:00</td><td class="${td}">6.6 mph</td><td class="${td}">9:09</td></tr>
              <tr><td class="${td}">Half marathon</td><td class="${td}">1:45:00</td><td class="${td}">7.5 mph</td><td class="${td}">8:01</td></tr>
              <tr><td class="${td}">Marathon</td><td class="${td}">5:00:00</td><td class="${td}">5.2 mph</td><td class="${td}">11:27</td></tr>
              <tr><td class="${td}">Marathon</td><td class="${td}">4:30:00</td><td class="${td}">5.8 mph</td><td class="${td}">10:18</td></tr>
              <tr><td class="${td}">Marathon</td><td class="${td}">4:00:00</td><td class="${td}">6.6 mph</td><td class="${td}">9:09</td></tr>
            </tbody>
          </table></div>
          <p>
            Because consoles step in 0.1 mph, rounding matters over long distances. At 6.5 mph a
            2-hour half marathon becomes about 2:01; at 6.6 mph it is about 1:59. When a goal sits
            between two settings, use the faster one for short race-pace repeats and the slower
            one for longer efforts.
          </p>
          <p>
            Race pace is not training pace. Someone aiming at a 30-minute 5K (6.2 mph) will
            typically do most of their runs well below 6.2 mph and only touch race pace in
            intervals. Our
            <a href="/what-speed-is-a-10-minute-mile-on-a-treadmill/" class="text-[#0F62FE] font-medium">what speed is a 10-minute mile on a treadmill</a>
            page walks through that pattern for the 6 mph mark, and
            <a href="/couch-to-5k-treadmill/" class="text-[#0F62FE] font-medium">Couch to 5K on a treadmill</a>
            is the place to start if the first goal is simply to finish 3.1 miles.
          </p>`,
    },
    {
      id: 'incline',
      heading: 'Should You Set 1% Incline When You Run?',
      html: `          <p>
            You will often read that you should run at 1% to match running outside. That advice
            comes from a real study: Andrew Jones and Jonathan Doust, writing in the Journal of
            Sports Sciences in 1996, had nine trained male runners run at six speeds, from 2.92 to
            5.0 metres per second (about 6.5 to 11.2 mph), on a treadmill at 0%, 1%, 2% and 3% and
            on a level road. They concluded that a 1% grade most accurately matched the energy
            cost of outdoor running over that speed range, because a treadmill runner does not
            push through still air. Our guide on <a href="/should-you-run-at-1-percent-incline/" class="text-[#0F62FE] font-medium">whether to run at 1% incline</a> explains when it matters.
          </p>
          <p>
            The detail that gets left out is speed. At their two slowest speeds (about 6.5 and
            7.5 mph), road running was not significantly different from treadmill running at
            either 0% or 1%. The air-resistance effect grows with speed, so the correction matters
            for faster runners and very little at a beginner's 4 to 5.5 mph.
          </p>
          <ul>
            <li><strong>Under about 7 mph:</strong> 0% or 1% are both fine. Choose whichever feels
            more natural.</li>
            <li><strong>About 7 mph and faster:</strong> 1% is a sensible default if you want your
            treadmill paces to translate to the road.</li>
            <li><strong>Hill work:</strong> treat incline as a separate workout variable, and
            lower the speed when you raise the grade.</li>
          </ul>
          <p>
            For how speed and grade trade off against each other, see our
            <a href="/treadmill-pace-chart-with-incline/" class="text-[#0F62FE] font-medium">treadmill pace chart with incline</a>.
            And for the other differences between belt and road (no wind, a perfectly flat
            surface, the moving belt), read
            <a href="/treadmill-vs-running-outside/" class="text-[#0F62FE] font-medium">treadmill vs running outside</a>.
          </p>`,
    },
    {
      id: 'by-age',
      heading: 'How Fast Should You Run at 40, 50, 60 and Beyond?',
      html: `          <p>
            People often search for a running speed by age, such as how fast a 61-year-old man
            should run on a treadmill. There is no official speed-by-age table for training, and
            we have not found a reliable source that gives one. What age changes is the starting
            point and the rate of progress, not the method.
          </p>
          <ul>
            <li><strong>Use the same test.</strong> The ten-minute test above works at any age.
            Your easy speed is your easy speed, whether it is 4.2 mph or 6.8 mph.</li>
            <li><strong>Expect easy pace to be slower than it once was.</strong> Running speed
            tends to decline gradually with age, so a 60-year-old returning to running after 20
            years should not use their old pace as a target.</li>
            <li><strong>Give the legs more time.</strong> Increase speed in 0.1 mph steps, add one
            change at a time (time or speed, not both) and keep at least one easy or rest day
            between harder sessions.</li>
            <li><strong>Get checked first.</strong> If you are new to vigorous
            exercise, or have any heart, lung, metabolic or joint condition, talk to your doctor
            before you start running. Many people are cleared quickly; the check is still worth
            having.</li>
          </ul>
          <p>
            A walk-run approach, alternating a few minutes of brisk walking with one or two
            minutes of jogging, is a sound way back in at any age. If running is not appealing at
            all, brisk incline walking reaches the vigorous range without the impact; our
            <a href="/treadmill-speed-for-seniors/" class="text-[#0F62FE] font-medium">treadmill speed for seniors</a>
            guide covers the walking side.
          </p>`,
    },
    {
      id: 'speed-accuracy',
      heading: 'Is Your Treadmill Speed the Same as the Road?',
      html: `          <p>
            Treadmill speed readouts are set by the manufacturer's calibration rather than
            measured from your feet, and two machines at the same number can run a little
            differently. That is why a speed that feels easy on a gym treadmill can feel hard at
            home, or why your watch and the console disagree on distance.
          </p>
          <p>
            For training, consistency matters more than absolute accuracy: use the number to
            repeat and progress sessions on your own machine. If you need it to match a race
            pace, check it. Our
            <a href="/is-my-treadmill-speed-accurate/" class="text-[#0F62FE] font-medium">is my treadmill speed accurate</a>
            guide shows how to measure the belt with a tape measure and a stopwatch.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Running speeds in km/h and minutes per km</h3>
          <p>
            Many consoles can be switched to metric, and many plans give pace per kilometre. The
            common running speeds convert like this (1 mile = 1.609 km):
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">mph</th>
                <th class="${th}">km/h</th>
                <th class="${th}">Pace per mile</th>
                <th class="${th}">Pace per km</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">4.0</td><td class="${td}">6.4</td><td class="${td}">15:00</td><td class="${td}">9:19</td></tr>
              <tr><td class="${td}">4.5</td><td class="${td}">7.2</td><td class="${td}">13:20</td><td class="${td}">8:17</td></tr>
              <tr><td class="${td}">5.0</td><td class="${td}">8.0</td><td class="${td}">12:00</td><td class="${td}">7:27</td></tr>
              <tr><td class="${td}">5.5</td><td class="${td}">8.9</td><td class="${td}">10:55</td><td class="${td}">6:47</td></tr>
              <tr><td class="${td}">6.0</td><td class="${td}">9.7</td><td class="${td}">10:00</td><td class="${td}">6:13</td></tr>
              <tr><td class="${td}">6.5</td><td class="${td}">10.5</td><td class="${td}">9:14</td><td class="${td}">5:44</td></tr>
              <tr><td class="${td}">7.0</td><td class="${td}">11.3</td><td class="${td}">8:34</td><td class="${td}">5:20</td></tr>
              <tr><td class="${td}">7.5</td><td class="${td}">12.1</td><td class="${td}">8:00</td><td class="${td}">4:58</td></tr>
              <tr><td class="${td}">8.0</td><td class="${td}">12.9</td><td class="${td}">7:30</td><td class="${td}">4:40</td></tr>
              <tr><td class="${td}">9.0</td><td class="${td}">14.5</td><td class="${td}">6:40</td><td class="${td}">4:09</td></tr>
              <tr><td class="${td}">10.0</td><td class="${td}">16.1</td><td class="${td}">6:00</td><td class="${td}">3:44</td></tr>
            </tbody>
          </table></div>
          <p>
            The full metric list, from walking speeds up, is in our
            <a href="/treadmill-speed-chart-km-h/" class="text-[#0F62FE] font-medium">treadmill speed chart in km/h</a>.
          </p>`,
    },
    {
      id: 'get-faster',
      heading: 'How to Run Faster on a Treadmill Safely',
      html: `          <p>
            The speed you can run comfortably rises with consistent training, not with forcing
            the belt faster. A simple progression that suits most recreational runners:
          </p>
          <ol>
            <li><strong>Build time before speed.</strong> Get to 30 minutes of continuous easy
            running at least three times a week before adding any faster work. Our guide to
            <a href="/how-long-should-i-run-on-a-treadmill/" class="text-[#0F62FE] font-medium">how long you should run on a treadmill</a>
            has session lengths by goal.</li>
            <li><strong>Add strides.</strong> After two easy runs a week, add four to six 20-second
            pickups about 1.5 mph faster than easy, with a minute of easy jogging between.</li>
            <li><strong>Add one quality session.</strong> Once strides feel routine, replace them
            once a week with short intervals or a tempo segment from the session table.</li>
            <li><strong>Raise speed in small steps.</strong> Move easy runs up by 0.1 to 0.2 mph
            only when the current speed feels easier than it did, and never on the same week you
            add time.</li>
            <li><strong>Retest every four to six weeks.</strong> Let the test, not impatience,
            decide when your easy speed has moved.</li>
          </ol>
          <p>
            Signs you are pushing speed too hard: easy runs that feel 7 out of 10 or harder, a
            resting heart rate that is up for several mornings, sore shins, calves or Achilles
            that do not settle within a day or two, or dreading sessions you used to enjoy. Any of
            these means back off by 0.3 to 0.5 mph for a week. Pain that changes how you run,
            chest pain, unusual breathlessness or dizziness means stop and see a doctor.
          </p>
          <h3 class="text-xl font-bold text-gray-900 mt-8 mb-3">Check your machine can keep up</h3>
          <p>
            Running speeds ask more of the treadmill than walking. Many walking pads are designed
            for walking and light jogging only and have a low top speed and a short belt, so read
            the spec sheet before you plan runs on one; our guide on
            <a href="/can-you-run-on-a-walking-pad/" class="text-[#0F62FE] font-medium">whether you can run on a walking pad</a>
            explains the limits. If your planned interval speed is near your machine's maximum,
            or the belt hesitates when your foot lands at speed, it is time to look at
            <a href="/best-treadmills-for-running/" class="text-[#0F62FE] font-medium">treadmills built for running</a>.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What speed should you set to run on a treadmill?',
      a: `Most beginners should start jogging at 4 to 5 mph with walking breaks at 3 to 3.5 mph. Regular runners usually do easy runs at about 5 to 6.5 mph. The right speed for easy runs is the fastest one at which you can still talk in short sentences; the 10-minute test on this page finds it.`,
    },
    {
      q: 'What is a good speed to run on a treadmill?',
      a: `A good speed is one that matches the session, not a fixed number. For easy runs, which should be most of your running, that is a conversational pace, often 4.5 to 6 mph for newer runners and 6 to 8 mph for experienced ones. Faster speeds belong in short intervals once a week.`,
    },
    {
      q: 'Is 4 mph good enough for jogging?',
      a: `Yes. 4 mph is a 15-minute mile and a very common first jogging speed. The 2024 Adult Compendium of Physical Activities lists running at 4 to 4.2 mph at 6.5 METs, which is vigorous by the CDC's definition. Taller people may find 4 mph is still a fast walk, which is also fine.`,
    },
    {
      q: 'Is 6 mph a good running speed?',
      a: `For most recreational runners, yes. 6 mph is a 10-minute mile, and running a 5K at that speed would take about 31 minutes. For many people it is a steady effort rather than an easy one; if you cannot talk at 6 mph, do your easy runs slower and use 6 mph for intervals.`,
    },
    {
      q: 'How fast should a 61 year old man run on a treadmill?',
      a: `There is no official speed by age. A 61-year-old should use the same effort-based test as anyone: start jogging at 4 mph and raise it 0.2 mph a minute until talking gets hard. Many returning runners in their sixties settle between 4 and 6 mph. Talk to your doctor first if you are new to vigorous exercise.`,
    },
    {
      q: 'What is considered a high speed on a treadmill?',
      a: `For running, speeds above about 8 mph (7:30 per mile) are fast for most recreational runners, and 10 mph is a 6-minute mile. Sprint repeats can go higher on machines rated for it. What counts as high depends on you: anything you can hold only for a minute or two is a high speed for that session.`,
    },
    {
      q: 'Should I run at 0 or 1 incline on a treadmill?',
      a: `Either is fine below about 7 mph. Jones and Doust (1996) found 1% best matched outdoor energy cost from about 6.5 to 11 mph, but at their two slowest speeds road running did not differ significantly from 0% or 1%. Use 1% at faster speeds if you want treadmill paces to translate to the road.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Choosing a Running Speed',
  mistakesIntro:
    'Most speed mistakes come from picking a number that looks respectable rather than one that matches the effort. Each of these has a simple fix.',
  mistakes: [
    {
      title: 'Running every session at the same "medium-hard" speed',
      body: 'A speed that is a bit too fast for easy runs and too slow for real intervals leaves you tired without the benefit of either. Find your easy speed with the talk test, run most sessions there, and make one session a week clearly harder.',
    },
    {
      title: 'Copying a speed from a chart, a friend or an app',
      body: 'Height, age, weight, fitness and the calibration of the machine all change what a given speed feels like. Use published speeds only as a starting point, then adjust by 0.2 to 0.5 mph until the effort matches the session.',
    },
    {
      title: 'Training at race pace every day',
      body: 'Running all your miles at your 5K goal speed is the fastest way to stall or get hurt. Race pace belongs in intervals; most runs should be 1 to 2 mph slower than your 5K speed.',
    },
    {
      title: 'Jumping speed in big steps',
      body: 'Going from 5 to 6 mph in one press changes your stride abruptly and makes it easy to trip or grab the rails. Change speed in 0.1 to 0.2 mph steps during a run, and raise your everyday easy speed only after a retest says it has moved.',
    },
  ],
  relatedHeading: 'Related Speed and Running Guides',
  related: [
    {
      kicker: 'Training',
      title: 'What Is a Good Mile Time on a Treadmill?',
      blurb: 'A good treadmill mile for a 20 to 30 year old is about 7:35 for men and 8:26 for women (50% age grade).',
      url: '/good-mile-time-on-a-treadmill/',
    },
    {
      kicker: 'Training',
      title: 'What Speed Should I Walk on a Treadmill?',
      blurb: 'Easy, brisk and fast walking speeds, and where walking turns into a jog.',
      url: '/what-speed-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Reference',
      title: 'Treadmill Pace and Speed Chart',
      blurb: 'Every speed from 2 to 12 mph in pace per mile and km/h.',
      url: '/treadmill-pace-and-speed-chart/',
    },
    {
      kicker: 'Training',
      title: 'What Speed Is a 10-Minute Mile?',
      blurb: '6 mph explained, with a chart and how to build up to it.',
      url: '/what-speed-is-a-10-minute-mile-on-a-treadmill/',
    },
    {
      kicker: 'Beginners',
      title: 'How to Start Running on a Treadmill',
      blurb: 'Your first eight weeks of run-walk sessions, speeds and progression.',
      url: '/how-to-start-running-on-a-treadmill/',
    },
    {
      kicker: 'Plan',
      title: 'Couch to 5K on a Treadmill',
      blurb: 'A week-by-week plan from walking to running 3.1 miles.',
      url: '/couch-to-5k-treadmill/',
    },
    {
      kicker: 'Workouts',
      title: 'Treadmill Interval Workouts',
      blurb: 'Structured fast sessions with warm-ups and recoveries.',
      url: '/treadmill-interval-workouts/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Most beginners should run at about 4 to 5.5 mph, regular
            runners do easy runs around 5 to 6.5 mph, and experienced runners train at 7 mph and
            up.</strong> Within those ranges, the right speed for most runs is the one at which you
            can still talk in short sentences, and every running speed from 4 mph up counts as
            vigorous exercise by the CDC's definition.`,
    `Find your easy speed with the ten-minute test, set your other sessions relative to it,
            use 1% incline once you run faster than about 7 mph, and retest every month or so. If
            you are still choosing between walking and jogging, start with
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#5AA9FF] font-bold no-underline">what speed to walk on a treadmill</a>.`,
  ],
};
