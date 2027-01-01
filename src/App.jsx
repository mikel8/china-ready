import { useState } from 'react';
import ReadinessAssessment from './ReadinessAssessment';
import Feedback from './Feedback';
import Discovery from './Discovery';
import FieldGuide from './FieldGuide';
import { frictions } from './data/frictions';
import { sources } from './data/sources';
import { passportOptions, intentOptions, getEntryResult, freshnessForFacts } from './data/entryVisa';
import ResearchReport from './ResearchReport';
import Payments from './Payments';
import Connectivity from './Connectivity';
import Transport from './Transport';
import Housing from './Housing';

const Badge = ({ verified = false }) => (
  <span className={`badge ${verified ? 'verified' : ''}`}>
    {verified ? 'Verified' : 'Research placeholder'}
  </span>
);

function SiteHeader({ onNavigate, onAssessment }) {
  return (
    <header className="site-header">
      <a className="logo" href="#home" onClick={(event) => { event.preventDefault(); onNavigate('home'); }}>
        China <i>Ready</i>
      </a>
      <span className="nav-note">China Ready turns local evidence into a first-stay decision brief</span>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home" onClick={(event) => { event.preventDefault(); onNavigate('home'); }}>Home</a>
        <a href="#discover" onClick={(event) => { event.preventDefault(); onNavigate('discover'); }}>Discover</a>
        <button type="button" onClick={onAssessment}>Readiness</button>
        <a href="#prepare" onClick={(event) => { event.preventDefault(); onNavigate('prepare'); }}>Prepare</a>
        <a href="#feedback" onClick={(event) => { event.preventDefault(); onNavigate('feedback'); }}>Join beta</a>
        <a href="/blog/">Blog</a>
      </nav>
    </header>
  );
}

export default function App() {
  const [passport, setPassport] = useState('us');
  const [intent, setIntent] = useState('remote-work');
  const [view, setView] = useState('home');
  const results = getEntryResult(passport, intent);
  const freshness = freshnessForFacts(results);

  const navigateTo = (id) => {
    setView('home');
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  const header = <SiteHeader onNavigate={navigateTo} onAssessment={() => setView('assessment')} />;
  const joinBeta = () => navigateTo('feedback');

  if (view === 'assessment') {
    return <main>{header}<ReadinessAssessment onClose={() => setView('home')} /><Feedback/><SiteFooter onNavigate={navigateTo} /></main>;
  }

  if (view === 'report') {
    return <main>{header}<ResearchReport onClose={() => setView('home')} /><SiteFooter onNavigate={navigateTo} /></main>;
  }

  return (
    <main>
      {header}
      <section className="hero" id="home">
        <p className="eyebrow">Find out whether a China work-stay could work for you</p>
        <h1>Work from somewhere<br/><em>you haven’t discovered yet.</em></h1>
        <p className="lede">Before you book, China Ready helps you check the parts that make or break a work-stay: a place to sleep, a call-ready workspace, realistic total cost, people to meet, and a fallback. We turn scattered local evidence into an English-first brief with clear dates, sources, and unanswered questions.</p>
        <div className="hero-actions">
          <a className="hero-cta" href="#discover" onClick={(event) => { event.preventDefault(); navigateTo('discover'); }}>See how we evaluate a work base →</a>
          <a className="hero-cta hero-cta-secondary" href="#field-guide" onClick={(event) => { event.preventDefault(); navigateTo('field-guide'); }}>Get the free field guide</a>
          <button className="hero-cta hero-cta-secondary" onClick={() => setView('assessment')}>Check your first-month readiness</button>
        </div>
        <p className="hero-note">A practical research and planning service. We do not book rooms or promise that a lead is currently available.</p>
      </section>

      <section className="purpose" id="mission">
        <p className="eyebrow">The gap we’re here to close</p>
        <h2>Not another city list. A decision brief for your first work-stay.</h2>
        <div className="purpose-copy">
          <p>Most travel pages tell you where to go. China Ready asks whether the place can support your actual work and stay: can you sleep, take calls, afford the full setup, join a community, and recover when the first plan fails? We synthesize local evidence into that answer instead of sending you away to assemble it yourself.</p>
          <p>We are starting with Chinese-language communities and local reporting that are hard to use from abroad. Each brief separates supported facts from open questions and gives you a concrete verification plan. The goal is to help a curious traveler try a less familiar place without pretending the unknowns are solved.</p>
        </div>
      </section>

      <Discovery onJoin={joinBeta} />
      <FieldGuide onJoin={joinBeta} />
      <div id="feedback" className="page-anchor"><Feedback/></div>

      <section id="prepare" className="page-section prep-section">
        <div className="section-head"><h2>Make the first month workable</h2><span className="count">Practical basics and visible friction</span></div>
        <section className="friction-section first-month-frictions">
          <div className="section-head"><h2>What can make the first month hard?</h2><span className="count">The friction to plan around</span></div>
          <div className="friction-grid">{frictions.map((friction) => (
            <div className="friction" key={friction.id}><h3>{friction.label}</h3><p>{friction.description}</p></div>
          ))}</div>
        </section>
        <section className="visa-module">
          <div className="freshness">Research freshness · checked {freshness.lastChecked}</div>
          <h2>Can I go?</h2>
          <div className="selectors">
            <label>Passport
              <select value={passport} onChange={(event) => setPassport(event.target.value)}>
                {passportOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
              </select>
            </label>
            <label>What are you planning?
              <select value={intent} onChange={(event) => setIntent(event.target.value)}>
                {intentOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
              </select>
            </label>
          </div>
          <div className="visa-results">{results.map((result) => (
            <article className={`visa-result ${result.status}`} key={result.id}>
              <h3>{result.title}</h3><p>{result.detail}</p>
            </article>
          ))}</div>
        </section>
        <Connectivity/><Transport/><Housing/><Payments/>
        <section className="sources"><p className="eyebrow">How we handle claims</p><h2>Evidence standard</h2><p>Practical guidance should show what is verified, what varies, and what still needs research.</p><div className="source-row"><strong>{sources.length}</strong><span>source records currently supporting the preparation modules</span></div></section>
      </section>
      <SiteFooter onNavigate={navigateTo} onReport={() => setView('report')} />
    </main>
  );
}

function SiteFooter({ onNavigate, onReport }) {
  return (
    <footer className="site-footer">
      <div className="footer-brand"><span className="logo">China <i>Ready</i></span><p>Discover China. Decide whether the work-stay fits.</p></div>
      <div className="footer-links">
        <a href="/blog/">Blog</a>
        <a href="#discover" onClick={(event) => { event.preventDefault(); onNavigate('discover'); }}>Discover</a>
        <a href="#field-guide" onClick={(event) => { event.preventDefault(); onNavigate('field-guide'); }}>Free field guide</a>
        <a href="#feedback" onClick={(event) => { event.preventDefault(); onNavigate('feedback'); }}>Join the beta</a>
        <a href="https://x.com/chinaready_cc" target="_blank" rel="noopener noreferrer">X · @chinaready_cc ↗</a>
        <a href="https://apps.ebmapps.cc/feedback/?product=china-ready" target="_blank" rel="noopener noreferrer">Feedback</a>
      </div>
      <div className="footer-placeholders"><span>About · coming soon</span><span>Privacy · coming soon</span><span>Membership · coming later</span></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} China Ready</span>{import.meta.env.DEV && onReport && <button onClick={onReport}>Open internal research report</button>}</div>
    </footer>
  );
}
