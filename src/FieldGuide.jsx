const questions = [
  ['Stay', 'Can this property host my passport, handle required guest registration, and cover my dates?'],
  ['Work', 'Can I do my actual work here: calls, reliable internet, power, desk, and quiet?'],
  ['Total cost', 'What will the whole stay cost after workspace, transport, meals, deposits, and backup?'],
  ['People', 'Can I meet people here, and can I participate with the language I have?'],
  ['Fallback', 'If the bed or work setup fails, what is my second option?']
];

const options = [
  {
    title: 'Hostel or guesthouse + coworking day pass',
    goodFor: 'A short first test; flexible and easy to change.',
    ask: 'Is the room quiet enough to sleep? What does a day pass cost? Can I take calls there? How far apart are they?',
    cost: 'Bed + day passes + transit + meals'
  },
  {
    title: 'Co-living or community stay',
    goodFor: 'Meeting people and keeping lodging/work in one place.',
    ask: 'Is it operating now? Are short stays accepted? Is workspace included? What language do activities use?',
    cost: 'Room + included/excluded services + deposit'
  },
  {
    title: 'Private room near a shared workspace',
    goodFor: 'More privacy while keeping a work community nearby.',
    ask: 'Will the host register a foreign guest? Is there a real desk? What are workspace hours and call rules?',
    cost: 'Room + workspace membership + commute'
  }
];

