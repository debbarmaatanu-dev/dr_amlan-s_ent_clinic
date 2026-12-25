import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {
  CLINIC_LATITUDE,
  CLINIC_LONGITUDE,
  CLINIC_NAME,
  DOCTOR_NAME,
} from '@/constants/clinicInfo';
import {
  absoluteUrl,
  buildStructuredData,
  DEFAULT_OG_IMAGE,
  getPageSeo,
} from '@/seo/seoData';

interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots?: string;
}

const NOT_FOUND_SEO: SEOData = {
  title: `Page not found | ${CLINIC_NAME}`,
  description: `This page does not exist on the ${CLINIC_NAME} website.`,
  keywords: '',
  robots: 'noindex, follow',
};

/** Route data lives in src/seo/seoData.ts. /home is an alias of /. */
const resolveSEO = (path: string): SEOData => {
  const page = getPageSeo(path === '/home' ? '/' : path);
  if (!page) return NOT_FOUND_SEO;
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    canonicalUrl: absoluteUrl(page.path),
    robots: 'index, follow',
  };
};

export const useSEO = (customSEO?: Partial<SEOData>) => {
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const finalSEO = {...resolveSEO(currentPath), ...customSEO};
    const pageUrl = finalSEO.canonicalUrl || absoluteUrl(currentPath);

    // Update document title
    document.title = finalSEO.title;

    // Update meta tags (but preserve favicon links)
    updateMetaTag('description', finalSEO.description);
    updateMetaTag('keywords', finalSEO.keywords);

    // Open Graph tags
    updateMetaTag('og:title', finalSEO.ogTitle || finalSEO.title, 'property');
    updateMetaTag(
      'og:description',
      finalSEO.ogDescription || finalSEO.description,
      'property',
    );
    updateMetaTag('og:image', finalSEO.ogImage || DEFAULT_OG_IMAGE, 'property');
    updateMetaTag('og:url', pageUrl, 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:site_name', CLINIC_NAME, 'property');
    updateMetaTag('og:locale', 'en_IN', 'property');

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image', 'name');
    updateMetaTag('twitter:title', finalSEO.ogTitle || finalSEO.title, 'name');
    updateMetaTag(
      'twitter:description',
      finalSEO.ogDescription || finalSEO.description,
      'name',
    );
    updateMetaTag(
      'twitter:image',
      finalSEO.ogImage || DEFAULT_OG_IMAGE,
      'name',
    );

    // Additional SEO tags
    updateMetaTag('robots', finalSEO.robots || 'index, follow', 'name');
    updateMetaTag('author', DOCTOR_NAME, 'name');
    updateMetaTag('geo.region', 'IN-TR', 'name');
    updateMetaTag('geo.placename', 'Agartala, Tripura', 'name');
    updateMetaTag(
      'geo.position',
      `${CLINIC_LATITUDE};${CLINIC_LONGITUDE}`,
      'name',
    );
    updateMetaTag('ICBM', `${CLINIC_LATITUDE}, ${CLINIC_LONGITUDE}`, 'name');

    // Canonical URL
    updateCanonicalLink(pageUrl);

    // JSON-LD Structured Data
    updateStructuredData(currentPath);
  }, [location.pathname, customSEO]);
};

const updateMetaTag = (
  name: string,
  content: string,
  attribute: 'name' | 'property' = 'name',
) => {
  let element = document.querySelector(
    `meta[${attribute}="${name}"]`,
  ) as HTMLMetaElement;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const updateCanonicalLink = (url: string) => {
  let element = document.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement;

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
};

const updateStructuredData = (currentPath: string) => {
  // Remove existing structured data (static copy from index.html or last route)
  const existingScript = document.querySelector(
    'script[type="application/ld+json"]',
  );
  if (existingScript) {
    existingScript.remove();
  }

  // Clinic, doctor and website identity on every page, plus the page node
  const structuredData = buildStructuredData(
    currentPath === '/home' ? '/' : currentPath,
  );

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(structuredData);
  document.head.appendChild(script);
};
