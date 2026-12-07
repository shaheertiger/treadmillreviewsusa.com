const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const link = 'text-[#0F62FE] font-medium';

// Every score on this page is computed here from the published formula, so the tables, the
// worked examples and the calculator cannot disagree with each other.
const duke = (min, st, angina) => min - 5 * st - 4 * angina;
const band = (s) => (s >= 5 ? 'Low' : s <= -11 ? 'High' : 'Moderate');
const fmt = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');

const ANGINA = ['none', 'non-limiting', 'stopped the test'];

// Lookup grid: Bruce minutes down the side, ST change and angina across the top.
const GRID_MIN = [3, 5, 7, 9, 11, 13, 15];
const GRID_COLS = [
  [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2], [3, 2],
];
const gridTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[720px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Bruce minutes</th>
${GRID_COLS.map(([st, a]) => `                <th class="${th}">${st} mm ST,<br />angina ${a}</th>`).join('\n')}
              </tr>
            </thead>
            <tbody>
${GRID_MIN.map(
  (m) => `              <tr><td class="${td}"><strong>${m} min</strong></td>${GRID_COLS.map(([st, a]) => {
    const s = duke(m, st, a);
    return `<td class="${td}">${fmt(s)} <span class="text-gray-500">(${band(s)[0]})</span></td>`;
  }).join('')}</tr>`
).join('\n')}
            </tbody>
          </table></div>`;

// Minutes needed to reach the low-risk band (+5) or to stay out of the high-risk band (above −11).
const NEED_ROWS = [[0, 0], [0, 1], [0, 2], [0.5, 0], [1, 0], [1, 1], [1, 2], [1.5, 0], [2, 0], [2, 1], [2, 2], [3, 0], [3, 2]];
const needTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Max ST deviation</th>
                <th class="${th}">Angina index</th>
                <th class="${th}">Minutes for low risk (score +5)</th>
                <th class="${th}">Score is high risk at or below</th>
              </tr>
            </thead>
            <tbody>
${NEED_ROWS.map(([st, a]) => {
  const low = 5 + 5 * st + 4 * a;
  const high = -11 + 5 * st + 4 * a;
  return `              <tr><td class="${td}">${st} mm</td><td class="${td}">${a} (${ANGINA[a]})</td><td class="${td}">${low} min or more</td><td class="${td}">${high <= 0 ? 'Not reachable on time alone' : `${high} min`}</td></tr>`;
}).join('\n')}
            </tbody>
          </table></div>`;

// Worked examples: illustrations of the arithmetic, not patients.
const EXAMPLES = [
  { who: 'Completed stage 3, clean ECG, no symptoms', min: 9, st: 0, a: 0 },
  { who: 'Stopped at 7:30 for tired legs, 1 mm ST depression', min: 7.5, st: 1, a: 0 },
  { who: 'Reached 12 minutes, 1 mm ST change, chest tightness that did not stop the test', min: 12, st: 1, a: 1 },
  { who: 'Stopped at 6 minutes with chest pain, 1.5 mm ST depression', min: 6, st: 1.5, a: 2 },
  { who: 'Stopped at 4 minutes with chest pain, 2 mm ST depression', min: 4, st: 2, a: 2 },
  { who: 'Reached 10 minutes, 3 mm ST depression, no symptoms', min: 10, st: 3, a: 0 },
];
const exampleTable = `          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[640px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Example</th>
                <th class="${th}">Time</th>
                <th class="${th}">− 5 × ST</th>
                <th class="${th}">− 4 × angina</th>
                <th class="${th}">Score</th>
                <th class="${th}">Risk group</th>
              </tr>
            </thead>
            <tbody>
${EXAMPLES.map((e) => {
  const s = duke(e.min, e.st, e.a);
  return `              <tr><td class="${td}">${e.who}</td><td class="${td}">${e.min}</td><td class="${td}">− ${5 * e.st} (${e.st} mm)</td><td class="${td}">− ${4 * e.a} (index ${e.a})</td><td class="${td}"><strong>${fmt(s)}</strong></td><td class="${td}">${band(s)}</td></tr>`;
}).join('\n')}
            </tbody>
          </table></div>`;

// Sanity checks on the examples quoted in prose below.
const check = (min, st, a, want) => {
  if (duke(min, st, a) !== want) throw new Error(`duke(${min}, ${st}, ${a}) is ${duke(min, st, a)}, not ${want}`);
};
check(9, 0, 0, 9);
check(7.5, 1, 0, 2.5);
check(12, 1, 1, 3);
check(6, 1.5, 2, -9.5);
check(4, 2, 2, -14);
check(10, 3, 0, -5);
check(8, 1, 0, 3);

const toolHtml = `            <form class="t-form" novalidate>
              <div class="t-grid">
                <div>
                  <label for="dts-min">Exercise time (Bruce protocol)</label>
                  <div class="t-grid" style="grid-template-columns: 1fr 1fr; gap: 8px;">
                    <input id="dts-min" name="minutes" type="number" inputmode="decimal" min="0" max="30" step="1" placeholder="Minutes" aria-label="Minutes" />
                    <input id="dts-sec" name="seconds" type="number" inputmode="numeric" min="0" max="59" step="1" placeholder="Seconds" aria-label="Seconds" />
                  </div>
                  <span class="t-hint">Total time walking on a standard Bruce protocol, from your report. Each stage is 3 minutes.</span>
                </div>
                <div>
                  <label for="dts-st">Maximum ST deviation (mm)</label>
                  <input id="dts-st" name="st" type="number" inputmode="decimal" min="0" max="10" step="0.5" placeholder="e.g. 1" />
                  <span class="t-hint">Largest ST depression or elevation during or after exercise. Enter 0 if your report says no significant change.</span>
                </div>
              </div>
              <fieldset style="margin-top: 16px;">
                <legend>Angina during the test</legend>
                <label class="t-radio"><input type="radio" name="angina" value="0" checked /> <span>0: no angina</span></label>
                <label class="t-radio"><input type="radio" name="angina" value="1" /> <span>1: angina that did not stop the test</span></label>
                <label class="t-radio"><input type="radio" name="angina" value="2" /> <span>2: angina that was the reason the test stopped</span></label>
              </fieldset>
            </form>
            <div class="t-out" aria-live="polite">
              <div class="t-score" data-out="score">Enter your time</div>
              <div class="t-band" data-out="band"></div>
              <div class="t-work" data-out="work"></div>
              <div class="t-work" data-out="need"></div>
              <div class="t-err" data-out="err"></div>
            </div>
            <p class="t-note">
              Runs in your browser; nothing you type is sent anywhere. The risk groups and annual
              mortality figures are the published group averages from Mark et al., NEJM 1991. They
              describe groups of outpatients with suspected coronary disease, not you, and your
              cardiologist interprets your result.
            </p>
            <noscript><p class="t-note">The calculator needs JavaScript. The lookup tables further down this page give the same scores.</p></noscript>`;

const toolScript = `(function () {
  var box = document.querySelector('[data-tool="duke-calculator"]');
  if (!box) return;
  var form = box.querySelector('form');
  var out = function (k) { return box.querySelector('[data-out="' + k + '"]'); };
  var num = function (id) {
    var v = box.querySelector('#' + id).value.trim();
    return v === '' ? null : Number(v);
  };
  var sign = function (n) {
    var r = Math.round(n * 10) / 10;
    return r > 0 ? '+' + r : r < 0 ? '\\u2212' + Math.abs(r) : '0';
  };
  var BANDS = {
    low: ['Low risk (+5 or higher)', 'In the 1991 outpatient validation this group had about 0.25% average annual mortality and 99% four-year survival.'],
    moderate: ['Moderate risk (\\u221210 to +4)', 'In the 1991 outpatient validation this group had about 1.25% average annual mortality and 95% four-year survival.'],
    high: ['High risk (\\u221211 or lower)', 'In the 1991 outpatient validation this group had about 5% average annual mortality and 79% four-year survival.']
  };
  function clear(msg) {
    out('score').textContent = msg;
    out('band').textContent = out('work').textContent = out('need').textContent = '';
    box.removeAttribute('data-band');
  }
  function update() {
    var m = num('dts-min'), s = num('dts-sec'), st = num('dts-st');
    var a = Number(form.querySelector('input[name="angina"]:checked').value);
    out('err').textContent = '';
    if (m === null && s === null) return clear('Enter your time');
    var mins = (m || 0) + (s || 0) / 60;
    if (st === null) st = 0;
    if (!isFinite(mins) || mins < 0 || mins > 30 || (s !== null && (s < 0 || s >= 60))) {
      clear('No score yet');
      out('err').textContent = 'Check the time: minutes 0 to 30, seconds 0 to 59.';
      return;
    }
    if (!isFinite(st) || st < 0 || st > 10) {
      clear('No score yet');
      out('err').textContent = 'Check the ST deviation: enter millimetres from 0 to 10.';
      return;
    }
    var score = mins - 5 * st - 4 * a;
    var key = score >= 5 ? 'low' : score <= -11 ? 'high' : 'moderate';
    box.setAttribute('data-band', key);
    out('score').textContent = 'Duke score ' + sign(score);
    out('band').textContent = BANDS[key][0] + '. ' + BANDS[key][1];
    out('work').textContent = 'Working: ' + (Math.round(mins * 100) / 100) + ' min \\u2212 (5 \\u00d7 ' + st + ' mm) \\u2212 (4 \\u00d7 ' + a + ') = ' + sign(score) + '.';
    var need = 5 + 5 * st + 4 * a;
    var note = key === 'low' ? '' : 'With the same ST change and angina, the score reaches the low-risk band at ' + (Math.round(need * 10) / 10) + ' minutes of exercise' + (need > 21 ? ', longer than the 21 minutes of a full Bruce protocol.' : '.');
    if (st > 0 && st < 1) note += (note ? ' ' : '') + 'The ACC/AHA nomogram enters a deviation under 1 mm as 0; with 0 the score would be ' + sign(mins - 4 * a) + '.';
    out('need').textContent = note;
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); update(); });
})();`;

export default {
  slug: 'duke-treadmill-score',
  title: 'Duke Treadmill Score Calculator: Formula and Risk Groups',
  description:
    'Duke score = Bruce minutes − 5 × ST deviation (mm) − 4 × angina index. +5 or more is low risk, −10 to +4 moderate, −11 or lower high. Calculator inside.',
  crumbLabel: 'Duke Treadmill Score',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Calculator',
  updated: 'December 2026',
  updatedLong: 'December 7, 2026',
  published: '2026-11-30',
  modified: '2026-12-07',
  h1: ['Duke Treadmill Score Calculator:', 'Formula and Risk Groups'],
  standfirst:
    'The Duke Treadmill Score is exercise minutes on the Bruce protocol, minus 5 times the largest ST-segment change in millimetres, minus 4 times the angina index. A score of +5 or more is low risk, −10 to +4 is moderate, and −11 or lower is high risk. Enter your numbers below, or use the lookup tables.',
  ctas: [
    { label: 'Open the Calculator', href: '#duke-calculator' },
    { label: 'Risk Groups', href: '#risk-groups' },
  ],
  tags: ['duke treadmill score', 'duke treadmill score calculator', 'bruce protocol', 'exercise stress test', 'st depression'],
  stickyCta: { text: 'Calculate a Duke Score', link: '#duke-calculator' },
  lead: `The Duke Treadmill Score is the number cardiologists use to turn an exercise stress test
          into a risk estimate. It takes three things from the test, how long you walked, how far
          the ST segment of your ECG moved and whether you had chest pain, and weighs them into a
          single figure that sorts patients into low, moderate and high risk. This page is the
          dedicated calculator: the formula, a working calculator, a lookup table for every common
          combination, worked examples, the published outcomes for each risk group, and the
          situations in which the score should not be used at all. Our companion page on
          <a href="/average-time-on-treadmill-stress-test-by-age/" class="${link}">average stress test time by age</a>
          covers how long people of your age and sex usually last on the treadmill.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Duke Treadmill Score = exercise time in minutes (Bruce protocol) − (5 × maximum
            ST deviation in mm) − (4 × angina index), where the angina index is 0 for no angina, 1
            for angina that did not stop the test and 2 for angina that ended it.</strong> It was
            developed by Daniel Mark and colleagues at Duke University and published in the
            <em>Annals of Internal Medicine</em> in 1987, then validated in outpatients in the
            <em>New England Journal of Medicine</em> in 1991.
          </p>
          <ul>
            <li><strong>+5 or higher: low risk.</strong> About 0.25% average annual mortality in the
            1991 outpatient study.</li>
            <li><strong>−10 to +4: moderate risk.</strong> About 1.25% average annual
            mortality.</li>
            <li><strong>−11 or lower: high risk.</strong> About 5% average annual mortality.</li>
            <li><strong>A clean test needs 5 minutes to be low risk.</strong> With no ST change and
            no angina, the score is simply your exercise time, so anything past the first 3-minute
            stage and into the second clears +5.</li>
            <li><strong>Each millimetre of ST change costs 5 minutes</strong>, and angina that stops
            the test costs 8. The ECG and symptoms can outweigh a long walk.</li>
          </ul>
          <p>
            The score belongs to a specific setting: an exercise ECG on the Bruce protocol in
            someone being assessed for suspected coronary artery disease. For what the test itself
            involves, read
            <a href="/treadmill-stress-test/" class="${link}">what a treadmill stress test shows</a>.
          </p>
          <div class="not-prose my-6 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-gray-700 leading-relaxed">
            <strong class="text-gray-900">Not medical advice.</strong> TreadmillReviewsUSA reviews
            exercise equipment. This calculator does the published arithmetic; it does not interpret
            your test. Your cardiologist reads the score together with the full ECG, your blood
            pressure response, your symptoms, your medicines and your history, and decides what it
            means for you. If you have chest pain, pressure or unusual breathlessness now, contact a
            doctor or emergency services rather than calculating anything.
          </div>`,
    },
    {
      id: 'formula',
      navLabel: 'The Formula, Input by Input',
      heading: 'How Is the Duke Treadmill Score Calculated?',
      html: `          <p>
            <strong>The score subtracts two penalties from your exercise time.</strong> Written
            out in full, as it appears in the 1987 paper and in the ACC/AHA exercise testing
            guideline:
          </p>
          <p class="font-bold">
            Duke Treadmill Score = exercise time (min) − (5 × ST deviation, mm) − (4 × angina index)
          </p>
          <p>
            Each input has a precise meaning, and most of the mistakes people make with the score
            come from reading one of them loosely.
          </p>
          <h3>Exercise time</h3>
          <p>
            This is the total time you exercised on a <em>standard</em> Bruce protocol, in minutes,
            before the test stopped. Decimals count: 7 minutes 30 seconds is 7.5. It is not the
            time you spent in the room, and it does not include the warm-down or the recovery
            period lying on the couch. The Bruce protocol raises speed and grade every three
            minutes, starting at 1.7 mph and a 10% grade, so the time encodes how far up that
            staircase of effort you climbed. Finishing stage 1 is 3 minutes, stage 2 is 6, stage 3
            is 9 and stage 4 is 12. If your lab used a different protocol, see the section on
            <a href="#other-protocols" class="${link}">other protocols and METs</a> below before
            you use the calculator.
          </p>
          <h3>Maximum ST deviation</h3>
          <p>
            The ST segment is the flat stretch of the ECG between the end of one heartbeat's
            electrical spike and the following T wave. When part of the heart muscle is short of
            blood during exercise, that stretch typically drops below the baseline (ST depression)
            or, less often, rises above it (ST elevation). The Duke input is the <em>largest</em>
            net deviation, in millimetres, in any lead during or after exercise. On a standard ECG
            calibration, 1 mm is one small square, or 0.1 millivolts. The ACC/AHA 2002 guideline
            (Gibbons et al.) notes that it can be measured 60 to 80 milliseconds after the J point,
            where the QRS complex ends, and that a deviation under 1 mm is entered as 0. MDCalc's
            widely used version of the calculator specifies the net deviation excluding lead aVR.
            You will not normally be able to measure this yourself from a printout, and you should
            not try: use the figure your report states, or ask for it.
          </p>
          <h3>Angina index</h3>
          <p>
            The treadmill angina index records chest pain during the test on a three-point scale.
            It is 0 if you had no angina, 1 if you had angina but it did not stop the test, and 2 if
            angina was the reason the test stopped. Breathlessness, tired legs or <a href="/are-treadmills-bad-for-your-knees/" class="text-[#0F62FE] font-medium" data-autolink>knee pain</a> are not
            angina for this purpose, which is why the staff ask you exactly what you feel and where.
            A test that ends because you are exhausted, with no chest pain, scores 0 however hard it
            felt.
          </p>
          <p>
            That is the whole formula. There are no adjustments for age, sex, weight or medicines,
            which is part of why it travelled so well into everyday practice, and also part of why
            the result always needs a clinician's reading on top.
          </p>`,
    },
    {
      id: 'risk-groups',
      navLabel: 'Risk Groups and Outcomes',
      heading: 'What Do the Duke Treadmill Score Risk Groups Mean?',
      html: `          <p>
            <strong>The score is sorted into three bands: +5 or higher is low risk, −10 to +4 is
            moderate risk, and −11 or lower is high risk.</strong> The bands come from the original
            Duke work and are the same cut-offs used in the ACC/AHA 2002 exercise testing guideline
            and the 2012 ACCF/AHA guideline for stable ischemic heart disease (Fihn et al.), which
            lists a low-risk Duke score among its low-risk findings and a score of −11 or lower
            among its high-risk ones.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[620px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Duke score</th>
                <th class="${th}">Risk group</th>
                <th class="${th}">Share of outpatients</th>
                <th class="${th}">Four-year survival</th>
                <th class="${th}">Average annual mortality</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">+5 or higher</td><td class="${td}">Low</td><td class="${td}">About two thirds (62%)</td><td class="${td}">99%</td><td class="${td}">About 0.25%</td></tr>
              <tr><td class="${td}">−10 to +4</td><td class="${td}">Moderate</td><td class="${td}">About one third (34%)</td><td class="${td}">95%</td><td class="${td}">About 1.25%</td></tr>
              <tr><td class="${td}">−11 or lower</td><td class="${td}">High</td><td class="${td}">4%</td><td class="${td}">79%</td><td class="${td}">About 5%</td></tr>
            </tbody>
          </table></div>
          <p>
            Source: Mark DB, Shaw L, Harrell FE Jr and colleagues, "Prognostic value of a treadmill
            exercise score in outpatients with suspected coronary artery disease", <em>N Engl J
            Med</em> 1991;325:849-53. The study followed 613 consecutive outpatients referred for
            exercise testing with suspected coronary disease, and their scores ranged from −25 to
            +15. The original derivation, Mark DB, Hlatky MA, Harrell FE Jr and colleagues,
            "Exercise treadmill score for predicting prognosis in coronary artery disease",
            <em>Ann Intern Med</em> 1987;106:793-800, used 2,842 inpatients with chest pain who
            had both a treadmill test and cardiac catheterisation. In that sicker group, 34% scored
            low risk with an annual cardiovascular mortality of about 0.5%, and 13% scored high risk
            with an annual mortality of 5% or more.
          </p>
          <h3>How clinicians tend to use each band</h3>
          <p>
            In broad terms, and only as a description of the guideline logic rather than advice for
            any one person: a low-risk score is reassuring enough that many patients can be managed
            without going straight to invasive testing; a high-risk score is a strong reason to look
            at the coronary arteries directly, usually with angiography; and a moderate score is
            where most of the clinical judgement happens, often with an imaging stress test
            (stress echocardiography or a nuclear scan) or CT coronary angiography to settle the
            question. Your cardiologist also weighs things the score leaves out, such as how your
            blood pressure behaved, whether you had rhythm problems, how quickly your heart rate
            recovered and what your symptoms were like before the test. Our guide to <a href="/positive-treadmill-stress-test/" class="text-[#0F62FE] font-medium">a positive treadmill stress test</a> covers what such a result means and the questions worth taking to your doctor.
          </p>
          <h3>Why the moderate band is so wide</h3>
          <p>
            The moderate band spans 15 points, from −10 to +4, and covers people whose outlook is
            quite different. A score of +4 (say, 9 minutes with 1 mm of ST change) sits a single
            point below low risk, while −10 is one point above high risk. Treat the band as a
            prompt for further thought rather than a verdict, and look at where in it a score
            sits. The Duke nomogram, reproduced in the ACC/AHA guideline, turns the score into a
            continuous estimate of five-year survival for exactly this reason.
          </p>`,
    },
    {
      id: 'worked-examples',
      navLabel: 'Worked Examples',
      heading: 'Duke Treadmill Score Worked Examples',
      html: `          <p>
            <strong>Working a few examples by hand is the quickest way to see how the three inputs
            trade off.</strong> These are illustrations of the arithmetic, not real patients, and
            each one is computed from the formula on this page.
          </p>
${exampleTable}
          <p>
            A few patterns stand out. The first example shows the simplest case: with a clean ECG
            and no symptoms, the score is just the exercise time, so 9 minutes scores +9. In the
            second, 1 mm of ST depression wipes 5 minutes off a 7.5-minute test, leaving +2.5, which
            is moderate risk even though nothing hurt. The third person walked a full 12 minutes, a
            very respectable time, yet lands at +3 because ST change and non-limiting angina
            together cost 9 minutes.
          </p>
          <p>
            The fourth example scores −9.5: inside the moderate band, but at its lower edge. The
            fifth, 4 minutes stopped by chest pain with 2 mm of ST depression, reaches −14 and is
            high risk. The last is the one that surprises people: 10 minutes with no symptoms at
            all, but 3 mm of ST depression, scores −5. Silent ST change still counts in full.
          </p>
          <h3>Doing it by hand</h3>
          <p>
            To calculate a score yourself from a report, take the exercise time and convert any
            seconds to a decimal (divide by 60, so 8:45 becomes 8.75). Multiply the ST deviation by
            5. Multiply the angina index by 4. Subtract both from the time. For example, 8 minutes
            with 1 mm of ST depression and no angina: 8 − 5 − 0 = +3, moderate risk. If your answer
            disagrees with the score on your report, the most likely reasons are a different ST
            figure (the report's number is the measured one), a non-Bruce protocol, or the
            under-1-mm convention described above.
          </p>`,
    },
    {
      id: 'lookup-table',
      navLabel: 'Lookup Tables',
      heading: 'Duke Treadmill Score Lookup Table',
      html: `          <p>
            <strong>The table below gives the Duke score for the combinations that come up most,
            with the risk group in brackets: L for low, M for moderate, H for high.</strong> Find
            your exercise time on the left and your ST change and angina index across the top. For
            times between rows, add or subtract the difference in minutes, since each minute moves
            the score by exactly one point.
          </p>
${gridTable}
          <p>
            Read along any row and the score falls as the ECG and symptoms worsen; read down any
            column and it rises by the extra minutes walked. Notice that a clean test (first column)
            is low risk from 5 minutes on, but with 2 mm of ST change and angina that stopped the
            test (the second-to-last column), even 15 minutes on the treadmill only reaches −3.
          </p>
          <h3>How long you need to walk for each band</h3>
          <p>
            Turning the formula around answers a question many people ask: for a given ST change
            and angina index, how many minutes put the score in the low-risk band, and at what point
            is it high risk? Low risk needs 5 + (5 × ST) + (4 × angina) minutes. The score is high
            risk at or below −11 + (5 × ST) + (4 × angina) minutes.
          </p>
${needTable}
          <p>
            Two things follow. With no more than 1 mm of ST change and no limiting angina, a score
            cannot be high risk however short the test, because the penalties are too small to
            reach −11. And with 2 mm or more plus angina, the minutes needed for low risk run past
            what most people manage on the Bruce protocol, where 12 minutes means completing
            stage 4 at 4.2 mph and a 16% grade. That is the formula telling you that clear
            ischaemic changes outweigh fitness.
          </p>`,
    },
    {
      id: 'why-the-weights',
      navLabel: 'Why ST and Angina Weigh So Much',
      heading: 'Why Does ST Change Count Five Times as Much as a Minute?',
      html: `          <p>
            <strong>The weights came out of the data, not out of a committee.</strong> Mark and
            colleagues fitted a statistical survival model to the treadmill results of their 2,842
            patients and found that three treadmill variables carried most of the prognostic
            information: exercise duration, the size of the ST deviation and angina during the test.
            The coefficients they found were then rounded into the simple 1, 5 and 4 weighting that
            could be worked out at the bedside.
          </p>
          <p>
            Each of the three captures something different. Exercise time is a proxy for exercise
            capacity, which is one of the strongest predictors of survival in almost every
            population studied; our explainer on
            <a href="/what-are-mets-on-a-treadmill/" class="${link}">METs on a treadmill</a> covers
            the unit labs use to report it. ST deviation is the direct electrical sign of the heart
            muscle running short of blood under load. Angina is the symptom of the same problem,
            and when it is bad enough to stop the test, the load at which it happened tells the
            team something too.
          </p>
          <p>
            Put in plain terms, one millimetre of ST change carries as much weight as five minutes
            of treadmill time, and angina that stops the test carries as much as eight. This is why
            a fit person with marked ST depression can score worse than a less fit person with a
            clean trace. The ACC/AHA 2002 guideline makes a related point about timing inside the
            test: ischaemic changes that appear early, in the first 6 minutes of the Bruce protocol,
            carry a much higher risk than the same changes appearing late. The Duke score builds
            that in, because the same ST penalty is subtracted from a smaller number of minutes.
          </p>
          <h3>What the score leaves out</h3>
          <p>
            The simplicity has a cost. The score ignores heart rate recovery after exercise, the
            blood pressure response, ventricular arrhythmias, how fast the heart rate rose and
            whether ST changes appeared in many leads or one. Each of those has its own published
            prognostic value, and your cardiologist reads them alongside the number. If your Duke
            score is low risk but your report mentions a drop in blood pressure during exercise, for
            instance, the score is not the whole story.
          </p>`,
    },
    {
      id: 'other-protocols',
      navLabel: 'Other Protocols and METs',
      heading: 'Can You Use the Duke Score With a Modified Bruce Protocol?',
      html: `          <p>
            <strong>Not with the raw minutes.</strong> The formula was built on standard Bruce
            minutes, and a minute on another protocol is a different amount of work. The modified
            Bruce adds two gentle 3-minute stages at 1.7 mph (0% then 5% grade) before stage 1, so
            9 minutes on a modified Bruce is roughly 3 minutes of standard Bruce work. Plugging 9
            into the calculator would overstate the score by about six points.
          </p>
          <p>
            The ACC/AHA 2002 guideline notes that the published Duke nomogram also accepts exercise
            capacity in METs, which is how labs make the score work for other protocols such as
            Naughton or a ramp. If your lab used a different protocol, ask them for the
            Bruce-equivalent time or the score they calculated rather than converting minutes
            yourself; different labs use different equations to estimate METs, and the difference
            matters near the band edges. As a rough orientation, the Bruce stages correspond to
            about 4, 7, 10, 13 and 16 METs at the end of stages 1 to 5 (Garner, Pomeroy and Arnold,
            <em>American Family Physician</em>, 2017).
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[560px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Bruce stage</th>
                <th class="${th}">Minutes at end</th>
                <th class="${th}">Speed</th>
                <th class="${th}">Grade</th>
                <th class="${th}">Duke score with a clean test</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">1</td><td class="${td}">3</td><td class="${td}">1.7 mph</td><td class="${td}">10%</td><td class="${td}">+3 (moderate)</td></tr>
              <tr><td class="${td}">2</td><td class="${td}">6</td><td class="${td}">2.5 mph</td><td class="${td}">12%</td><td class="${td}">+6 (low)</td></tr>
              <tr><td class="${td}">3</td><td class="${td}">9</td><td class="${td}">3.4 mph</td><td class="${td}">14%</td><td class="${td}">+9 (low)</td></tr>
              <tr><td class="${td}">4</td><td class="${td}">12</td><td class="${td}">4.2 mph</td><td class="${td}">16%</td><td class="${td}">+12 (low)</td></tr>
              <tr><td class="${td}">5</td><td class="${td}">15</td><td class="${td}">5.0 mph</td><td class="${td}">18%</td><td class="${td}">+15 (low)</td></tr>
            </tbody>
          </table></div>
          <p>
            A "clean test" here means no ST deviation and no angina. Those grades are steep: 10% is
            a noticeable hill and 16% is beyond what many home treadmills offer. Our guide to
            <a href="/treadmill-incline-percent-vs-degrees/" class="${link}">treadmill incline percent vs degrees</a>
            translates them into angles, and the
            <a href="/treadmill-pace-and-speed-chart/" class="${link}">treadmill pace and speed chart</a>
            shows how 1.7 to 5.0 mph compares with an everyday walk and a jog. For the full
            seven-stage table and what time is typical for your age and sex, see
            <a href="/average-time-on-treadmill-stress-test-by-age/" class="${link}">stress test time by age</a>.
          </p>`,
    },
    {
      id: 'who-it-applies-to',
      navLabel: 'Who the Score Applies To',
      heading: 'Who Is the Duke Treadmill Score Valid For?',
      html: `          <p>
            <strong>The score was built for, and validated in, people with chest pain or suspected
            coronary artery disease who can exercise and whose resting ECG can be read during
            exercise.</strong> Outside that group, the number can still be calculated, but it means
            less, and a cardiologist may not use it at all.
          </p>
          <h3>When the ST segment cannot be trusted</h3>
          <p>
            The ACC/AHA guideline lists resting ECG patterns that make exercise ST changes hard or
            impossible to interpret: left bundle branch block, a paced rhythm, Wolff-Parkinson-White
            pre-excitation, more than 1 mm of ST depression at rest (for example from left
            ventricular hypertrophy) and treatment with digoxin. With any of these, the ST input to
            the Duke score is unreliable, and an imaging stress test is the usual choice instead.
            Imaging tests such as stress echocardiography and nuclear perfusion scans are scored in
            their own ways, so a Duke score from an imaging test is still read from the exercise
            ECG part only.
          </p>
          <h3>Women</h3>
          <p>
            The exercise ECG produces more false-positive ST changes in women than in men, which
            raised the question of whether the score works for women. A Duke analysis by Shaw and
            colleagues (<em>Circulation</em>, 1998) found it separated low- and high-risk groups in
            women as well as in men, and it remains in use for both.
          </p>
          <h3>Older adults</h3>
          <p>
            The original cohorts were mostly middle-aged. In older patients, exercise capacity
            itself becomes the dominant signal, and a Mayo Clinic analysis by Kwok and colleagues
            (<em>Journal of the American College of Cardiology</em>, 2002) reported that the Duke
            score's prognostic value was weaker in people aged 75 and over. Short times in older
            adults also often reflect arthritis, balance or unfamiliarity with treadmills rather
            than the heart.
          </p>
          <h3>People with known heart disease</h3>
          <p>
            The score was developed for diagnosis and risk assessment in suspected coronary disease.
            It is less well established after a heart attack, bypass surgery or a stent, where
            exercise tests are usually done for other reasons (to set a rehab programme or check a
            treatment) and the cardiologist interprets them in that light.
          </p>
          <h3>It is not a home test</h3>
          <p>
            Every input except time needs a continuous 12-lead ECG read by trained staff. Walking a
            Bruce protocol on a home treadmill, unsupervised, to see what score you would get gives
            you one of the three numbers and none of the safety. Do not do it.
          </p>`,
    },
    {
      id: 'reading-your-report',
      navLabel: 'Finding the Numbers on Your Report',
      heading: 'Where Do You Find the Duke Score on a Stress Test Report?',
      html: `          <p>
            <strong>Many exercise ECG reports state the Duke Treadmill Score directly, usually near
            the conclusion, with the risk category beside it.</strong> If yours does, that figure
            was calculated from the measured ECG and is the one to go by. If it does not, the three
            inputs are usually on the report under headings like these:
          </p>
          <ul>
            <li><strong>Exercise time or duration</strong>, often in minutes and seconds, with the
            protocol named (Bruce, modified Bruce, Naughton) and the final stage reached.</li>
            <li><strong>METs achieved</strong>, an estimate of your exercise capacity. Useful if the
            protocol was not standard Bruce.</li>
            <li><strong>ST changes</strong>, described in words ("1.5 mm horizontal ST depression in
            leads V4 to V6 at peak exercise") or as "no significant ST changes", which you enter as
            0.</li>
            <li><strong>Symptoms</strong> and <strong>reason for stopping</strong>: "fatigue",
            "dyspnoea", "leg pain", "chest discomfort". Only chest pain judged to be angina counts
            towards the angina index, and it scores 2 only if it was the reason the test ended.</li>
          </ul>
          <p>
            Some reports also mention target heart rate (often 85% of the age-predicted maximum).
            That matters for whether the test was diagnostic, but it is not an input to the Duke
            score. If you did not reach it, a low-risk score is less reassuring, which is another
            reason to talk the result through with whoever ordered the test.
          </p>
          <h3>Questions worth asking your cardiologist</h3>
          <ul>
            <li>What was my Duke score, and where in its band does it sit?</li>
            <li>Was the test diagnostic, and did I reach my target heart rate?</li>
            <li>Was there anything on the ECG, blood pressure or heart rate recovery that the score
            does not capture?</li>
            <li>Does my resting ECG or a medicine I take affect how my ST segments read?</li>
            <li>What happens next, and is any further test recommended?</li>
          </ul>
          <p>
            If you are still waiting for the appointment, our guide to
            <a href="/how-much-does-a-treadmill-stress-test-cost/" class="${link}">what a treadmill stress test costs</a>
            covers insurance and cash prices for exercise, echo and nuclear tests.
          </p>`,
    },
    {
      id: 'after-the-test',
      navLabel: 'Exercise After the Test',
      heading: 'Can Exercise Training Change a Future Duke Score?',
      html: `          <p>
            <strong>The time component can improve with training, the ECG and symptom components
            depend on the underlying heart condition and its treatment.</strong> Exercise capacity
            responds to regular aerobic work, which is a large part of why cardiac rehabilitation is
            built around walking, and a repeat test after a period of training often shows a longer
            time and higher METs. Treatment of coronary disease, whether medicines or a procedure,
            can reduce or remove ST changes and angina. A different score on a later test reflects
            both.
          </p>
          <p>
            None of that is a reason to train for the number. The point of the test is an honest
            picture of how your heart copes with effort. If your cardiologist clears you for
            exercise or refers you to rehab, a treadmill at home is a practical way to follow the
            plan in any weather. Use the intensity guidance you are given; our explainer on
            <a href="/treadmill-heart-rate-zones/" class="${link}">treadmill heart rate zones</a>
            covers why 220-minus-age estimates miss many people, especially those on beta-blockers,
            and why a chest strap reads more reliably than handlebar grips.
          </p>
          <p>
            If you are choosing a machine for that kind of walking, the features that matter are
            long, sturdy handrails, a low step-up height, a slow and smooth starting speed and an
            easy-to-reach stop key. Our guide to
            <a href="/best-treadmills-for-seniors/" class="${link}">the best treadmills for seniors</a>
            covers machines built around exactly those needs, and
            <a href="/what-speed-should-i-walk-on-a-treadmill/" class="${link}">what speed to walk on a treadmill</a>
            gives starting speeds for an easy, moderate and brisk walk.
          </p>`,
    },
  ],
  tool: {
    id: 'duke-calculator',
    navLabel: 'Duke Treadmill Score Calculator',
    heading: 'Duke Treadmill Score Calculator',
    after: 'short-answer',
    intro: `          <p>
            <strong>Enter the exercise time, the largest ST deviation and the angina index from your
            report.</strong> The score and risk group update as you type. Use standard Bruce
            protocol time; if your test used another protocol, read the
            <a href="#other-protocols" class="${link}">section on other protocols</a> first.
          </p>`,
    html: toolHtml,
    script: toolScript,
  },
  faqs: [
    {
      q: 'What is a normal Duke treadmill score?',
      a: `There is no "normal" value as such, but a score of +5 or higher is the low-risk group. In the 1991 NEJM validation about two thirds of outpatients with suspected coronary disease scored there, with 99% four-year survival and about 0.25% average annual mortality. With no ST change and no angina, any exercise time of 5 minutes or more on the Bruce protocol gives a low-risk score.`,
    },
    {
      q: 'Can a Duke treadmill score be negative?',
      a: `Yes. ST deviation and angina are subtracted from the exercise time, so a short test with ST change or angina goes below zero. In the 1991 outpatient study, scores ranged from −25 to +15. A negative score is not automatically high risk: −10 to +4 is moderate, and only −11 or lower is high risk.`,
    },
    {
      q: 'Is a Duke treadmill score of 0 bad?',
      a: `A score of 0 is in the moderate-risk band, which runs from −10 to +4. It might come from 9 minutes with 1 mm of ST change and angina that did not stop the test (9 − 5 − 4 = 0). Moderate risk usually means the cardiologist weighs the rest of the result and may suggest a further test; it is not a diagnosis.`,
    },
    {
      q: 'What does a Duke treadmill score of +10 mean?',
      a: `A score of +10 is in the low-risk group (+5 or higher). The simplest way to reach it is 10 minutes on the Bruce protocol with no ST change and no angina. Low-risk patients in the 1991 NEJM study had about 0.25% average annual mortality; your cardiologist still reads the full test.`,
    },
    {
      q: 'Can you use the Duke treadmill score with a modified Bruce protocol?',
      a: `Not with the raw minutes. The modified Bruce adds two easier 3-minute stages at the start, so its minutes overstate standard Bruce work by about six. The published Duke nomogram accepts METs instead, so ask your lab for the Bruce-equivalent time or the score they calculated.`,
    },
    {
      q: 'Who developed the Duke treadmill score?',
      a: `Daniel Mark and colleagues at Duke University. They derived it from 2,842 chest pain patients who had both a treadmill test and cardiac catheterisation (Annals of Internal Medicine, 1987) and validated it in 613 outpatients with suspected coronary disease (New England Journal of Medicine, 1991).`,
    },
    {
      q: 'Is the Duke treadmill score accurate for women and older adults?',
      a: `A 1998 Duke analysis in Circulation (Shaw and colleagues) found the score separated low- and high-risk groups in women as well as in men. In people aged 75 and over, a 2002 Mayo Clinic analysis in JACC (Kwok and colleagues) found its prognostic value was weaker. It is also unreliable when the resting ECG makes ST changes hard to read, such as with left bundle branch block, a pacemaker or digoxin.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With the Duke Treadmill Score',
  mistakesIntro:
    'The formula is short, which makes it easy to misuse. These are the errors that change the answer most.',
  mistakes: [
    {
      title: 'Entering modified Bruce or ramp minutes',
      body: 'The formula expects standard Bruce minutes. Nine minutes on a modified Bruce is about three of standard Bruce work, so entering 9 overstates the score by around six points and can move a moderate result into the low-risk band. Use the Bruce-equivalent time or the score the lab reports.',
    },
    {
      title: 'Counting breathlessness or tired legs as angina',
      body: 'The angina index records chest pain judged to be angina, and scores 2 only when it ended the test. Stopping because of exhaustion, breathlessness or knee pain scores 0. Scoring it as angina subtracts 4 or 8 points that the formula never intended.',
    },
    {
      title: 'Reading the ST figure off a printout yourself',
      body: 'The ST deviation is measured at a defined point after the QRS complex, as a net value, in the worst lead, during or after exercise. A glance at a printed strip rarely gets that right. Use the number in the report, or ask the clinic for it.',
    },
    {
      title: 'Treating the band as the diagnosis',
      body: 'The risk groups are averages for groups of patients with suspected coronary disease. A low-risk score with a falling blood pressure, or a moderate score just above the high-risk line, can mean quite different things. Ask your cardiologist what the score means alongside everything else on the test.',
    },
  ],
  relatedHeading: 'Related Stress Test and Heart Guides',
  related: [
    {
      kicker: 'Norms',
      title: 'Average Time on a Treadmill Stress Test by Age',
      blurb: 'Bruce protocol times and expected METs by age and sex, with the studies behind them.',
      url: '/average-time-on-treadmill-stress-test-by-age/',
    },
    {
      kicker: 'Explainer',
      title: 'What Does a Treadmill Stress Test Show?',
      blurb: 'What the exercise ECG looks for, how the session runs and how to prepare.',
      url: '/treadmill-stress-test/',
    },
    {
      kicker: 'Cost',
      title: 'How Much Does a Treadmill Stress Test Cost?',
      blurb: 'Cash prices, insurance and what stress echo and nuclear tests add.',
      url: '/how-much-does-a-treadmill-stress-test-cost/',
    },
    {
      kicker: 'Reference',
      title: 'What Are METs on a Treadmill?',
      blurb: 'The unit stress test capacity is reported in, explained in plain terms.',
      url: '/what-are-mets-on-a-treadmill/',
    },
    {
      kicker: 'Reference',
      title: 'Incline Percent vs Degrees',
      blurb: 'What the 10% to 22% Bruce grades actually mean on a treadmill.',
      url: '/treadmill-incline-percent-vs-degrees/',
    },
    {
      kicker: 'Training',
      title: 'Treadmill Heart Rate Zones',
      blurb: 'What the zones mean, and why 220-minus-age misses so many people.',
      url: '/treadmill-heart-rate-zones/',
    },
    {
      kicker: 'Explainer',
      title: 'Buffalo Concussion Treadmill Test',
      blurb: 'The BCTT protocol minute by minute, the heart rate threshold and 80-90% exercise targets.',
      url: '/buffalo-concussion-treadmill-test/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">The Duke Treadmill Score is Bruce minutes minus 5 times the ST
            deviation in millimetres minus 4 times the angina index.</strong> +5 or more is low risk
            (about 0.25% annual mortality in the 1991 NEJM outpatients), −10 to +4 is moderate (about
            1.25%), and −11 or lower is high risk (about 5%). With a clean ECG and no angina, 5
            minutes on the Bruce protocol is enough for low risk; each millimetre of ST change costs
            5 minutes and limiting angina costs 8.`,
    `Use standard Bruce time, the measured ST figure from your report and the angina index as
            defined, and remember the score was built for suspected coronary disease with an
            interpretable resting ECG. The calculator does the arithmetic; your cardiologist does the
            interpretation. For how your time compares with others of your age, read our guide to
            <a href="/average-time-on-treadmill-stress-test-by-age/" class="text-[#5AA9FF] font-bold no-underline">stress test time by age</a>.`,
  ],
};
