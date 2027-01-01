const stages = [
  {
    title: '1. Protect the work month',
    items: ['Confirm your employer or client permits the arrangement.', 'List the apps, meetings, devices, and backup connection your work depends on.', 'Check time-zone overlap and agree on a realistic work schedule.']
  },
  {
    title: '2. Choose a place with evidence',
    items: ['Start with a source-linked community lead, not a city score alone.', 'Ask the operator about foreign guests, length of stay, workspace, Wi-Fi, and current availability.', 'Keep a second location or accommodation option in reserve.']
  },
  {
    title: '3. Close the arrival gaps',
    items: ['Check entry requirements for your passport, dates, and plans through current official sources.', 'Plan your first payment, connectivity, airport transfer, and offline access to essential details.', 'Confirm housing can host you and explain any registration requirements.']
  },
  {
    title: '4. Leave room to adapt',
    items: ['Use the first days to test your work setup and daily routines.', 'Keep exploration gradual until meetings, payments, and transport feel manageable.', 'Reassess after a week: what is working, what needs a fallback, and what do you want to learn next?']
  }
];

export default function FieldGuide({ onJoin }) {
  return (
    <section className="field-guide page-section" id="field-guide" aria-labelledby="field-guide-title">
      <div className="field-guide-header">
        <div>
          <p className="eyebrow">Free printable planner</p>
          <h2 id="field-guide-title">Your first-month China field guide</h2>
          <p>Use this short checklist to decide whether a month could fit your work, what to verify before booking, and how to make the first week easier.</p>
        </div>
        <button className="hero-cta guide-print" type="button" onClick={() => window.print()}>Print or save as PDF ↓</button>
      </div>
      <div className="field-guide-grid">
        {stages.map((stage) => (
          <article className="field-guide-stage" key={stage.title}>
            <h3>{stage.title}</h3>
            <ul>{stage.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className="field-guide-note">This is a planning aid, not legal, immigration, employment, medical, or financial advice. Rules, services, and community availability can change; verify details for your own situation.</p>
      <div className="field-guide-cta">
        <p>We’re building the next city and community notes in public. Tell us which place you want us to investigate.</p>
        <button className="text-button" type="button" onClick={onJoin}>Join the beta and help map what’s next →</button>
      </div>
    </section>
  );
}
