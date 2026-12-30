const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';

// Every figure in the chart tables is computed here, not typed in.
// Grade p (percent) -> angle = atan(p/100). Distance along the belt is the slope length,
// so rise over a length L of belt = L * sin(angle) = L * p / sqrt(10000 + p^2).
const sinOf = (p) => p / Math.sqrt(10000 + p * p);
const degOf = (p) => (Math.atan(p / 100) * 180) / Math.PI;
const fmt = (n, d = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

const bold = (p) => [5, 10, 12, 15, 20, 30, 40].includes(p);
const cell = (v, b) => `<td class="${td}">${b ? `<strong>${v}</strong>` : v}</td>`;

const mainRows = Array.from({ length: 41 }, (_, p) => {
  const b = bold(p);
  return `<tr>${cell(`${p}%`, b)}${cell(`${fmt(degOf(p), 1)}&deg;`, b)}${cell(`${fmt(p)} ft`, b)}${cell(
    `${fmt(100 * sinOf(p), 1)} ft`,
    b,
  )}${cell(`${fmt(60 * sinOf(p), 1)} in`, b)}${cell(`${fmt(5280 * sinOf(p))} ft`, b)}</tr>`;
}).join('\n              ');

const declineRows = [-1, -2, -3, -4, -5, -6]
  .map(
    (p) =>
      `<tr>${cell(`${p}%`)}${cell(`${fmt(degOf(p), 1)}&deg;`)}${cell(`${fmt(60 * sinOf(p), 1)} in`)}${cell(
        `${fmt(5280 * sinOf(p))} ft`,
      )}</tr>`,
  )
  .join('\n              ');

const degRows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 45]
  .map(
    (d) =>
      `<tr>${cell(`${d}&deg;`)}${cell(`${fmt(100 * Math.tan((d * Math.PI) / 180), 1)}%`)}${cell(
        d <= 8 ? 'Within a typical 0-15% home treadmill range' : d <= 22 ? 'Incline trainer range (above 15%)' : 'Beyond any home treadmill',
      )}</tr>`,
  )
  .join('\n              ');

const deckRows = [5, 10, 12, 15, 20, 30, 40]
  .map(
    (p) =>
      `<tr>${cell(`${p}%`)}${[50, 55, 60].map((L) => cell(`${fmt(L * sinOf(p), 1)} in`)).join('')}</tr>`,
  )
  .join('\n              ');

const shortcutRows = [5, 10, 15, 20, 25, 30, 40]
  .map(
    (p) =>
      `<tr>${cell(`${p}%`)}${cell(`${fmt(p / 1.75, 1)}&deg;`)}${cell(`${fmt(degOf(p), 2)}&deg;`)}${cell(
        `${fmt(p / 1.75 - degOf(p), 2)}&deg;`,
      )}</tr>`,
  )
  .join('\n              ');

const hourRows = [3, 5, 8, 10, 12, 15, 20, 30, 40]
  .map(
    (p) =>
      `<tr>${cell(`${p}%`)}${[2, 2.5, 3, 3.5, 4].map((mph) => cell(`${fmt(mph * 5280 * sinOf(p))} ft`)).join('')}</tr>`,
  )
  .join('\n              ');

