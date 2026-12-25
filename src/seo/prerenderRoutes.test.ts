import {IMAGES} from '@/constants/images';
import {getPageSeo} from '@/seo/seoData';
import {
  renderNotFound,
  renderPage,
  routeFile,
} from '../../scripts/prerenderRoutes';

const TEMPLATE = `<!doctype html><html><head>
<!-- seo:start --><title>old</title><!-- seo:end -->
<!-- home-preload:start --><link rel="preload" as="image" href="hero" /><!-- home-preload:end -->
</head><body><div id="root"></div></body></html>`;

describe('prerenderRoutes', () => {
  it('maps routes to output files', () => {
    expect(routeFile('/')).toBe('index.html');
    expect(routeFile('/about')).toBe('about.html');
    expect(routeFile('/services/ear-hearing-care')).toBe(
      'services/ear-hearing-care.html',
    );
  });

  it('writes the route head, canonical and static content', () => {
    const html = renderPage(TEMPLATE, getPageSeo('/about')!);
    expect(html).not.toContain('<title>old</title>');
    expect(html).toContain(
      '<link rel="canonical" href="https://www.dr-major-amlan-ent.in/about" />',
    );
    expect(html).toContain('application/ld+json');
    expect(html).toMatch(
      /<div id="root">.*About Dr\. \(Major\) Amlan Debbarma/s,
    );
  });

  it('keeps the hero preload on the home page only', () => {
    expect(renderPage(TEMPLATE, getPageSeo('/')!)).toContain('href="hero"');
    expect(renderPage(TEMPLATE, getPageSeo('/faq')!)).not.toContain(
      'href="hero"',
    );
  });

  it('paints the hero photo statically on the home page only', () => {
    // Must be the exact URL Landing.tsx and the index.html preload use
    const hero = `<img src="${IMAGES.DOCTOR_PHOTO}"`;
    expect(renderPage(TEMPLATE, getPageSeo('/')!)).toContain(hero);
    expect(renderPage(TEMPLATE, getPageSeo('/about')!)).not.toContain(hero);
  });

  it('puts the FAQ questions in the static FAQ page', () => {
    const html = renderPage(TEMPLATE, getPageSeo('/faq')!);
    expect(html).toMatch(/<div id="root">.*Do you treat children\?/s);
    expect(html).toContain('"@type":"FAQPage"');
  });

  it('renders a noindex 404 page without canonical or preload', () => {
    const html = renderNotFound(TEMPLATE);
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('href="hero"');
    expect(html).toMatch(/<div id="root">.*Page not found/s);
  });

  it('escapes text and fails loudly when markers are missing', () => {
    const html = renderPage(TEMPLATE, getPageSeo('/')!);
    expect(html).toContain("<title>ENT Doctor in Agartala | Major Amlan's");
    expect(html).toContain('&amp; Allergy Care');
    expect(() => renderPage('<html></html>', getPageSeo('/')!)).toThrow(
      /seo markers/,
    );
  });
});
