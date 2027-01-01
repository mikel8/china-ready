import {useState} from 'react';

const API='https://hqcklghtagnlihrccyqo.supabase.co/functions/v1/ebm-audience';
const questionOptions=[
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
        utm_params:question?{beta_question:question}:{},
        consent:true,
        consent_version:'2026-12-31-chinaready-beta'
      })});
      const result=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(result.error||'signup_failed');
      setState(result.duplicate?'duplicate':'success');
      setEmail('');
      setQuestion('');
    }catch(error){
      setState(error.message==='rate_limited'?'rate_limited':'error');
    }
  };
  return <section className="beta-signup" aria-labelledby="beta-signup-title">
    <p className="eyebrow">China Ready beta</p>
    <h2 id="beta-signup-title">Join the China Ready beta</h2>
    <p>Get the next source-linked community notes and practical first-month updates as we investigate what is changing across China.</p>
    <p className="beta-consent">You are joining the China Ready beta waitlist, not the general EBM Apps newsletter. We will send a confirmation email first; related beta updates require confirmed consent. Unsubscribe anytime.</p>
    {state==='success'||state==='duplicate'
      ? <p className="beta-status" role="status">{state==='duplicate'?'This address is already confirmed. If you expected an email and cannot find it, check spam or contact us.':'Check your inbox to confirm your China Ready beta waitlist email.'}</p>
      : <form onSubmit={submit}>
          <label className="sr-only" htmlFor="china-ready-beta-email">Email address</label>
          <input id="china-ready-beta-email" type="email" autoComplete="email" required maxLength="254" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email"/>
          <label className="beta-question-label" htmlFor="china-ready-beta-question">Optional: what would you most want help figuring out?</label>
          <select id="china-ready-beta-question" value={question} onChange={e=>setQuestion(e.target.value)}>
            <option value="">Choose one (optional)</option>
            {questionOptions.map(option=><option key={option} value={option}>{option}</option>)}
          </select>
          <button className="hero-cta" disabled={state==='saving'}>{state==='saving'?'Saving…':'Join the beta →'}</button>
        </form>}
    <p className="beta-question-note">Your optional answer is saved with your signup to help prioritize China Ready research.</p>
    {state==='error'&&<p className="beta-error" role="alert">We couldn’t save that email. Please try again.</p>}
    {state==='rate_limited'&&<p className="beta-error" role="alert">Please try again later.</p>}
  </section>;
}
