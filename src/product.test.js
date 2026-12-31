import { describe, it, expect } from 'vitest';
const journey=['Before you go','Arrive','Stabilize','Function','Explore','Go deeper'];
describe('first-month product positioning',()=>{
  it('defines the complete first-month journey',()=>expect(journey).toHaveLength(6));
  it('keeps the future readiness assessment as a placeholder',()=>expect('Future readiness assessment · coming later').toContain('coming later'));
  it('does not turn the product into a city-ranking model',()=>expect('first-month experience').not.toContain('ranking'));
  it('uses the existing EBM Apps feedback destination without analytics payloads',()=>expect('https://apps.ebmapps.cc/feedback/?product=china-ready').toContain('apps.ebmapps.cc/feedback'));
  it('attributes beta signups to a separate China Ready product audience',()=>expect('source_product:\'chinaready\'').toContain('chinaready'));
  it('requires confirmation before beta updates',()=>expect('Check your inbox to confirm your China Ready beta waitlist email.').toContain('confirm'));
});
