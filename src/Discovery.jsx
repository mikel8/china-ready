const leads = [
  {
    place: 'Dali · Yunnan',
    tag: 'Community signal · strongest current lead',
    title: 'A real community signal. A visitor-ready plan still needs proof.',
    summary: 'A Yunnan government report from September 2026 describes Dali’s NCC community as a village-based work-and-stay setting with a shared office, public reading room, peer support, community events, and links to local projects. That is stronger evidence of a working community than a scenic-city listing.',
    source: 'Yunnan government report · Sep 7, 2026 · Chinese',
    url: 'https://yndx.gov.cn/html/260907/21736.html',
    secondSource: 'Dali community listing · Chinese',
    secondUrl: 'https://youmin.co/communities/ncc-dali',
    openQuestion: 'Not confirmed yet: current room cost and dates, whether short-stay international guests are accepted, quiet video-call setup, and what workspace access is included.'
  },
  {
    place: 'Wuyishan · Fujian',
    tag: 'Low-cost lead · dated report',
    title: 'Shared facilities may make a small-town trial possible.',
    summary: 'Local reporting describes a Wufu community with dorms, shared work areas, kitchens, and activities. A January 2026 article reported low-cost stays. The report is a lead, not a current quote or proof that the offer is still operating.',
    source: 'Great Wuyi local report · Jan 14, 2026 · Chinese',
    url: 'https://www.greatwuyi.com/info/content/202601/14/c1571766.html',
    secondSource: 'Community listing · Chinese',
    secondUrl: 'https://youmin.co/communities/dn-wuyishan',
    openQuestion: 'Confirm today’s total price, minimum stay, foreign-guest registration, internet and call privacy, transport, groceries, and current operation.'
  },
  {
    place: 'Anji · Zhejiang',
    tag: 'Rural work-and-stay experiment · access unknown',
    title: 'A different pace, with basic visitor questions unanswered.',
    summary: 'Chinese-language community and institutional profiles describe DNA Anji as a rural shared-work and stay experiment. The material points to an interesting model, but does not establish current operation or whether an international visitor can book a short stay.',
    source: 'NextStop community profile · Chinese',
    url: 'https://nextstop.im/community-dna.html',
    secondSource: 'China Academy of Art case note · Chinese',
    secondUrl: 'https://betterchina.caa.edu.cn/case/c111.html',
    openQuestion: 'Verify current operation, visitor eligibility, booking steps, language support, work setup, internet, and length of stay.'
  },
  {
    place: 'Huangshan · Anhui',
    tag: 'Early signal · not a work-base recommendation',
    title: 'Look beyond the attraction; first locate a usable work setup.',
    summary: 'Recent Chinese-language research describes “new hometown” initiatives and an NCC community exploring AI-enabled solo work and local collaboration. This is a signal to investigate, not evidence of a visitor-ready desk, room, or community package.',
    source: 'People’s Forum research · Jul 20, 2026 · Chinese',
    url: 'https://paper.people.com.cn/rmlt/pc/content/202607/20/content_30178497.html',
    secondSource: 'Community directory · Chinese',
    secondUrl: 'https://youmin.co/',
    openQuestion: 'Identify the exact operator and location, then establish visitor access, accommodation, workspace, language, transport, and realistic total cost.'
  }
];

const checks = [
  ['Sleep', 'Can I stay there for my dates, and will the property handle the required guest registration?'],
  ['Work', 'Can I take calls, get dependable internet and power, and reach a backup workspace?'],
  ['Budget', 'What is the real total for bed, desk, transport, food, and fallback—not a headline price?'],
  ['People', 'Is there a community I can actually join, and what language do people use?'],
  ['First week', 'What can I test on arrival, and what is my fallback if the setup fails?']
];

export default function Discovery({ onJoin }) {
  return (
    <section className="discovery page-section" id="discover" aria-labelledby="discovery-title">
      <div className="section-head">
        <div><p className="eyebrow">China Ready work-base briefs · source-linked · updated Jan 2027</p><h2 id="discovery-title">A place is only useful if your work can happen there.</h2></div>
        <span className="count">Signals, fit questions, and open unknowns</span>
      </div>
      <p className="section-intro">China Ready is not another list of places to click through. We take local reports, community pages, and operator information and turn them into a decision brief for a first work-stay: what the evidence supports, what your work setup needs, what remains unanswered, and what to verify before you spend money.</p>
      <div className="fit-checks" aria-label="China Ready work-base checks">
        {checks.map(([title, detail], index) => (
          <article className="fit-check" key={title}><span className="city-index">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></article>
        ))}
      </div>
      <div className="discovery-proof"><strong>How this differs from a destination directory</strong><p>A directory helps you find a listing. China Ready is meant to help you decide whether a specific place could work for <em>your</em> first few weeks: we connect the stay, workspace, community, arrival friction, and fallback; date the evidence; and make missing answers visible. We do not claim a lead is bookable until it is confirmed.</p></div>
      <div className="discovery-grid">
        {leads.map((lead, index) => (
          <article className="discovery-card" key={lead.place}>
            <div className="discovery-card-top"><span className="city-index">FIELD SIGNAL 0{index + 1}</span><span className="discovery-place">{lead.place}</span></div>
            <p className="discovery-tag">{lead.tag}</p>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <div className="discovery-check"><strong>What a traveler still needs answered</strong><span>{lead.openQuestion}</span></div>
            <details className="discovery-sources">
              <summary>Evidence trail · open original sources</summary>
              <a href={lead.url} target="_blank" rel="noopener noreferrer">{lead.source} ↗</a>
              <a href={lead.secondUrl} target="_blank" rel="noopener noreferrer">{lead.secondSource} ↗</a>
            </details>
          </article>
        ))}
      </div>
      <div className="discovery-method">
        <div><p className="eyebrow">The product we’re building</p><h3>Local discovery, turned into a first-month decision.</h3></div>
        <p>We read Chinese-language sources so a visitor does not have to start from zero. The value is our English synthesis and the next questions: total cost, stay eligibility, call-ready work space, local support, and a fallback. Nominate a place or tell us which unknown would keep you from trying it.</p>
        <button className="text-button" type="button" onClick={onJoin}>Help verify a work base →</button>
      </div>
    </section>
  );
}
