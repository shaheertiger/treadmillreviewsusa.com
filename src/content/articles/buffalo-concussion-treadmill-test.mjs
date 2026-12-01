const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const link = 'text-[#0F62FE] font-medium';

// Protocol figures from the BCTT Instruction Manual (Leddy, Haider and Willer), published as
// supplementary content to Bezherano et al., Clin J Sport Med 2021;31(5):465-468, and described
// the same way in Leddy et al., Curr Sports Med Rep 2018;17(8):262-270. Incline is in DEGREES.
// Every derived number on the page (percent grade, speeds, heart-rate targets) is computed here.
const pct = (deg) => Math.round(Math.tan((deg * Math.PI) / 180) * 1000) / 10;
const mph = (n) => n.toFixed(1);
const r = (n) => Math.round(n);

const STAGES = [];
for (let m = 0; m <= 20; m++) {
  const deg = Math.min(m, 15);
  const extra = m > 15 ? (m - 15) * 0.4 : 0;
  STAGES.push({ m, deg, short: 3.2 + extra, tall: 3.6 + extra });
}
const stageTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Minute</th>
                <th class="${th}">Incline (degrees)</th>
                <th class="${th}">Same incline as % grade</th>
                <th class="${th}">Speed, under 5'10"</th>
                <th class="${th}">Speed, 5'10" and over</th>
              </tr>
            </thead>
            <tbody>
${STAGES.map(
  (s) => `              <tr><td class="${td}"><strong>${s.m}</strong>${s.m === 0 ? ' (start)' : ''}</td><td class="${td}">${s.deg}°</td><td class="${td}">${pct(s.deg)}%</td><td class="${td}">${mph(s.short)} mph</td><td class="${td}">${mph(s.tall)} mph</td></tr>`
).join('\n')}
              <tr><td class="${td}"><strong>Cool-down</strong></td><td class="${td}">0°</td><td class="${td}">0%</td><td class="${td}">2.0 mph for 2 min</td><td class="${td}">2.0 mph for 2 min</td></tr>
            </tbody>
          </table></div>`;

// Heart-rate target lookup: 80% to 90% of the threshold heart rate (HRt).
const HRT_ROWS = [100, 110, 120, 130, 140, 150, 160, 170, 180];
const hrTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Threshold heart rate on the test</th>
                <th class="${th}">80% of threshold</th>
                <th class="${th}">90% of threshold</th>
                <th class="${th}">Typical first-week target range</th>
              </tr>
            </thead>
            <tbody>
${HRT_ROWS.map(
  (h) => `              <tr><td class="${td}"><strong>${h} bpm</strong></td><td class="${td}">${r(h * 0.8)} bpm</td><td class="${td}">${r(h * 0.9)} bpm</td><td class="${td}">${r(h * 0.8)}–${r(h * 0.9)} bpm, 20 min a day</td></tr>`
).join('\n')}
            </tbody>
          </table></div>`;

