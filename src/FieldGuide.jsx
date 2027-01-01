const stages = [
  {
    title: '1. Set your work floor',
    items: ['Write down your monthly budget ceiling, including lodging, workspace, transport, and a fallback.', 'List the calls, apps, equipment, and connection quality your work really needs.', 'Check employer/client rules and the time-zone overlap before choosing a place.']
  },
  {
    title: '2. Pick a stay style',
    items: ['Compare a hostel or guesthouse plus coworking day pass, a co-living room with a desk, and a private room near a shared workspace.', 'Ask for the total price for your dates, what is included, quiet-call options, and cancellation terms.', 'Confirm the property can host your passport and handle required guest registration.']
  },
  {
    title: '3. Vet the community lead',
    items: ['Ask who the place is for, whether international visitors are welcome, and which language events use.', 'Confirm current operation, minimum stay, work areas, Wi-Fi, backup power, and access hours directly with the host.', 'Check the route to groceries, transit, healthcare, and a second work spot.']
  },
  {
    title: '4. Make arrival boring',
    items: ['Verify entry rules for your passport, dates, and plans with current official sources.', 'Set up primary and backup payment and connectivity options before relying on them.', 'Save your address, arrival instructions, and emergency contacts for offline access.']
  },
  {
    title: '5. Protect the first week',
    items: ['Keep the first few days light: test calls, internet, payments, and the commute before adding outings.', 'Keep a backup room or workspace option in mind in case the first setup does not fit.', 'After a week, review what is working and what you want China Ready to research next.']
  }
];

export default function FieldGuide({ onJoin }) {
  return (
    <section className="field-guide page-section" id="field-guide" aria-labelledby="field-guide-title">
      <div className="field-guide-header">
        <div>
          <p className="eyebrow">Free China First-Month Field Kit</p>
          <h2 id="field-guide-title">A practical work-and-stay plan, before you book</h2>
          <p>Made for travelers who want to keep working while trying a less familiar China destination. Use it to compare a hostel-plus-coworking setup with a community stay, spot deal-breakers, and arrive with a backup.</p>
        </div>
        <button className="hero-cta guide-print" type="button" onClick={() => window.print()}>Print or save the Field Kit as PDF ↓</button>
      </div>
      <div className="field-guide-grid">
        {stages.map((stage) => (
          <article className="field-guide-stage" key={stage.title}>
            <h3>{stage.title}</h3>
            <ul>{stage.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="field-guide-offer">
        <p className="eyebrow">Founding beta offer · free pilot</p>
        <h3>Bring us one real China trip question. Get a founder-reviewed first-month route review.</h3>
        <p>For the first 10 beta volunteers actively considering a 2–6 week China stay in the next 12 months, Michael will review one destination or community lead and share a short, source-linked plan: what to ask, what to verify for work, and which fallback to keep. No booking service; current access and eligibility still need direct confirmation.</p>
        <button className="hero-cta" type="button" onClick={onJoin}>Request a place in the free pilot →</button>
        <span className="field-guide-offer-note">We’ll use the optional signup answer to understand your biggest question. Pilot places are reviewed manually.</span>
      </div>
      <p className="field-guide-note">Planning aid only. Entry, work authorization, services, prices, and community availability depend on your situation and can change. Confirm current details with official sources and the relevant operator.</p>
    </section>
  );
}