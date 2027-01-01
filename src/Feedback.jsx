import JoinBeta from './JoinBeta';

export default function Feedback(){return <>
  <JoinBeta/>
  <section className="feedback">
    <p className="eyebrow">Version 0 · built in public</p>
    <h2>Help us discover what’s next</h2>
    <p>This early build is trying to make China’s locally rooted remote-work communities easier to discover and a first month easier to plan. Tell us what still feels too uncertain, what the guide missed, or which place we should investigate next.</p>
    <div className="contributor-invite"><strong>Been there or know the local scene?</strong><span>If you’ve worked from a China community, host one, or can point us to a useful Chinese-language source, send a correction or nomination. We’ll credit contributors when they want credit.</span></div>
    <a className="hero-cta" href="https://apps.ebmapps.cc/feedback/?product=china-ready" target="_blank" rel="noopener noreferrer">Share a place or correction →</a>
    <a className="social-link" href="https://x.com/chinaready_cc" target="_blank" rel="noopener noreferrer" aria-label="China Ready on X">Follow China Ready on X ↗</a>
    <p className="feedback-privacy">Email is optional. Feedback opens the EBM Apps external feedback form. Assessment answers are not automatically transmitted, and China Ready does not claim to store feedback submissions in this app.</p>
    <div className="feedback-grid"><span>Complete: evidence-backed preparation modules and assessment</span><span>Testing: source-linked community discovery and first-month planning</span><span>Not built: payments, accounts, member area, booking, and community</span><span>Influence: nominate a place, add a local source, or share a first-month concern</span></div>
  </section>
</>}