// Home treadmill reach: how many minutes of the incline phase a given maximum grade covers.
const HOME = [
  { label: 'Walking pad with no incline', max: 0 },
  { label: 'Treadmill topping out at 10%', max: 10 },
  { label: 'Treadmill topping out at 12%', max: 12 },
  { label: 'Treadmill topping out at 15%', max: 15 },
  { label: 'Incline trainer at 30%', max: 30 },
  { label: 'Incline trainer at 40%', max: 40 },
];
const degOf = (p) => Math.round((Math.atan(p / 100) * 180) / Math.PI * 10) / 10;
const homeTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[600px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Machine</th>
                <th class="${th}">Maximum incline in degrees</th>
                <th class="${th}">Last BCTT minute it can match</th>
                <th class="${th}">Can it run the full protocol?</th>
              </tr>
            </thead>
            <tbody>
${HOME.map((h) => {
  const d = degOf(h.max);
  const lastMin = Math.min(15, Math.floor(d));
  return `              <tr><td class="${td}">${h.label}</td><td class="${td}">${d}°</td><td class="${td}">${h.max === 0 ? 'Minute 0 only' : `Minute ${lastMin}`}</td><td class="${td}">${d >= 15 ? 'Yes, incline phase complete' : 'No, runs out of incline'}</td></tr>`;
}).join('\n')}
            </tbody>
          </table></div>`;

// Sanity checks on figures quoted in prose.
const check = (got, want, what) => {
  if (got !== want) throw new Error(`${what}: got ${got}, expected ${want}`);
};
check(pct(15), 26.8, '15 degrees as percent');
check(pct(1), 1.7, '1 degree as percent');
check(degOf(15), 8.5, '15% as degrees');
check(degOf(40), 21.8, '40% as degrees');
check(mph(STAGES[20].short), '5.2', 'minute 20 short speed');
check(mph(STAGES[20].tall), '5.6', 'minute 20 tall speed');
check(r(150 * 0.8), 120, '80% of 150');
check(r(150 * 0.9), 135, '90% of 150');

const toolHtml = `            <form class="t-form" novalidate>
              <div class="t-grid">
                <div>
                  <label for="bctt-hrt">Threshold heart rate from your test (bpm)</label>
                  <input id="bctt-hrt" name="hrt" type="number" inputmode="numeric" min="60" max="220" step="1" placeholder="e.g. 150" />
                  <span class="t-hint">The heart rate your clinician recorded when your symptoms rose by 3 or more points. If you reached exhaustion without symptoms, enter the highest heart rate you reached.</span>
                </div>
                <div>
                  <label for="bctt-age">Age (optional)</label>
                  <input id="bctt-age" name="age" type="number" inputmode="numeric" min="10" max="90" step="1" placeholder="e.g. 16" />
                  <span class="t-hint">Used only to show the threshold as a share of the 220-minus-age estimate the test manual uses.</span>
                </div>
              </div>
              <fieldset style="margin-top: 16px;">
                <legend>How did your test end?</legend>
                <label class="t-radio"><input type="radio" name="end" value="symptoms" checked /> <span>Symptoms rose by 3 or more points (symptom-limited)</span></label>
                <label class="t-radio"><input type="radio" name="end" value="exhaustion" /> <span>Exhaustion or the heart-rate ceiling, with no rise in symptoms</span></label>
              </fieldset>
            </form>
            <div class="t-out" aria-live="polite">
              <div class="t-score" data-out="score">Enter your threshold</div>
              <div class="t-band" data-out="band"></div>
              <div class="t-work" data-out="work"></div>
              <div class="t-work" data-out="age"></div>
              <div class="t-err" data-out="err"></div>
            </div>
            <p class="t-note">
              Runs in your browser; nothing you type is sent anywhere. This does the arithmetic from the
              published Buffalo protocol (80% to 90% of the threshold heart rate). It is not a
              prescription. Only the clinician who supervised your test can set your target, and you
              should not exercise after a concussion without that clearance.
            </p>
            <noscript><p class="t-note">The calculator needs JavaScript. The heart-rate table further down this page gives the same targets.</p></noscript>`;

const toolScript = `(function () {
  var box = document.querySelector('[data-tool="bctt-calculator"]');
  if (!box) return;
  var form = box.querySelector('form');
  var out = function (k) { return box.querySelector('[data-out="' + k + '"]'); };
  var num = function (id) {
    var v = box.querySelector('#' + id).value.trim();
    return v === '' ? null : Number(v);
  };
  function clear(msg) {
    out('score').textContent = msg;
    out('band').textContent = out('work').textContent = out('age').textContent = '';
  }
  function update() {
    var hrt = num('bctt-hrt'), age = num('bctt-age');
    var end = form.querySelector('input[name="end"]:checked').value;
    out('err').textContent = '';
    if (hrt === null) return clear('Enter your threshold');
    if (!isFinite(hrt) || hrt < 60 || hrt > 220) {
      clear('No target yet');
      out('err').textContent = 'Check the heart rate: enter beats per minute from 60 to 220.';
      return;
    }
    if (age !== null && (!isFinite(age) || age < 10 || age > 90)) {
      clear('No target yet');
      out('err').textContent = 'Check the age: enter 10 to 90, or leave it blank.';
      return;
    }
    var lo = Math.round(hrt * 0.8), hi = Math.round(hrt * 0.9);
    var apm = age === null ? null : 220 - age;
    if (end === 'symptoms') {
      out('score').textContent = lo + '\\u2013' + hi + ' bpm';
      out('band').textContent = 'The published Buffalo range: 80% to 90% of a ' + Math.round(hrt) + ' bpm threshold, for about 20 minutes a day.';
      out('work').textContent = 'Working: ' + Math.round(hrt) + ' \\u00d7 0.8 = ' + lo + ' bpm; ' + Math.round(hrt) + ' \\u00d7 0.9 = ' + hi + ' bpm. Stop at the first rise in symptoms or after 20 minutes at target, whichever comes first.';
    } else {
      var cap = apm === null ? null : Math.round(apm * 0.85);
      out('score').textContent = 'Up to ' + Math.round(hrt) + ' bpm';
      out('band').textContent = 'No symptom threshold. The manual allows aerobic exercise up to the highest heart rate reached' + (cap === null ? ' or 85% of age-predicted maximum.' : ', or 85% of age-predicted maximum (' + cap + ' bpm).');
      out('work').textContent = 'Symptoms at rest with no exercise threshold usually point the clinician toward the neck, the vestibular system or the jaw rather than the physiological effects of concussion.';
    }
    if (apm !== null) {
      var share = Math.round((hrt / apm) * 100);
      out('age').textContent = 'Your figure is ' + share + '% of the 220 \\u2212 ' + age + ' = ' + apm + ' bpm estimate. Leddy and colleagues (2018) report that concussed patients are typically limited at 50% to 70% of age-predicted maximum.';
    } else {
      out('age').textContent = '';
    }
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); update(); });
})();`;

export default {
  slug: 'buffalo-concussion-treadmill-test',
  title: 'Buffalo Concussion Treadmill Test: Protocol and HR Targets',
  description:
    'The BCTT is a brisk walk at 3.2 or 3.6 mph, incline up 1 degree a minute, until symptoms rise 3 points. Exercise is then set at 80-90% of that heart rate.',
  crumbLabel: 'Buffalo Concussion Treadmill Test',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Explainer',
  updated: 'December 2026',
  updatedLong: 'December 1, 2026',
  published: '2026-12-01',
  h1: ['Buffalo Concussion Treadmill Test:', 'Protocol and Heart Rate Targets'],
  standfirst:
    'The Buffalo Concussion Treadmill Test is a supervised walk at 3.2 or 3.6 mph with the incline raised 1 degree every minute until concussion symptoms rise by 3 points or you reach exhaustion. The heart rate at that point sets a sub-symptom exercise target of 80% to 90% of it, for about 20 minutes a day.',
  ctas: [
    { label: 'See the Protocol', href: '#protocol' },
    { label: 'Heart Rate Target Calculator', href: '#bctt-calculator' },
  ],
  tags: ['buffalo concussion treadmill test', 'buffalo treadmill test', 'bctt', 'concussion exercise', 'heart rate threshold'],
  stickyCta: { text: 'See the BCTT Protocol', link: '#protocol' },
  lead: `The Buffalo Concussion Treadmill Test, usually shortened to BCTT, is how many concussion
          clinics find out how much exercise a recovering brain will tolerate. Instead of telling
          patients to rest in a dark room until they feel better, the clinician walks them on a
          treadmill, makes it steadily harder and notes the exact heart rate at which headache,
          dizziness or fogginess start to climb. That number becomes the ceiling for a daily dose of
          light aerobic exercise. This page sets out the published protocol minute by minute, how
          the result is turned into a heart-rate target, who the test is and is not for, the bike
          version, and what all of it means if you are being asked to do the exercise part on a
          treadmill at home. It draws on the University at Buffalo team's own instruction manual
          and papers, cited by name throughout.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>The Buffalo Concussion Treadmill Test is a graded walking test developed by John
            Leddy and Barry Willer at the University at Buffalo: you walk at 3.2 mph (under 5 ft 10
            in) or 3.6 mph (5 ft 10 in and over) on a flat belt, the incline rises 1 degree every
            minute, and you rate your symptoms and effort each minute until your symptoms rise by 3
            or more points or you reach exhaustion.</strong> The heart rate at that moment is your
            heart rate threshold.
          </p>
          <ul>
            <li><strong>Incline is in degrees, not percent.</strong> The manual raises the belt 1
            degree a minute to 15 degrees, which is about a 26.8% grade. After minute 15 the speed
            rises 0.4 mph a minute instead.</li>
            <li><strong>Stop rules:</strong> a 3-point rise on the 0 to 10 symptom scale, a Borg
            exertion rating above 17, reaching 90% of age-predicted maximum with no symptoms, the
            examiner judging it unsafe, or the patient asking to stop.</li>
            <li><strong>The prescription:</strong> aerobic exercise at 80% to 90% of the threshold
            heart rate, about 20 minutes a day, with the target raised as tolerance improves and the
            test repeated every 2 to 3 weeks.</li>
            <li><strong>Who it is not for:</strong> anyone within 24 hours of the injury, anyone
            scoring 7 out of 10 or more on symptoms at rest, people whose balance, neck or leg
            injuries make treadmill walking unsafe, and people with cardiac contraindications to
            exercise testing.</li>
            <li><strong>The Buffalo Concussion Bike Test</strong> is the stationary-bike version for
            patients who cannot walk safely on a belt.</li>
          </ul>
          <div class="not-prose my-6 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-gray-700 leading-relaxed">
            <strong class="text-gray-900">Not medical advice. Only under clinician supervision after
            a concussion.</strong> TreadmillReviewsUSA reviews exercise equipment. The BCTT is a
            clinical test run by trained staff with a heart rate monitor and a second person behind
            the treadmill, and its own manual says it must never be used alone to diagnose a
            concussion or to clear anyone to return to play. Do not run it on yourself or your child
            at home. If you or someone else has a head injury with worsening headache, repeated
            vomiting, confusion, unusual drowsiness, weakness or a seizure, seek emergency care now.
          </div>
          <p>
            If you were sent here because a doctor mentioned a stress test for your heart rather than
            your head, that is a different test with different rules; read our explainer on
            <a href="/treadmill-stress-test/" class="${link}">what a treadmill stress test shows</a>.
          </p>`,
    },
    {
      id: 'what-it-is',
      navLabel: 'What the BCTT Is',
      heading: 'What Is the Buffalo Concussion Treadmill Test?',
      html: `          <p>
            <strong>The BCTT is a symptom-limited exercise test: its purpose is to find the heart rate
            at which concussion symptoms get worse, not to measure fitness.</strong> It grew out of
            work at the University at Buffalo's concussion clinic by sports medicine physician John
            Leddy and psychologist Barry Willer, later joined by Mohammad Haider, who co-wrote the
            current instruction manual.
          </p>
          <p>
            The team's starting point was that concussion is a physiological injury and not only a
            cognitive one. In their 2018 review "Exercise is Medicine for Concussion" (Leddy, Haider,
            Ellis and Willer, <em>Current Sports Medicine Reports</em> 17(8):262-270) they describe
            exercise intolerance after concussion as a sign of disturbed autonomic control of heart
            rate and blood flow to the brain. Breathing does not rise quite enough for the effort,
            carbon dioxide in the blood climbs, brain blood flow rises out of proportion, and
            symptoms follow. A graded treadmill test makes that intolerance visible and puts a number
            on it.
          </p>
          <h3>Where the protocol came from</h3>
          <p>
            The test is an adaptation of the Balke treadmill protocol used in cardiac exercise
            testing, which keeps the speed constant and makes the walk harder by raising the incline.
            The Buffalo group first used it in a 12-patient study of people with persistent
            post-concussion symptoms, "A preliminary study of subsymptom threshold exercise training
            for refractory post-concussion syndrome" (Leddy, Kozlowski, Donnelly, Pendergast, Epstein
            and Willer, <em>Clinical Journal of Sport Medicine</em> 2010;20(1):21-27). Before
            treatment, symptoms flared at an average heart rate of 147 bpm. After exercising 5 to 6
            days a week at 80% of that threshold, the same patients walked for about 18.7 minutes
            instead of 9.75 and reached a peak of 179 bpm without symptoms, and no adverse events
            were reported.
          </p>
          <p>
            A year later, "Reliability of a graded exercise test for assessing recovery from
            concussion" (Leddy, Baker, Kozlowski, Bisson and Willer, <em>Clinical Journal of Sport
            Medicine</em> 2011;21(2):89-94) reported that the heart rate at symptom exacerbation was
            consistent between raters (intraclass correlation 0.90) and that maximum heart rate was
            repeatable across tests (0.79). Blood pressure and perceived exertion were not. That is
            one reason the heart rate, rather than the minute you stopped or how hard it felt, is
            the number the whole method is built on.
          </p>
          <h3>What it is used for</h3>
          <p>
            The current manual lists five purposes: to measure how well the patient tolerates
            exercise; to identify the heart rate threshold; to set a safe level of exercise for
            treatment; to help tell concussion apart from other causes of similar symptoms, such as
            a neck injury; and to track physiological recovery. Leddy and Willer's 2013 review "Use
            of graded exercise testing in concussion and return-to-activity management"
            (<em>Current Sports Medicine Reports</em> 12(6):370-376) frames it the same way: a safe,
            reliable way to diagnose physiological dysfunction, separate it from other diagnoses,
            and build an aerobic treatment programme.
          </p>`,
    },
    {
      id: 'protocol',
      navLabel: 'The Protocol, Minute by Minute',
      heading: 'Buffalo Concussion Treadmill Test Protocol, Minute by Minute',
      html: `          <p>
            <strong>The protocol is short and precise: a fixed brisk-walking speed, the incline
            raised 1 degree every minute from 0 to 15 degrees, then the speed raised 0.4 mph a minute
            to a maximum of 20 minutes, with heart rate, exertion and symptoms recorded at every
            stage.</strong> The figures below are taken from the Buffalo Concussion Treadmill Test
            Instruction Manual by Leddy, Haider and Willer, published as supplementary material to
            "Practical Management: Prescribing Subsymptom Threshold Aerobic Exercise for Sport-Related
            Concussion in the Outpatient Setting" (Bezherano, Haider, Willer and Leddy, <em>Clinical
            Journal of Sport Medicine</em> 2021;31(5):465-468).
          </p>
          <h3>Before the walk</h3>
          <ul>
            <li>The clinician screens for the American Heart Association contraindications to exercise
            testing and for balance, neck or leg problems that would make walking on a belt unsafe.</li>
            <li>A <a href="/best-heart-rate-monitors-for-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>heart rate monitor</a> goes on; the manual recommends a chest strap or an optical arm
            band.</li>
            <li>The patient learns two scales: a 0 to 10 visual analogue scale for "how bad your
            concussion symptoms are", and the Borg 6 to 20 scale for "how hard you feel you are
            working". Ordinary tiredness from walking belongs on the Borg scale, not the symptom
            scale.</li>
            <li>Resting heart rate is taken after 2 minutes seated, and resting symptom and exertion
            scores are recorded.</li>
          </ul>
          <h3>The stages</h3>
