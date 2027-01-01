const leads = [
  {
    place: 'Dali · Yunnan',
    tag: 'Community ecosystem · strong lead',
    title: 'Shared work, local life, and more than one community',
    summary: 'A Yunnan government report from September 2026 describes Dali’s NCC community as a village-based work-and-stay community with a shared office and public reading room. It also describes peer support, community events, and links to local projects. This is a useful signal of a lived-in community, not just a scenic destination.',
    source: 'Yunnan government report · Sep 7, 2026 · Chinese',
    url: 'https://yndx.gov.cn/html/260907/21736.html',
    secondSource: 'Dali community and listings overview · Chinese',
    secondUrl: 'https://youmin.co/communities/ncc-dali',
    openQuestion: 'Ask about current bed/room options, guest eligibility, workspace access, internet, quiet calls, length of stay, and whether the community is comfortable for a first-time international guest.'
  },
  {
    place: 'Wuyishan · Fujian',
    tag: 'Budget community · verify current offer',
    title: 'A small-town work base with shared facilities',
    summary: 'Local reporting says a digital-nomad community in Wufu opened in December 2025 with dorms, shared work areas, kitchens, and community activities. A January 2026 report described low-cost stays. Treat the price and opening details as a dated lead; confirm current rates and availability with the operator.',
    source: 'Great Wuyi local report · Jan 14, 2026 · Chinese',
    url: 'https://www.greatwuyi.com/info/content/202601/14/c1571766.html',
    secondSource: 'DN Wuyishan listing · Chinese aggregator',
    secondUrl: 'https://youmin.co/communities/dn-wuyishan',
    openQuestion: 'Check today’s rates, whether short stays are possible, foreign-guest registration, distance to transport and groceries, internet quality, and whether the quieter rural setting fits your work week.'
  },
  {
    place: 'Anji · Zhejiang',
    tag: 'Rural work-and-stay experiment',
    title: 'A different rhythm from the usual city circuit',
    summary: 'Chinese-language community and institutional profiles describe DNA Anji as a rural shared-work and stay experiment. The lead is promising for people who want community and lower-key surroundings, but the public material does not settle current operation or international access.',
    source: 'NextStop community profile · Chinese',
    url: 'https://nextstop.im/community-dna.html',
    secondSource: 'China Academy of Art case note · Chinese',
    secondUrl: 'https://betterchina.caa.edu.cn/case/c111.html',
    openQuestion: 'Confirm current operation, passport acceptance, language support, booking steps, work setup, connectivity, and length-of-stay options.'
  },
  {
    place: 'Huangshan · Anhui',
    tag: 'Local network · early research',
    title: 'Look for the community behind the tourist landmark',
    summary: 'Recent Chinese-language research describes Huangshan’s “new hometown” initiatives and an NCC community experimenting with AI-enabled solo work and local collaboration. That suggests a lead to investigate beyond the mountain itinerary; it is not evidence of a visitor-ready coworking or lodging package.',
    source: 'People’s Forum research · Jul 20, 2026 · Chinese',
    url: 'https://paper.people.com.cn/rmlt/pc/content/202607/20/content_30178497.html',
    secondSource: 'Nomad community listing · Chinese aggregator',
    secondUrl: 'https://youmin.co/',
    openQuestion: 'Identify the exact operator and current location, then verify visitor access, workspace, accommodation, language, transport, and realistic total cost.'
  }
];

const resources = [
  {
    name: '游牧岛 · Umudao',
    kind: 'Remote work + community discovery',
    summary: 'A Chinese-language platform that connects remote jobs and freelance projects with community stays, events, and people. Useful for finding leads and local vocabulary; use the operator’s own channel to confirm each listing.',
    url: 'https://umudao.com/'
  },
  {
    name: 'RW 实验室 · RW Labs',
    kind: 'Digital nomad and creator network',
    summary: 'A community for nomads, remote workers, freelancers, independent creators, and one-person companies. Its site describes meetups, project collaboration, and builder events—helpful for finding people and activities, even when it is not a lodging directory.',
    url: 'https://www.rwlabs.cn/'
  },
  {
    name: '游民CO · Youmin.co',
    kind: 'Community and stay listings',
    summary: 'A Chinese-language directory of co-living communities, room types, and facilities. Treat prices and operational details as leads to verify with the actual host before planning.',
    url: 'https://youmin.co/'
  },
  {
    name: 'SOLO 独立开发者社区',
    kind: 'Indie makers and product feedback',
    summary: 'A Chinese-language independent-maker community centered on showing products, getting feedback, and finding peers. It can help identify builder gatherings and local networks; it is not itself a travel or accommodation service.',
    url: 'https://solo.xin/'
  }
];

export default function Discovery({ onJoin }) {
  return (
    <section className="discovery page-section" id="discover" aria-labelledby="discovery-title">
      <div className="section-head">
        <div><p className="eyebrow">China Ready field notes · updated Jan 2027</p><h2 id="discovery-title">Find the work base behind the destination.</h2></div>
        <span className="count">Chinese sources · English context · honest unknowns</span>
      </div>
      <p className="section-intro">For remote workers and independent builders who want to travel on a real-world budget without giving up a reliable place to sleep, work, and meet people. We look for communities and practical work setups—not just tourist highlights—and translate the useful context into English.</p>
      <div className="discovery-grid">
        {leads.map((lead, index) => (
          <article className="discovery-card" key={lead.place}>
            <div className="discovery-card-top"><span className="city-index">LEAD 0{index + 1}</span><span className="discovery-place">{lead.place}</span></div>
            <p className="discovery-tag">{lead.tag}</p>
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
      <div className="resource-desk">
        <div className="section-head"><div><p className="eyebrow">Chinese-language discovery desk</p><h2>Where we look for the next lead</h2></div><span className="count">Open the source · check it with the operator</span></div>
        <div className="resource-grid">{resources.map((resource) => (
          <article className="resource-card" key={resource.name}>
            <p className="eyebrow">{resource.kind}</p>
            <h3>{resource.name}</h3>
            <p>{resource.summary}</p>
            <a href={resource.url} target="_blank" rel="noopener noreferrer">Visit original site ↗</a>
          </article>
        ))}</div>
      </div>
      <div className="discovery-method">
        <div><p className="eyebrow">How this differs</p><h3>Useful reference points, a different job.</h3></div>
        <p>Global nomad directories can help compare established destinations. China Ready follows Chinese-language community pages, local reporting, and builder networks to spot newer opportunities, then shows what a first-time visitor must confirm. We paraphrase and translate short context, link to the original, and label old or incomplete details. We don’t copy full articles or promise that a lead is bookable.</p>
        <button className="text-button" type="button" onClick={onJoin}>Nominate a place or community →</button>
      </div>
    </section>
  );
}