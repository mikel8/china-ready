import { factValidation } from '../src/data/research.js';
const report = factValidation(process.env.RESEARCH_AS_OF || '2026-12-31');
const labels = [['expired','Expired review dates'],['dueSoon','Review due within 30 days'],['incomplete','Incomplete evidence'],['nonAuthoritative','Verified facts without authoritative evidence'],['broadScope','Broad scope with narrow evidence'],['unresolvedDisplayedAsVerified','Unresolved facts displayed as verified'],['valid','Valid records']];
for (const [key, label] of labels) { console.log(`\n${label} (${report[key].length})`); for (const fact of report[key]) console.log(`- ${fact.id}: ${fact.statement}`); }
const invalid = [...report.incomplete, ...report.nonAuthoritative, ...report.broadScope, ...report.unresolvedDisplayedAsVerified];
process.exitCode = invalid.length ? 1 : 0;