${stageTable}
          <p>
            The speed column is the manual's default: 3.2 mph for patients up to 5 ft 10 in and 3.6
            mph for those 5 ft 10 in and taller. The manual allows the examiner to adjust it for
            athletic status or comfort, as long as the patient is moving at a <a href="/what-speed-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>brisk walking pace</a>, so
            a given clinic's sheet may show a slightly different number. Speeds after minute 15 in
            the table assume the default start. The percent column is not part of the protocol; it is
            the same angle expressed as a treadmill grade, added here because almost every treadmill
            sold for home use displays percent.
          </p>
          <h3>What happens each minute</h3>
          <p>
            The patient first stands on the side rails while the belt starts, then steps on. The
            heart rate at minute 0 is the standing reading on the treadmill, not the seated resting
            one. At the start of every minute the examiner records heart rate, asks for the exertion
            and symptom ratings, notes anything observed, and raises the incline by 1 degree.
            Examiners are told to keep up casual conversation, watching for difficulty speaking,
            sudden pallor or withdrawal, or a patient who seems to be hiding discomfort, and to
            notice posture changes such as slouching or a forward head, which can hint at a neck
            component.
          </p>
          <p>
            Symptom changes are scored carefully. If the rating moves, the examiner asks whether that
            is a new symptom or a worse existing one, and the manual gives 1 point for each. Its own
            example: a patient at 2 out of 10 who reports a slightly worse headache and new light
            sensitivity has risen 2 points, to 4.
          </p>
          <h3>Stop criteria</h3>
          <ol>
            <li><strong>Symptom exacerbation:</strong> a rise of 3 or more points on the symptom scale
            from the resting score.</li>
            <li><strong>Voluntary exhaustion:</strong> a Borg rating above 17 without a significant
            rise in symptoms. If the patient has not reached 80% of age-predicted maximum heart rate
            (220 minus age), the examiner encourages them to continue but does not push someone who
            is spent.</li>
            <li><strong>Rapid progression of complaints</strong>, such as head pressure turning into a
            severe focal headache, or a patient who looks faint, stops communicating or is otherwise
            at risk.</li>
            <li><strong>Reaching 90% or more of age-predicted maximum</strong> with no rise in
            symptoms and a low exertion rating, after the examiner checks the patient understands
            the Borg scale.</li>
            <li><strong>The patient asks to stop</strong> for any reason, which is recorded.</li>
          </ol>
          <p>
            After stopping, the belt drops to 2.0 mph at 0 degrees for a 2-minute cool-down if the
            patient can manage it, the measurements are repeated, and the patient rests on a chair in
            a quiet room until symptoms return to their starting level. The manual advises two staff
            for every test, one of them standing behind the treadmill throughout.
          </p>`,
    },
    {
      id: 'heart-rate-threshold',
      navLabel: 'Reading the Result',
      heading: 'What Does the Heart Rate Threshold Mean?',
      html: `          <p>
            <strong>The heart rate threshold, written HRt, is the highest heart rate reached at the
            point of symptom exacerbation. The lower it is, the less exercise the brain is currently
            tolerating.</strong> The manual's interpretation is brief: a safe level of exercise is
            considered to be below 90% of HRt.
          </p>
          <p>
            For a sense of scale, Leddy and colleagues' 2018 review notes that healthy people stop a
            graded test because of exhaustion, while concussed patients are typically limited by
            symptoms early, at around 50% to 70% of age-predicted maximum heart rate. In a large
            adolescent sample, "Sex differences in the Buffalo Concussion Treadmill Test in
            adolescents with acute sport-related concussion" (Chizuk, Willer, Horn, Haider and Leddy,
            <em>Journal of Science and Medicine in Sport</em> 2021;24(9):876-880), 190 athletes tested
            within 10 days of injury reached symptom exacerbation at an average of 134.7 bpm in boys
            and 141.5 bpm in girls, after about 9.3 and 8.4 minutes on the treadmill. Both sexes
            gained a similar 64 to 66 bpm above their resting rate before symptoms rose, and more than
            90% of each group had a change in symptoms during the test.
          </p>
          <h3>The three broad outcomes</h3>
          <p>
            <strong>Symptom-limited.</strong> Symptoms rise 3 points before exhaustion. This is
            exercise intolerance, the pattern the treatment is built around, and the HRt becomes the
            basis of the exercise prescription.
          </p>
          <p>
            <strong>Exhaustion or heart-rate ceiling with no symptom rise, but symptoms at rest.</strong>
            The manual says such patients may exercise at any heart rate up to the maximum they
            reached, or at 85% of age-predicted maximum, and that symptoms at rest without a
            physiological threshold should prompt a look at the cervical spine, the vestibular
            system or the jaw. Leddy's 2018 review notes that people with cervicogenic headache or
            dizziness can usually exercise close to exhaustion despite their symptoms.
          </p>
          <p>
            <strong>Exhaustion with no symptoms and nothing at rest.</strong> The 2018 review defines
            physiological recovery as exercising to voluntary exhaustion at 80% or more of
            age-predicted maximum heart rate without symptom exacerbation, and then exercising for
            20 minutes several days in a row without symptoms. At that point the clinician decides
            on the graduated return to sport, school or work.
          </p>
          <h3>Why the threshold also predicts recovery</h3>
          <p>
            In "Safety and Prognostic Utility of Provocative Exercise Testing in Acutely Concussed
            Adolescents: A Randomized Trial" (Leddy, Hinds, Miecznikowski and colleagues,
            <em>Clinical Journal of Sport Medicine</em> 2018;28(1):13-20), 54 adolescents tested 1 to 9
            days after a sport concussion showed two things. Taking the test did not make recovery
            slower or symptoms worse the next day, and a lower HRt on the first visit was strongly
            associated with a longer recovery. A low number is useful information for planning
            school and sport, not a verdict.
          </p>`,
    },
    {
      id: 'exercise-prescription',
      navLabel: 'From Result to Exercise Prescription',
      heading: 'How Is the BCTT Result Turned Into an Exercise Prescription?',
      html: `          <p>
            <strong>The Buffalo prescription is aerobic exercise at 80% to 90% of the heart rate
            threshold, for about 20 minutes once a day, stopped at the first sign of symptoms, with
            the target raised every week or two as tolerance improves.</strong> In "Exercise is
            Medicine for Concussion" the authors describe the dose as 80% to 90% of the threshold
            heart rate, 20 minutes a day, 6 to 7 days a week, using a heart rate monitor, with the
            session ending at the first sign of symptom exacerbation or after 20 minutes at target,
            whichever comes first.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Test result</th>
                <th class="${th}">What the Buffalo papers describe next</th>
                <th class="${th}">Source</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}"><strong>Symptom-limited</strong> (3-point rise before exhaustion)</td><td class="${td}">Aerobic exercise at 80%–90% of HRt, about 20 min a day, heart rate monitor on, stop at first symptom rise</td><td class="${td}">Leddy et al., Curr Sports Med Rep 2018; BCTT manual</td></tr>
              <tr><td class="${td}"><strong>Responding well after 1–2 weeks</strong></td><td class="${td}">Raise the target by 5–10 bpm every 1–2 weeks (athletes often 10 bpm, non-athletes 5 bpm every 2 weeks)</td><td class="${td}">Leddy et al., Curr Sports Med Rep 2018</td></tr>
              <tr><td class="${td}"><strong>Re-test</strong></td><td class="${td}">Repeat the BCTT or bike test every 2–3 weeks to set a new threshold</td><td class="${td}">Leddy et al., Curr Sports Med Rep 2018</td></tr>
              <tr><td class="${td}"><strong>No symptom threshold, but symptoms at rest</strong></td><td class="${td}">Exercise up to the maximum HR reached or 85% of age-predicted maximum; assess the neck, vestibular system and jaw</td><td class="${td}">BCTT manual</td></tr>
              <tr><td class="${td}"><strong>Exhaustion at 80%+ of age-predicted max, no symptoms</strong></td><td class="${td}">Physiological recovery; clinician manages the graduated return to sport, school or work</td><td class="${td}">Leddy et al., Curr Sports Med Rep 2018</td></tr>
              <tr><td class="${td}"><strong>Cannot walk safely on a treadmill</strong></td><td class="${td}">Use the Buffalo Concussion Bike Test instead</td><td class="${td}">BCBT manual; Haider et al., Sports Health 2019</td></tr>
              <tr><td class="${td}"><strong>Within 24 h of injury, or resting symptoms 7/10 or more</strong></td><td class="${td}">Not tested</td><td class="${td}">BCTT manual</td></tr>
            </tbody>
          </table></div>
          <h3>Heart-rate targets by threshold</h3>
          <p>
            The arithmetic is simple, and the table below does it for common thresholds. It is the
            same calculation as the calculator above.
          </p>
