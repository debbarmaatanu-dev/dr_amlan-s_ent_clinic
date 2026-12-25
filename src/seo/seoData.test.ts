import fs from 'node:fs';
import path from 'node:path';
import {
  CLINIC_LATITUDE,
  CLINIC_LONGITUDE,
  DOCTOR_NAME,
} from '@/constants/clinicInfo';
import {CLINIC_SERVICES} from '@/constants/services';
import {
  absoluteUrl,
  buildStructuredData,
  getPageSeo,
  SEO_PAGES,
  type JsonLd,
} from '@/seo/seoData';

const root = path.resolve(__dirname, '../..');
const readRepoFile = (file: string) =>
  fs.readFileSync(path.join(root, file), 'utf-8');

// "Dr Amlan Debbarma" without "(Major)" is another doctor nearby.
const BARE_NAME = /Dr\.? Amlan Debbarma/;

const graphOf = (routePath: string) =>
  buildStructuredData(routePath)['@graph'] as JsonLd[];

const nodeOfType = (routePath: string, type: string) =>
  graphOf(routePath).find(node => node['@type'] === type);

describe('SEO page data', () => {
  it('has unique paths with titles and descriptions sized for search results', () => {
    const paths = SEO_PAGES.map(page => page.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const page of SEO_PAGES) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeLessThanOrEqual(160);
      expect(page.description.length).toBeGreaterThan(100);
    }
  });

  it('never uses the bare doctor name', () => {
    for (const page of SEO_PAGES) {
      const text = [page.title, page.description, page.keywords, ...page.intro];
      for (const value of text) expect(value).not.toMatch(BARE_NAME);
    }
    expect(readRepoFile('index.html')).not.toMatch(BARE_NAME);
    expect(readRepoFile('public/llms.txt')).not.toMatch(BARE_NAME);
  });

  it('includes a page for every service', () => {
    for (const service of CLINIC_SERVICES) {
      expect(getPageSeo(`/services/${service.slug}`)).toBeDefined();
    }
  });
});

describe('structured data', () => {
  it('puts the clinic, doctor and website on every page', () => {
    for (const page of SEO_PAGES) {
      const types = graphOf(page.path).map(node => node['@type']);
      expect(types).toEqual(
        expect.arrayContaining(['MedicalClinic', 'Person', 'WebSite']),
      );
    }
  });

  it('uses the Business Profile pin and includes Saturday hours', () => {
    const clinic = nodeOfType('/', 'MedicalClinic')!;
    expect(clinic.geo).toMatchObject({
      latitude: CLINIC_LATITUDE,
      longitude: CLINIC_LONGITUDE,
    });
    const days = (
      clinic.openingHoursSpecification as {dayOfWeek: string[]}[]
    ).flatMap(spec => spec.dayOfWeek);
    expect(days).toContain('https://schema.org/Saturday');
    expect(days).not.toContain('https://schema.org/Wednesday');
  });

  it('describes the doctor as a Person with the full name', () => {
    const doctor = nodeOfType('/about', 'Person')!;
    expect(doctor.name).toBe(DOCTOR_NAME);
    expect(doctor).not.toHaveProperty('alumniOf');
  });

  it('adds a page node with breadcrumbs for inner pages only', () => {
    const home = graphOf('/').find(node => node.url === absoluteUrl('/'));
    expect(home?.breadcrumb).toBeUndefined();
    const service = nodeOfType('/services/ear-hearing-care', 'MedicalWebPage');
    expect(service?.breadcrumb).toBeDefined();
  });

  it('has no page node for unknown routes', () => {
    expect(graphOf('/does-not-exist')).toHaveLength(3);
  });
});

describe('deploy and crawl files', () => {
  it('rewrites every app route and has no catch-all', () => {
    const vercel = JSON.parse(readRepoFile('vercel.json')) as {
      rewrites: {source: string; destination: string}[];
    };
    const destinationOf = (source: string) =>
      vercel.rewrites.find(rule => rule.source === source)?.destination;
    for (const page of SEO_PAGES.filter(item => item.path !== '/')) {
      expect(destinationOf(page.path)).toBe(`${page.path}.html`);
    }
    // Not an SEO page, but a real app route (/home is a redirect)
    expect(destinationOf('/admin-login')).toBe('/index.html');
    // Unknown paths must reach 404.html with a real 404 status
    expect(destinationOf('/(.*)')).toBeUndefined();
  });

  it('gives every app route a rewrite (Routing.tsx)', () => {
    const routing = readRepoFile('src/Routing.tsx');
    const vercel = readRepoFile('vercel.json');
    const paths = [...routing.matchAll(/path=\{'([^']+)'\}/g)]
      .map(match => match[1])
      .filter(path => !['/', '/home', '*', '/services/:slug'].includes(path));
    expect(paths.length).toBeGreaterThan(5);
    for (const path of paths) {
      expect(vercel).toContain(`"source": "${path}"`);
    }
  });

  it('lists every route in the sitemap', () => {
    const sitemap = readRepoFile('public/sitemap.xml');
    for (const page of SEO_PAGES) {
      expect(sitemap).toContain(`<loc>${absoluteUrl(page.path)}</loc>`);
    }
  });

  it('keeps robots.txt to one group that blocks admin pages', () => {
    const robots = readRepoFile('public/robots.txt');
    expect(robots.match(/^User-agent:/gm)).toHaveLength(1);
    expect(robots).toMatch(/^Disallow: \/admin-login$/m);
  });
});
