import JoinBeta from './JoinBeta';

export default function Feedback(){return <>
  <JoinBeta/>
  <section className="feedback">
    <p className="eyebrow">Version 0 · built in public</p>
    <h2>Help shape China Ready</h2>
    <p>This early public build is learning what prevents Western remote workers from spending one month in China. Tell us what still feels too difficult, what the assessment missed, and what you would need before booking.</p>
    <a className="hero-cta" href="https://apps.ebmapps.cc/feedback/?product=china-ready" target="_blank" rel="noopener noreferrer">Share feedback →</a>
    <a className="social-link" href="https://x.com/chinaready_cc" target="_blank" rel="noopener noreferrer" aria-label="China Ready on X">Follow China Ready on X ↗</a>
    <p className="feedback-privacy">Email is optional. Feedback opens the EBM Apps external feedback form. Assessment answers are not automatically transmitted, and China Ready does not claim to store submissions in this app.</p>
    <div className="feedback-grid"><span>Complete: evidence-backed preparation modules and assessment</span><span>Testing: first-month journey, friction priorities, and readiness language</span><span>Not built: payments, accounts, member area, booking, and community</span><span>Influence: tell us your first city, missing question, and what you would pay for</span></div>
  </section>
</>}
