/**
 * Build step: writes one HTML file per indexable route after `vite build`,
 * plus 404.html for unknown paths.
 *
 * Each file gets its own title, description, canonical, social tags, and
 * JSON-LD, plus a short static summary inside #root so crawlers that do not
 * run JavaScript (AI search bots, link previews) see real content. React
 * replaces the #root content when the app starts, so visitors see the normal
 * page. vercel.json rewrites each route to its file. Files are emitted into
 * the Vite bundle, so Vite writes them with the rest of the build.
 *
 * The static text must only repeat facts the rendered page already shows.
 */
import type {Plugin} from 'vite';
import {
  CLINIC_EMAIL,
  CLINIC_FULL_ADDRESS,
  CLINIC_LATITUDE,
  CLINIC_LONGITUDE,
  CLINIC_NAME,
  CLINIC_PHONE_DISPLAY,
  DOCTOR_NAME,
} from '../src/constants/clinicInfo.ts';
import {CLINIC_SCHEDULE_SUMMARY} from '../src/constants/clinicSchedule.ts';
import {IMAGES} from '../src/constants/images.ts';
import {CLINIC_SERVICES} from '../src/constants/services.ts';
import {
  absoluteUrl,
  buildFaqPage,
  buildStructuredData,
  DEFAULT_OG_IMAGE,
  SEO_PAGES,
  type PageSeo,
} from '../src/seo/seoData.ts';

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const HOME_PRELOAD_BLOCK =
  /<!-- home-preload:start -->[\s\S]*?<!-- home-preload:end -->/;
const ROOT_DIV = '<div id="root"></div>';

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const meta = (attr: 'name' | 'property', key: string, content: string) =>
  `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;

/** Head tags for one route; the same tags useSEO sets on the client. */
export const renderHead = (page: PageSeo): string => {
  const url = absoluteUrl(page.path);
  const jsonLd = JSON.stringify(buildStructuredData(page.path)).replaceAll(
    '<',
    '\\u003c',
  );
  return [
    '<!-- seo:start -->',
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    meta('name', 'keywords', page.keywords),
    meta('name', 'robots', 'index, follow'),
    meta('name', 'author', DOCTOR_NAME),
    meta('name', 'geo.region', 'IN-TR'),
    meta('name', 'geo.placename', 'Agartala, Tripura'),
    meta('name', 'geo.position', `${CLINIC_LATITUDE};${CLINIC_LONGITUDE}`),
    meta('name', 'ICBM', `${CLINIC_LATITUDE}, ${CLINIC_LONGITUDE}`),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', DEFAULT_OG_IMAGE),
    meta('property', 'og:image:width', '1254'),
    meta('property', 'og:image:height', '1254'),
    meta('property', 'og:image:alt', `${CLINIC_NAME} logo`),
    meta('property', 'og:site_name', CLINIC_NAME),
    meta('property', 'og:locale', 'en_IN'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', DEFAULT_OG_IMAGE),
    `<link rel="canonical" href="${url}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
    '<!-- seo:end -->',
  ].join('\n    ');
};

const link = (href: string, label: string) =>
  `<a class="text-blue-600 underline" href="${href}">${escapeHtml(label)}</a>`;

