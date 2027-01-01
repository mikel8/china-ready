const previewQuestions = [
  'Can I do my actual work here: calls, internet, power, desk, and quiet?',
  'What is the real total cost after lodging, workspace, transport, and meals?',
  'Can this host accommodate my dates and complete required guest registration?',
  'How will I meet people and take part with the language I have?',
  'What is my backup if the room or work setup falls through?'
];

export default function FieldGuide({ onJoin }) {
  return (
    <section className="field-guide page-section" id="field-guide" aria-labelledby="field-guide-title">
      <div className="field-guide-header">
        <div>
          <p className="eyebrow">Free China First-Month Field Kit · preview</p>
          <h2 id="field-guide-title">Test the work base before you commit to the month</h2>
          <p>A practical decision worksheet for people considering a first work-stay in China. It helps you evaluate a real place as a place to sleep, work, meet people, and fall back on if plans change.</p>
        </div>
      </div>

      <div className="field-guide-preview">
        <div className="guide-checklist">
          <h3>Questions the complete kit helps you answer</h3>
          {previewQuestions.map((question) => (
            <div className="guide-check-row" key={question}><span aria-hidden="true">□</span>{question}</div>
          ))}
        </div>
        <div className="field-guide-preview-grid">
          <article>
            <h3>Compare three ways to start</h3>
            <p>Hostel or guesthouse plus coworking, a community stay, or a private room near a shared workspace.</p>
          </article>
          <article>
            <h3>Make a small first-week test</h3>
            <p>Check your real meeting setup, actual costs, backup workspace, and whether the community fits your dates.</p>
          </article>
          <article>
            <h3>Ask before you pay</h3>
            <p>The full kit includes a ready-to-adapt Chinese message for asking an operator about dates, registration, price, internet, and a short trial stay.</p>
          </article>
        </div>
        <div className="guide-callout"><strong>Included in the full Field Kit:</strong> a work-needs worksheet, stay-setup comparison, operator questions, a first-week test plan, and a decision checklist. The complete kit is sent by email; the preview here is not the full download.</div>
        <button className="hero-cta" type="button" onClick={onJoin}>Email me the complete Field Kit →</button>
      </div>
      <p className="field-guide-note">The Field Kit is a planning aid. Confirm current stay, entry, and work details with the relevant official source or operator before making plans.</p>
    </section>
  );
}
