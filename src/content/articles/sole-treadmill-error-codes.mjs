const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'sole-treadmill-error-codes',
  title: 'Sole Treadmill Error Codes: E1, E01-E31 and ST90 Codes by Model',
  description:
    'Sole treadmill error codes depend on the manual: 2023 F80, F85, F89 and TT8 use E1-E7, 2026 models E01-E31, the ST90 E-01H to E-52H. 14 manuals compared.',
  crumbLabel: 'Sole Treadmill Error Codes',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 29, 2026',
  published: '2026-12-29',
  modified: '2026-12-29',
  h1: ['Sole Treadmill Error Codes:', 'Every Code by Model, From Sole&rsquo;s Own Manuals'],
  standfirst:
    'Sole uses three different code sets, and the same number can mean a different fault in each. The 2023 F80, F85, F89 and TT8 manuals list E1 to E7 (E1 is &ldquo;no motor output signal&rdquo;); the 2026 F50, F63, F65, F80, F83 and F85 manuals list E01 to E06, E3, E22, E23 and E31 (E01 is over-current); the 2023 ST90 manual uses E-01H to E-52H. Here is every code from 14 Sole manuals, model by model, with the fix each manual gives.',
  ctas: [
    { label: 'See the Code Tables', href: '#code-table' },
    { label: 'Sole E1 Error', href: '#e1' },
  ],
  tags: [
    'sole treadmill error codes',
    'sole treadmill e1 error',
    'sole treadmill ls error',
    'sole e01 error code',
    'sole f80 error codes',
    'sole st90 error codes',
  ],
  stickyCta: { text: 'See the Code Tables', link: '#code-table' },
  lead: `Searching for &ldquo;Sole treadmill error codes&rdquo; usually turns up one list presented as if it applied to every
          Sole. It does not. Sole has changed its console electronics between model years, and each change brought a new
          code list. We did not test any treadmill for this page. It is built from the 14 treadmill owner&rsquo;s manuals
          Sole publishes on its own Treadmills Service &amp; Manuals page at soletreadmills.com, all downloaded and read on
          29 December 2026: seven 2026 manuals and seven 2023 manuals. Every code below comes from one of them, with the
          model and manual year it came from. Where a manual prints no codes, or a code people search for appears in none
          of them, we say so rather than borrow a meaning from another brand or another Sole.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>A Sole error code only means something next to your model and manual year: E1 to E7 on the 2023 F80,
            F85, F89 and TT8, a two-digit set from E01 on every 2026 motorised model, and E-01H to E-52H on the 2023 ST90.
            </strong> E3 is the one code that means the same thing (an incline error) in all three sets. This page is the
            full code list behind our wider guide to
            <a href="/sole-treadmill-troubleshooting/" class="text-[#0F62FE] font-medium">Sole treadmill troubleshooting</a>,
            which covers the safety key, breaker, belt and lubrication fixes.
          </p>
          <ul>
            <li><strong>Single-digit code (E1 to E7)</strong>: the 2023 F80, F85, <a href="/sole-f89-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F89</a> or TT8 table. E1 is &ldquo;no motor
            output signal&rdquo;, E2 is over-current, E5 is a console-to-controller communication fault.</li>
            <li><strong>Two-digit code with a zero (E01 to E06)</strong>, or E22, E23 or E31: the 2026 table (F50, F63, <a href="/sole-f65-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>F65</a>,
            F80, F83, F85). E01 is over-current, E05 is undervoltage, E22 is console communication.</li>
            <li><strong>A code ending in H (E-01H, E-25H, E-52H and so on)</strong>: the 2023 ST90 table.</li>
            <li><strong>E1 that appears after Start</strong> on a 2023 model: if the belt moved and then stopped, the
            manuals say run calibration; if the belt never moved, contact service.</li>
            <li><strong>&ldquo;LS&rdquo;</strong> does not appear in any of the 14 Sole manuals we read. The only letter
            message they list besides ERROR is LUBE, a lubrication reminder.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code style you see</th>
                <th class="${th}">Code set</th>
                <th class="${th}">Models whose manual lists it</th>
                <th class="${th}">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E1 to E7</td><td class="${td}">2023 digital-control table</td><td class="${td}">F80, F85, F89, TT8 (2023 manuals)</td><td class="${td}">E2 = over-current protection</td></tr>
              <tr><td class="${td}">E01 to E06, E3, E22, E31</td><td class="${td}">2026 table</td><td class="${td}">F50, F63, F65, F80, F83, F85 (2026 manuals)</td><td class="${td}">E05 = undervoltage</td></tr>
              <tr><td class="${td}">E23, ERROR</td><td class="${td}">2026 touchscreen codes</td><td class="${td}">F80, F83, F85 (2026 manuals) only</td><td class="${td}">E23 = touchscreen not talking to LED console</td></tr>
              <tr><td class="${td}">E-01H to E-52H, E-3H</td><td class="${td}">ST90 table</td><td class="${td}">ST90 (2023 manual)</td><td class="${td}">E-25H = emergency stop, safety key pulled</td></tr>
              <tr><td class="${td}">None</td><td class="${td}">No code table</td><td class="${td}">C80 manual treadmill (2026); F63 and F65 (2023) list only E1, inside the diagnosis guide</td><td class="${td}">&mdash;</td></tr>
            </tbody>
          </table></div>
          <p>
            Whatever the code, Sole&rsquo;s manuals start from a power cycle: the 2026 manuals describe the motor-protection
            codes as recovering on re-power and ask for two minutes without power for the communication codes. If a code
            comes back after that, stop using the treadmill and contact Sole.
          </p>`,
    },
    {
      id: 'code-table',
      heading: 'Sole Treadmill Error Code Table by Model and Manual',
      html: `          <p>
            The tables below follow the manuals&rsquo; own layout: code, meaning, and what the manual says to check or do.
            The meanings are quoted or closely summarised from Sole&rsquo;s wording; we have not added causes or fixes the
            manual does not give. Several of the listed remedies, such as replacing a motor or a controller, are work for
            Sole&rsquo;s service team or a dealer, not for an owner with a screwdriver.
          </p>
          <h3 class="${h3}">2026 manuals: F50, F63, F65, F80, F83 and F85</h3>
          <p>
            All six 2026 motorised manuals print the same core list under &ldquo;Service Checklist &ndash; Diagnosis
            Guide&rdquo; (the F65, F83 and F85 manuals head it &ldquo;Error Messages for Digital-Control System
            Treadmills&rdquo;). The F80, F83 and F85, which have a touchscreen on top of the LED console, add E23 and ERROR.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model (manual)</th>
                <th class="${th}">Code</th>
                <th class="${th}">Meaning in the manual</th>
                <th class="${th}">Fix as the manual states</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">LUBE</td><td class="${td}">Reminder to check lubrication under walking deck</td><td class="${td}">Check lubrication under the belt; power the treadmill three times to reset the message</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E01</td><td class="${td}">Over-current protection: treadmill overloaded, controller protection activated</td><td class="${td}">Re-power to recover; if a part is stuck so the motor cannot turn, adjust the treadmill to restart or &ldquo;increase the lubricating oil&rdquo;; check for a burning smell or unusual sound from the motor and replace the motor; replace the controller</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E02</td><td class="${td}">Hall mistake</td><td class="${td}">Motor not connected properly, or not connected to the controller; replace the motor; replace the controller</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E03</td><td class="${td}">The hardware current is too large</td><td class="${td}">Re-power to recover; check whether the connection between the power socket plug and the motor is loose; replace the controller</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E04</td><td class="${td}">Phase loss</td><td class="${td}">Motor not connected properly, or not connected to the controller; replace the motor; replace the controller</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E05</td><td class="${td}">Undervoltage</td><td class="${td}">Check whether the input power voltage is normal; check whether the power socket connector is loose</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E06</td><td class="${td}">Overvoltage</td><td class="${td}">Check whether the input power voltage is normal</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E3</td><td class="${td}">Incline adjustment error</td><td class="${td}">Check the incline cable is properly connected; connect it and power on; connect it and re-calibrate</td></tr>
              <tr><td class="${td}">F50, F63, F65 (2026)</td><td class="${td}">E22</td><td class="${td}">Communication between the upper computer (console) and the lower controller is incorrect</td><td class="${td}">Check the console-to-controller cable; check the controller and the console for damage; after 2 minutes without power, power on again</td></tr>
              <tr><td class="${td}">F80, F83, F85 (2026)</td><td class="${td}">E22</td><td class="${td}">Error in communication between the LED console and the control board</td><td class="${td}">Same four checks, ending with 2 minutes without power</td></tr>
              <tr><td class="${td}">F80, F83, F85 (2026)</td><td class="${td}">E23</td><td class="${td}">Touchscreen (TFT) console has a communication error with the LED console</td><td class="${td}">Check the cable between the two consoles; check both for damage; after 2 minutes without power, power on again</td></tr>
              <tr><td class="${td}">All six (2026)</td><td class="${td}">E31</td><td class="${td}">Over-temperature</td><td class="${td}">Wait until the machine&rsquo;s temperature is normal before running (F50, F63, F65, F80); the F83 and F85 manuals list the code with no remedy</td></tr>
              <tr><td class="${td}">F80, F83, F85 (2026)</td><td class="${td}">ERROR</td><td class="${td}">Touchscreen (TFT) communication failure</td><td class="${td}">Check whether the touchscreen is damaged; after 2 minutes without power, power on again</td></tr>
            </tbody>
          </table></div>
          <p>
            Sole&rsquo;s manuals call the console an &ldquo;electronic watch&rdquo; in this table, a literal translation
            from the supplier&rsquo;s wording. Read &ldquo;LED electronic watch&rdquo; as the button console and &ldquo;TFT
            electronic watch&rdquo; as the touchscreen.
          </p>
          <h3 class="${h3}">2023 manuals: F80, F85, F89 and TT8</h3>
          <p>
            The 2023 manuals for these four models carry an identical page headed &ldquo;Error Messages for Digital-Control
            System Treadmills&rdquo; (F80 and F85 p.&nbsp;29, F89 p.&nbsp;30, TT8 p.&nbsp;27). It is laid out as a checklist:
            each code has a meaning and a list of possible causes with OK and NG (no good) boxes to tick, rather than
            step-by-step fixes.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model (manual)</th>
                <th class="${th}">Code</th>
                <th class="${th}">Meaning in the manual</th>
                <th class="${th}">Possible causes the manual lists</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E1</td><td class="${td}">No motor output signal</td><td class="${td}">Does the motor run after Start is pressed? Loose connector on the controller-to-speed-sensor cable; defective speed sensor; console-to-controller cable not connected properly</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E2</td><td class="${td}">Over-current protection: treadmill overloaded, controller protection activated</td><td class="${td}">Walking belt alignment and periodic lubrication &ldquo;to minimize belt resistance&rdquo;; bearing damage; motor overheated</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E3</td><td class="${td}">Incline error</td><td class="${td}">Incline motor-to-controller cable connected correctly; incline mechanism stuck or defective; VR connected properly or intermittent (the manual does not define VR)</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E4</td><td class="${td}">Abnormal motor voltage</td><td class="${td}">Motor not connected properly, or not connected to the controller</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E5</td><td class="${td}">Communication disconnected between the console and the controller, or communication error</td><td class="${td}">Check the connection between the console and the controller</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E6</td><td class="${td}">Control board failure</td><td class="${td}">Controller component failure (e.g. IGBT); box reads &ldquo;Change controller&rdquo;</td></tr>
              <tr><td class="${td}">F80, F85, F89, TT8 (2023)</td><td class="${td}">E7</td><td class="${td}">Abnormal external voltage</td><td class="${td}">Check the voltage input to the treadmill</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">2023 manual: ST90</h3>
          <p>
            The ST90 is Sole&rsquo;s slat-belt treadmill, and its 2023 manual (pp.&nbsp;25&ndash;26) uses a completely
            different list, written as &ldquo;Console showing Error E-01H&rdquo; and so on. Some numbers are hexadecimal:
            E-0AH and E-0BH follow E-09H.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Code (ST90, 2023)</th>
                <th class="${th}">Meaning in the manual</th>
                <th class="${th}">What the manual says to check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">E-01H</td><td class="${td}">Low voltage</td><td class="${td}">Check outlet voltage; check extension cord</td></tr>
              <tr><td class="${td}">E-02H</td><td class="${td}">Abnormal temperature</td><td class="${td}">Abnormal inverter temperature; contact your Sole dealer</td></tr>
              <tr><td class="${td}">E-04H</td><td class="${td}">Overcurrent</td><td class="${td}">Check whether the motor, drive belt, roller or running belt is stuck</td></tr>
              <tr><td class="${td}">E-06H</td><td class="${td}">Converter overvoltage</td><td class="${td}">Check braking resistor</td></tr>
              <tr><td class="${td}">E-07H</td><td class="${td}">Abnormal PFC</td><td class="${td}">Make sure cables are connected securely</td></tr>
              <tr><td class="${td}">E-08H</td><td class="${td}">GF abnormal</td><td class="${td}">Check motor cable</td></tr>
              <tr><td class="${td}">E-09H</td><td class="${td}">Converter overheat</td><td class="${td}">Clean cooling fan</td></tr>
              <tr><td class="${td}">E-0AH</td><td class="${td}">Motor overload</td><td class="${td}">Check running belt or check bearing for damage</td></tr>
              <tr><td class="${td}">E-0BH</td><td class="${td}">Converter overload</td><td class="${td}">Check running belt or check bearing for damage</td></tr>
              <tr><td class="${td}">E-21H</td><td class="${td}">Abnormal PrEr Flash</td><td class="${td}">Check running belt or check bearing for damage</td></tr>
              <tr><td class="${td}">E-22H</td><td class="${td}">EEPROM error</td><td class="${td}">Malfunction; contact your Sole dealer</td></tr>
              <tr><td class="${td}">E-23H</td><td class="${td}">Low voltage</td><td class="${td}">Check outlet voltage; check extension cord</td></tr>
              <tr><td class="${td}">E-25H</td><td class="${td}">Emergency stop</td><td class="${td}">Safety key pulled; attach safety key</td></tr>
              <tr><td class="${td}">E-29H</td><td class="${td}">High temperature alert</td><td class="${td}">Abnormal temperature; clean cooling fan</td></tr>
              <tr><td class="${td}">E-50H</td><td class="${td}">Communication error</td><td class="${td}">Check all cables</td></tr>
              <tr><td class="${td}">E-51H</td><td class="${td}">Inter-communication error</td><td class="${td}">Internal communication error; contact your Sole dealer</td></tr>
              <tr><td class="${td}">E-52H</td><td class="${td}">Incline calibration error</td><td class="${td}">Incline motor-to-controller cable; incline mechanism stuck or defective; VR connected properly</td></tr>
              <tr><td class="${td}">E-3H</td><td class="${td}">Incline error</td><td class="${td}">Same three incline checks as E-52H</td></tr>
            </tbody>
          </table></div>
          <h3 class="${h3}">Manuals with no code table</h3>
          <p>
            Three of the 14 manuals have no error code table. The 2026 C80 is a curved, self-powered manual treadmill; its
            console runs on a battery, and the only warning the manual describes is a flashing battery icon that means the
            battery needs replacing. The 2023 F63 and F65 manuals have a symptom-based diagnosis guide and no code page; the
            only code they mention is E1, inside the &ldquo;motor is not responsive after pressing Start&rdquo; row
            explained below.
          </p>`,
    },
    {
      id: 'which-table',
      heading: 'Which Sole Code Table Applies to Your Treadmill?',
      html: `          <p>
            <strong>The quickest test is the shape of the code itself.</strong> Sole&rsquo;s three tables barely overlap in
            format, so the code on your console usually tells you which list to use before you find the manual.
          </p>
          <ul>
            <li><strong>A single digit after the E</strong> (E1, E2, E4, E5, E6, E7) belongs to the 2023 digital-control
            table.</li>
            <li><strong>A zero before the digit</strong> (E01 to E06) belongs to the 2026 table. So do E22, E23 and E31.</li>
            <li><strong>A dash and a trailing H</strong> (E-01H, E-0AH, E-52H) belongs to the ST90.</li>
            <li><strong>E3</strong> appears in both the 2023 and 2026 tables, with the same meaning (incline error), so you
            do not need to know which you have to act on it.</li>
          </ul>
          <p>
            For a definite answer, use the manual that came with your treadmill or download the right one. Sole&rsquo;s
            Treadmills Service &amp; Manuals page (checked 29 December 2026) lists the following owner&rsquo;s manuals. The
            same model name can have both a 2023 and a 2026 manual, and they do not share a code table.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">2026 manual</th>
                <th class="${th}">2023 manual (version)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">F50</td><td class="${td}">E01&ndash;E06, E3, E22, E31, LUBE</td><td class="${td}">Not listed</td></tr>
              <tr><td class="${td}">F63</td><td class="${td}">E01&ndash;E06, E3, E22, E31, LUBE</td><td class="${td}">Ver. D: no code table; E1 in diagnosis guide</td></tr>
              <tr><td class="${td}">F65</td><td class="${td}">E01&ndash;E06, E3, E22, E31, LUBE</td><td class="${td}">Ver. C: no code table; E1 in diagnosis guide</td></tr>
              <tr><td class="${td}">F80</td><td class="${td}">E01&ndash;E06, E3, E22, E23, E31, ERROR, LUBE</td><td class="${td}">Ver. E: E1&ndash;E7</td></tr>
              <tr><td class="${td}">F83</td><td class="${td}">E01&ndash;E06, E3, E22, E23, E31, ERROR, LUBE</td><td class="${td}">Not listed</td></tr>
              <tr><td class="${td}">F85</td><td class="${td}">E01&ndash;E06, E3, E22, E23, E31, ERROR, LUBE</td><td class="${td}">Ver. E: E1&ndash;E7</td></tr>
              <tr><td class="${td}">F89</td><td class="${td}">Not listed</td><td class="${td}">Ver. C: E1&ndash;E7</td></tr>
              <tr><td class="${td}">TT8</td><td class="${td}">Not listed</td><td class="${td}">Ver. E: E1&ndash;E7</td></tr>
              <tr><td class="${td}">ST90</td><td class="${td}">Not listed</td><td class="${td}">Ver. E: E-01H to E-52H, E-3H</td></tr>
              <tr><td class="${td}">C80 (manual)</td><td class="${td}">No codes; battery icon only</td><td class="${td}">Not listed</td></tr>
            </tbody>
          </table></div>
          <p>
            Two more clues help if you are not sure which year you own. The 2026 manuals&rsquo; calibration routine starts
            by holding Start and the Speed 3 key while inserting the safety key until the window shows &ldquo;F1&rdquo;; the
            2023 F63 manual uses Start and Speed&nbsp;&#9650; until the window shows &ldquo;Factory settings&rdquo;. The
            2026 manuals also carry a warranty dated &ldquo;Effective February 1, 2026&rdquo;. Older <a href="/sole-fitness/" class="text-[#0F62FE] font-medium" data-autolink>Sole treadmills</a>, from
            before the 2023 manuals, may use yet another list: our troubleshooting guide notes that a 2020 F85 manual used E1
            for a belt that stops. If your machine predates every manual on Sole&rsquo;s page, ask Sole for the manual that
            matches your serial number before trusting any table here.
          </p>`,
    },
    {
      id: 'e1',
      heading: 'Sole Treadmill E1 Error: What It Means and What to Do',
      html: `          <p>
            <strong>On a Sole, E1 is a 2023-era code meaning the controller is not getting a motor output signal, and the
            fix depends on whether the belt moved at all.</strong> The 2023 F63, F65, F80, F85, F89 and TT8 manuals all
            have the same row in their diagnosis guide, under &ldquo;Motor is not responsive after pressing Start&rdquo;:
          </p>
          <ol>
            <li>&ldquo;If the belt moves, but stops after a short time and the display shows &lsquo;E1&rsquo;, run
            calibration.&rdquo;</li>
            <li>&ldquo;If you press Start and the belt never moves, then the display shows &lsquo;E1&rsquo;, contact
            service.&rdquo;</li>
          </ol>
          <p>
            The logic is straightforward once you know what E1 checks. The controller sends power to the motor and then
            watches the speed sensor, a small magnetic pickup beside the front roller pulley, to confirm the belt is
            turning. If the belt turns but then stops &ldquo;after a short time&rdquo;, the manuals treat it as a calibration
            problem, so recalibrating is the first fix. If the belt never turns at all, the problem is
            upstream, in the motor, the controller or the wiring, and that is a service job.
          </p>
          <p>
            The 2023 code page for the F80, F85, F89 and TT8 lists the possible causes in order: whether the motor runs after
            Start, a loose connector on the cable between the controller and the speed sensor, a defective speed sensor, and
            the cable between the console and the controller. The ST90&rsquo;s diagnosis guide has the same two-line row but
            with &ldquo;Err&rdquo; in place of E1.
          </p>
          <h3 class="${h3}">If calibration does not clear E1</h3>
          <p>
            The 2023 F63 manual follows its calibration procedure with a short section headed &ldquo;Adjusting the speed
            sensor&rdquo;, for when calibration does not pass. It says to loosen the four screws holding the motor hood, find
            the small black sensor on the left side of the frame next to the front roller pulley, and move it as close as
            possible to the pulley without touching, lined up with the magnet on the pulley face, then re-tighten its screw.
            Unplug the treadmill before taking the motor hood off. If you are not comfortable working under the hood, or the
            belt never moved in the first place, this is the point to call Sole. Our guide to the
            <a href="/treadmill-speed-sensor/" class="${a}">treadmill speed sensor</a> explains how these pickups work on
            other brands too.
          </p>
          <h3 class="${h3}">E1 on a 2026 Sole</h3>
          <p>
            None of the seven 2026 manuals lists E1. If a 2026 machine shows something that looks like E1, check whether it
            is actually E01 (over-current protection) or E3 (incline), which are in the 2026 table. Their fixes are quite
            different: E01 points at friction and load, not the speed sensor.
          </p>`,
    },
    {
      id: 'ls-error',
      heading: 'Sole Treadmill LS Error: Not in Any Sole Manual',
      html: `          <p>
            <strong>We could not find an &ldquo;LS&rdquo; code in any of the 14 Sole treadmill manuals on
            soletreadmills.com.</strong> The 2026 tables list LUBE, ERROR and E-codes; the 2023 tables list E1 to E7 and the
            ST90&rsquo;s E-01H to E-52H. None contains LS, and none of the console descriptions we read uses it as a
            message.
          </p>
          <p>
            That leaves a few possibilities, none of which we can confirm from a manual. It may be a message from a model or
            console that is not among the current manuals, part of a word that a segment display cannot show in full, or a
            setting inside the calibration or engineering menus rather than a fault. Because we cannot say which, we will not
            give it a meaning here. What the manuals do support is a safe sequence:
          </p>
          <ul>
            <li>Note exactly what the display shows, in which window, and when (at power-up, on pressing Start, mid-run).</li>
            <li>Check whether the message is LUBE. If so, it is a reminder: lubricate, then power the treadmill on three
            times to clear it, as the 2026 manuals describe.</li>
            <li>Do a full power cycle: safety key out, switch off, unplug, wait at least two minutes, then restart.</li>
            <li>If the message returns, contact Sole with the model, serial number and a photo or short video of the
            console. The 2026 manuals say Sole&rsquo;s service department may ask for pictures and video to help diagnose a
            fault.</li>
          </ul>`,
    },
    {
      id: 'same-number',
      heading: 'Same Number, Different Fault: 2023 vs 2026 Sole Codes',
      html: `          <p>
            <strong>The most expensive mistake with Sole codes is reading a 2023 code from the 2026 table, or the other way
            round.</strong> Only E3 means the same thing in both. Everywhere else, a code that looks almost identical points
            at a different part.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Fault</th>
                <th class="${th}">2023 code (F80, F85, F89, TT8)</th>
                <th class="${th}">2026 code (F50 to F85)</th>
                <th class="${th}">ST90 code (2023)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">No motor / speed signal</td><td class="${td}">E1</td><td class="${td}">Not listed</td><td class="${td}">&ldquo;Err&rdquo; (diagnosis guide)</td></tr>
              <tr><td class="${td}">Over-current, overloaded</td><td class="${td}">E2</td><td class="${td}">E01 (also E03, hardware current)</td><td class="${td}">E-04H; E-0AH motor overload</td></tr>
              <tr><td class="${td}">Incline</td><td class="${td}">E3</td><td class="${td}">E3</td><td class="${td}">E-3H; E-52H calibration</td></tr>
              <tr><td class="${td}">Motor connection</td><td class="${td}">E4 (abnormal motor voltage)</td><td class="${td}">E02 (Hall), E04 (phase loss)</td><td class="${td}">E-08H (check motor cable)</td></tr>
              <tr><td class="${td}">Console communication</td><td class="${td}">E5</td><td class="${td}">E22 (E23, ERROR on touchscreens)</td><td class="${td}">E-50H, E-51H</td></tr>
              <tr><td class="${td}">Controller failure</td><td class="${td}">E6</td><td class="${td}">Not a separate code</td><td class="${td}">E-22H (EEPROM)</td></tr>
              <tr><td class="${td}">Supply voltage</td><td class="${td}">E7 (abnormal external voltage)</td><td class="${td}">E05 under, E06 over</td><td class="${td}">E-01H, E-23H low; E-06H converter over</td></tr>
              <tr><td class="${td}">Temperature</td><td class="${td}">Not a separate code (E2 asks if the motor overheated)</td><td class="${td}">E31</td><td class="${td}">E-02H, E-09H, E-29H</td></tr>
              <tr><td class="${td}">Safety key pulled</td><td class="${td}">Not a code</td><td class="${td}">Not a code</td><td class="${td}">E-25H</td></tr>
            </tbody>
          </table></div>
          <p>
            Three pairs cause most of the confusion. <strong>E5 vs E05</strong>: on a 2023 F80, E5 is a communication fault
            between console and controller; on a 2026 F80, E05 is undervoltage at the wall. <strong>E2 vs E02</strong>: on
            2023 machines E2 is an overload that the manual ties to belt alignment and lubrication; on 2026 machines E02 is a
            Hall sensor fault, a motor wiring problem. <strong>E6 vs E06</strong>: a 2023 E6 is a control board failure
            whose box reads &ldquo;Change controller&rdquo;, while a 2026 E06 is overvoltage and the manual&rsquo;s only step
            is to check the supply. Buying a controller for an E06 because a 2023 table said E6 means a dead board would be
            money spent on the wrong part.
          </p>
          <p>
            Other brands add another layer of confusion. On an XTERRA or a Sunny, E1 and E5 mean different things again, which
            our comparison of <a href="/treadmill-error-codes/" class="${a}">treadmill error codes</a> across brands sets out
            side by side. NordicTrack is no better: our page on
            <a href="/nordictrack-treadmill-error-codes/" class="${a}">NordicTrack treadmill error codes</a> shows E1 meaning
            incline on one PowerTread and speed on another.
          </p>`,
    },
    {
      id: 'motor-codes',
      heading: 'Overload and Motor Codes: E01, E02, E03, E04, E2, E4 and E6',
      html: `          <p>
            <strong>Sole&rsquo;s overload codes are the controller protecting itself, and both the 2023 and 2026 manuals
            point first at friction under the belt.</strong> The 2026 E01 entry says exceeding the rated load leads to
            excessive current and the system protects itself, with &ldquo;re-power recovery&rdquo;. Its second line describes
            a part of the treadmill being stuck so the motor cannot turn, and suggests adjusting the treadmill to restart or
            adding lubricant. The 2023 E2 entry lists belt alignment and periodic lubrication &ldquo;to minimize belt
            resistance&rdquo; first, then bearing damage and an overheated motor.
          </p>
          <p>
            In practice that means the owner&rsquo;s checks for an overload code are the same jobs Sole asks for in routine
            maintenance:
          </p>
          <ul>
            <li><strong>Power cycle once.</strong> If the code was a one-off spike, it should not return.</li>
            <li><strong>Check under the belt for lubricant.</strong> The 2026 manuals ask for lubrication every 90 hours of
            use or every 90 days, using 2 to 3 ounces of 100% <a href="/best-treadmill-lubricant/" class="text-[#0F62FE] font-medium" data-autolink>silicone treadmill lubricant</a>, and say to check between the belt
            and deck every other month even if the LUBE message has not appeared.</li>
            <li><strong>Look for anything jammed.</strong> The ST90&rsquo;s overcurrent entry, E-04H, names the places to
            look: motor, drive belt, roller and running belt.</li>
            <li><strong>Check belt tracking and tension.</strong> A belt rubbing the side rails adds load. Sole&rsquo;s
            manuals describe quarter-turn adjustments of the rear roller bolts with the belt running at 3 mph.</li>
            <li><strong>Smell and listen.</strong> The 2026 E01 entry asks whether there is an unusual sound or a burning
            smell when the motor runs; if there is, its next steps are motor and controller replacement, which is a service
            call.</li>
          </ul>
          <p>
            The connection codes are different. The 2026 E02 (Hall mistake) and E04 (phase loss), and the 2023 E4 (abnormal
            motor voltage), all start with &ldquo;motor is not connected properly or not connected to the controller&rdquo;.
            E03 adds a check on whether the connection between the power socket plug and the motor is loose. These are wiring
            faults under the motor hood, and the manuals&rsquo; later steps are replacement parts. Unless you are confident
            working on mains-powered equipment with the plug pulled, report these codes to Sole rather than opening the hood.
            The 2023 E6, control board failure, is the only code whose own entry goes straight to &ldquo;Change
            controller&rdquo;.
          </p>
          <p>
            If you notice a burning smell with any of these codes, stop using the treadmill. Our guide to a
            <a href="/treadmill-burning-smell/" class="${a}">treadmill burning smell</a> covers what different smells usually
            point to.
          </p>`,
    },
    {
      id: 'power-codes',
      heading: 'Voltage, Communication and Temperature Codes',
      html: `          <p>
            <strong>Voltage and communication codes are the ones most often cured without a part.</strong> Sole&rsquo;s
            manuals tie them to the supply and to cables, and give power-cycle steps that cost nothing to try.
          </p>
          <h3 class="${h3}">Voltage: E05, E06, E7, E-01H, E-23H</h3>
          <p>
            The 2026 E05 (undervoltage) entry says to check whether the input voltage is normal and whether the power socket
            connector is loose; E06 (overvoltage) says only to check the input voltage. The 2023 E7 (abnormal external
            voltage) asks for the same check, and the ST90&rsquo;s low-voltage codes E-01H and E-23H add &ldquo;check extension
            cord&rdquo;. Elsewhere in the same manuals Sole spells out what &ldquo;normal&rdquo; means for its treadmills: a
            minimum of 120 volts, no extension cord if possible (and if one is unavoidable, as short as possible and at least
            16 gauge), and the treadmill as the only appliance on its circuit. A treadmill that reaches only about 7 mph while
            the display shows more is, in the manuals&rsquo; words, a sign of low AC voltage. If voltage codes keep returning
            on a dedicated outlet, the manuals&rsquo; advice is to contact an electrician or your Sole dealer.
          </p>
          <h3 class="${h3}">Communication: E22, E23, ERROR, E5, E-50H, E-51H</h3>
          <p>
            These codes mean the console and the motor controller in the base (or, on touchscreen models, the touchscreen and
            the LED console) have stopped talking. Every 2026 communication entry ends with the same instruction: after two
            minutes without power, power it on again. Do that first, with the treadmill unplugged rather than just switched
            off. If the code comes back, the manuals&rsquo; next checks are the cable between the two boards and damage to
            either board. The console cable runs up through an upright, and the 2023 F80 assembly instructions warn that cables
            pinched between the steel tubing &ldquo;may cause issues that prevent the treadmill from operating properly&rdquo;. The ST90&rsquo;s E-50H says to check
            all cables, while E-51H, an internal communication error, goes straight to your Sole dealer.
          </p>
          <p>
            Static can also upset a console. Sole&rsquo;s diagnosis guide lists &ldquo;computer shuts off when console is
            touched (on a cold day)&rdquo; and says the treadmill may not be grounded, with <a href="/treadmill-static-shock/" class="text-[#0F62FE] font-medium" data-autolink>static electricity</a>
            &ldquo;crashing&rdquo; the computer.
          </p>
          <h3 class="${h3}">Temperature: E31, E-02H, E-09H, E-29H</h3>
          <p>
            On 2026 models, E31 is over-temperature, and the F50, F63, F65 and F80 manuals say to wait until the machine has
            cooled before running again (the F83 and F85 manuals list the code without a remedy). On the ST90, E-09H and
            E-29H both point at the <a href="/best-treadmills-with-fan/" class="text-[#0F62FE] font-medium" data-autolink>cooling fan</a>, which the manual says to clean, and E-02H, abnormal inverter temperature, goes
            to your dealer. The ST90 manual also asks owners to vacuum the treadmill monthly because dirt, dust and hair can
            block the air inlets. If a temperature code appears in a warm room after a long session, let the treadmill cool
            fully, clear dust from around the motor area with it unplugged, and see whether the code returns on a shorter run.
          </p>`,
    },
    {
      id: 'incline-codes',
      heading: 'Incline Codes and How Sole Calibration Works',
      html: `          <p>
            <strong>E3 is Sole&rsquo;s incline error in both the 2023 and 2026 tables, and E-3H and E-52H are the ST90
            equivalents.</strong> The 2026 E3 entry gives three steps: check that the incline cable is properly connected;
            connect it and power on; connect it and re-calibrate. The 2023 E3 and the ST90 incline codes list the incline
            motor-to-controller cable, an incline mechanism that is stuck or defective, and whether the VR is connected properly or cutting in and out. The manuals do not
            explain what VR stands for.
          </p>
          <p>
            Before calibrating, make sure nothing is physically stopping the incline: no object under the deck, no carpet
            pile bunched under the front feet, and no cable caught when the treadmill was last folded. Calibration runs the
            belt and incline on their own, so stand clear.
          </p>
          <h3 class="${h3}">Calibration on 2026 models</h3>
          <p>
            The 2026 F63 manual&rsquo;s procedure, which the F50 manual shares with different values, goes like this: remove
            the safety key; press and hold Start and the Speed 3 key and, at the same time, replace the safety key, holding
            until the window shows &ldquo;F1&rdquo;; press Display/Enter. You then confirm units, the grade-return setting,
            and the roller, motor and pulley diameters, maximum speed, minimum speed and maximum incline, pressing
            Display/Enter after each, before pressing Start to begin the automatic calibration. The values differ by model:
            the 2026 F63 manual lists a roller diameter of 63, motor diameter of 35, pulley diameter of 100 and a maximum
            speed of 12, while the F50 manual lists 49, 28, 88, a maximum speed of 10 and a maximum incline of 17. Use the
            numbers in your own manual and leave them unchanged unless Sole tells you otherwise.
          </p>
          <h3 class="${h3}">Calibration on 2023 models</h3>
          <p>
            The 2023 F63 manual&rsquo;s version is shorter: remove the safety key; hold Start and Speed&nbsp;&#9650; while
            replacing the key until the window shows &ldquo;Factory settings&rdquo;, then press Enter; choose miles or
            kilometres with the incline keys; set grade return; and press Start to begin. It warns that the process is
            automatic and the speed will start up without warning, so do not stand on the belt. Our general guide to
            <a href="/treadmill-calibration/" class="${a}">treadmill calibration</a> explains what the routine measures and
            why it matters after a sensor or belt change.
          </p>
          <p>
            If E3 returns straight after a successful calibration, or the incline motor hums without moving, the manuals&rsquo;
            remaining causes are a defective incline mechanism or sensor. That is a parts and service question for Sole.
          </p>`,
    },
    {
      id: 'before-you-call',
      heading: 'Before You Call Sole About an Error Code',
      html: `          <p>
            <strong>Sole&rsquo;s service process works best when you arrive with the code, the context and your serial
            number.</strong> The 2026 warranty pages say Sole&rsquo;s service department assists in troubleshooting before
            sending a field technician, and may ask for pictures and video by email. The back cover of the 2023 manuals asks
            owners to call 866-780-7653 before returning a treadmill to a retailer.
          </p>
          <ul>
            <li><strong>Model and manual year.</strong> A 2023 and a 2026 F80 do not share a code table, so say which you
            have.</li>
            <li><strong>Serial number.</strong> Sole needs it for any warranty claim.</li>
            <li><strong>The exact code</strong>, written as it appears (E5, E05 and E-50H are three different things).</li>
            <li><strong>When it appears</strong>: at power-up, the moment you press Start, a few seconds in, or well into a
            session; and whether the belt moved first.</li>
            <li><strong>What you have already done</strong>: power cycle with two minutes unplugged, lubrication date,
            calibration, outlet and extension cord checks.</li>
            <li><strong>A short video</strong> of the code appearing, with the console visible.</li>
          </ul>
          <p>
            What is covered depends on the warranty in your manual. The 2026 manuals, all effective February 1, 2026, give
            lifetime cover on the frame and drive motor for every motorised model, with parts and labour varying:
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">2026 manual</th>
                <th class="${th}">Frame / drive motor</th>
                <th class="${th}">Parts</th>
                <th class="${th}">Labour</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">F50</td><td class="${td}">Lifetime</td><td class="${td}">1 year</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">F65</td><td class="${td}">Lifetime</td><td class="${td}">2 years</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">F80</td><td class="${td}">Lifetime</td><td class="${td}">3 years</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">F83</td><td class="${td}">Lifetime</td><td class="${td}">3 years</td><td class="${td}">1 year</td></tr>
              <tr><td class="${td}">F85</td><td class="${td}">Lifetime</td><td class="${td}">3 years</td><td class="${td}">1 year</td></tr>
            </tbody>
          </table></div>
          <p>
            The F63 terms are in our parent troubleshooting guide. The 2026 manuals also say that failing to lubricate the deck
            at regular intervals may void the warranty, and that damage to the running belt from improper tracking or tension
            adjustment is not covered. Both matter for overload codes: if E01 or E2 keeps returning on a deck that has never
            been lubricated, lubricate before you call, and tell Sole you have.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Manuals Behind This Page',
      html: `          <p>
            Every code on this page comes from an owner&rsquo;s manual linked from Sole&rsquo;s Treadmills Service &amp;
            Manuals page on soletreadmills.com, downloaded and read on 29 December 2026. The 2026 manuals have searchable
            text; the 2023 manuals are scanned page images, which we read page by page.
          </p>
          <ul>
            <li><strong>2026 owner&rsquo;s manuals:</strong> C80 (no codes), F50, F63, F65, F80, F83, F85.</li>
            <li><strong>2023 owner&rsquo;s manuals:</strong> F63 Ver. D, F65 Ver. C, F80 Ver. E, F85 Ver. E, F89 Ver. C,
            ST90 Ver. E, TT8 Ver. E.</li>
          </ul>
          <p>
            Sole may revise these files without changing the model name, so if your manual&rsquo;s wording differs from a row
            here, your manual wins. We have not included codes from forums, repair sites or other brands, and we have not
            given meanings for codes that are not in a Sole manual.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'What does E1 mean on a Sole treadmill?',
      a: `In Sole's 2023 F80, F85, F89 and TT8 manuals, E1 means "no motor output signal". The 2023 diagnosis guides say that if the belt moves and then stops with E1, run calibration; if the belt never moves, contact service. The 2026 manuals do not list E1 at all, so on a 2026 model check whether the code is actually E01 or E3.`,
    },
    {
      q: 'What is the LS error on a Sole treadmill?',
      a: `We could not find LS in any of the 14 Sole treadmill manuals on soletreadmills.com, so we cannot give it a meaning. Check whether the message is LUBE, a lubrication reminder cleared by powering on three times after lubricating. Otherwise power cycle with two minutes unplugged and, if it returns, send Sole a photo or video with your serial number.`,
    },
    {
      q: 'What does E01 mean on a Sole treadmill?',
      a: `In the 2026 F50, F63, F65, F80, F83 and F85 manuals, E01 is over-current protection: the treadmill is overloaded or something is stopping the motor turning. The manual says it recovers on re-power, and suggests checking nothing is stuck and adding lubricant. If it returns, or you notice a burning smell, contact Sole.`,
    },
    {
      q: 'What does E5 mean on a Sole treadmill?',
      a: `It depends on the year. On the 2023 F80, F85, F89 and TT8, E5 means communication between the console and the controller is lost, so check the console cable. On 2026 models the similar-looking E05 means undervoltage, so check the outlet voltage and that the plug is firmly in. Match the code to your manual before acting.`,
    },
    {
      q: 'How do I clear an error code on a Sole treadmill?',
      a: `Remove the safety key, switch off, unplug and wait at least two minutes before powering back on; the 2026 manuals give the two-minute wait for communication codes and say the motor-protection codes recover on re-power. LUBE clears by powering on three times. If a code returns after a full power cycle, stop using the treadmill and contact Sole.`,
    },
    {
      q: 'What does E-25H mean on a Sole ST90?',
      a: `In the 2023 ST90 manual, E-25H is "Emergency Stop": the safety key has been pulled, and the fix is to attach the safety key. The ST90 uses its own list from E-01H to E-52H, so its codes do not match the E1 to E7 or E01 to E31 tables used on Sole's folding and non-folding F-series treadmills.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With Sole Error Codes',
  mistakesIntro: 'Sole publishes good code tables. These four mistakes are what make a cheap fix expensive.',
  mistakes: [
    {
      title: 'Using the wrong year\'s table',
      body: 'A 2023 F80 and a 2026 F80 do not share codes: E5 is console communication on one and E05 undervoltage on the other. Check the code format and your manual year before acting, and download the matching manual from Sole if you no longer have it.',
    },
    {
      title: 'Ordering a controller for E06',
      body: 'On a 2023 model, E6 is a control board failure. On a 2026 model, E06 is overvoltage, and the manual only asks you to check the supply. Confirm which table you are reading before you buy a part that costs more than a service call.',
    },
    {
      title: 'Resetting overload codes without lubricating',
      body: 'E01 and E2 both trace back to belt friction first. A dry deck brings the code straight back, and Sole\'s manuals say failing to lubricate at regular intervals may void the warranty. Check under the belt, lubricate if dry, then retry.',
    },
    {
      title: 'Power cycling too fast',
      body: 'Flicking the switch off and on is not what the manuals describe. For communication codes the 2026 manuals ask for two minutes without power. Pull the safety key, switch off, unplug, wait the full two minutes, then restart.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'Sole Treadmill Troubleshooting',
      blurb: 'Safety key, front breaker, belt tension, lubrication and SOLE+ fixes, in order.',
      url: '/sole-treadmill-troubleshooting/',
    },
    {
      kicker: 'All brands',
      title: 'Treadmill Error Codes by Brand',
      blurb: 'What E1, E2, E5 and E7 mean on XTERRA, Sole, Sunny and UREVO, from their manuals.',
      url: '/treadmill-error-codes/',
    },
    {
      kicker: 'Same format',
      title: 'NordicTrack Treadmill Error Codes',
      blurb: 'E1, E6 and E20 to E24 on PowerTread models, word for word from the manuals.',
      url: '/nordictrack-treadmill-error-codes/',
    },
    {
      kicker: 'Calibration',
      title: 'Treadmill Calibration',
      blurb: 'What a calibration routine measures and when to run one.',
      url: '/treadmill-calibration/',
    },
    {
      kicker: 'Sole models',
      title: 'Best Sole Treadmills',
      blurb: 'How the F63, F65, F80, F85 and other Sole models compare.',
      url: '/best-sole-treadmills/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">Sole treadmill error codes come in three sets, and only E3 means the same thing in all of
            them.</strong> The 2023 F80, F85, F89 and TT8 use E1 to E7, with E1 a missing motor signal; every 2026 motorised
            model uses E01 to E06 plus E3, E22 and E31, with E23 and ERROR on the touchscreen F80, F83 and F85; and the ST90
            has its own E-01H to E-52H list. Read the code&rsquo;s shape, match it to your model and manual year, and only
            then act on the meaning.`,
    `For most codes the manuals&rsquo; first steps are free: a proper power cycle with two minutes unplugged, a check
            under the belt for lubricant, a dedicated 120-volt outlet with no extension cord, and a calibration for E1 or E3.
            Codes tied to motor wiring, a failed controller or one that keeps coming back are Sole&rsquo;s job. Call with the
            exact code, when it appears, your serial number and a short video, and you will get a faster answer.`,
  ],
};
