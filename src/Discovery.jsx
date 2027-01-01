import { useMemo, useState } from 'react';
import { workStays } from './data/workStays';

const firstWeekChecks = [
  ['Work', 'Ask where calls happen, whether a desk is included, and what the backup workspace is.'],
  ['Connection', 'Ask for a recent speed test from the room and work area. Test your own phone at the exact site if possible.'],
  ['Access', 'Check employer policy and lawful access options for every account and tool your job depends on. Do not assume a provider or service will work.'],
  ['Language', 'Save the address in Chinese, prepare an offline translation backup, and write key questions before arrival.'],
  ['People', 'Ask how many remote workers are there now and what language people use day to day. Decide whether you want more or less social contact.']
];

export default function Discovery({ onJoin }) {
  const [destination, setDestination] = useState('all');
  const [workArea, setWorkArea] = useState('all');
  const [query, setQuery] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [compareNotice, setCompareNotice] = useState('');

  const visibleStays = useMemo(() => workStays.filter((stay) => {
    const matchesDestination = destination === 'all' || stay.destinationKey === destination;
    const matchesWorkArea = workArea === 'all' || (workArea === 'network' && /gigabit|broadband/i.test(stay.connectivityEvidence));
    const term = query.trim().toLowerCase();
    const matchesQuery = !term || [stay.name, stay.localName, stay.destination, stay.workEvidence, stay.peerEvidence].some((value) => value.toLowerCase().includes(term));
    return matchesDestination && matchesWorkArea && matchesQuery;
  }), [destination, workArea, query]);

  const selectedStays = workStays.filter((stay) => compareIds.includes(stay.id));
  const toggleCompare = (id) => {
    setCompareNotice('');
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) {
        setCompareNotice('Compare up to three places at a time.');
        return current;
      }
      return [...current, id];
    });
  };

  return (
    <section className="discovery page-section" id="discover" aria-labelledby="discovery-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">China Ready work-base finder · source-linked</p>
          <h2 id="discovery-title">Can you do a real workday here?</h2>
        </div>
        <span className="count">{workStays.length} place records · early research</span>
      </div>
      <p className="section-intro">Start with the things a remote job depends on: a usable place to work, a connection you can trust, a way to get around language friction, and a social environment that suits you. Stay prices are supporting context—not proof that a place is work-ready.</p>

      <div className="discovery-proof">
        <strong>Evidence before confidence</strong>
        <p>“Mentioned in a listing” is not the same as tested. We label public claims, leave missing facts visible, and link to the source. None of these records are live availability checks or operator-confirmed work guarantees.</p>
      </div>

      <div className="workstay-controls" aria-label="Filter remote-work base records">
        <label>Area
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            <option value="all">Dali and Huangshan/Yixian</option>
            <option value="dali">Dali · Yunnan</option>
            <option value="huangshan">Huangshan / Yixian · Anhui</option>
          </select>
        </label>
        <label>Evidence filter
          <select value={workArea} onChange={(event) => setWorkArea(event.target.value)}>
            <option value="all">All records</option>
            <option value="network">An internet claim is mentioned (not independently tested)</option>
          </select>
        </label>
        <label className="workstay-search">Search work or place
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Calls, community, name…" />
        </label>
      </div>

      <p className="workstay-results" aria-live="polite">Showing {visibleStays.length} of {workStays.length}. Most records still need direct checks for Wi-Fi, call privacy, English support, and current peer mix.</p>
      {visibleStays.length ? <div className="workstay-grid">
        {visibleStays.map((stay) => (
          <article className="workstay-card workstay-work-card" key={stay.id}>
            <div className="workstay-card-head">
              <div><span className="city-index">{stay.destination}</span><h3>{stay.name}</h3><p className="workstay-local-name">{stay.localName}</p></div>
              <label className="compare-check"><input type="checkbox" checked={compareIds.includes(stay.id)} onChange={() => toggleCompare(stay.id)} /> Compare</label>
            </div>
            <p className="workstay-summary">{stay.summary}</p>

            <div className="workbase-signals">
              <div><span>Workspace</span><p>{stay.workEvidence}</p></div>
              <div><span>Wi-Fi & calls</span><p>{stay.connectivityEvidence}</p></div>
              <div><span>Other remote workers</span><p>{stay.peerEvidence}</p></div>
              <div><span>Language support</span><p>{stay.languageEvidence}</p></div>
            </div>
            <div className="workstay-unknowns"><strong>Fallback to plan</strong><p>{stay.fallbackPlan}</p></div>

            <details className="workstay-prices workstay-stay-details">
              <summary>Stay details and listed prices</summary>
              <p className="workstay-detail-line"><strong>Minimum stay:</strong> {stay.minimumStay}</p>
              <div className="workstay-price"><span>Listed accommodation starting point</span><strong>¥{stay.priceFromCnyMonthly.toLocaleString()} <small>/ month</small></strong><p>{stay.priceBasis}</p></div>
              <ul>{stay.prices.map((price) => <li key={price.label}><span>{price.label}</span><strong>{price.monthlyCny ? `¥${price.monthlyCny.toLocaleString()}/month` : price.note}</strong></li>)}</ul>
            </details>
            <div className="workstay-source">
              <a href={stay.sourceUrl} target="_blank" rel="noopener noreferrer">Open original listing ↗</a>
              {stay.secondarySourceUrl && <a href={stay.secondarySourceUrl} target="_blank" rel="noopener noreferrer">{stay.secondarySourceLabel} ↗</a>}
              <span>{stay.freshnessNote} Public listing, not operator-confirmed.</span>
            </div>
          </article>
        ))}
      </div> : <div className="workstay-empty"><h3>No records match those filters.</h3><p>Try another area or clear the search.</p><button type="button" onClick={() => { setDestination('all'); setWorkArea('all'); setQuery(''); }}>Clear filters</button></div>}

      {compareNotice && <p className="workstay-notice" role="status">{compareNotice}</p>}
      {selectedStays.length > 0 && <section className="workstay-compare" aria-label="Selected remote-work base comparison">
        <div className="workstay-compare-head"><div><p className="eyebrow">Side-by-side</p><h3>Compare work conditions</h3></div><button type="button" onClick={() => setCompareIds([])}>Clear</button></div>
        <div className="workstay-compare-scroll"><table><thead><tr><th scope="col">Work question</th>{selectedStays.map((stay) => <th scope="col" key={stay.id}>{stay.name}<span>{stay.destination}</span></th>)}</tr></thead><tbody>
          <tr><th scope="row">Workspace evidence</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.workEvidence}</td>)}</tr>
          <tr><th scope="row">Wi-Fi / calls</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.connectivityEvidence}</td>)}</tr>
          <tr><th scope="row">Peer scene</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.peerEvidence}</td>)}</tr>
          <tr><th scope="row">Mobile / language</th>{selectedStays.map((stay) => <td key={stay.id}>Venue-specific information not reported; see planning notes below.</td>)}</tr>
          <tr><th scope="row">Listed stay price</th>{selectedStays.map((stay) => <td key={stay.id}>¥{stay.priceFromCnyMonthly.toLocaleString()}/month<span>{stay.priceBasis}</span></td>)}</tr>
        </tbody></table></div>
      </section>}

      <section className="workday-planning" aria-labelledby="workday-planning-title">
        <div className="workday-planning-head"><p className="eyebrow">First-week work plan</p><h3 id="workday-planning-title">Check the setup before you depend on it.</h3><p>Turn each unknown into a question you can ask a host or test on arrival. Keep a fallback for the work that cannot drop.</p></div>
        <div className="workday-check-grid">
          {firstWeekChecks.map(([title, detail], index) => <article key={title}><span className="city-index">0{index + 1}</span><h4>{title}</h4><p>{detail}</p></article>)}
        </div>
        <div className="workday-mobile">
          <div><p className="eyebrow">Getting connected</p><h4>Plan a local-SIM backup</h4><p>China’s official guide says foreign visitors can apply for a local SIM at telecom operator service offices with a passport. Confirm which local branch handles foreign applicants, current plans, and whether your phone is compatible before you go.</p><a href="https://english.www.gov.cn/2025special/bizexpatsinchina2025" target="_blank" rel="noopener noreferrer">Official Guide to Working and Living in China ↗</a></div>
          <div><p className="eyebrow">Translation & access</p><h4>Prepare more than one route</h4><p>Save your lodging and workspace addresses in Chinese, prepare key questions in writing, and keep an offline translation option. For work accounts, check your employer’s rules and current lawful access options; China Ready does not guarantee a VPN, app, or website will work.</p></div>
          <div><p className="eyebrow">Your social setting</p><h4>Choose your preferred level of familiarity</h4><p>More international peers can make a first stay feel easier; fewer can mean deeper local immersion. Current listings rarely report nationality or language mix, so ask hosts about current occupancy and the language people use day to day.</p></div>
        </div>
      </section>

      <div className="discovery-method">
        <div><p className="eyebrow">Help improve the evidence</p><h3>What would you need to know before working from China?</h3></div>
        <p>We’re building this from public sources and direct checks. Tell us which work requirement matters most—calls, reliable connectivity, language support, community, or a quiet setting.</p>
        <button className="text-button" type="button" onClick={onJoin}>Join the beta and tell us →</button>
      </div>
    </section>
  );
}
