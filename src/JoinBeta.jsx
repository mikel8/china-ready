import {useState} from 'react';

const API='https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/ebm-audience';
const questionOptions=[
  'Finding a budget-friendly work base',
  'Finding China-based remote-work communities',
  'Keeping my work tools and meetings running',
  'Entry requirements and length of stay',
  'Payments, connectivity, and everyday apps',
  'Housing and arriving in a new place',
  'Meeting people and adapting to daily life',
  'Something else'
];
export default function JoinBeta(){
  const[email,setEmail]=useState('');
  const[question,setQuestion]=useState('');
  const[tripWindow,setTripWindow]=useState('');
  const[state,setState]=useState('idle');
  const submit=async(e)=>{
    e.preventDefault();
    setState('saving');
    try{
      const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
        action:'subscribe',
        email:email.trim().toLowerCase(),
        source_product:'chinaready',
        source_page:window.location.href,
        referrer:document.referrer,
        utm_params:{...(question?{beta_question:question}:{}),...(tripWindow?{trip_window:tripWindow}:{}),beta_offer:'founder_route_review_10'},
        consent:true,
        consent_version:'2027-01-01-chinaready-beta'
      })});
      const result=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(result.error||'signup_failed');
      setState(result.duplicate?'duplicate':'success');
      setEmail('');
      setQuestion('');
      setTripWindow('');
    }catch(error){
      setState(error.message==='rate_limited'?'rate_limited':'error');
    }
  };
  return <section className="beta-signup" aria-labelledby="beta-signup-title">
    <p className="eyebrow">Free founding beta · first 10 route reviews</p>
    <h2 id="beta-signup-title">Get a China work-and-stay plan shaped around your trip</h2>
    <p>Join the separate China Ready beta list for source-linked community discoveries and practical updates. The first 10 volunteers planning a 2–6 week stay in the next year can request a free founder-reviewed route review.</p>
    <p className="beta-consent">This is the China Ready beta waitlist, not the general EBM Apps newsletter. We’ll send a confirmation email first; beta updates require confirmed consent. Unsubscribe anytime.</p>
    {state==='success'||state==='duplicate'
      ? <p className="beta-status" role="status">{state==='duplicate'?'This address is already confirmed. If you expected an email and cannot find it, check spam or contact us.':'Check your inbox to confirm your China Ready beta waitlist email.'}</p>
      : <form onSubmit={submit}>
          <label className="sr-only" htmlFor="china-ready-beta-email">Email address</label>
          <input id="china-ready-beta-email" type="email" autoComplete="email" required maxLength="254" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email"/>
          <label className="beta-question-label" htmlFor="china-ready-beta-question">Optional: what is your biggest first-month question?</label>
          <select id="china-ready-beta-question" value={question} onChange={e=>setQuestion(e.target.value)}>
            <option value="">Choose one (optional)</option>
            {questionOptions.map(option=><option key={option} value={option}>{option}</option>)}
          </select>
          <label className="beta-question-label" htmlFor="china-ready-beta-window">Optional: when might you go?</label>
          <select id="china-ready-beta-window" value={tripWindow} onChange={e=>setTripWindow(e.target.value)}>
            <option value="">Choose a rough window (optional)</option>
            <option value="within-3-months">Within 3 months</option>
            <option value="3-to-6-months">3–6 months</option>
            <option value="6-to-12-months">6–12 months</option>
            <option value="exploring">Just exploring</option>
          </select>
          <button className="hero-cta" disabled={state==='saving'}>{state==='saving'?'Saving…':'Join the free beta →'}</button>
        </form>}
    <p className="beta-question-note">The pilot is small and reviewed manually. Your optional answer is stored with your China Ready signup to help shape the research.</p>
    {state==='error'&&<p className="beta-error" role="alert">We couldn’t save that email. Please try again.</p>}
    {state==='rate_limited'&&<p className="beta-error" role="alert">Please try again later.</p>}
  </section>;
}