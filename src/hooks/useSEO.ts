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

type MetaAttribute = 'name' | 'property';
type MetaTag = [name: string, content: string, attribute: MetaAttribute];

/** Every meta tag the hook writes, in order, with fallbacks resolved. */
const buildMetaTags = (seo: SEOData, pageUrl: string): MetaTag[] => {
  const socialTitle = seo.ogTitle || seo.title;
  const socialDescription = seo.ogDescription || seo.description;
  const socialImage = seo.ogImage || DEFAULT_OG_IMAGE;

  return [
    ['description', seo.description, 'name'],
    ['keywords', seo.keywords, 'name'],
    // Open Graph
    ['og:title', socialTitle, 'property'],
    ['og:description', socialDescription, 'property'],
    ['og:image', socialImage, 'property'],
    ['og:url', pageUrl, 'property'],
    ['og:type', 'website', 'property'],
    ['og:site_name', CLINIC_NAME, 'property'],
    ['og:locale', 'en_IN', 'property'],
    // Twitter Card
    ['twitter:card', 'summary_large_image', 'name'],
    ['twitter:title', socialTitle, 'name'],
    ['twitter:description', socialDescription, 'name'],
    ['twitter:image', socialImage, 'name'],
    // Robots, author and location
    ['robots', seo.robots || 'index, follow', 'name'],
    ['author', DOCTOR_NAME, 'name'],
    ['geo.region', 'IN-TR', 'name'],
    ['geo.placename', 'Agartala, Tripura', 'name'],
    ['geo.position', `${CLINIC_LATITUDE};${CLINIC_LONGITUDE}`, 'name'],
    ['ICBM', `${CLINIC_LATITUDE}, ${CLINIC_LONGITUDE}`, 'name'],
  ];
};

export const useSEO = (customSEO?: Partial<SEOData>) => {
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const finalSEO = {...resolveSEO(currentPath), ...customSEO};
    const pageUrl = finalSEO.canonicalUrl || absoluteUrl(currentPath);

    document.title = finalSEO.title;
    // Meta tags are updated in place, so favicon links are left alone.
    for (const [name, content, attribute] of buildMetaTags(finalSEO, pageUrl)) {
      updateMetaTag(name, content, attribute);
    }
    updateCanonicalLink(pageUrl);
    updateStructuredData(currentPath);
  }, [location.pathname, customSEO]);
};

const updateMetaTag = (
  name: string,
  content: string,
  attribute: MetaAttribute = 'name',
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