${hrTable}
          <h3>What the trials used</h3>
          <p>
            The 2010 pilot used 80% of the threshold. "Early Subthreshold Aerobic Exercise for
            Sport-Related Concussion: A Randomized Clinical Trial" (Leddy, Haider, Ellis and
            colleagues, <em>JAMA Pediatrics</em> 2019;173(4):319-325) also set the target at 80% of
            the heart rate at symptom exacerbation on the first-visit BCTT, about 20 minutes a day,
            on a <a href="/best-exercise-bikes/" class="text-[#0F62FE] font-medium" data-autolink>stationary bike</a> or treadmill at home or in a gym, with a new target set from a
            weekly clinic test. Sessions ended if symptoms rose 2 or more points or at 20 minutes.
            Adolescents assigned to aerobic exercise recovered in a median of 13 days against 17 for
            a stretching group.
          </p>
          <p>
            The replication, "Early targeted heart rate aerobic exercise versus placebo stretching for
            sport-related concussion in adolescents" (Leddy, Master, Mannix and colleagues,
            <em>Lancet Child &amp; Adolescent Health</em> 2021;5(11):792-799), registered its
            prescription on ClinicalTrials.gov (NCT02959216) as exercise once a day up to 90% of the
            threshold for at least 20 minutes. Among 118 adolescents aged 13 to 18, starting within 10
            days of injury, aerobic exercise cut the risk of symptoms lasting beyond 28 days by 48%,
            with no adverse events reported. That is where the commonly quoted "80% to 90%" range
            comes from: the first trials used 80%, the later one allowed up to 90%.
          </p>
          <p>
            Both trials were in adolescent athletes with sport-related concussion seen by concussion
            specialists. Adults, people injured outside sport and people with other medical problems
            are covered less directly, which is one more reason the target has to come from your own
            clinician.
          </p>`,
    },
    {
      id: 'who-its-for',
      navLabel: 'Who It Is For and Not For',
      heading: 'Who Should Take the Buffalo Concussion Treadmill Test?',
      html: `          <p>
            <strong>The BCTT is for people with a diagnosed concussion who are at least a day past the
            injury, not severely symptomatic at rest, able to walk safely on a treadmill and at low
            cardiac risk.</strong> It was developed in athletes and validated mostly in adolescents
            and young adults, but it is also used in adults; a 2024 study in <em>PM&amp;R</em>, "Use of
            the Buffalo Concussion Treadmill Test in Community Adults with Mild Traumatic Brain
            Injury" (DeGroot, Huber, Leddy and colleagues), applied a modified version in community
            adults, starting at 3.2 mph and 0 degrees and capping the test at 15 minutes.
          </p>
          <h3>Who the manual excludes</h3>
          <ul>
            <li><strong>Timing and severity:</strong> not recommended within 24 hours of the injury, or
            if resting symptoms are 7 out of 10 or more.</li>
            <li><strong>Balance and dizziness:</strong> vestibular or balance problems that make
            walking on a moving belt unsafe. The bike test exists for these patients.</li>
            <li><strong>Neck problems:</strong> cervical dysfunction bad enough that the motion of
            walking could cause considerable pain or harm.</li>
            <li><strong>Leg or spine injuries:</strong> an orthopaedic injury that compromises safe
            walking.</li>
            <li><strong>Cardiac contraindications:</strong> the AHA list for exercise testing, from a
            recent heart attack or unstable angina to uncontrolled arrhythmias, severe aortic
            stenosis, acute myocarditis or severe hypertension (above 200 mmHg systolic or 110 mmHg
            diastolic).</li>
          </ul>
          <p>
            Leddy's 2018 review sums it up as exercise testing only for patients without orthopaedic
            or vestibular problems and at low risk of cardiac disease. Heart-rate-based testing and
            prescription also depend on a heart rate that responds normally to effort, so medicines
            that blunt it, such as beta-blockers, matter; tell the clinician about anything you take.
          </p>
          <h3>What it does not do</h3>
          <p>
            The test does not diagnose concussion. The manual's first caution is that the BCTT alone
            should never be used to diagnose a concussion or to clear a patient to begin the
            return-to-play protocol; it supplements a full history and examination. A test that ends
            in exhaustion with no symptoms is one piece of evidence of recovery, alongside a normal
            examination and symptoms back to baseline, not a pass mark on its own.
          </p>`,
    },
    {
      id: 'bike-test',
      navLabel: 'The Buffalo Concussion Bike Test',
      heading: 'What Is the Buffalo Concussion Bike Test?',
      html: `          <p>
            <strong>The Buffalo Concussion Bike Test, or BCBT, is the same idea on a stationary bike:
            pedal at 60 rpm while the resistance rises every 2 minutes, by an amount set from body
            weight, until symptoms rise 3 points or exhaustion.</strong> It is meant for patients
            whose vestibular or balance problems stop them walking safely on a treadmill, and for
            research where the participant needs to move less.
          </p>
          <p>
            Its manual, also by Leddy, Haider and Willer and published alongside the treadmill
            manual, uses a recumbent or upright bike that holds a set power output in watts. The
            patient pedals at 60 ± 5 rpm without standing, and each 2-minute stage's wattage comes
            from a weight-based conversion table; for a 70 kg patient, stage 0 is 35 W, stage 1 is 45
            W and stage 5 is 85 W. The 2018 review explains that the resistances were chosen to match
            the oxygen cost of each treadmill stage. Stop rules, the 3-point symptom rise, the
            exertion and heart-rate ceilings, and the "below 90% of HRt" interpretation are the same
            as for the treadmill. Cool-down is 2 minutes at the starting resistance at about 30 rpm.
          </p>
          <p>
            Does the bike give the same answer? "The Buffalo Concussion Bike Test for Concussion
            Assessment in Adolescents" (Haider, Johnson, Mannix and colleagues, <em>Sports Health</em>
            2019;11(6):492-497) tested 20 concussed adolescents and 20 matched controls on both. The
            heart rate at symptom exacerbation was statistically equivalent: 137 bpm on the treadmill
            and 135 bpm on the bike. It took longer to get there on the bike (14.6 minutes against
            8.1), because 2-minute stages climb more slowly, so the bike's minute count is not
            comparable with the treadmill's. Healthy controls reached 175 bpm on both.
          </p>
          <p>
            For home exercise afterwards, the 2019 JAMA Pediatrics trial let patients use a
            stationary bike or treadmill, or walk or jog outdoors, as long as they wore the heart rate
            monitor. The machine matters less than holding the prescribed heart rate.
          </p>`,
    },
    {
      id: 'home-treadmill',
      navLabel: 'Home Treadmill Considerations',
      heading: 'Can You Do the BCTT or Its Exercise Plan on a Home Treadmill?',
      html: `          <p>
            <strong>The test belongs in a clinic, but the exercise prescription that follows it is
            often done at home, and a treadmill is one of the easiest ways to hold a steady heart rate
            indoors.</strong> Two different questions get mixed up here, so take them separately.
          </p>
          <h3>Running the test itself</h3>
          <p>
            Please do not. The test is designed to provoke symptoms in an injured brain, and its
            manual relies on trained staff, two people, one standing behind the belt, a monitor,
            screening for cardiac and balance contraindications, and a clinician to interpret the
            result. Every one of those safeguards is missing at home, and a number generated without
            them is not one any clinician can safely prescribe from.
          </p>
          <p>
            There is also a simple equipment problem. The manual specifies a treadmill that reaches 15
            degrees, about a 26.8% grade, and our guide to
            <a href="/treadmill-incline-percent-vs-degrees/" class="${link}">incline percent versus degrees</a>
            explains why the two units are so easy to confuse: 15% is only 8.5 degrees. A home machine
            that displays percent runs out of incline partway through the protocol, as the table
            shows. A Canadian workers' compensation training module on graded exercise and the BCTT,
            provided with permission from the Buffalo clinic, notes that the protocol is adaptable for
            a 12-degree treadmill, but that is a clinical adaptation, not a home one.
          </p>