const list = (items: string[]) =>
  `<ul class="mb-4 list-disc pl-6">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

const h2 = (text: string) =>
  `<h2 class="mt-6 mb-2 text-xl font-bold">${escapeHtml(text)}</h2>`;

const serviceLinks = () =>
  list(
    CLINIC_SERVICES.map(service =>
      link(`/services/${service.slug}`, service.name),
    ),
  );

/** Static summary placed inside #root; replaced by React on start. */
export const renderBody = (page: PageSeo): string => {
  const parts: string[] = [];
  if (page.path === '/') {
    // Same URL and box size as the hero in Landing.tsx, so the photo paints
    // before the app starts (LCP) and React's copy does not count as larger.
    parts.push(
      `<img src="${IMAGES.DOCTOR_PHOTO}" alt="${escapeHtml(`${DOCTOR_NAME}, MS ENT, ENT specialist and surgeon in Agartala, Tripura`)}" width="400" height="600" fetchpriority="high" decoding="async" class="mx-auto mb-6 aspect-2/3 w-full max-w-md rounded-3xl object-cover shadow-md" />`,
    );
  }
  parts.push(
    `<nav class="mb-6 flex flex-wrap gap-4" aria-label="Site">${[
      link('/', 'Home'),
      link('/services', 'Services'),
      link('/about', 'About'),
      link('/contact', 'Contact'),
      link('/faq', 'FAQ'),
      link('/appointment', 'Book Appointment'),
    ].join('')}</nav>`,
    `<h1 class="mb-4 text-3xl font-bold text-blue-600">${escapeHtml(page.heading)}</h1>`,
    ...page.intro.map(text => `<p class="mb-3">${escapeHtml(text)}</p>`),
  );

  const service = CLINIC_SERVICES.find(
    item => `/services/${item.slug}` === page.path,
  );
  if (service) {
    parts.push(
      h2('Conditions treated'),
      list(service.conditions.map(escapeHtml)),
      h2('Tests and procedures'),
      list(service.procedures.map(escapeHtml)),
      h2('Common questions'),
      ...service.questions.map(
        item =>
          `<h3 class="mt-3 font-semibold">${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`,
      ),
    );
  }
  if (page.path === '/faq') {
    // Same questions and answers as the FAQPage JSON-LD and the visible page
    const questions = buildFaqPage(page).mainEntity as {
      name: string;
      acceptedAnswer: {text: string};
    }[];
    parts.push(
      h2('Frequently asked questions'),
      ...questions.map(
        item =>
          `<h3 class="mt-3 font-semibold">${escapeHtml(item.name)}</h3><p>${escapeHtml(item.acceptedAnswer.text)}</p>`,
      ),
    );
  }
  if (page.path === '/' || page.path === '/services') {
    parts.push(h2('ENT services'), serviceLinks());
  }

  parts.push(
    h2('Clinic details'),
    `<p class="mb-1">${escapeHtml(CLINIC_NAME)}, with ${escapeHtml(DOCTOR_NAME)}</p>`,
    `<p class="mb-1">${escapeHtml(CLINIC_FULL_ADDRESS)}</p>`,
    `<p class="mb-1">Phone and WhatsApp: ${escapeHtml(CLINIC_PHONE_DISPLAY)} · Email: ${escapeHtml(CLINIC_EMAIL)}</p>`,
    `<p class="mb-1">Consultation hours: ${escapeHtml(CLINIC_SCHEDULE_SUMMARY)}</p>`,
  );

  return `<div class="mx-auto max-w-3xl px-4 py-10 text-gray-800">${parts.join('')}</div>`;
};

/** dist file for a route: / → index.html, /about → about.html */
export const routeFile = (routePath: string): string =>
  routePath === '/' ? 'index.html' : `${routePath.slice(1)}.html`;

export const renderPage = (template: string, page: PageSeo): string => {
  if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
    throw new Error(
      'prerender: index.html is missing the seo markers or the empty #root div',
    );
  }
  let html = template.replace(SEO_BLOCK, () => renderHead(page));
  if (page.path !== '/') html = html.replace(HOME_PRELOAD_BLOCK, '');
  return html.replace(
    ROOT_DIV,
    () => `<div id="root">${renderBody(page)}</div>`,
  );
};

/**
 * 404.html: Vercel serves it with a real 404 status for any path without a
 * rewrite. It still boots the app, so visitors see the normal "Page not
 * found" screen with the navbar and footer.
 */
export const renderNotFound = (template: string): string => {
  if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
    throw new Error(
      'prerender: index.html is missing the seo markers or the empty #root div',
    );
  }
  const head = [
    '<!-- seo:start -->',
    `<title>Page not found | ${escapeHtml(CLINIC_NAME)}</title>`,
    meta(
      'name',
      'description',
      `This page does not exist on the ${CLINIC_NAME} website.`,
    ),
    meta('name', 'robots', 'noindex, follow'),
    '<!-- seo:end -->',
  ].join('\n    ');
  const body = `<div class="mx-auto max-w-3xl px-4 py-10 text-gray-800"><h1 class="mb-4 text-3xl font-bold text-blue-600">Page not found</h1><p class="mb-3">This page does not exist. It may have moved.</p><p>${link('/', 'Go to home page')} · ${link('/services', 'ENT services')} · ${link('/contact', 'Contact')}</p></div>`;
  return template
    .replace(SEO_BLOCK, () => head)
    .replace(HOME_PRELOAD_BLOCK, '')
    .replace(ROOT_DIV, () => `<div id="root">${body}</div>`);
};

export const prerenderRoutes = (): Plugin => ({
  name: 'prerender-routes',
  apply: 'build',
  generateBundle: {
    // Runs after Vite has built index.html; Vite writes the emitted files.
    order: 'post',
    handler(_options, bundle) {
      const entry = bundle['index.html'];
      if (entry?.type !== 'asset' || typeof entry.source !== 'string') {
        throw new Error('prerender: built index.html not found in bundle');
      }
      const template = entry.source;
      for (const page of SEO_PAGES) {
        const html = renderPage(template, page);
        if (page.path === '/') {
          entry.source = html;
        } else {
          this.emitFile({
            type: 'asset',
            fileName: routeFile(page.path),
            source: html,
          });
        }
      }
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: renderNotFound(template),
      });
    },
  },
});
