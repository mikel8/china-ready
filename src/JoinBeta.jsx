import {useState} from 'react';

const API='https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/ebm-audience';
const GUIDE_API='https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/chinaready-field-kit';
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
  const[betaUpdates,setBetaUpdates]=useState(false);
  const[question,setQuestion]=useState('');
  const[tripWindow,setTripWindow]=useState('');
  const[state,setState]=useState('idle');
  const submit=async(e)=>{
    e.preventDefault();
    setState('saving');
    try{
      let betaResult=null;
      if(betaUpdates){
        const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
          action:'subscribe',email:email.trim().toLowerCase(),source_product:'chinaready',
          source_page:window.location.href,referrer:document.referrer,
          utm_params:{...(question?{beta_question:question}:{}),...(tripWindow?{trip_window:tripWindow}:{}),beta_offer:'founder_route_review_10'},
          consent:true,consent_version:'2027-01-01-chinaready-beta-explicit-opt-in'
        })});
        betaResult=await r.json().catch(()=>({}));
        if(!r.ok)throw new Error(betaResult.error||'signup_failed');
      }
      if(!(betaUpdates&&betaResult?.duplicate&&betaResult?.guide_sent)){
        const guideResponse=await fetch(GUIDE_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim().toLowerCase()})});
        const guideResult=await guideResponse.json().catch(()=>({}));
        if(!guideResponse.ok)throw new Error(betaUpdates?'beta_saved_guide_failed':guideResult.error||'guide_delivery_failed');
      }
      setState(betaUpdates?'beta-success':'guide-success');
      setEmail('');
      setQuestion('');
      setTripWindow('');
    }catch(error){
      setState(error.message==='rate_limited'?'rate_limited':error.message==='beta_saved_guide_failed'?'beta-saved-guide-failed':'error');
    }
  };
  return <section className="beta-signup" aria-labelledby="beta-signup-title">
    <p className="eyebrow">Free China First-Month Field Kit</p>
    <h2 id="beta-signup-title">Get the complete Field Kit by email</h2>
    <p>Enter your email and we’ll send the full printable kit. The preview above shows what it covers; the complete worksheets and operator message arrive in your inbox. Requesting the kit does not subscribe you to ongoing beta emails.</p>
    <form onSubmit={submit}>
      <label className="sr-only" htmlFor="china-ready-beta-email">Email address</label>
      <input id="china-ready-beta-email" type="email" autoComplete="email" required maxLength="254" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email"/>
      <label className="beta-opt-in">
        <input type="checkbox" checked={betaUpdates} onChange={e=>setBetaUpdates(e.target.checked)}/>
        <span>Also send me occasional China Ready beta updates and invitations. I can unsubscribe anytime.</span>
      </label>
      {betaUpdates&&<>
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
      </>}
      <button className="hero-cta" disabled={state==='saving'}>{state==='saving'?'Sending…':'Email me the free Field Kit →'}</button>
    </form>
    {state==='guide-success'&&<p className="beta-status" role="status">Check your inbox for the complete Field Kit. You are not subscribed to ongoing beta updates.</p>}
    {state==='beta-success'&&<p className="beta-status" role="status">Check your inbox for the complete Field Kit and the confirmation link for beta updates. Updates begin only after you confirm.</p>}
    {state==='duplicate'&&<p className="beta-status" role="status">This address is already confirmed for China Ready beta updates. We sent the complete Field Kit again.</p>}
    <p className="beta-consent">The Field Kit email is sent only to deliver the guide you requested. Beta updates are a separate, optional opt-in and are not the general EBM Apps newsletter.</p>
    <p className="beta-question-note">For the first 10 volunteers considering a 2–6 week stay within the next year, the beta also offers a free, manually reviewed work-base brief.</p>
    {state==='beta-saved-guide-failed'&&<p className="beta-error" role="alert">Your beta request was received, but the Field Kit email did not send. Please submit the kit request again; you won’t be added to beta twice.</p>}
    {state==='error'&&<p className="beta-error" role="alert">We couldn’t send the Field Kit. Please try again.</p>}
    {state==='rate_limited'&&<p className="beta-error" role="alert">Too many requests. Please try again later.</p>}
  </section>;
}
