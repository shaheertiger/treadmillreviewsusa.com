const th = 'text-left font-black text-gray-900 border-b border-gray-200 py-2 pr-4';
const td = 'border-b border-gray-100 py-2 pr-4 text-gray-700';
const h3 = 'text-xl font-bold text-gray-900 mt-8 mb-3';
const a = 'text-[#0F62FE] font-medium';

export default {
  slug: 'proform-treadmill-error-codes',
  title: 'ProForm Treadmill Error Codes: What 15 Manuals Actually Say',
  description:
    'None of the 15 ProForm manuals we read prints a numbered error code. The d, E, CAL and DON letters are settings; here is what each means and what to do.',
  crumbLabel: 'ProForm Treadmill Error Codes',
  breadcrumb: { name: 'Fault Diagnosis', url: '/problems/' },
  kicker: 'Troubleshooting',
  updated: 'December 2026',
  updatedLong: 'December 30, 2026',
  published: '2026-12-29',
  modified: '2026-12-30',
  h1: ['ProForm Treadmill Error Codes:', 'What the Manuals Print, and What They Do Not'],
  standfirst:
    'ProForm does not publish an error code list in the owner&rsquo;s manuals we could open. Fifteen of them, from 2000s Sears-era models to the 2022 Trainer 8.7, sort their troubleshooting by symptom. What the consoles do show are letters and words that look like codes but are settings: a &ldquo;d&rdquo; or &ldquo;DON&rdquo; for demo mode, &ldquo;E&rdquo; or &ldquo;M&rdquo; for miles or kilometres, &ldquo;CAL&rdquo; for incline calibration. Here is every one we found, model by model, and what to do when your display shows HELLO, a code, or nothing at all.',
  ctas: [
    { label: 'See the Message Table', href: '#message-table' },
    { label: 'Stuck on HELLO?', href: '#hello' },
  ],
  tags: [
    'proform treadmill error codes',
    'proform treadmill display',
    'proform treadmill stuck on hello screen',
    'proform treadmill only makes noise but wont start',
    'proform treadmill error message',
    'proform treadmill demo mode d',
  ],
  stickyCta: { text: 'See the Message Table', link: '#message-table' },
  lead: `People search for &ldquo;ProForm treadmill error codes&rdquo; expecting a list like the one in a car manual.
          We went looking for it. We did not test any treadmill for this page. It is built from fifteen ProForm
          owner&rsquo;s manuals we opened on ManualsLib on 29 December 2026, covering about two decades of consoles,
          and every message below is tied to the model number of the manual it came from. None of those manuals
          prints a numbered error code. Instead of borrowing codes from another brand, we list what ProForm&rsquo;s
          manuals actually tell you the display can show, what each one means, and the fix as the manual words it.
          Where owners report a message no manual explains, we say so.`,
  sections: [
    {
      id: 'short-answer',
      heading: 'The Short Answer',
      html: `          <p>
            <strong>None of the fifteen ProForm treadmill manuals we read lists a numbered error code; every one sorts
            its troubleshooting by symptom (power will not turn on, power turns off, displays stay lit, incline does not
            change, belt slows), so the letters people mistake for codes are almost always settings such as demo mode,
            units or incline calibration.</strong> This page is the code-and-message list behind our main guide to
            <a href="/proform-treadmill-troubleshooting/" class="${a}">ProForm treadmill troubleshooting</a>.
          </p>
          <ul>
            <li><strong>A &ldquo;d&rdquo; in the right display</strong> on an older ProForm such as the 1500
            (PFTL94105.1) means demo mode is on, not a fault. The manual turns it off from the information mode.</li>
            <li><strong>An &ldquo;E&rdquo; or &ldquo;M&rdquo;</strong> in that same information mode is the unit
            setting: English miles or metric kilometres. An &ldquo;E&rdquo; there is not an error.</li>
            <li><strong>&ldquo;CAL&rdquo;</strong> on newer consoles such as the Trainer 8.7 (PFTL67723.2) is the
            <a href="/treadmill-calibration/" class="text-[#0F62FE] font-medium" data-autolink>incline calibration</a> screen. &ldquo;DON&rdquo; and &ldquo;DOFF&rdquo; are demo on and off.</li>
            <li><strong>A display that lights before the key is in,</strong> or stays lit after the key is out, is
            demo mode in every manual that mentions it: hold the Stop button for a few seconds.</li>
            <li><strong>HELLO, Retry, or a number-and-letter code</strong> is not explained in any ProForm manual we
            read. Work through key, power, activation and demo mode, then give the exact message to iFIT Member Care.</li>
          </ul>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">What you see</th>
                <th class="${th}">What it is</th>
                <th class="${th}">Error?</th>
                <th class="${th}">First step</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">d (right display)</td><td class="${td}">Demo mode selected</td><td class="${td}">No</td><td class="${td}">Information mode, press Speed decrease</td></tr>
              <tr><td class="${td}">E or M (information mode)</td><td class="${td}">Miles or kilometres</td><td class="${td}">No</td><td class="${td}">Leave it, or press Speed increase to change</td></tr>
              <tr><td class="${td}">CAL</td><td class="${td}">Incline calibration screen</td><td class="${td}">No</td><td class="${td}">Press an Incline button and let the frame cycle</td></tr>
              <tr><td class="${td}">DON / DOFF</td><td class="${td}">Demo mode on / off</td><td class="${td}">No</td><td class="${td}">Select DOFF</td></tr>
              <tr><td class="${td}">HELLO, Retry, other codes</td><td class="${td}">Not in any manual we read</td><td class="${td}">Unknown</td><td class="${td}">Power checks, then Member Care with the exact wording</td></tr>
            </tbody>
          </table></div>
          <p>
            If your treadmill trips its power switch, smells hot, or makes a <a href="/treadmill-grinding-noise/" class="text-[#0F62FE] font-medium" data-autolink>grinding noise</a>, stop there. Remove the key,
            unplug it and contact support rather than working through a list.
          </p>`,
    },
    {
      id: 'message-table',
      heading: 'Every Display Message ProForm Manuals Define, by Model',
      html: `          <p>
            The table below is every letter, word or display behaviour that a ProForm manual we read explains. The
            meaning and fix columns follow the manual&rsquo;s own instructions, shortened but with nothing added. The
            page number is the manual page as ManualsLib numbers it, so you can check it yourself. None of these is a
            fault code in the sense of a numbered error; that is the honest result of the search.
           Own the Sears-era 735 CS? Our <a href="/proform-735-cs-treadmill/" class="text-[#0F62FE] font-medium">ProForm 735CS troubleshooting</a> guide gives that manual's 3 to 4 inch belt lift, two-bolt tracking turns and key-pull incline recalibration. For the 2007-era Sport 1200 (model PFTL59506.0), our <a href="/proform-sport-1200-treadmill/" class="text-[#0F62FE] font-medium">ProForm Sport 1200 treadmill troubleshooting</a> guide walks through its manual's belt, incline and reed switch fixes. Touchscreen ProForms update from the Maintenance menu in Settings, and our guide on <a href="/how-to-update-proform-treadmill/" class="text-[#0F62FE] font-medium">how to update a ProForm treadmill</a> gives the exact path for each console type and what to do if an update stalls.</p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Manual</th>
                <th class="${th}">Code / message</th>
                <th class="${th}">Meaning (per the manual)</th>
                <th class="${th}">Fix as the manual states</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">ProForm 1500 (Pro Series)</td><td class="${td}">PFTL94105.1, p. 20</td><td class="${td}">&ldquo;d&rdquo; in the right display</td><td class="${td}">&ldquo;the &lsquo;demo&rsquo; mode is selected&rdquo;, meant only for a treadmill displayed in a store</td><td class="${td}">Hold Stop while inserting the key to enter the information mode; if a &ldquo;d&rdquo; appears, press the Speed decrease button</td></tr>
              <tr><td class="${td}">ProForm 1500 (Pro Series)</td><td class="${td}">PFTL94105.1, p. 20</td><td class="${td}">&ldquo;E&rdquo; or &ldquo;M&rdquo; in the right display</td><td class="${td}">Unit of measurement: E for English miles, M for metric kilometres</td><td class="${td}">Press Speed increase to change units</td></tr>
              <tr><td class="${td}">ProForm 735 CS</td><td class="${td}">831.299262</td><td class="${td}">&ldquo;d&rdquo; in the display</td><td class="${td}">The console is in demo mode</td><td class="${td}">Turn demo off in the information mode, as above</td></tr>
              <tr><td class="${td}">ProForm Trainer 8.7</td><td class="${td}">PFTL67723.2, p. 26</td><td class="${td}">CAL</td><td class="${td}">Incline system calibration screen in the settings mode</td><td class="${td}">Press Incline increase or decrease; the frame rises to maximum, lowers to minimum and returns; done when it stops moving</td></tr>
              <tr><td class="${td}">ProForm Trainer 8.7</td><td class="${td}">PFTL67723.2, p. 26</td><td class="${td}">DON / DOFF</td><td class="${td}">Demo mode on / off; with it on, the console stays on and the display does not reset after exercise</td><td class="${td}">Press Speed increase to select DOFF</td></tr>
              <tr><td class="${td}">ProForm Trainer 8.7</td><td class="${td}">PFTL67723.2, p. 25</td><td class="${td}">STD / MET</td><td class="${td}">Standard or metric units</td><td class="${td}">Press Speed increase to change</td></tr>
              <tr><td class="${td}">ProForm Trainer 8.7</td><td class="${td}">PFTL67723.2, p. 26</td><td class="${td}">TIME, MI or KM</td><td class="${td}">Total hours of use, and total belt distance</td><td class="${td}">Information only</td></tr>
              <tr><td class="${td}">ProForm Trainer 8.7</td><td class="${td}">PFTL67723.2, p. 21</td><td class="${td}">Display lights as soon as the cord is plugged in and the switch is at reset</td><td class="${td}">Demo mode is on</td><td class="${td}">Hold the Stop button for a few seconds</td></tr>
              <tr><td class="${td}">ProForm Pro 2000</td><td class="${td}">PFTL13011.0, p. 24</td><td class="${td}">NO IFIT MODULE / WIFI MODULE / USB/SD MODULE</td><td class="${td}">Which iFit module, if any, is connected</td><td class="${td}">Information only</td></tr>
              <tr><td class="${td}">ProForm Pro 2000</td><td class="${td}">PFTL13011.0, p. 24</td><td class="${td}">DEMO with ON</td><td class="${td}">Demo mode on; after the key is removed the displays stay lit and the buttons do not respond</td><td class="${td}">In the information mode, press Enter on DEMO to turn it off</td></tr>
              <tr><td class="${td}">ProForm Pro 2000</td><td class="${td}">PFTL13011.0, p. 24</td><td class="${td}">TRANSFERS DONE</td><td class="${td}">A send/receive data transfer has finished</td><td class="${td}">None needed</td></tr>
              <tr><td class="${td}">ProForm Pro 2000, Power 995i</td><td class="${td}">PFTL13011.0, p. 26; PFTL99513.0, p. 29</td><td class="${td}">Displays stay lit when the key is removed</td><td class="${td}">Display demo mode, for store displays</td><td class="${td}">Hold Stop for a few seconds; if the displays stay lit, use the settings or information mode</td></tr>
              <tr><td class="${td}">ProForm Power 995i</td><td class="${td}">PFTL99513.0, p. 26</td><td class="${td}">IFIT_SETUP (network name)</td><td class="${td}">A network name you should not select during Wi-Fi setup</td><td class="${td}">Choose your own network instead</td></tr>
              <tr><td class="${td}">ProForm Power 995i</td><td class="${td}">PFTL99513.0, p. 26</td><td class="${td}">Flashing wireless symbol</td><td class="${td}">Not yet connected; it turns solid when connected, four arcs is full signal</td><td class="${td}">Finish the Wi-Fi setup steps</td></tr>
            </tbody>
          </table></div>
          <p>
            Two patterns stand out. First, every &ldquo;letter on the screen&rdquo; that ProForm explains is a setting
            you can change yourself, mostly from a hidden information or settings mode you reach by holding a button as
            you insert the key or by pressing a settings button. Second, demo mode turns up in almost every manual. It is
            the one message most likely to make a working ProForm look broken, because a console in demo mode lights up
            but does not behave normally.
          </p>`,
    },
    {
      id: 'manuals-read',
      heading: 'The 15 ProForm Manuals We Opened: None Has a Code List',
      html: `          <p>
            Owners of a branded treadmill reasonably expect the maker to publish its codes. NordicTrack, ProForm&rsquo;s
            sister brand at iFIT, did on a few older PowerTread models. So we checked ProForm manuals across the range,
            from Sears-era models with 831 numbers to the 2022 Trainer 8.7. The table shows what each manual&rsquo;s
            troubleshooting section is organised around.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Model</th>
                <th class="${th}">Model no. on the manual</th>
                <th class="${th}">Troubleshooting pages</th>
                <th class="${th}">Error codes?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Trainer 8.7</td><td class="${td}">PFTL67723.2</td><td class="${td}">30&ndash;31 (read in full)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">Pro 2000</td><td class="${td}">PFTL13011.0</td><td class="${td}">26&ndash;27 (read)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">Power 995i</td><td class="${td}">PFTL99513.0</td><td class="${td}">29&ndash;30 (read)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">Power 995</td><td class="${td}">PFTL99910.0</td><td class="${td}">25&ndash;27</td><td class="${td}">None seen; PROBLEM/SOLUTION by symptom</td></tr>
              <tr><td class="${td}">1500 (Pro Series)</td><td class="${td}">PFTL94105.1</td><td class="${td}">23 (read)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">2500</td><td class="${td}">PFTL49720</td><td class="${td}">24&ndash;25 (p. 24 read)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">1000 S</td><td class="${td}">PFTL93105.0</td><td class="${td}">22&ndash;23</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">785EX</td><td class="${td}">PFTL78580</td><td class="${td}">17&ndash;18</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">1200 Interactive Trainer</td><td class="${td}">DTL15141</td><td class="${td}">22</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">580x Interactive Trainer</td><td class="${td}">831.293063</td><td class="${td}">22 (read)</td><td class="${td}">None; symptoms only</td></tr>
              <tr><td class="${td}">XP 650 E</td><td class="${td}">831.29606.1</td><td class="${td}">22&ndash;23</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">ProForm (no name on cover)</td><td class="${td}">831.29675.0</td><td class="${td}">22</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">Crosswalk 400e</td><td class="${td}">831.29633.0</td><td class="${td}">17&ndash;18</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">735 CS</td><td class="${td}">831.299262</td><td class="${td}">20</td><td class="${td}">None seen</td></tr>
              <tr><td class="${td}">XP 615 Trainer</td><td class="${td}">831.24745.6</td><td class="${td}">19</td><td class="${td}">None seen</td></tr>
            </tbody>
          </table></div>
          <p>
            &ldquo;Read&rdquo; means we opened the troubleshooting pages themselves. &ldquo;None seen&rdquo; means we
            read the manual&rsquo;s contents and the parts of its troubleshooting section ManualsLib showed us, and no
            code appeared; we are careful not to claim more than that. The symptom headings repeat almost word for word
            across twenty years: &ldquo;The power does not turn on&rdquo;, &ldquo;The power turns off during use&rdquo;,
            &ldquo;The incline of the treadmill does not change correctly&rdquo;, &ldquo;The walking belt slows when
            walked on&rdquo;, and on newer models &ldquo;The console displays stay lit when the key is removed&rdquo;.
          </p>
          <p>
            Our sibling pages reached the same conclusion from other manuals. The guide to
            <a href="/proform-treadmill-wont-turn-on/" class="${a}">a ProForm treadmill that won&rsquo;t turn on</a>
            lists the manuals it used, including the Carbon TLX and Pro 2000, and none of them prints codes either. So
            if a website hands you a &ldquo;ProForm E3&rdquo; or &ldquo;ProForm E7&rdquo; meaning, ask which ProForm
            manual it came from. We could not find one.
          </p>`,
    },
    {
      id: 'letters-not-errors',
      heading: 'Letters That Look Like Error Codes but Are Not: E, M, d, CAL, DON',
      html: `          <p>
            <strong>Most &ldquo;error codes&rdquo; on a ProForm are a console showing you a setting.</strong> This
            happens because the settings live in a hidden mode that is easy to enter by accident: on older consoles you
            reach it by holding Stop while you insert the key, which is also what a lot of people do when they are
            frustrated and pressing everything at once.
          </p>
          <h3 class="${h3}">&ldquo;E&rdquo; on a ProForm is usually miles, not an error</h3>
          <p>
            In the ProForm 1500 manual (PFTL94105.1, p. 20), the information mode shows an &ldquo;E&rdquo; or an
            &ldquo;M&rdquo; in the right display. E means English units (miles) and M means metric (kilometres). On a
            console with a two-digit window, a lone E looks exactly like the start of an error code. If you see it right
            after holding Stop and inserting the key, you are in the information mode. Pressing Speed increase toggles
            between E and M. Removing the key leaves the mode.
          </p>
          <h3 class="${h3}">&ldquo;d&rdquo; means demo mode</h3>
          <p>
            The same manual says: &ldquo;If the letter &lsquo;d&rsquo; appears in the right display, the
            &lsquo;demo&rsquo; mode is selected.&rdquo; It adds that the mode &ldquo;is intended to be used only when a
            treadmill is displayed in a store.&rdquo; To turn it off, enter the information mode and, if the d appears,
            press the Speed decrease button. The 735 CS manual (831.299262) describes the same letter for the same
            mode. A ProForm in demo mode will look powered and alive but will not behave like a normal treadmill, which
            is why it gets reported as a fault.
          </p>
          <h3 class="${h3}">&ldquo;CAL&rdquo; is the incline calibration screen</h3>
          <p>
            On the Trainer 8.7 (PFTL67723.2, p. 26), &ldquo;The letters CAL will appear in the display&rdquo; when you
            reach Incline System Calibration in the settings mode. It is not a warning that calibration failed. Press
            the Incline increase or decrease button and the frame rises to its maximum level, lowers to the minimum and
            returns to its starting position. The manual says calibration is complete when the treadmill stops moving,
            asks you to keep pets, feet and other objects clear, and says you can remove the key to stop it in an
            emergency. It also warns the incline system may calibrate itself when the treadmill is turned on, so wait
            for the frame to stop before stepping on.
          </p>
          <h3 class="${h3}">&ldquo;DON&rdquo; and &ldquo;DOFF&rdquo;</h3>
          <p>
            Also on the Trainer 8.7, the demo option shows as DON (on) or DOFF (off). With demo on, the manual says, the
            console stays on and the display does not reset after you exercise. Choose DOFF with the Speed increase
            button and press the settings button to leave. Other words in that menu are plain information: STD or MET
            for units, TIME for total hours of use, MI or KM for total distance, and a contrast level number.
          </p>
          <h3 class="${h3}">Words on iFit-era matrix displays</h3>
          <p>
            The Pro 2000 (PFTL13011.0, p. 24) shows whole words in its information mode. &ldquo;NO IFIT
            MODULE&rdquo; is not a fault: it only means no iFit Live or USB module is connected. &ldquo;WIFI
            MODULE&rdquo; and &ldquo;USB/SD MODULE&rdquo; mean one is. &ldquo;TRANSFERS DONE&rdquo; appears when a
            data transfer has finished. On the <a href="/proform-power-995i-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Power 995i</a> (PFTL99513.0, p. 26), a network called IFIT_SETUP may show in
            the Wi-Fi list; the manual says not to select it, and a flashing wireless symbol means the console has not
            connected yet.
          </p>`,
    },
    {
      id: 'hello',
      heading: 'ProForm Shows HELLO on the Display but Will Not Start',
      html: `          <p>
            One of the searches that brings people here is a ProForm Carbon TL that &ldquo;just shows hello on the
            display but will not start&rdquo;, and another is a ProForm &ldquo;stuck on hello screen&rdquo;.
            <strong>No ProForm manual we read explains a HELLO message, and the Carbon TL&rsquo;s own manual was not
            among those we could open, so we cannot tell you what the console means by it.</strong> What we can say is
            what the display tells you: the console has power and has booted. That rules out a dead outlet, a tripped
            <a href="/how-to-turn-on-a-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>power switch</a> and a broken console power feed. What is left is the console refusing, or not being able, to
            start the belt.
          </p>
          <p>
            Here is the order we would check, each step taken from a ProForm manual:
          </p>
          <ol>
            <li><strong>The key.</strong> Every ProForm manual says to make sure the key is fully inserted after the
            power cord is plugged in. Pull it out, wait, and push it all the way back. The Pro 2000 and Power 995i
            manuals list &ldquo;remove the key from the console, then reinsert it&rdquo; for a treadmill that stops.</li>
            <li><strong>Activation.</strong> On newer ProForms the console may need activating before you can use it.
            The Trainer 8.7 manual (p. 18) says to plug in, turn on the console and go to iFIT.com/activate on a phone,
            tablet or computer, and its troubleshooting list (p. 30) points to that step for a console that does not
            power on properly. A new treadmill that greets you but will not run is worth checking for this first.</li>
            <li><strong>Demo mode.</strong> If the display lit as soon as you plugged in, before the key went in, the
            Trainer 8.7 manual (p. 21) says demo mode is on: hold Stop for a few seconds. A console in demo mode is
            designed to look busy without running a workout.</li>
            <li><strong>A full power cycle.</strong> The manuals&rsquo; step for a treadmill that will not run is to
            unplug the power cord, wait five minutes, and plug it back in, then reinsert the key.</li>
            <li><strong>Incline calibration.</strong> Some newer consoles calibrate the incline at power-up. Wait until
            the frame has stopped moving before pressing Start.</li>
            <li><strong>Then support.</strong> If HELLO persists after all of that, contact iFIT Member Care with the
            model number and the exact message. The 2022 Trainer 8.7 manual lists my.iFIT.com and
            1-833-680-IFIT (1-833-680-4348); check the number against the one printed in your own manual.</li>
          </ol>
          <p>
            Notice what is not on that list: buying a console or a motor controller. A screen that greets you means the
            console works well enough to talk to you. Rule out the free fixes first. Our guide to a
            <a href="/proform-treadmill-display-not-working/" class="${a}">ProForm treadmill display not working</a>
            covers the console side in more depth, including the upright wire and the touchscreen factory reset on the
            Pro 9000.
          </p>`,
    },
    {
      id: 'noise-no-start',
      heading: 'ProForm Only Makes Noise but Won&rsquo;t Start',
      html: `          <p>
            The second open search is a ProForm that &ldquo;only makes noise but won&rsquo;t start&rdquo;. This is not
            an error code at all, and no ProForm manual we read gives it one. It is a symptom, and the useful question is
            when the noise happens and where it comes from.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">When the noise happens</th>
                <th class="${th}">Likely source</th>
                <th class="${th}">What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">At switch-on, deck rising or falling</td><td class="${td}">Incline system calibrating</td><td class="${td}">Wait until the frame stops, as the Trainer 8.7 manual asks</td></tr>
              <tr><td class="${td}">At switch-on, console dark</td><td class="${td}">Base has power, console does not</td><td class="${td}">Key, power cycle, then the console checks in the display guide</td></tr>
              <tr><td class="${td}">After Start, belt does not move</td><td class="${td}">Belt stopped or drive not delivering power</td><td class="${td}">Remove the key, unplug, and follow the hum diagnosis</td></tr>
              <tr><td class="${td}">Grinding, buzzing, hot smell</td><td class="${td}">Mechanical or electrical fault</td><td class="${td}">Stop using it and contact support</td></tr>
            </tbody>
          </table></div>
          <p>
            Do not keep pressing Start on a treadmill that hums with the belt still. A motor that is powered but cannot
            turn heats up quickly. Our page on a
            <a href="/proform-treadmill-humming-but-wont-move/" class="${a}">ProForm treadmill humming but won&rsquo;t move</a>
            walks through the hand-turn test and the seven usual causes in order, and the display guide linked above
            covers the version of this problem where the console stays dark.
          </p>
          <p>
            The one manual entry that touches noise directly is incline calibration. On the Trainer 8.7 the manual warns
            that the incline system may calibrate automatically when the treadmill is turned on, which on a quiet room
            sounds like a motor running for no reason. If the deck visibly moves and then stops, that noise was normal.
          </p>`,
    },
    {
      id: 'unexplained',
      heading: 'Codes and Messages No ProForm Manual Explains',
      html: `          <p>
            Owners do report messages on ProForm consoles that look like real error codes. The trouble is that none of
            them appears in the manuals we read, so any meaning you find attached to them online is someone&rsquo;s
            guess. Here are the ones we came across while reading, and where.
          </p>
          <ul>
            <li><strong>&ldquo;Retry&rdquo;.</strong> An owner&rsquo;s question on ManualsLib&rsquo;s Pro 2000 manual
            page says &ldquo;when the screen comes up it says retry&rdquo;, and Bing shows people searching for a ProForm
            &ldquo;stuck on retry&rdquo;. The Pro 2000 manual itself has no such message, so treat it as unknown and give
            the exact wording, and when it appears, to Member Care.</li>
            <li><strong>&ldquo;131 E 53&rdquo;.</strong> A user comment dated August 2025 on ManualsLib&rsquo;s XP 650 E
            page asks what this code means. The XP 650 E manual (831.29606.1) does not list it.</li>
            <li><strong>HELLO.</strong> Covered above: no manual we read defines it.</li>
            <li><strong>A white or blank touchscreen.</strong> That is a symptom, not a code. The touchscreen factory
            reset steps for touchscreen models are in our reset and display guides.</li>
          </ul>
          <p>
            The right move with any unexplained message is the same: write down exactly what the display shows, letter
            for letter, and when it appears. At power-up, when you insert the key, when you press Start, or a few minutes
            into a workout. That timing tells a technician more than the code does. A message before the belt moves
            points at the console or its settings. One that appears after the belt is running points toward the speed
            sensor, the motor controller or the motor. Our guide on
            <a href="/how-to-reset-proform-treadmill/" class="${a}">how to reset a ProForm treadmill</a>
            has the reset steps that are safe to try before you call.
          </p>`,
    },
    {
      id: 'nordictrack',
      heading: 'Why NordicTrack Error Codes Do Not Carry Over to ProForm',
      html: `          <p>
            ProForm and NordicTrack are both iFIT brands, made by the same company and often sharing parts. It is
            tempting to assume they share codes too. The manuals do not support that.
          </p>
          <p>
            A handful of older NordicTrack PowerTread manuals print codes: E1, E6 and E20 to E24. But even within
            NordicTrack the meanings disagree. E1 is an incline error on the PowerTread 1750 and 2000 and a speed error
            on the PowerTread 1500. Our page on
            <a href="/nordictrack-treadmill-error-codes/" class="${a}">NordicTrack treadmill error codes</a>
            quotes those manuals word for word. If the same letter means two different faults on two NordicTrack
            consoles, there is no basis for reading it onto a ProForm, whose manuals we checked do not mention those
            codes at all.
          </p>
          <p>
            The same goes for the general code tables that circulate online. Codes such as E1, E2, E5 or E7 come from
            other makers&rsquo; consoles, where each maker sets its own meanings. Using one of them to diagnose a
            ProForm risks replacing a good part. The safe rule is simple: only use a code meaning that names your model
            number and the manual it came from.
          </p>
          <div class="not-prose overflow-x-auto my-8"><table class="min-w-[520px] w-full text-sm border-collapse">
            <thead>
              <tr>
                <th class="${th}">Question</th>
                <th class="${th}">NordicTrack (older PowerTread)</th>
                <th class="${th}">ProForm (15 manuals we read)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="${td}">Numbered codes in the manual?</td><td class="${td}">Yes: E1, E6, E20&ndash;E24</td><td class="${td}">No</td></tr>
              <tr><td class="${td}">Same code, same meaning across models?</td><td class="${td}">No: E1 is incline on one, speed on another</td><td class="${td}">Not applicable</td></tr>
              <tr><td class="${td}">Where the code or message shows</td><td class="${td}">SPEED or INCLINE/DISTANCE window</td><td class="${td}">Information or settings mode (d, E/M, CAL, DON/DOFF, DEMO ON)</td></tr>
              <tr><td class="${td}">First fix the manual gives</td><td class="${td}">Key out ten seconds, back in</td><td class="${td}">Key fully in; power switch reset after five minutes; unplug five minutes</td></tr>
            </tbody>
          </table></div>`,
    },
    {
      id: 'model-number',
      heading: 'Find Your Model Number Before You Look Anything Up',
      html: `          <p>
            Every row in the tables above is tied to a model number, because ProForm reuses names. There are at least
            ManualsLib lists separate manuals for a ProForm 1500 (PFTL94105.1) and a 1500 RT (PFTL15610.0), and the 735 CS
            appears under several 831 numbers (831.299260, 831.299261, 831.299262 and 831.299263). The name on the hood
            is not enough.
          </p>
          <ul>
            <li><strong>Where to look.</strong> The model number is printed on the front cover of the manual and on a
            decal on the frame. Newer ProForms use numbers that start with PFTL (for example PFTL67723.2 for the
            Trainer 8.7); Sears-era models use numbers starting 831.</li>
            <li><strong>Write down every digit.</strong> The 730 CS, for example, has manuals under 831.299271 and
            831.299272 on ManualsLib, so the last digits decide which manual is yours.</li>
            <li><strong>Note the serial number.</strong> Member Care will ask for it, and the older manuals ask you to
            write it inside the front cover.</li>
            <li><strong>Note the console type.</strong> A segment LCD with a two-digit window, a dot-matrix text line,
            and a touchscreen behave differently, and the messages above only apply to the console types listed.</li>
          </ul>
          <p>
            With the model number in hand, open your own manual and go to the troubleshooting pages near the back. If
            your console shows a message we have not listed, it is worth checking whether your model&rsquo;s manual
            explains it before you assume the worst.
          </p>`,
    },
    {
      id: 'safe-sequence',
      heading: 'The Manuals&rsquo; Own Fix Sequence, in Order',
      html: `          <p>
            Because ProForm troubleshoots by symptom, the practical &ldquo;error code fix&rdquo; is the same short
            sequence the manuals repeat for power and start-up problems. Taken together from the 1500, 2500, Pro 2000,
            Power 995i, 580x and Trainer 8.7 manuals:
          </p>
          <ol>
            <li><strong>Outlet and surge suppressor.</strong> The power cord should go into a surge suppressor that meets
            the manual&rsquo;s specification, plugged into a properly grounded outlet. Several manuals state the
            treadmill is not compatible with GFCI-equipped outlets, and the newer ones say it may not work with AFCI
            outlets; the Trainer 8.7 says to contact Member Care for an arc filter if an AFCI breaker trips repeatedly.</li>
            <li><strong>Key in after the cord.</strong> Insert the key after the power cord is plugged in.</li>
            <li><strong>Power switch.</strong> If the reset/off switch near the cord sticks out, it has tripped. Wait five
            minutes and press it back in.</li>
            <li><strong>Unplug for five minutes.</strong> If the power cuts out during use, unplug the cord, wait five
            minutes, plug it back in, and reinsert the key.</li>
            <li><strong>Demo mode.</strong> If the display stays lit with the key out, hold Stop for a few seconds, or
            turn demo off in the settings or information mode.</li>
            <li><strong>Calibrate the incline.</strong> If the incline does not change correctly, calibrate it. The
            method differs by console: CAL in the settings mode on the Trainer 8.7; hold Stop and Speed increase while
            inserting the key on the Pro 2000 and Power 995i; remove and reinsert the key while the incline is moving on
            the 580x.</li>
            <li><strong>Speed sensor gap.</strong> If the speed reading is wrong, the Pro 2000 and Power 995i manuals
            describe checking the gap between the <a href="/treadmill-speed-sensor/" class="text-[#0F62FE] font-medium" data-autolink>reed switch</a> and magnet, about 1/8 in. (3 mm), with the cord unplugged
            and the motor hood off.</li>
            <li><strong>Support.</strong> If the treadmill still will not run, every manual ends the same way: contact
            customer service.</li>
          </ol>
          <p>
            Steps 1 to 6 need no tools. Step 7 means removing the motor hood; if your treadmill is under warranty, ask
            Member Care before opening it.
          </p>`,
    },
    {
      id: 'sources',
      heading: 'Sources: The ProForm Manuals We Read',
      html: `          <p>
            All manuals were opened on ManualsLib on 29 December 2026. Page numbers are ManualsLib&rsquo;s.
          </p>
          <ul>
            <li><strong>ProForm Trainer 8.7 user&rsquo;s manual</strong>, Model No. PFTL67723.2: activation p. 18,
            power-on and demo p. 21, settings pp. 25&ndash;26, troubleshooting pp. 30&ndash;31.</li>
            <li><strong>ProForm Pro 2000 user&rsquo;s manual</strong>, PFTL13011.0: information mode p. 24,
            troubleshooting pp. 26&ndash;27.</li>
            <li><strong>ProForm Power 995i user&rsquo;s manual</strong>, PFTL99513.0: Wi-Fi settings p. 26,
            troubleshooting pp. 29&ndash;30.</li>
            <li><strong>ProForm 1500 (Pro Series) user&rsquo;s manual</strong>, PFTL94105.1: information and demo mode
            p. 20, troubleshooting p. 23.</li>
            <li><strong>ProForm 2500 user&rsquo;s manual</strong>, PFTL49720: troubleshooting p. 24.</li>
            <li><strong>ProForm 580x user&rsquo;s manual</strong>, 831.293063: troubleshooting p. 22.</li>
            <li><strong>Contents and partial troubleshooting only:</strong> Power 995 (PFTL99910.0), 1000 S
            (PFTL93105.0), 785EX (PFTL78580), 1200 Interactive Trainer (DTL15141), XP 650 E (831.29606.1), 831.29675.0,
            Crosswalk 400e (831.29633.0), 735 CS (831.299262) and XP 615 Trainer (831.24745.6).</li>
          </ul>
          <p>
            We could not open the Carbon TL, <a href="/proform-carbon-tls-treadmill/" class="text-[#0F62FE] font-medium" data-autolink>Carbon TLS</a> or Carbon TLX manuals for this page, so the HELLO section does
            not quote them. Older manuals print customer service numbers that may no longer be current; we have only
            repeated the iFIT number from the 2022 Trainer 8.7 manual, and you should confirm it against your own manual.
          </p>`,
    },
  ],
  faqs: [
    {
      q: 'Does ProForm have error codes?',
      a: `Not in any of the fifteen ProForm owner's manuals we read. They troubleshoot by symptom, such as the power not turning on or the incline not changing correctly. The letters ProForm consoles do show, such as d, E, M, CAL and DON, are settings like demo mode, units and incline calibration.`,
    },
    {
      q: 'What does E mean on a ProForm treadmill display?',
      a: `On the ProForm 1500 (PFTL94105.1), an E in the right display while you are in the information mode means English units, miles. M means metric. You enter that mode by holding Stop while inserting the key, so an E that appears right after doing that is a setting, not an error.`,
    },
    {
      q: 'What does d mean on my ProForm treadmill?',
      a: `A d in the display means demo mode is selected, according to the ProForm 1500 and 735 CS manuals. Demo mode is meant for treadmills on a shop floor. Enter the information mode by holding Stop while inserting the key, and press Speed decrease to turn it off.`,
    },
    {
      q: 'Why does my ProForm just say HELLO and not start?',
      a: `No ProForm manual we read explains a HELLO message. It shows the console has power and has booted, so check that the key is fully in, whether a newer console needs activating at iFIT.com/activate, and whether demo mode is on. Then unplug for five minutes, and contact iFIT Member Care with the exact wording if it persists.`,
    },
    {
      q: 'Why does my ProForm treadmill only make noise but won\'t start?',
      a: `If the deck moves at switch-on, the noise is likely incline calibration, which newer manuals say can happen automatically; wait for it to stop. If the belt stays still after you press Start, remove the key and unplug the treadmill so the motor does not overheat, then work through the hum diagnosis or contact support.`,
    },
    {
      q: 'Can I use NordicTrack error codes on a ProForm?',
      a: `No. Only some older NordicTrack PowerTread manuals print codes, and even they disagree: E1 is incline on one model and speed on another. The ProForm manuals we read print none, so a NordicTrack meaning tells you nothing reliable about a ProForm console.`,
    },
  ],
  mistakesHeading: 'Common Mistakes With ProForm Error Codes',
  mistakesIntro: 'ProForm consoles show few real faults. These four mistakes turn a setting into a repair bill.',
  mistakes: [
    {
      title: 'Reading a unit or demo letter as a fault',
      body: 'An E or M after holding Stop is the unit setting, and a d is demo mode. Check whether you are in the information or settings mode before treating any letter as an error.',
    },
    {
      title: 'Borrowing codes from NordicTrack or generic lists',
      body: 'ProForm manuals print no numbered codes, and NordicTrack codes change meaning between models. Only trust a meaning that names your model number and manual.',
    },
    {
      title: 'Skipping activation and demo mode on a new treadmill',
      body: 'A newer ProForm may need activating at iFIT.com/activate, and one that lights up before the key is in is in demo mode. Both make a working console look stuck.',
    },
    {
      title: 'Not writing down when the message appears',
      body: 'Support can do more with "shows Retry at power-up" than with "it has an error". Note the exact wording and whether it appears before or after the belt moves.',
    },
  ],
  relatedHeading: 'Related Fault Diagnosis Guides',
  related: [
    {
      kicker: 'Parent guide',
      title: 'ProForm Treadmill Troubleshooting',
      blurb: 'Reading a ProForm problem by when it appears, and the fixes for each symptom.',
      url: '/proform-treadmill-troubleshooting/',
    },
    {
      kicker: 'Display',
      title: 'ProForm Treadmill Display Not Working',
      blurb: 'Dark, frozen or stuck-lit consoles, demo mode and the upright wire.',
      url: '/proform-treadmill-display-not-working/',
    },
    {
      kicker: 'Noise',
      title: 'ProForm Treadmill Humming but Won&rsquo;t Move',
      blurb: 'The hand-turn test and seven causes of a hum with the belt still.',
      url: '/proform-treadmill-humming-but-wont-move/',
    },
    {
      kicker: 'Power',
      title: 'ProForm Treadmill Won&rsquo;t Turn On',
      blurb: 'Outlets, surge suppressors, the key and the reset switch, from the manuals.',
      url: '/proform-treadmill-wont-turn-on/',
    },
    {
      kicker: 'Sister brand',
      title: 'NordicTrack Treadmill Error Codes',
      blurb: 'E1, E6 and E20 to E24 on older PowerTread models, quoted from the manuals.',
      url: '/nordictrack-treadmill-error-codes/',
    },
    {
      kicker: 'Older models',
      title: 'Old ProForm Treadmill Problems',
      blurb: 'Button consoles, reed switches and parts for older ProForms.',
      url: '/old-proform-treadmill-problems/',
    },
  ],
  bottomLine: [
    `<strong class="text-white">ProForm does not publish error codes in the owner&rsquo;s manuals we could open:
            fifteen of them, across twenty years of consoles, troubleshoot by symptom instead.</strong> The letters and
            words a ProForm does show are settings. A d or DON is demo mode, an E or M is miles or kilometres, CAL is the
            incline calibration screen, and NO IFIT MODULE simply means no module is fitted. Turn demo mode off and most
            &ldquo;error codes&rdquo; disappear.`,
    `For HELLO, Retry or any number-and-letter code, no ProForm manual we read gives a meaning, so do not buy parts
            on a guess. Check the key, activation on newer consoles, demo mode and a five-minute unplug, let the incline
            finish calibrating, and then give iFIT Member Care your model number, serial number and the exact message,
            with when it appears.`,
  ],
};
