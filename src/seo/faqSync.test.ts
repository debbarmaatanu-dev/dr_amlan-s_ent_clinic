import fs from 'node:fs';
import path from 'node:path';
import {
  CLINIC_HOURS_EVENING,
  CLINIC_HOURS_SUNDAY,
  CLINIC_SCHEDULE_SUMMARY,
} from '@/constants/clinicSchedule';
import {buildFaqPage, getPageSeo} from '@/seo/seoData';

/*
 * The visible FAQ (src/pages/FAQ.tsx, formatted answers) and the FAQPage
 * JSON-LD plus static faq.html (src/seo/seoData.ts, plain-text answers) are
 * two copies. These tests fail when they drift apart.
 */

const faqSource = fs
  .readFileSync(path.resolve(__dirname, '../pages/FAQ.tsx'), 'utf-8')
  // JSX wraps text across lines; compare on single spaces
  .replaceAll(/\s+/g, ' ')
  .replaceAll('&amp;', '&');

const schemaQuestions = buildFaqPage(getPageSeo('/faq')!).mainEntity as {
  name: string;
  acceptedAnswer: {text: string};
}[];

const schemaText = schemaQuestions
  .map(item => item.acceptedAnswer.text)
  .join(' ')
  .toLowerCase();

describe('FAQ page and FAQ schema stay in sync', () => {
  it('have the same questions in the same order', () => {
    const visibleQuestions = [
      ...faqSource.matchAll(/question: '([^']+)'/g),
    ].map(match => match[1]);
    expect(visibleQuestions).toEqual(schemaQuestions.map(item => item.name));
  });

  // Facts stated in both copies. Add a fact here when an answer gains one.
  it.each([
    '₹500',
    '+91 6033521499',
    '15-20 minutes',
    'no referral is required',
    'skin prick test',
    'serum-specific ige testing',
    'immunotherapy',
    'guardians must accompany children',
    'ent laser',
    'coblation',
  ])('both mention "%s"', fact => {
    expect(schemaText).toContain(fact.toLowerCase());
    expect(faqSource.toLowerCase()).toContain(fact.toLowerCase());
  });

  it('use the same clinic hours', () => {
    expect(faqSource).toContain('{CLINIC_HOURS_EVENING}');
    expect(faqSource).toContain('{CLINIC_HOURS_SUNDAY}');
    expect(CLINIC_SCHEDULE_SUMMARY).toContain(CLINIC_HOURS_EVENING);
    expect(CLINIC_SCHEDULE_SUMMARY).toContain(CLINIC_HOURS_SUNDAY);
    expect(schemaText).toContain(CLINIC_SCHEDULE_SUMMARY.toLowerCase());
  });

  // Known gap: true (the Appointment page states it) but missing from the
  // visible FAQ. Remove this test once FAQ.tsx mentions it, and add the fact
  // to the list above.
  it('flags the free follow-up as schema-only', () => {
    expect(schemaText).toContain('first follow-up within 2 weeks is free');
    expect(faqSource.toLowerCase()).not.toContain('within 2 weeks');
  });
});
