import { useState } from 'react';
import ReadinessAssessment from './ReadinessAssessment';
import Feedback from './Feedback';
import { cities } from './data/cities';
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
      <span className="nav-note">Your first month in China, made understandable</span>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home" onClick={(event) => { event.preventDefault(); onNavigate('home'); }}>Home</a>
        <button type="button" onClick={onAssessment}>Readiness</button>
        <a href="#prepare" onClick={(event) => { event.preventDefault(); onNavigate('prepare'); }}>Prepare</a>
        <a href="#cities" onClick={(event) => { event.preventDefault(); onNavigate('cities'); }}>Cities</a>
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
        <p className="eyebrow">A guided first-month experience</p>
        <h1>Take your first month<br/><em>in China with a clear plan.</em></h1>
        <p className="lede">China Ready helps curious Western remote workers make the leap into a genuinely new experience — with a reliable starting point and enough practical knowledge to adapt confidently.</p>
        <button className="hero-cta" onClick={() => setView('assessment')}>Take the First Month Assessment →</button>
        <div className="legend"><Badge verified/><span>Evidence-backed</span><Badge/><span>Research still needed</span></div>
      </section>

      <div id="feedback" className="page-anchor"><Feedback/></div>

      <section className="purpose" id="mission">
        <p className="eyebrow">Founding membership · coming later</p>
        <h2>A guided first month, not a content library.</h2>
        <p>Future founding members will get a maintained preparation experience. Payments and protected member access are not connected yet.</p>
      </section>

      <section id="cities" className="page-section">
        <div className="section-head"><h2>Six cities, one honest baseline</h2><span className="count">Explore the starting points</span></div>
        <div className="city-grid">{cities.map((city, index) => (
          <article className="city-card" key={city.id}>
            <span className="city-index">0{index + 1}</span><h3>{city.name}</h3><p>{city.summary}</p>
          </article>
        ))}</div>
        <section className="friction-section">
          <div className="section-head"><h2>What makes a stay feel hard?</h2><span className="count">The practical friction</span></div>
          <div className="friction-grid">{frictions.map((friction) => (
            <div className="friction" key={friction.id}><h3>{friction.label}</h3><p>{friction.description}</p></div>
          ))}</div>
        </section>
      </section>

      <section id="prepare" className="page-section prep-section">
        <div className="section-head"><h2>Prepare to make the leap</h2><span className="count">Practical, evidence-backed basics</span></div>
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
      <div className="footer-brand"><span className="logo">China <i>Ready</i></span><p>Your first month in China, made understandable.</p></div>
      <div className="footer-links">
        <a href="/blog/">Blog</a>
        <a href="#feedback" onClick={(event) => { event.preventDefault(); onNavigate('feedback'); }}>Join the beta</a>
        <a href="https://x.com/chinaready_cc" target="_blank" rel="noopener noreferrer">X · @chinaready_cc ↗</a>
        <a href="https://apps.ebmapps.cc/feedback/?product=china-ready" target="_blank" rel="noopener noreferrer">Feedback</a>
      </div>
      <div className="footer-placeholders"><span>About · coming soon</span><span>Privacy · coming soon</span><span>Membership · coming later</span></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} China Ready</span>{import.meta.env.DEV && onReport && <button onClick={onReport}>Open internal research report</button>}</div>
    </footer>
  );
}
