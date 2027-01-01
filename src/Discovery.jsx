import { useMemo, useState } from 'react';
import { workStays } from './data/workStays';

const checks = [
  ['Sleep', 'Can I stay there for my dates, and will the property handle required guest registration?'],
  ['Work', 'Can I take calls, get dependable internet and power, and reach a backup workspace?'],
  ['Budget', 'What is the total for the room, desk, transport, food, and fallback—not just the headline price?'],
  ['People', 'Is there a community I can join, and what language do people use?'],
  ['First week', 'What can I test on arrival, and what is my fallback if the setup fails?']
];

export default function Discovery({ onJoin }) {
  const [destination, setDestination] = useState('all');
  const [budget, setBudget] = useState('all');
  const [query, setQuery] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [compareNotice, setCompareNotice] = useState('');

  const visibleStays = useMemo(() => workStays.filter((stay) => {
    const matchesDestination = destination === 'all' || stay.destinationKey === destination;
    const matchesBudget = budget === 'all' || stay.priceFromCnyMonthly <= Number(budget);
    const term = query.trim().toLowerCase();
    const matchesQuery = !term || [stay.name, stay.localName, stay.destination, stay.summary].some((value) => value.toLowerCase().includes(term));
    return matchesDestination && matchesBudget && matchesQuery;
  }), [destination, budget, query]);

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
        <div><p className="eyebrow">China Ready work-stay database · source-linked</p><h2 id="discovery-title">Find a place where your work can happen.</h2></div>
        <span className="count">{workStays.length} sourced place records · early snapshot</span>
      </div>
      <p className="section-intro">Compare real work-and-stay communities in Dali and Huangshan/Yixian. We translate and organize public information around the first-month decision: room options, listed prices, workspace, and the questions still worth confirming before you book.</p>
      <div className="discovery-proof"><strong>Read the evidence carefully</strong><p>These are public-source records, not live inventory or operator-confirmed offers. Prices and facilities can change. We show the source and date reviewed, and leave internet quality, call privacy, international guest acceptance, and other unconfirmed details visible.</p></div>

      <div className="workstay-controls" aria-label="Filter work-stay listings">
        <label>Destination
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            <option value="all">All starting areas</option>
            <option value="dali">Dali · Yunnan</option>
            <option value="huangshan">Huangshan / Yixian · Anhui</option>
          </select>
        </label>
        <label>Listed monthly price
          <select value={budget} onChange={(event) => setBudget(event.target.value)}>
            <option value="all">Any listed starting price</option>
            <option value="1000">Up to ¥1,000</option>
            <option value="1500">Up to ¥1,500</option>
            <option value="2000">Up to ¥2,000</option>
            <option value="3000">Up to ¥3,000</option>
          </select>
        </label>
        <label className="workstay-search">Search places
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or destination" />
        </label>
      </div>

      <p className="workstay-results" aria-live="polite">Showing {visibleStays.length} of {workStays.length} places. Prices are listed monthly CNY figures; room and bed basis varies.</p>
      {visibleStays.length ? <div className="workstay-grid">
        {visibleStays.map((stay) => (
          <article className="workstay-card" key={stay.id}>
            <div className="workstay-card-head">
              <div><span className="city-index">{stay.destination}</span><h3>{stay.name}</h3><p className="workstay-local-name">{stay.localName}</p></div>
              <label className="compare-check"><input type="checkbox" checked={compareIds.includes(stay.id)} onChange={() => toggleCompare(stay.id)} /> Compare</label>
            </div>
            <p className="workstay-summary">{stay.summary}</p>
            <div className="workstay-price"><span>Listed from</span><strong>¥{stay.priceFromCnyMonthly.toLocaleString()} <small>/ month</small></strong><p>{stay.priceBasis}</p></div>
            <dl className="workstay-facts">
              <div><dt>Minimum stay</dt><dd>{stay.minimumStay}</dd></div>
              <div><dt>Workspace</dt><dd>{stay.workspace}</dd></div>
              <div><dt>Internet & calls</dt><dd>{stay.connectivity}</dd></div>
              <div><dt>International guests</dt><dd>{stay.guestEligibility}</dd></div>
            </dl>
            <div className="workstay-unknowns"><strong>Confirm before booking</strong><p>{stay.openQuestions}</p></div>
            <details className="workstay-prices">
              <summary>See listed room and bed prices</summary>
              <ul>{stay.prices.map((price) => <li key={price.label}><span>{price.label}</span><strong>{price.monthlyCny ? `¥${price.monthlyCny.toLocaleString()}/month` : price.note}</strong></li>)}</ul>
            </details>
            <div className="workstay-source">
              <a href={stay.sourceUrl} target="_blank" rel="noopener noreferrer">Open original listing ↗</a>
              {stay.secondarySourceUrl && <a href={stay.secondarySourceUrl} target="_blank" rel="noopener noreferrer">{stay.secondarySourceLabel} ↗</a>}
              <span>Source reviewed Jan 1, 2027 · public listing, not operator confirmed</span>
            </div>
          </article>
        ))}
      </div> : <div className="workstay-empty"><h3>No places match those filters yet.</h3><p>Try a wider price range or clear the search.</p><button type="button" onClick={() => { setDestination('all'); setBudget('all'); setQuery(''); }}>Clear filters</button></div>}

      {compareNotice && <p className="workstay-notice" role="status">{compareNotice}</p>}
      {selectedStays.length > 0 && <section className="workstay-compare" aria-label="Selected place comparison">
        <div className="workstay-compare-head"><div><p className="eyebrow">Side-by-side</p><h3>Compare selected places</h3></div><button type="button" onClick={() => setCompareIds([])}>Clear</button></div>
        <div className="workstay-compare-scroll"><table><thead><tr><th scope="col">Check</th>{selectedStays.map((stay) => <th scope="col" key={stay.id}>{stay.name}<span>{stay.destination}</span></th>)}</tr></thead><tbody>
          <tr><th scope="row">Listed starting price</th>{selectedStays.map((stay) => <td key={stay.id}>¥{stay.priceFromCnyMonthly.toLocaleString()}/month<span>{stay.priceBasis}</span></td>)}</tr>
          <tr><th scope="row">Minimum stay</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.minimumStay}</td>)}</tr>
          <tr><th scope="row">Workspace</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.workspace}</td>)}</tr>
          <tr><th scope="row">Internet / calls</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.connectivity}</td>)}</tr>
          <tr><th scope="row">Guest eligibility</th>{selectedStays.map((stay) => <td key={stay.id}>{stay.guestEligibility}</td>)}</tr>
        </tbody></table></div>
      </section>}

      <div className="fit-checks" aria-label="China Ready work-base checks">
        {checks.map(([title, detail], index) => <article className="fit-check" key={title}><span className="city-index">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></article>)}
      </div>
      <div className="discovery-method">
        <div><p className="eyebrow">Help make the database useful</p><h3>Which missing fact would change your decision?</h3></div>
        <p>We’re starting with public evidence and careful translation, then checking the most important gaps directly. Tell us which destination you’re considering or what you’d need to know before trying a first work-stay.</p>
        <button className="text-button" type="button" onClick={onJoin}>Join the beta and tell us →</button>
      </div>
    </section>
  );
}
