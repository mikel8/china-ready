const leads = [
  {
    place: 'Dali · Yunnan',
    title: 'Several local communities, different ways in',
    summary: 'A September 2026 report from Yunnan describes Dali’s NCC community as a village-based co-living and work space with a shared office and reading room. A separate Dali community publishes its events in Chinese. The opportunity is not one “nomad neighborhood”; it is a set of people and spaces worth understanding.',
    source: 'Yunnan local report · Sep 7, 2026',
    url: 'https://culture.yunnan.cn/system/2026/09/07/034145535.shtml',
    secondSource: 'CYC events · Chinese',
    secondUrl: 'https://cyc.center/events',
    openQuestion: 'Confirm current guest eligibility, minimum stay, workspace conditions, and the language of events directly with each community.'
  },
  {
    place: 'Anji · Zhejiang',
    title: 'A rural work-and-stay experiment',
    summary: 'A Chinese-language community profile describes DNA Anji as a former bamboo-processing site adapted for shared work and lodging. It offers a different setting from the usual city-centered nomad circuit, but a foreign visitor should verify current availability and access before planning around it.',
    source: 'NextStop community profile · Chinese',
    url: 'https://nextstop.im/community-dna.html',
    secondSource: 'China Academy of Art case note',
    secondUrl: 'https://betterchina.caa.edu.cn/case/c111.html',
    openQuestion: 'Confirm current operating status, passport acceptance, booking process, minimum stay, and work setup.'
  },
  {
    place: 'Renli · Sichuan',
    title: 'An older signal that deserves a fresh check',
    summary: 'Sichuan reporting describes an international digital-nomad community in Renli village, with shared accommodation, work areas, and community facilities. The reporting is from 2024, so this is a lead to re-check—not a current recommendation.',
    source: 'Sichuan Online · 2024',
    url: 'https://sichuan.scol.com.cn/amsc/202412/82872884.html',
    secondSource: 'China Culture · community reporting',
    secondUrl: 'https://en.chinaculture.org/a/202406/01/WS665a8b5da31082fc043ca5d9.html',
    openQuestion: 'Reconfirm whether the community is operating, whether international visitors can stay, and what is currently available.'
  }
];

export default function Discovery({ onJoin }) {
  return (
    <section className="discovery page-section" id="discover" aria-labelledby="discovery-title">
      <div className="section-head">
        <div><p className="eyebrow">China Ready field notes</p><h2 id="discovery-title">The next nomad map is being built locally.</h2></div>
        <span className="count">Chinese sources · English context · open questions</span>
      </div>
      <p className="section-intro">We look beyond the familiar hubs to find where remote-work communities are forming inside China. Each note links to its source, names the source language and date when known, and says what still needs checking.</p>
      <div className="discovery-grid">
        {leads.map((lead, index) => (
          <article className="discovery-card" key={lead.place}>
            <div className="discovery-card-top"><span className="city-index">FIELD NOTE 0{index + 1}</span><span className="discovery-place">{lead.place}</span></div>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <div className="discovery-sources">
              <a href={lead.url} target="_blank" rel="noopener noreferrer">Original source: {lead.source} ↗</a>
              <a href={lead.secondUrl} target="_blank" rel="noopener noreferrer">{lead.secondSource} ↗</a>
            </div>
            <div className="discovery-check"><strong>Before planning</strong><span>{lead.openQuestion}</span></div>
          </article>
        ))}
      </div>
      <div className="discovery-method">
        <div><p className="eyebrow">How this differs</p><h3>Useful reference points, a different job.</h3></div>
        <p>Nomad directories such as Nomad List can be useful for comparing established destinations. China Ready follows China-specific community announcements and local reporting, then explains what a first-timer needs to verify to make a month workable. We summarize in English and link back to the original; a field note is not a booking guarantee.</p>
        <button className="text-button" type="button" onClick={onJoin}>Help us find the next place →</button>
      </div>
    </section>
  );
}