${homeTable}
          <p>
            Only an incline trainer reaching about 27% or more could match the full incline phase, and
            the highest home incline we have confirmed is 40%, covered in our list of
            <a href="/treadmills-with-the-highest-incline/" class="${link}">treadmills with the highest incline</a>.
            Raising a percent display by 1% a minute instead is a much gentler climb than the
            published protocol, so its numbers do not line up with a clinic's.
          </p>
          <h3>Doing the prescribed exercise at home</h3>
          <p>
            Here a treadmill earns its place. The prescription is a heart rate, not a speed, so what
            you need is a machine that lets you make small, smooth changes and a reliable way to read
            your pulse:
          </p>
          <ul>
            <li><strong>A low, fine-grained starting speed.</strong> Targets after a concussion are
            often modest, and small speed steps make it easier to sit inside a 10 to 15 bpm window.
            Our guide to <a href="/what-incline-should-i-walk-on-a-treadmill/" class="${link}">what incline to walk on</a>
            explains how a few percent of grade raises heart rate at a calm walking speed, which can
            be gentler on a sore head than speeding up.</li>
            <li><strong>A chest strap, not handlebar grips.</strong> The Buffalo manuals recommend a
            chest strap or an arm band, and the trials had patients wear a monitor. Grip sensors read
            only while you hold them. Our
            <a href="/treadmill-heart-rate-zones/" class="${link}">treadmill heart rate zones</a>
            explainer covers why a strap reads more reliably.</li>
            <li><strong>A quiet, uncluttered spot.</strong> Light and noise sensitivity are common after
            concussion. Screens, loud fans and bright displays can be turned down or off.</li>
            <li><strong>Handrails and a stop key within reach.</strong> If dizziness is part of the
            picture, rails and an easy safety key matter more than motor size.</li>
          </ul>
          <p>
            Many <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pads</a> have no incline and no rails, which is fine for a flat walk at a target
            heart rate but leaves no margin for a wobble. If balance is a concern, your clinician may
            prefer a stationary bike, which is what the bike test exists for.
          </p>`,
    },
    {
      id: 'sources',
      navLabel: 'Sources',
      heading: 'Sources for This Guide',
      html: `          <p>
            <strong>Every protocol figure on this page comes from the University at Buffalo group's
            own manuals and peer-reviewed papers.</strong> We did not test anyone; this is a summary
            of published work, checked against the sources below on 1 December 2026.
          </p>
          <ul>
            <li>Leddy JJ, Haider MN, Willer BS. <em>Buffalo Concussion Treadmill Test (BCTT) – Instruction
            Manual</em> and <em>Buffalo Concussion Bike Test (BCBT) – Instruction Manual</em>, supplementary
            digital content to Bezherano I, Haider MN, Willer BS, Leddy JJ. Practical Management:
            Prescribing Subsymptom Threshold Aerobic Exercise for Sport-Related Concussion in the
            Outpatient Setting. <em>Clin J Sport Med</em> 2021;31(5):465-468. Manuals fetched 1 December
            2026 from the journal's supplementary content server.</li>
            <li>Leddy JJ, Haider MN, Ellis M, Willer BS. Exercise is Medicine for Concussion. <em>Curr
            Sports Med Rep</em> 2018;17(8):262-270 (PMC6089233, read 1 December 2026).</li>
            <li>Leddy JJ, Willer B. Use of graded exercise testing in concussion and return-to-activity
            management. <em>Curr Sports Med Rep</em> 2013;12(6):370-376.</li>
            <li>Leddy JJ, Kozlowski K, Donnelly JP, et al. A preliminary study of subsymptom threshold
            exercise training for refractory post-concussion syndrome. <em>Clin J Sport Med</em>
            2010;20(1):21-27.</li>
            <li>Leddy JJ, Baker JG, Kozlowski K, Bisson L, Willer B. Reliability of a graded exercise test
            for assessing recovery from concussion. <em>Clin J Sport Med</em> 2011;21(2):89-94.</li>
            <li>Leddy JJ, Hinds AL, Miecznikowski J, et al. Safety and Prognostic Utility of Provocative
            Exercise Testing in Acutely Concussed Adolescents: A Randomized Trial. <em>Clin J Sport
            Med</em> 2018;28(1):13-20.</li>
            <li>Leddy JJ, Haider MN, Ellis MJ, et al. Early Subthreshold Aerobic Exercise for
            Sport-Related Concussion: A Randomized Clinical Trial. <em>JAMA Pediatr</em>
            2019;173(4):319-325 (PMC6450274, read 1 December 2026).</li>
            <li>Leddy JJ, Master CL, Mannix R, et al. Early targeted heart rate aerobic exercise versus
            placebo stretching for sport-related concussion in adolescents: a randomised controlled
            trial. <em>Lancet Child Adolesc Health</em> 2021;5(11):792-799; ClinicalTrials.gov record
            NCT02959216 (read 1 December 2026); University at Buffalo news release, 30 September 2021
            (read 1 December 2026).</li>
            <li>Haider MN, Johnson SL, Mannix R, et al. The Buffalo Concussion Bike Test for Concussion
            Assessment in Adolescents. <em>Sports Health</em> 2019;11(6):492-497.</li>
            <li>Chizuk HM, Willer BS, Horn EC, Haider MN, Leddy JJ. Sex differences in the Buffalo
            Concussion Treadmill Test in adolescents with acute sport-related concussion. <em>J Sci Med
            Sport</em> 2021;24(9):876-880.</li>
            <li>DeGroot A, Huber DL, Leddy J, et al. Use of the Buffalo Concussion Treadmill Test in
            Community Adults with Mild Traumatic Brain Injury. <em>PM&amp;R</em> 2024;16(8):826-835
            (PMC11323219, read 1 December 2026).</li>
            <li>Workplace Safety and Insurance Board (Ontario). Graded Exercise Therapy and Use of the
            Buffalo Concussion Treadmill Test, training module provided with permission by Barry
            Willer and John Leddy (read 1 December 2026).</li>
          </ul>
          <p>
            Abstracts for the papers without a PMC link were read on PubMed on 1 December 2026.
          </p>`,
    },
  ],
  tool: {
    id: 'bctt-calculator',
    navLabel: 'Heart Rate Target Calculator',
    heading: 'BCTT Heart Rate Target Calculator',
    after: 'short-answer',
    intro: `          <p>
            <strong>Enter the threshold heart rate from your test and the calculator shows the 80% to
            90% range the Buffalo papers describe.</strong> Use it to understand a number your
            clinician has already given you, not to set one yourself. If your clinician gave you a
            different target, follow theirs.
          </p>`,
    html: toolHtml,
    script: toolScript,
  },
  faqs: [
    {
      q: 'What is the Buffalo Concussion Treadmill Test?',
      a: `It is a graded walking test developed at the University at Buffalo by John Leddy and Barry Willer to measure exercise tolerance after a concussion. You walk at 3.2 or 3.6 mph while the incline rises 1 degree a minute, rating symptoms and effort each minute, until symptoms rise by 3 points or you reach exhaustion. The heart rate at that point is used to set a safe exercise level.`,
    },
    {
      q: 'What speed and incline does the Buffalo treadmill test use?',
      a: `The manual starts at 3.2 mph for patients under 5 ft 10 in and 3.6 mph for taller patients, at 0 degrees. The incline rises 1 degree every minute to 15 degrees, which is about a 26.8% grade, and then the speed rises 0.4 mph a minute. The examiner can adjust the speed so it stays a brisk walk.`,
    },
    {
      q: 'What heart rate should I exercise at after the BCTT?',
      a: `The Buffalo papers describe aerobic exercise at 80% to 90% of the heart rate at which your symptoms rose, for about 20 minutes a day, stopping at the first sign of symptoms. With a threshold of 150 bpm that is 120 to 135 bpm. Your clinician sets the actual target, and raises it by 5 to 10 bpm every week or two if you are improving.`,
    },
    {
      q: 'How long does the Buffalo Concussion Treadmill Test take?',
      a: `The exercise part lasts at most 20 minutes, plus a 2-minute cool-down at 2.0 mph and rest afterwards. Concussed patients usually stop much sooner: adolescents tested within 10 days of injury averaged about 8 to 9 minutes in a 2021 study, while healthy people tend to go much longer.`,
    },
    {
      q: 'How soon after a concussion can you do the BCTT?',
      a: `The manual says it is not recommended within 24 hours of the injury or if resting symptoms are 7 out of 10 or more. In the Buffalo trials adolescents were tested within 10 days, often within the first week, and a 2018 randomised trial found testing 1 to 9 days after injury did not slow recovery.`,
    },
    {
      q: 'What is the difference between the Buffalo treadmill and bike tests?',
      a: `The bike test is for patients who cannot walk safely on a treadmill, usually because of balance problems. It uses 2-minute stages at 60 rpm with weight-based resistance rather than 1-minute incline stages. A 2019 Sports Health study found the heart rate at symptom exacerbation was equivalent on both, at about 137 and 135 bpm.`,
    },
    {
      q: 'Can I do the Buffalo Concussion Treadmill Test at home?',
      a: `No. It is designed to provoke symptoms and needs trained staff, a heart rate monitor, a second person behind the belt and cardiac and balance screening. Most home treadmills also cannot reach the 15-degree incline it specifies. The exercise plan that follows the test can often be done at home, once a clinician has set your target.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With the Buffalo Concussion Treadmill Test',
  mistakesIntro:
    'Most of the confusion around the BCTT comes from treating a clinical test as a workout. These are the errors that matter most.',
  mistakes: [
    {
      title: 'Reading the incline as percent',
      body: 'The manual raises the belt 1 degree a minute to 15 degrees, which is about 26.8% on a treadmill display. Raising a percent display 1% a minute is a far gentler climb, so the minute you reach and the heart rate there will not match a clinic test. Ask the clinic for the number they measured rather than recreating it.',
    },
    {
      title: 'Pushing through symptoms to score better',
      body: 'The point of the test is to find where symptoms start, so the manual tells examiners to stress honest reporting rather than "pushing through". Hiding a rising headache inflates the threshold and leads to a home target set too high. Report every change, even small ones.',
    },
    {
      title: 'Training above the target heart rate',
      body: 'The prescription is sub-symptom threshold: 80% to 90% of the heart rate where symptoms rose, stopped at the first sign of symptoms. Going harder on good days risks a flare. Wear a chest strap and keep to the range until your clinician raises it.',
    },
    {
      title: 'Treating a symptom-free test as clearance',
      body: 'The manual says the BCTT alone must never be used to clear a return to play. Reaching exhaustion without symptoms is one part of recovery, alongside symptoms back to baseline and a normal examination. Your clinician then runs the graduated return to sport.',
    },
  ],
  relatedHeading: 'Related Treadmill Test and Heart Rate Guides',
  related: [
    {
      kicker: 'Training',
      title: 'Treadmill Heart Rate Zones',
      blurb: 'What the zones mean, how to read heart rate reliably and why 220-minus-age misleads.',
      url: '/treadmill-heart-rate-zones/',
    },
    {
      kicker: 'Reference',
      title: 'Incline Percent vs Degrees',
      blurb: 'Why 15 degrees is a 26.8% grade and 15% is only 8.5 degrees.',
      url: '/treadmill-incline-percent-vs-degrees/',
    },
    {
      kicker: 'Walking',
      title: 'What Incline Should I Walk On?',
      blurb: 'Starting grades for easy, moderate and hard walking on a treadmill.',
      url: '/what-incline-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Explainer',
      title: 'What Does a Treadmill Stress Test Show?',
      blurb: 'The cardiac exercise test, how it runs and how it differs from the BCTT.',
      url: '/treadmill-stress-test/',
    },
    {
      kicker: 'Calculator',
      title: 'Duke Treadmill Score Calculator',
      blurb: 'The cardiac stress-test score: Bruce minutes, ST change and angina.',
      url: '/duke-treadmill-score/',
    },
    {
      kicker: 'Gear',
      title: 'Chest Strap vs Wrist Heart Rate',
      blurb: 'Which monitor to trust when a target heart rate is the whole prescription.',
      url: '/chest-strap-vs-wrist-heart-rate/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The Buffalo Concussion Treadmill Test is a supervised walk at 3.2
            or 3.6 mph with the incline raised 1 degree a minute until concussion symptoms rise by 3
            points or you reach exhaustion.</strong> The heart rate at that point, the threshold, sets
            a daily dose of about 20 minutes of aerobic exercise at 80% to 90% of it, raised every
            week or two and re-tested every 2 to 3 weeks. Randomised trials in adolescents found that
            approach sped recovery compared with stretching.`,
    `It is a clinical test with clinical safeguards, not a home workout, and most home treadmills
            cannot reach its 15-degree incline anyway. Where a treadmill helps is the exercise plan
            afterwards: pick a machine with small speed and incline steps, wear a chest strap and keep
            inside the range your clinician gives you. For more on reading heart rate during that
            walking, see our guide to
            <a href="/treadmill-heart-rate-zones/" class="text-[#5AA9FF] font-bold no-underline">treadmill heart rate zones</a>.`,
  ],
};
