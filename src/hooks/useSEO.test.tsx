import {afterEach, describe, expect, it} from '@jest/globals';
import {render} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {DOCTOR_NAME} from '@/constants/clinicInfo';
import {absoluteUrl, DEFAULT_OG_IMAGE, getPageSeo} from '@/seo/seoData';
import {useSEO} from './useSEO';

const SeoProbe = ({custom}: {custom?: Parameters<typeof useSEO>[0]}) => {
  useSEO(custom);
  return null;
};

const renderAt = (path: string, custom?: Parameters<typeof useSEO>[0]) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <SeoProbe custom={custom} />
    </MemoryRouter>,
  );

const meta = (name: string, attribute: 'name' | 'property' = 'name') =>
  document.head
    .querySelector(`meta[${attribute}="${name}"]`)
    ?.getAttribute('content');

const canonical = () =>
  document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');

const jsonLdScripts = () =>
  document.head.querySelectorAll('script[type="application/ld+json"]');

afterEach(() => {
  document.head.innerHTML = '';
  document.title = '';
});

describe('useSEO', () => {
  it('writes the page title, tags and canonical for a known route', () => {
    const page = getPageSeo('/about');
    expect(page).toBeDefined();
    renderAt('/about');

    expect(document.title).toBe(page?.title);
    expect(meta('description')).toBe(page?.description);
    expect(meta('og:title', 'property')).toBe(page?.title);
    expect(meta('og:url', 'property')).toBe(absoluteUrl('/about'));
    expect(meta('og:image', 'property')).toBe(DEFAULT_OG_IMAGE);
    expect(meta('twitter:description')).toBe(page?.description);
    expect(meta('robots')).toBe('index, follow');
    expect(meta('author')).toBe(DOCTOR_NAME);
    expect(canonical()).toBe(absoluteUrl('/about'));
  });

  it('treats /home as the home page', () => {
    renderAt('/home');
    expect(document.title).toBe(getPageSeo('/')?.title);
    expect(canonical()).toBe(absoluteUrl('/'));
  });

  it('marks unknown routes as noindex', () => {
    renderAt('/no-such-page');
    expect(document.title).toMatch(/^Page not found/);
    expect(meta('robots')).toBe('noindex, follow');
  });

  it('uses custom social values when given', () => {
    renderAt('/about', {
      ogTitle: 'Custom title',
      ogImage: 'https://x.test/a.png',
    });
    expect(meta('og:title', 'property')).toBe('Custom title');
    expect(meta('twitter:title')).toBe('Custom title');
    expect(meta('twitter:image')).toBe('https://x.test/a.png');
  });

  it('updates existing tags in place and keeps one JSON-LD block', () => {
    const stale = document.createElement('meta');
    stale.setAttribute('name', 'description');
    stale.setAttribute('content', 'old');
    document.head.appendChild(stale);
    const oldLd = document.createElement('script');
    oldLd.type = 'application/ld+json';
    document.head.appendChild(oldLd);

    renderAt('/faq');

    expect(
      document.head.querySelectorAll('meta[name="description"]'),
    ).toHaveLength(1);
    expect(meta('description')).toBe(getPageSeo('/faq')?.description);
    expect(jsonLdScripts()).toHaveLength(1);
    expect(jsonLdScripts()[0]?.textContent).toContain('FAQPage');
  });
});