export default {
  slug: 'treadmill-incline-chart',
  title: 'Treadmill Incline Chart: 0 to 40% in Degrees, Inches and Feet',
  description:
    'Treadmill incline chart, 0 to 40%: 10% is 5.7 degrees, 15% is 8.5 and 40% is 21.8, with deck rise in inches, feet climbed per mile and how to measure yours.',
  crumbLabel: 'Treadmill Incline Chart',
  breadcrumb: { name: 'Workouts & Training', url: '/training/' },
  kicker: 'Training',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-07',
  modified: '2026-12-30',
  h1: ['Treadmill Incline Chart', '0 to 40% in Degrees, Inches and Feet'],
  standfirst:
    'Every whole-number treadmill grade from 0% to 40%, converted to degrees, to inches of deck rise and to feet climbed per mile. 10% is 5.7 degrees, 15% is 8.5 degrees and 40% is 21.8 degrees, and a 60-inch belt at 15% lifts its front about 9 inches.',
  ctas: [
    { label: 'The 0-40% Chart', href: '#incline-chart' },
    { label: 'Measure Your Own', href: '#measure-your-incline' },
  ],
  tags: ['treadmill incline chart', 'treadmill incline height chart', 'incline percent to degrees', 'treadmill incline inches', 'how to calculate treadmill incline'],
  stickyCta: { text: 'See the 0-40% Incline Chart', link: '#incline-chart' },
  lead: `A treadmill console gives you one number: the grade in percent. That number can be turned
          into four other things people actually want to know: the angle in degrees, how many feet
          you rise over a given distance, how many inches the front of the deck lifts, and how much
          height you gain for each mile you walk. This page is the full chart, from a flat deck to
          the 40% of an incline trainer, with the formulas behind it and a way to check whether
          your own machine really sits at the grade its display claims.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>Treadmill incline is a percentage grade: feet of rise per 100 feet of horizontal
            distance. To get degrees, take the inverse tangent of the percent divided by 100, so 10%
            is 5.7 degrees, 15% is 8.5 degrees and 40% is 21.8 degrees.</strong> For a closer look at one common setting, see <a href="/what-is-15-incline-on-a-treadmill/" class="text-[#0F62FE] font-medium">what 15 incline means on a treadmill</a>.
          </p>
          <ul>
            <li><strong>Common home maximums:</strong> 10% = 5.7&deg;, 12% = 6.8&deg;, 15% = 8.5&deg;.</li>
            <li><strong>Incline trainers:</strong> 20% = 11.3&deg;, 30% = 16.7&deg;, 40% = 21.8&deg;.</li>
            <li><strong>Deck height:</strong> on a <a href="/best-treadmills-with-60-inch-deck/" class="text-[#0F62FE] font-medium" data-autolink>60-inch belt</a>, each 1% lifts the front about 0.6
            inches at low grades, so 10% is about 6.0 inches, 15% about 8.9 inches and 40% about 22.3
            inches.</li>
            <li><strong>Feet climbed:</strong> about 53 feet per mile of belt for each 1% at low grades:
            525 feet per mile at 10%, 783 at 15% and 1,961 at 40%.</li>
            <li><strong>Quick estimate:</strong> divide the percent by 1.75 for degrees. It is within
            about 0.1 degree up to 20% and drifts to 1.1 degrees too high at 40%.</li>
          </ul>
          <p>
            Why percent and degrees disagree, the 1% rule and which grade to train at are covered in
            our main guide to
            <a href="/treadmill-incline-percent-vs-degrees/" class="text-[#0F62FE] font-medium">treadmill incline percent vs degrees</a>.
            This page goes further on the numbers: the complete 0-40% chart, the inches and feet,
            the formulas and how to measure your own deck. If you have heart, lung, balance or
            Achilles problems, check with your doctor or physical therapist before using steep grades.
          </p>`,
    },
    {
      id: 'incline-chart',
      heading: 'Treadmill Incline Chart: 0% to 40%',
      html: `          <p>
            Every row below is calculated from the grade alone, so it holds for any treadmill whose
            display shows true percent. Common console maximums and incline-trainer maximums are in
            bold. The columns are explained under the table.
           For a closer look at the gentle end of the console, including how 1% to 5% compare, see <a href="/what-is-3-incline-on-a-treadmill/">what 3% incline is on a treadmill</a>.
           Our <a href="/jagjog-treadmills/" class="text-[#0F62FE] font-medium">JAGJOG treadmill reviews</a> check all five JAGJOG models on Amazon, from the $289 15% folder to the $468 24% auto-incline treadmill, and what each listing leaves out. On the treadmills you meet in gyms, the incline figure is a percent grade, and our guide to <a href="/gym-treadmill-incline-settings/" class="text-[#0F62FE] font-medium">gym treadmill incline settings</a> lists the range for each Technogym, Life Fitness, Precor, Matrix and Star Trac model, from 15% to 25%, with the degrees at the top setting. For full-size machines that climb to exactly 15%, our guide to the <a href="/best-treadmills-with-15-percent-incline/" class="text-[#0F62FE] font-medium">best treadmills with 15% incline</a> compares seven from $299.99 to $2,799.99, with what 15% means in degrees and feet climbed per mile.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Grade</th>
                <th class="${th}">Degrees</th>
                <th class="${th}">Rise per 100 ft across the ground</th>
                <th class="${th}">Rise per 100 ft of belt</th>
                <th class="${th}">Front of 60-in. belt raised</th>
                <th class="${th}">Feet climbed per mile walked</th>
              </tr>
            </thead>
            <tbody>
              ${mainRows}
            </tbody>
          </table></div>
          <p>
            <strong>Degrees</strong> is the angle between the belt and the floor (assuming the
            machine sits level at 0%). <strong>Rise per 100 ft across the ground</strong> is simply the
            definition of percent grade: a 12% grade rises 12 feet over 100 horizontal feet. That is
            why the column matches the grade exactly.
          </p>
          <p>
            <strong>Rise per 100 ft of belt</strong> is what you actually get on a treadmill, because
            the belt distance your console counts is measured along the slope, not across the
            ground. A 100-foot length of slope is slightly shorter horizontally than 100 feet, so it
            rises slightly less: 14.8 feet at 15% rather than 15, and 37.1 feet at 40% rather than 40.
            Below about 10% the two columns are the same to one decimal place.
          </p>
          <p>
            <strong>Front of 60-inch belt raised</strong> is how much higher the front of a 60-inch
            running surface sits than its rear, compared with the flat position. Sixty inches is a
            common <a href="/treadmill-belt-size-guide/" class="text-[#0F62FE] font-medium" data-autolink>belt length</a> on full-size home treadmills; the next section has 50- and 55-inch
            belts too. <strong>Feet climbed per mile walked</strong> is the vertical height you gain
            for every mile the console logs, which is the number hikers and stair-climbers usually
            want.
          </p>
          <p>
            Two things stand out. Up to 15%, each extra 1% adds almost exactly 0.6 inches of deck
            tilt and 51 to 53 feet of climb per mile, so you can do the maths in your head. Above
            that, the gains per step shrink slowly: going from 39% to 40% adds 43 feet per mile, not
            53. The chart stays accurate either way, because it uses the exact trigonometry rather
            than the shortcut. For a detailed look at one popular setting, see
            <a href="/what-is-12-incline-on-a-treadmill/" class="text-[#0F62FE] font-medium">what 12 incline on a treadmill means</a>,
            which turns 12% into effort, posture and a workout plan.
          </p>`,
    },
    {
      id: 'incline-height-chart',
      heading: 'Treadmill Incline Height Chart: How Many Inches the Deck Rises',
      html: `          <p>
            "How high does a treadmill incline" is really a question about belt length. The grade is
            a ratio, so a longer deck rises more at the same setting. The table shows how far the
            front of the running surface sits above the rear, relative to 0%, for three common belt
            lengths.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Grade</th>
                <th class="${th}">50-in. belt</th>
                <th class="${th}">55-in. belt</th>
                <th class="${th}">60-in. belt</th>
              </tr>
            </thead>
            <tbody>
              ${deckRows}
            </tbody>
          </table></div>
          <p>
            Fifty inches is typical of compact folding machines and many <a href="/best-walking-pads/" class="text-[#0F62FE] font-medium" data-autolink>walking pads</a>, 55 inches of
            mid-size folders, and 60 inches of full-size running treadmills. Your manual or spec sheet
            gives the exact running-surface length; plug it into the formula in the next section if
            yours is different.
          </p>
          <p>
            Three practical points follow from these figures:
          </p>
          <ul>
            <li><strong>You stand near the front, so you rise with it.</strong> Most people walk in the
            front half of the belt. At 15% on a 60-inch belt, your feet are several inches higher than
            they would be at 0%, on top of the deck's step-up height. At 40%, the front of a 60-inch
            surface would be about 22 inches up, which is why <a href="/incline-trainer-vs-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>incline trainers</a> need far more headroom
            than ordinary treadmills.</li>
            <li><strong>The real machine may differ a little.</strong> These are the geometric rises of
            the running surface itself. The motor hood and frame tilt with it, and the pivot point is
            not always at the very back of the belt, so the floor-to-front measurement of a real
            machine can change by a bit more or less than the table.</li>
            <li><strong>Check the ceiling at the highest grade you will use.</strong> Add your height,
            the deck's step-up height and the rise from this table for your belt and maximum grade,
            then leave clearance above your head for your stride bounce. Our
            <a href="/treadmill-dimensions-space-requirements/" class="text-[#0F62FE] font-medium">treadmill dimensions and space guide</a>
            walks through the full headroom sum.</li>
          </ul>`,
    },
    {
      id: 'formulas',
      heading: 'How to Calculate Treadmill Incline Percentage',
      html: `          <p>
            Every column in the chart comes from four short formulas. You need a calculator with
            tan, arctan (tan<sup>-1</sup>) and sin keys, set to degrees, or a spreadsheet.
          </p>
          <ul>
            <li><strong>Percent grade from a rise and a run:</strong> grade % = rise &divide;
            horizontal run &times; 100. A slope that rises 6 inches over 60 horizontal inches is
            6 &divide; 60 &times; 100 = 10%.</li>
            <li><strong>Degrees from percent:</strong> angle = arctan(grade % &divide; 100). For 15%:
            arctan(0.15) = 8.53&deg;. In a spreadsheet: <code>=DEGREES(ATAN(15/100))</code>.</li>
            <li><strong>Percent from degrees:</strong> grade % = tan(angle) &times; 100. For 8&deg;:
            tan 8&deg; &times; 100 = 14.1%. In a spreadsheet: <code>=TAN(RADIANS(8))*100</code>.</li>
            <li><strong>Rise along a length of belt:</strong> rise = length &times; sin(angle), which
            is the same as length &times; grade &divide; &radic;(10,000 + grade&sup2;). For a 60-inch
            belt at 12%: 60 &times; 12 &divide; &radic;10,144 = 7.1 inches. For feet climbed per mile,
            use 5,280 feet as the length: 5,280 &times; sin(6.84&deg;) = 629 feet.</li>
          </ul>
          <p>
            For grades up to about 15% you can skip the square root. Rise per mile is close to 52.8
            &times; the grade (528 feet at 10% against an exact 525), and rise along a 60-inch belt is
            close to 0.6 &times; the grade in inches. At 40% those shortcuts overstate the answer by
            about 8%, so use the full formula on incline trainers. Our explainer on <a href="/what-is-40-incline-on-a-treadmill/" class="text-[#0F62FE] font-medium">what 40% incline on a treadmill means</a> works through the top of that range.
          </p>
          <h3>The divide-by-1.75 shortcut, checked</h3>
          <p>
            The quick way to turn percent into degrees is to divide by 1.75. Here is how far that
            drifts from the exact answer as the grade rises:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Grade</th>
                <th class="${th}">Percent &divide; 1.75</th>
                <th class="${th}">Exact degrees</th>
                <th class="${th}">Shortcut error</th>
              </tr>
            </thead>
            <tbody>
              ${shortcutRows}
            </tbody>
          </table></div>
          <p>
            Up to 20% the shortcut is good to about a tenth of a degree, which is finer than any
            treadmill display. On an incline trainer at 30 to 40% it reads 0.4 to 1.1 degrees too high,
            so use arctan there. To see which machines actually reach that range, read our guide to the <a href="/best-30-percent-incline-treadmills/" class="text-[#0F62FE] font-medium">best 30% incline treadmills</a>.
          </p>
          <h3>Worked example: a hill you want to copy</h3>
          <p>
            Say a trail climbs 900 feet over 1.5 horizontal miles (7,920 feet). The average grade is
            900 &divide; 7,920 &times; 100 = 11.4%, so 11.5% on the console is a close match. If a map
            or app gives the climb and the distance along the trail instead, the error from treating
            trail distance as horizontal distance is under 1% of the answer at grades like these, so
            the simple division is fine. To turn a hill you know by its angle into a setting, use tan:
            a 10-degree slope is tan 10&deg; &times; 100 = 17.6%, beyond most home treadmills. Our guide to the <a href="/best-25-percent-incline-treadmills/" class="text-[#0F62FE] font-medium">best 25% incline treadmills</a> lists the machines that do go that steep.
          </p>`,
    },
    {
      id: 'degrees-to-percent',
      heading: 'Degrees to Percent: The Reverse Chart',
      html: `          <p>
            Phone level apps, protractors and some hiking apps give angles, not grades. Use this table
            to turn a reading in degrees into the number a treadmill console would show.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Angle</th>
                <th class="${th}">Treadmill grade</th>
                <th class="${th}">Where it falls</th>
              </tr>
            </thead>
            <tbody>
              ${degRows}
            </tbody>
          </table></div>
          <p>
            The jump between 8 and 9 degrees is the useful line to remember: 8&deg; is 14.1%, just
            inside the 15% ceiling most home treadmills have, and 9&deg; is 15.8%, just outside it.
            So if you want "a 10-degree incline" from a workout plan or a video, you need an incline
            trainer (17.6%), not a typical treadmill. And 45 degrees is 100% grade, not vertical; no
            treadmill gets anywhere near it.
          </p>
          <p>
            Watch for plans that mix the two units. A workout that says "15 degrees" almost always
            means 15% on the console. Fifteen actual degrees is a 26.8% grade, which only incline
            trainers reach.
          </p>`,
    },
    {
      id: 'measure-your-incline',
      heading: 'How to Measure Your Own Treadmill\'s Incline',
      html: `          <p>
            The console number is not a live measurement. It comes from how the lift motor was set up
            at the factory, so a display can be off, and a manual incline that uses pins or fold-out
            legs may have no stated grade at all. Two home methods give you a real figure. Unplug the
            machine (or at least switch it off and remove the safety key) before you put anything on
            the deck.
          </p>
          <h3>Method 1: a phone level app</h3>
          <ol>
            <li><strong>Get an angle app.</strong> On an iPhone, Apple's built-in Measure app includes a
            Level tool. On Android, install a clinometer or bubble-level app. Set it to show degrees.</li>
            <li><strong>Find a rigid, straight surface.</strong> The belt flexes, so lay the phone on
            the side rail of the deck, or on a straight board or long book laid along the belt, with
            the phone's long edge pointing front to back.</li>
            <li><strong>Read it at 0%.</strong> Lower the incline to 0, then switch off and unplug.
            Note the angle. Floors are rarely perfectly level, and some decks sit slightly nose-up
            even at zero, so this is your baseline.</li>
            <li><strong>Read it at the setting you want to check.</strong> Plug in, raise the incline
            to that setting (for a full check, the maximum), switch off and unplug, and put the phone
            back in the same spot. Note the angle.</li>
            <li><strong>Subtract and convert.</strong> The rise from incline is the second reading
            minus the first. Convert that angle to percent with tan &times; 100, or the reverse chart
            above. Example: 0.6&deg; at zero and 7.9&deg; at maximum is 7.3&deg; of lift, and tan
            7.3&deg; &times; 100 = 12.8%.</li>
          </ol>
          <p>
            Phone apps usually read to 0.1 degree, and one tenth of a degree is about 0.17% of grade,
            so this method is good to roughly a quarter of a percent if the phone sits flat and still.
            Calibrate the app first on a known-level surface if it offers that option, and take each
            reading twice.
          </p>
          <h3>Method 2: a tape measure</h3>
          <ol>
            <li><strong>Mark two points on the side rail</strong>, for example 48 inches apart along
            the rail. Use the same two marks for every reading.</li>
            <li><strong>At 0%, machine off,</strong> measure straight up from the floor to the top of the
            rail at each mark. Subtract the rear height from the front height; that is the baseline
            rise.</li>
            <li><strong>At your test setting, machine off,</strong> measure the same two heights again
            and work out the new rise.</li>
            <li><strong>Calculate.</strong> Grade % = (new rise &minus; baseline rise) &divide; distance
            between the marks &times; 100.</li>
          </ol>
          <p>
            Example: the marks are 48 inches apart. At 0% the front mark is 0.5 inches higher than the
            rear; at the console's maximum it is 7.0 inches higher. The incline added 6.5 inches over
            48, which is 6.5 &divide; 48 &times; 100 = 13.5%. Doing it the strictly correct way
            (turning each reading into an angle, subtracting and converting back) gives 13.7%, so the
            simple version is close enough. If that console claimed 15% at maximum, this deck would be
            about 1.3 to 1.5 points short of its display.
          </p>
          <p>
            Measure both marks every time, not just the front. On many treadmills the deck pivots
            somewhere other than the exact rear end, so the back of the rail can drop or rise slightly
            as the front lifts. Measuring straight down to the floor matters too: use a small square
            or a level on the tape so it is vertical, because a tape leaning a few degrees reads high.
          </p>
          <h3>What to do with the result</h3>
          <ul>
            <li><strong>Within about 1% of the display:</strong> normal. Treat the console number as a
            label for repeating workouts, and use your measured figure only when comparing machines or
            matching an outdoor hill.</li>
            <li><strong>Several percent short, or different at the same setting from day to day:</strong>
            the incline may need recalibrating. Many consoles have an incline calibration routine in a
            service or maintenance menu; your manual gives the steps. Our
            <a href="/treadmill-incline-not-working/" class="text-[#0F62FE] font-medium">treadmill incline not working guide</a>
            covers lift motors that stall, drift or stop short, and the
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium">treadmill calibration guide</a>
            covers checking speed the same way.</li>
            <li><strong>A manual incline with no stated grade:</strong> write down your measured figure
            for each pin or leg position. That is the only reliable way to know what each position is.</li>
          </ul>`,
    },
    {
      id: 'levels-to-percent',
      heading: 'Incline Levels vs Percent: Working Out What a Setting Means',
      html: `          <p>
            The chart assumes your console shows percent. Many do, with a decimal and often a percent
            sign. Others show levels, numbered positions that are not percentages. To compare a
            level-based machine with the chart, you need its mapping, and the manual or spec sheet is
            the only reliable source. Where a manual simply says the machine has a certain number of
            evenly spaced levels up to a stated maximum, you can work it out:
          </p>
          <ul>
            <li><strong>Percent per level</strong> = maximum grade &divide; number of levels above zero.</li>
            <li><strong>Level for a target grade</strong> = target grade &divide; percent per level.</li>
          </ul>
          <p>
            Example: a treadmill with a 12% maximum and 15 evenly spaced levels moves 12 &divide; 15 =
            0.8% per level. To get 6%, divide 6 by 0.8: level 7.5, so level 7 (5.6%) or level 8 (6.4%).
            On a machine with 15 levels and a 15% maximum, each level is exactly 1%, and the two scales
            match. On a three-position manual incline, "level 3" is simply the steepest position, and its
            grade is whatever the manual says (or whatever you measure with the methods above).
          </p>
          <p>
            Do not assume the levels are evenly spaced unless the manual says so. Some programs use
            level numbers as bands of grades, and some machines start their level count at 1 rather
            than 0. If you cannot find the mapping, measure the deck at two or three levels and you will
            see the pattern quickly.
          </p>`,
    },
    {
      id: 'highest-degree-levels',
      heading: 'Treadmill Highest Degree Levels: 15%, 30%, 40% and Decline',
      html: `          <p>
            Maximum grades fall into clear tiers, and in degrees they are smaller than most people
            expect:
          </p>
          <ul>
            <li><strong>10% (5.7&deg;):</strong> the top of many entry-level powered treadmills.</li>
            <li><strong>12% (6.8&deg;):</strong> common on mid-range folders, and the grade used in the
            12-3-30 workout.</li>
            <li><strong>15% (8.5&deg;):</strong> the most common maximum on full-size home treadmills.</li>
            <li><strong>30% (16.7&deg;):</strong> some commercial incline trainers.</li>
            <li><strong>40% (21.8&deg;):</strong> the highest grade on a home treadmill that our ranking
            could confirm from a manufacturer.</li>
          </ul>
          <p>
            A few newer machines and listings state more. A 42% maximum would be 22.8 degrees and a
            45% maximum would be 24.2 degrees. Check where such a figure comes from (a manufacturer's
            spec sheet or manual, or only a marketplace listing) before you rely on it. Our ranking of
            <a href="/treadmills-with-the-highest-incline/" class="text-[#0F62FE] font-medium">treadmills with the highest incline</a>
            sorts the machines by confirmed maximum grade and notes where a figure comes only from a
            listing. If you want the machines built around steep grades specifically, see our
            <a href="/best-incline-trainers/" class="text-[#0F62FE] font-medium">best incline trainers</a>.
          </p>
          <h3>Decline settings, converted</h3>
          <p>
            Some treadmills and most incline trainers also tilt nose-down. The same formulas apply with a
            minus sign:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Decline</th>
                <th class="${th}">Degrees</th>
                <th class="${th}">Front of 60-in. belt lowered</th>
                <th class="${th}">Feet descended per mile</th>
              </tr>
            </thead>
            <tbody>
              ${declineRows}
            </tbody>
          </table></div>
          <p>
            Decline ranges are short, usually a few percent, because downhill walking and running load
            the front of the thigh hard even at small grades. A &minus;3% setting is only 1.7 degrees but
            is enough to change how your legs feel the next day if you are not used to it.
          </p>`,
    },
    {
      id: 'speed-and-incline-chart',
      heading: 'Speed and Incline Chart: Feet Climbed per Hour',
      html: `          <p>
            Hikers and climbers often train to a vertical rate, such as feet gained per hour, rather
            than a pace. Multiply feet per mile by speed in mph and you get the climb per hour at any
            combination. The figures use belt distance, the same distance the console counts.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Grade</th>
                <th class="${th}">2 mph</th>
                <th class="${th}">2.5 mph</th>
                <th class="${th}">3 mph</th>
                <th class="${th}">3.5 mph</th>
                <th class="${th}">4 mph</th>
              </tr>
            </thead>
            <tbody>
              ${hourRows}
            </tbody>
          </table></div>
          <p>
            For a 30-minute session, halve the figure; for 45 minutes, take three quarters. The 12-3-30
            workout (12% at 3 mph for 30 minutes) works out at 1,887 feet per hour, so about 944 feet
            in the half-hour session. A 15% grade at 2.5 mph gains about 1,958 feet an hour, slightly
            more vertical than 12-3-30 at a slower walk, which is one reason a slower, steeper setting
            can suit people whose knees or breathing limit their speed.
          </p>
          <p>
            Keep two limits in mind. First, these are the climbs the belt delivers, not what your body
            does if you lean on the handrails; holding on takes weight off your legs and the console
            cannot tell. Our guide on whether you
            <a href="/should-you-hold-the-handrails-on-a-treadmill/" class="text-[#0F62FE] font-medium">should hold the handrails on a treadmill</a>
            explains when a light touch is fine. Second, many treadmills limit top speed at steep
            grades, so the 4 mph column may not be available at 30 or 40% on your machine. For help
            picking a grade in the first place, see
            <a href="/what-incline-should-i-walk-on-a-treadmill/" class="text-[#0F62FE] font-medium">what incline you should walk on</a>,
            and for a full build-up plan, the
            <a href="/12-3-30-treadmill-workout/" class="text-[#0F62FE] font-medium">12-3-30 treadmill workout</a>.
          </p>`,
    },
    {
      id: 'using-the-chart',
      heading: 'Using the Chart: Four Common Jobs',
      html: `          <p>
            The tables answer most incline questions directly. Here is how to use them for the four
            jobs people most often bring to them.
          </p>
          <ol>
            <li><strong>Matching an outdoor hill.</strong> Find the hill's grade from a route profile
            (most cycling and hiking maps show percent), or divide its climb by its horizontal length.
            Set that grade on the console. If the route gives only an angle, convert it with the
            reverse chart. Then pick the speed you would realistically walk the hill outdoors.</li>
            <li><strong>Planning a vertical target.</strong> If you want to climb 1,000 feet in a
            session, find a grade-and-speed pair in the feet-per-hour table and work out the time:
            at 10% and 3 mph you climb about 1,576 feet an hour, so 1,000 feet takes about 38 minutes.
            At 15% and 3 mph (2,350 feet an hour) it takes about 26 minutes.</li>
            <li><strong>Comparing two machines.</strong> A treadmill with a 12% maximum and one with
            15% differ by only 1.7 degrees, but by about 154 feet of climb per mile. Compare in
            feet per mile, not degrees, if vertical work is the point.</li>
            <li><strong>Checking headroom.</strong> Take the inches of rise for your belt length and the
            highest grade you will use from the height chart, and add it to your height and the
            deck's step-up height before measuring the room.</li>
          </ol>
          <p>
            The same rule applies to all four: the chart is exact for the grade, but your console's
            grade is only as accurate as its calibration. If a setting feels unusually easy or hard
            compared with another treadmill, measure the deck before you blame your fitness.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What is 40% incline on a treadmill in degrees?',
      a: `21.8 degrees. Forty percent means 40 feet of rise for every 100 horizontal feet, and arctan(0.40) is 21.8 degrees. It lifts the front of a 60-inch belt about 22 inches and climbs about 1,961 feet per mile walked, which is incline-trainer territory rather than an ordinary treadmill.`,
    },
    {
      q: 'How do you calculate treadmill incline percentage?',
      a: `Divide the rise by the horizontal distance and multiply by 100. On your own machine, measure the difference in height between two points on the side rail at 0% and at the setting, subtract, divide by the distance between the points and multiply by 100. To turn a phone angle reading into percent, use tan(angle) &times; 100.`,
    },
    {
      q: 'How much does a treadmill incline in inches?',
      a: `It depends on belt length. On a 60-inch belt the front of the running surface rises about 0.6 inches per 1% at low grades: about 6.0 inches at 10%, 8.9 inches at 15% and 22.3 inches at 40%. A 50-inch belt rises about 7.4 inches at 15%.`,
    },
    {
      q: 'What is the highest incline in degrees on a treadmill?',
      a: `The highest grade we could confirm from a manufacturer on a home machine is 40%, which is 21.8 degrees. Most home treadmills stop at 15%, only 8.5 degrees. A few newer machines and listings state 42% or 45% (22.8 and 24.2 degrees); check the maker's spec sheet before relying on those figures.`,
    },
    {
      q: 'If a treadmill has a max 12% incline with 15 settings, what setting is 6%?',
      a: `If the 15 settings are evenly spaced from 0 to 12%, each one is 0.8%, so 6% falls at setting 7.5: setting 7 is 5.6% and setting 8 is 6.4%. Check the manual first, because not every machine spaces its levels evenly.`,
    },
    {
      q: 'Is 1 degree on a treadmill the same as 1 percent?',
      a: `No. One degree is a 1.75% grade, and 1% is only 0.57 degrees. Treadmill consoles show percent, so a setting of 1 is 1%, a little over half a degree.`,
    },
    {
      q: 'What is 10% incline in degrees?',
      a: `5.7 degrees (5.71 to two decimals). A 10% grade rises 10 feet per 100 horizontal feet, lifts the front of a 60-inch belt about 6 inches and climbs about 525 feet per mile walked.`,
    },
  ],
  mistakesHeading: 'Common Mistakes When Reading an Incline Chart',
  mistakesIntro:
    'Three of these are arithmetic slips that put the answer out by a lot. The fourth is trusting a display that has never been checked.',
  mistakes: [
    {
      title: 'Treating "15 degrees" and 15% as the same',
      body: 'Fifteen percent is 8.5 degrees; fifteen degrees is a 26.8% grade that only incline trainers reach. When a plan or video gives an angle, convert it with tan &times; 100 or the reverse chart before you set the console.',
    },
    {
      title: 'Using the divide-by-1.75 shortcut on an incline trainer',
      body: 'The shortcut is within about 0.1 degree up to 20%, but it reads 1.1 degrees high at 40% (22.9 instead of 21.8). Above 20%, use arctan, or just read the angle off the chart.',
    },
    {
      title: 'Measuring the deck without a baseline',
      body: 'Floors are seldom perfectly level and some decks are not flat at 0%. A single reading at the test setting measures floor plus deck. Always take a reading at 0% in the same spot and subtract it.',
    },
    {
      title: 'Assuming level numbers are percent',
      body: 'On a machine with 15 levels up to 12%, level 12 is about 9.6%, not 12%. Find the mapping in the manual or measure two or three levels before you compare your workouts with a percent-based chart or plan.',
    },
  ],
  relatedHeading: 'Related Incline Guides',
  related: [
    {
      kicker: 'Reference',
      title: 'Treadmill Incline: Percent vs Degrees',
      blurb: 'Why the two units differ, the 1% rule and which grade to train at.',
      url: '/treadmill-incline-percent-vs-degrees/',
    },
    {
      kicker: 'Training',
      title: 'What Is 12 Incline on a Treadmill?',
      blurb: '12% in degrees, feet of climb and effort, with 10% and 15% beside it.',
      url: '/what-is-12-incline-on-a-treadmill/',
    },
    {
      kicker: 'Buying Guide',
      title: 'Treadmills With the Highest Incline',
      blurb: 'Ranked by maximum grade, from 15% folders to 40% trainers.',
      url: '/treadmills-with-the-highest-incline/',
    },
    {
      kicker: 'Training',
      title: 'What Incline Should I Walk On?',
      blurb: 'Which grade suits your goal, and how to progress.',
      url: '/what-incline-should-i-walk-on-a-treadmill/',
    },
    {
      kicker: 'Fix',
      title: 'Treadmill Incline Not Working',
      blurb: 'Lift motors that stall, drift or stop short, and how to fix them.',
      url: '/treadmill-incline-not-working/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Treadmill incline is rise over horizontal run in percent; degrees are
            the arctan of that figure.</strong> 10% is 5.7 degrees, 15% is 8.5 degrees and 40% is 21.8
            degrees. On a 60-inch belt that is about 6, 9 and 22 inches of deck rise, and 525, 783 and
            1,961 feet climbed per mile walked.`,
    `Use the chart to match hills, plan vertical targets and check headroom, but remember the console
            number is a calibration, not a measurement. A phone level or a tape measure, a 0% baseline
            and a minute of arithmetic tell you what your deck really does. For the reasoning behind the
            units, see
            <a href="/treadmill-incline-percent-vs-degrees/" class="text-[#5AA9FF] font-bold no-underline">treadmill incline percent vs degrees</a>.`,
  ],
};