export default function FieldGuide({ onJoin }) {
  return (
    <section className="field-guide page-section" id="field-guide" aria-labelledby="field-guide-title">
      <div className="field-guide-header">
        <div>
          <p className="eyebrow">Free China First-Month Field Kit · printable worksheet</p>
          <h2 id="field-guide-title">Test the work base before you commit to the month</h2>
          <p>This is a decision worksheet, not a directory or travel brochure. Compare realistic stay setups, check the details that can break a work week, and make a small first-week test plan.</p>
        </div>
        <div className="guide-actions"><button className="hero-cta guide-print" type="button" onClick={() => window.print()}>Print or save the Field Kit as PDF ↓</button><button className="hero-cta hero-cta-secondary" type="button" onClick={onJoin}>Email me the Field Kit →</button></div>
      </div>

      <div className="field-guide-print-content">
        <article className="guide-page guide-page-cover">
          <p className="eyebrow">01 · Define your work floor</p>
          <h3>What does “this place works for me” mean?</h3>
          <p>Write down your non-negotiables before comparing a destination. A beautiful place is not a work base if the calls, sleep, cost, or guest arrangements do not fit.</p>
          <div className="guide-fill-grid">
            <label>Destination or community to check<span></span></label>
            <label>Possible dates and length of stay<span></span></label>
            <label>Maximum all-in budget for the stay<span></span></label>
            <label>Work hours and time-zone overlap<span></span></label>
          </div>
          <div className="guide-checklist">
            <h4>My work has to support</h4>
            <div className="guide-check-row"><span>□</span> Video calls: how many per day, and how private/quiet?</div>
            <div className="guide-check-row"><span>□</span> Uploads, VPN or company tools, and any device requirements</div>
            <div className="guide-check-row"><span>□</span> Desk, chair, power, lighting, and a backup work location</div>
            <div className="guide-check-row"><span>□</span> A sleep schedule that leaves me rested for work</div>
          </div>
          <div className="guide-callout"><strong>Keep the first test small.</strong> If the place is unfamiliar, consider confirming a first night or short initial stay while you verify the longer plan. Do not treat a community post or old price as a current booking offer.</div>
        </article>

        <article className="guide-page">
          <p className="eyebrow">02 · Compare the work-and-stay setup</p>
          <h3>Compare the whole arrangement, not just the nightly rate.</h3>
          <p>Use these as hypotheses to check with actual hosts and workspace operators. None is automatically the cheapest or most reliable.</p>
          <div className="guide-option-list">
            {options.map((option) => <section className="guide-option" key={option.title}>
              <h4>{option.title}</h4>
              <p><strong>May fit:</strong> {option.goodFor}</p>
              <p><strong>Ask:</strong> {option.ask}</p>
              <p><strong>Count:</strong> {option.cost}</p>
            </section>)}
          </div>
          <div className="guide-fill-grid">
            <label>Best candidate for my dates<span></span></label>
            <label>Second choice / backup<span></span></label>
          </div>
          <div className="guide-callout"><strong>Before paying:</strong> ask for the total price for your exact dates, what is included, cancellation/deposit terms, and whether the operator can host an international visitor and complete required guest registration.</div>
        </article>

        <article className="guide-page">
          <p className="eyebrow">03 · Ask the operator directly</p>
          <h3>Copy, translate, and send a practical first message.</h3>
          <p>Replace the bracketed dates and details. This asks for information; it is not confirmation of eligibility or a reservation.</p>
          <div className="guide-message">
            <strong>中文</strong>
            <p>你好，我想咨询【日期】到【日期】的住宿。我们持外国护照，请问可以接待并办理住宿登记吗？这段时间的总费用是多少，包含哪些服务？有安静、稳定的网络和可以视频会议的地方吗？如果住宿和工作环境合适，可以先住几晚再决定是否续住吗？谢谢。</p>
          </div>
          <div className="guide-message guide-message-english">
            <strong>English meaning</strong>
            <p>Hello, I’m asking about a stay from [dates] to [dates]. We have foreign passports. Can you host us and complete the required guest registration? What is the total cost for those dates, and what is included? Is there quiet, reliable internet and a place for video calls? If the accommodation and work setup are a fit, could we stay a few nights first and then decide whether to extend? Thank you.</p>
          </div>
          <div className="guide-checklist">
            <h4>Ask for specifics, not “good Wi-Fi”</h4>
            <div className="guide-check-row"><span>□</span> Request a current room/workspace photo and exact included services.</div>
            <div className="guide-check-row"><span>□</span> Ask what happens if internet or power is unavailable.</div>
            <div className="guide-check-row"><span>□</span> Confirm check-in, transport, groceries, and the nearest backup workspace.</div>
            <div className="guide-check-row"><span>□</span> Save the operator’s written reply and the date you received it.</div>
          </div>
        </article>

        <article className="guide-page">
          <p className="eyebrow">04 · Run a first-week test</p>
          <h3>Decide after you test the parts your work depends on.</h3>
          <div className="guide-day-list">
            <div><strong>Arrival day</strong><span>Check in, locate food and transit, and save the address and host contact offline.</span></div>
            <div><strong>First work block</strong><span>Test your real meeting setup, work tools, calls, upload/download needs, power, and noise.</span></div>
            <div><strong>Second work location</strong><span>Visit the backup desk or workspace. Check opening hours, cost, and call privacy.</span></div>
            <div><strong>Community check</strong><span>Ask how visitors join activities, what language is used, and whether anything is happening during your dates.</span></div>
            <div><strong>End of week</strong><span>Compare actual cost and work reliability with your requirements. Extend only if the essentials hold.</span></div>
          </div>
          <div className="guide-score">
            <h4>My decision</h4>
            <div className="guide-score-row"><span>□ Work setup works for my real schedule</span><span>□ Total cost fits</span></div>
            <div className="guide-score-row"><span>□ Stay and guest registration are confirmed</span><span>□ Backup is usable</span></div>
            <div className="guide-score-row"><span>□ I know how to meet people / get help</span><span>□ I want to extend</span></div>
            <label>What is still unresolved?<span></span></label>
            <label>My next action and who will confirm it<span></span></label>
          </div>
          <div className="guide-callout"><strong>Do not infer permission to work from a travel listing.</strong> Check current official entry and activity rules for your passport and plans. China Ready’s research is a planning aid and does not make legal or immigration determinations.</div>
        </article>
      </div>

      <div className="field-guide-offer">
        <p className="eyebrow">Free founding beta · first 10 route reviews</p>
        <h3>Bring one real trip question. Get a founder-reviewed work-base brief.</h3>
        <p>For the first 10 volunteers actively considering a 2–6 week China stay in the next 12 months, Michael will review one destination or community lead and share a short source-linked brief: what is known, what to ask, what to verify for work, and which fallback to keep. No booking service; current access and eligibility still need direct confirmation.</p>
        <button className="hero-cta" type="button" onClick={onJoin}>Request a place in the free pilot →</button>
        <span className="field-guide-offer-note">Pilot places are reviewed manually. No signup is needed to use or print this Field Kit.</span>
      </div>
      <p className="field-guide-note">Use current official sources and confirm details with the relevant property or community operator before making travel or work decisions.</p>
    </section>
  );
}
