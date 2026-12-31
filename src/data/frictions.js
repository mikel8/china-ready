export const frictions = [
  ['entry-visa','Entry and visa','Eligibility, permitted activities, extensions, and border-entry requirements.','high'],
  ['payments','Payments','Access to everyday payments, cards, cash, and account setup.','high'],
  ['connectivity','Connectivity','Mobile data, Wi-Fi, access constraints, and dependable work connectivity.','high'],
  ['language','Language','Language support for daily tasks, services, and problem-solving.','medium'],
  ['transport','Transport','Arrival, local transit, maps, tickets, and navigation.','medium'],
  ['housing','Housing','Short-term housing, contracts, deposits, and foreigner-friendly options.','high'],
  ['remote-work','Remote work','Workspaces, calls, time zones, routines, and reliable power.','high'],
  ['healthcare','Healthcare and emergencies','Care access, emergency numbers, insurance questions, and translation needs.','high'],
  ['culture','Social and cultural adjustment','Norms, social connection, etiquette, and uncertainty reduction.','medium']
].map(([id, label, description, priority]) => ({ id, label, description, priority, status: 'placeholder' }));
