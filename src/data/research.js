import { sources } from './sources.js';
import { paymentFacts } from './payments.js';
import { connectivityFacts } from './connectivity.js';
import { transportFacts } from './transport.js';
import { housingFacts } from './housing.js';

export const facts = [
  { id:'uk-au-waiver', category:'entry-visa', statement:'Visa-free entry may be available for up to 30 days for eligible ordinary passport holders.', passports:['uk','au'], geography:'Mainland China; eligible open ports', intents:['tourism','business'], sourceIds:['nia-waiver'], status:'verified', confidence:'high', effectiveDate:'2026-12-01', reviewDate:'2027-01-31', dateChecked:'2026-12-31', limitations:'Does not cover work, study, news reporting, every document type, or every British nationality.', notes:'NIA lists the UK and Australia among eligible nationalities for listed purposes.' },
  { id:'us-general', category:'entry-visa', statement:'U.S. passport holders should not assume ordinary visa-free entry.', passports:['us'], geography:'Mainland China', intents:['tourism','business'], sourceIds:['us-state'], status:'verified', confidence:'high', effectiveDate:'2026-03-12', reviewDate:'2027-01-31', dateChecked:'2026-12-31', limitations:'Limited exceptions may apply; Chinese authorities make the entry decision.', notes:'U.S. State Department says visas are generally required.' },
  { id:'work-boundary', category:'entry-visa', statement:'The researched short-stay rules do not safely establish authorization for remote work.', passports:['us','uk','au'], geography:'Mainland China', intents:['remote-work'], sourceIds:['nia-waiver','us-state','uk-fcdo'], status:'verified', confidence:'high', effectiveDate:'2026-12-01', reviewDate:'2027-01-31', dateChecked:'2026-12-31', limitations:'This is a limitation of the evidence, not a definitive legal conclusion about every remote-work arrangement.', notes:'Do not present remote-work legality as settled without authoritative, activity-specific support.' },
  { id:'transit', category:'entry-visa', statement:'Transit-without-visa may apply only to a qualifying itinerary, port, area, nationality, and duration.', passports:['us','uk','au'], geography:'Designated mainland China ports and permitted areas', intents:['tourism','business'], sourceIds:['nia-transit'], status:'verified', confidence:'high', effectiveDate:'2025-06-01', reviewDate:'2027-01-31', dateChecked:'2026-12-31', limitations:'Requires onward travel to a third country/region and compliance with the current designated-port list.', notes:'Work, study, and news reporting still require prior approval and appropriate visas.' },
  { id:'remote-work-unknown', category:'entry-visa', statement:'Whether a specific overseas-remote-work arrangement is permitted remains unresolved.', passports:['us','uk','au'], geography:'Mainland China', intents:['remote-work'], sourceIds:[], status:'unknown', confidence:'unresearched', effectiveDate:'', reviewDate:'2027-01-31', dateChecked:'2026-12-31', limitations:'Needs activity-specific guidance from Chinese authorities or qualified counsel.', notes:'Intentional unresolved state; must never render as verified.' },
  ...paymentFacts,
  ...connectivityFacts,
  ...transportFacts,
  ...housingFacts
];

export const getFact = id => facts.find(f => f.id === id);

export function factValidation(asOf = '2026-12-31') {
  const today = new Date(`${asOf}T00:00:00Z`);
  const soonLimit = new Date(today); soonLimit.setUTCDate(soonLimit.getUTCDate() + 30);
  const sourceMap = new Map(sources.map(s => [s.id, s]));
  const report = { expired:[], dueSoon:[], incomplete:[], nonAuthoritative:[], broadScope:[], unresolvedDisplayedAsVerified:[], valid:[] };
  for (const fact of facts) {
    const linked = fact.sourceIds.map(id => sourceMap.get(id)).filter(Boolean);
    const incomplete = !fact.id || !fact.category || !fact.statement || !fact.passports?.length || !fact.geography || !fact.intents?.length || !fact.sourceIds || !fact.status || !fact.confidence || !fact.reviewDate || !fact.dateChecked || !fact.limitations || !fact.notes;
    if (incomplete || fact.sourceIds.some(id => !sourceMap.has(id)) || linked.some(s => !s.url || !s.publisher)) report.incomplete.push(fact);
    if (fact.reviewDate && new Date(`${fact.reviewDate}T00:00:00Z`) < today) report.expired.push(fact);
    else if (fact.reviewDate && new Date(`${fact.reviewDate}T00:00:00Z`) <= soonLimit) report.dueSoon.push(fact);
    if (fact.status === 'verified' && !linked.some(s => ['official-government','official-embassy','official-foreign-government','official-provider'].includes(s.sourceType) && s.status === 'verified')) report.nonAuthoritative.push(fact);
    if ((fact.passports.includes('all') || fact.geography === 'Global') && linked.some(s => !s.nationalityScope.includes('all') && !s.nationalityScope.includes('All'))) report.broadScope.push(fact);
    if (fact.status === 'unknown' && fact.displayedAsVerified) report.unresolvedDisplayedAsVerified.push(fact);
    if (!incomplete && !report.expired.includes(fact) && !report.nonAuthoritative.includes(fact) && !report.unresolvedDisplayedAsVerified.includes(fact)) report.valid.push(fact);
  }
  return report;
}

export function freshnessForFacts(selectedFacts, asOf = '2026-12-31') {
  const report = factValidation(asOf);
  const ids = new Set(selectedFacts.map(f => f.id));
  const relevantDue = report.dueSoon.filter(f => ids.has(f.id));
  const relevantExpired = report.expired.filter(f => ids.has(f.id));
  return { lastChecked: selectedFacts.reduce((latest, f) => f.dateChecked > latest ? f.dateChecked : latest, ''), dueSoon: relevantDue.length, expired: relevantExpired.length };
}
