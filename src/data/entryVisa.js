import { sources } from './sources';
import { facts, freshnessForFacts } from './research';

export const passportOptions = [
  { id: 'us', label: 'United States' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'au', label: 'Australia' }
];

export const intentOptions = [
  { id: 'tourism', label: 'Tourism' },
  { id: 'business', label: 'Business activity' },
  { id: 'remote-work', label: 'Uncertain / remote work' }
];

export const entryFacts = [
  { id: 'uk-au-waiver', passports: ['uk', 'au'], intents: ['tourism', 'business'], status: 'verified', title: 'Visa-free entry may be available for up to 30 days', detail: 'The NIA lists ordinary passport holders from the UK and Australia among nationalities eligible for visa-free entry for business, tourism, family/friend visits, exchange, or transit, for no more than 30 days. Entry remains subject to examination and approval.', sourceIds: ['nia-waiver'] },
  { id: 'us-general', passports: ['us'], intents: ['tourism', 'business'], status: 'verified', title: 'Do not assume ordinary visa-free entry', detail: 'The U.S. Department of State says U.S. citizens generally must obtain a visa before traveling to China, with limited exceptions. Confirm the exact route, purpose, and current exception with Chinese authorities before travel.', sourceIds: ['us-state'] },
  { id: 'work-boundary', passports: ['us', 'uk', 'au'], intents: ['remote-work'], status: 'verified', title: 'Remote work is not safely covered by the researched short-stay rules', detail: 'The NIA says its visa-free policy does not apply to work, and the U.S. and UK government guidance says tourist/visa-free or business permission does not authorize work. China Ready cannot conclude that working remotely for an overseas employer is permitted on a tourist or visa-free entry.', sourceIds: ['nia-waiver', 'us-state', 'uk-fcdo'] },
  { id: 'transit', passports: ['us', 'uk', 'au'], intents: ['tourism', 'business'], status: 'verified', title: 'Transit-without-visa may apply only to a qualifying itinerary', detail: 'The NIA describes 240-hour transit without visa for eligible nationalities, ordinary passports, onward travel to a third country or region, designated ports/areas, and permitted activities. Work, study, and news reporting still require prior approval and an appropriate visa.', sourceIds: ['nia-transit'] },
  { id: 'uncertain', passports: ['us', 'uk', 'au'], intents: ['remote-work'], status: 'unknown', title: 'Needs verification', detail: 'No safe answer is available here for a remote-work stay. Verify with the Chinese embassy/consulate or immigration authority for the specific passport, activities, route, destination, and length of stay.', sourceIds: [] }
];

export function getEntryResult(passport, intent) {
  const matches = entryFacts.filter(f => f.passports.includes(passport) && f.intents.includes(intent));
  return matches.length ? matches : entryFacts.filter(f => f.id === 'uncertain');
}

for (const fact of entryFacts) Object.assign(fact, facts.find(normalized => normalized.id === fact.id) || {});
export { freshnessForFacts };

export function validSourceMetadata(source) {
  return Boolean(source.title && source.url && source.publisher && source.sourceType && source.dateChecked && source.confidence && source.status && source.geographicScope && source.nationalityScope && source.limitations && source.notes);
}

export { sources };
