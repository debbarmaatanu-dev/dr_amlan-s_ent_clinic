/**
 * Per-route SEO data and JSON-LD, shared by the client hook (src/hooks/useSEO.ts)
 * and the build-time static HTML step (scripts/prerenderRoutes.ts).
 *
 * Keep this module free of browser APIs and path aliases: vite.config.ts
 * imports it under Node, so relative imports carry the .ts extension.
 */
import {
  CLINIC_CONSULTATION_FEE,
  CLINIC_EMAIL,
  CLINIC_FACEBOOK_URL,
  CLINIC_LATITUDE,
  CLINIC_LOCALITY,
  CLINIC_LONGITUDE,
  CLINIC_MAPS_URL,
  CLINIC_NAME,
  CLINIC_PHONE_SCHEMA,
  CLINIC_POSTAL_CODE,
  CLINIC_REGION,
  CLINIC_STREET_ADDRESS,
  DOCTOR_NAME,
  DOCTOR_QUALIFICATIONS,
  DOCTOR_REGISTRATION,
  DOCTOR_SERVICE,
  SITE_URL,
} from '../constants/clinicInfo.ts';
import {CLINIC_SCHEDULE_SUMMARY} from '../constants/clinicSchedule.ts';
import {IMAGES} from '../constants/images.ts';
import {CLINIC_SERVICES} from '../constants/services.ts';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  keywords: string;
  /** Visible page heading, used in the static HTML */
  heading: string;
  /** Short factual paragraphs for the static HTML */
  intro: string[];
  /** schema.org WebPage subtype */
  pageType: string;
  /** Breadcrumb label; omitted for the home page */
  breadcrumb?: string;
}

export type JsonLd = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const DOCTOR_ID = `${SITE_URL}/#doctor`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = IMAGES.CLINIC_LOGO;

export const absoluteUrl = (path: string): string =>
  path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

const CLINIC_SUMMARY = `${CLINIC_NAME} is an ENT (ear, nose and throat) and allergy clinic in ${CLINIC_LOCALITY}, ${CLINIC_REGION}. ${DOCTOR_NAME}, ${DOCTOR_QUALIFICATIONS}, ${DOCTOR_SERVICE}, is an ENT specialist and surgeon who sees adults and children for consultation, daycare procedures, ENT surgery, allergy testing, and vertigo care.`;

const FEE_AND_HOURS = `Consultation fee: ${CLINIC_CONSULTATION_FEE}, paid at the clinic during your visit. Consultation hours: ${CLINIC_SCHEDULE_SUMMARY}`;

const CORE_PAGES: PageSeo[] = [
  {
    path: '/',
    title: `ENT Doctor in Agartala | ${CLINIC_NAME}`,
    description: `${DOCTOR_NAME}, MS ENT, is an ENT specialist and surgeon in Agartala, Tripura. Ear, nose, throat and allergy care, ENT laser. Book online.`,
    keywords:
      'ENT doctor Agartala, ENT specialist Agartala, ENT surgeon Tripura, ear nose throat doctor Agartala, otolaryngologist Agartala, allergy doctor Agartala, Dr. (Major) Amlan Debbarma, Major Amlan, ENT laser Agartala, coblation surgery Agartala, vertigo treatment Agartala, sinus doctor Agartala',
    heading: CLINIC_NAME,
    intro: [
      CLINIC_SUMMARY,
      'ENT laser is now available in Agartala, along with advanced coblation surgeries, endoscopic sinus surgery, and microscopic ear procedures.',
      FEE_AND_HOURS,
    ],
    pageType: 'WebPage',
  },
  {
    path: '/about',
    title: `${DOCTOR_NAME} | ENT Surgeon in Agartala`,
    description: `${DOCTOR_NAME}, ${DOCTOR_QUALIFICATIONS}, ${DOCTOR_SERVICE}: ENT, head and neck surgeon and allergy specialist in Agartala.`,
    keywords:
      'Dr. (Major) Amlan Debbarma, Major Amlan Debbarma ENT, ENT surgeon Agartala, MS ENT Gold Medalist Agartala, allergy specialist Agartala, Army Medical Corps ENT surgeon, head and neck surgeon Tripura',
    heading: `About ${DOCTOR_NAME}`,
    intro: [
      `${DOCTOR_NAME} is an otolaryngologist (ENT, head and neck surgeon) and allergy specialist in Agartala, Tripura. Qualifications: ${DOCTOR_QUALIFICATIONS}. Registration no: ${DOCTOR_REGISTRATION}.`,
      'He served in the Army Medical Corps, including combat duties during counter-terrorism operations in Jammu and Kashmir and medical care for troops in the Siachen Glacier. He currently works as an ENT Surgeon at Tripura Medical College.',
      `He consults at ${CLINIC_NAME}, Agartala, for consultation, daycare procedures, and ENT surgery.`,
    ],
    pageType: 'AboutPage',
    breadcrumb: 'About',
  },
  {
    path: '/services',
    title: `ENT Services in Agartala | ${CLINIC_NAME}`,
    description:
      'ENT services in Agartala: allergy testing, ENT laser and coblation, sinus and nasal endoscopy, ear and hearing care, vertigo, and throat care.',
    keywords:
      'ENT services Agartala, ENT treatment Agartala, allergy test Agartala, ENT laser Agartala, sinus treatment Agartala, ear doctor Agartala, vertigo treatment Agartala, tonsil treatment Agartala',
    heading: 'ENT Services in Agartala',
    intro: [
      `${CLINIC_NAME} provides ear, nose, throat, head and neck, and allergy care in Agartala, Tripura, led by ${DOCTOR_NAME}.`,
    ],
    pageType: 'CollectionPage',
    breadcrumb: 'Services',
  },
  {
    path: '/contact',
    title: `Contact & Location | ${CLINIC_NAME}`,
    description: `Address, phone, map and hours for ${CLINIC_NAME}: Capital Pathlab, near Lenskart, Krishna Nagar, Agartala. Call +91 6033521499.`,
    keywords:
      'ENT clinic Agartala address, ENT doctor Agartala phone number, Major Amlan ENT contact, Capital Pathlab Agartala, Krishna Nagar Agartala ENT, Lenskart Agartala ENT clinic',
    heading: `Contact ${CLINIC_NAME}`,
    intro: [
      `Address: ${CLINIC_STREET_ADDRESS}, Agartala, West Tripura - 799001. Phone and WhatsApp: +91 6033521499. Email: ${CLINIC_EMAIL}.`,
      `Consultation hours: ${CLINIC_SCHEDULE_SUMMARY}`,
    ],
    pageType: 'ContactPage',
    breadcrumb: 'Contact',
  },
  {
    path: '/appointment',
    title: 'Book an ENT Appointment in Agartala | Major Amlan',
    description:
      `Book an ENT appointment online with ${DOCTOR_NAME} in Agartala. ${CLINIC_CONSULTATION_FEE} consultation fee,` +
      /* PRESERVED: ' Secure online payment.' */ ' paid at the clinic during your visit.',
    keywords:
      'book ENT appointment Agartala, ENT appointment online Tripura, ENT consultation fee Agartala, Major Amlan appointment, Dr. (Major) Amlan Debbarma appointment',
    heading: 'Book an ENT Appointment',
    intro: [
      `Book online with ${DOCTOR_NAME} at ${CLINIC_NAME}, Agartala. ${FEE_AND_HOURS}`,
    ],
    pageType: 'WebPage',
    breadcrumb: 'Book Appointment',
  },
  {
    path: '/faq',
    title: 'ENT Clinic FAQ: Fees, Hours & Booking | Major Amlan',
    description: `Answers about ${CLINIC_NAME} in Agartala: ${CLINIC_CONSULTATION_FEE} consultation fee, consultation hours, online booking, and ENT treatments.`,
    keywords:
      'ENT clinic FAQ Agartala, ENT consultation fee Agartala, ENT clinic hours Agartala, Sunday ENT Agartala, ENT appointment booking Agartala',
    heading: 'Frequently Asked Questions',
    intro: [FEE_AND_HOURS],
    pageType: 'WebPage',
    breadcrumb: 'FAQ',
  },
  {
    path: '/privacy-policy',
    title: `Privacy Policy & Terms | ${CLINIC_NAME}`,
    description: `Privacy policy, terms and conditions, and refund policy for ${CLINIC_NAME}, Agartala, Tripura, including patient data protection.`,
    keywords:
      'privacy policy ENT clinic Agartala, terms and conditions, appointment refund policy',
    heading: 'Privacy Policy & Terms',
    intro: [
      `How ${CLINIC_NAME} collects, uses, and protects patient information, and the terms for online appointments.`,
    ],
    pageType: 'WebPage',
    breadcrumb: 'Privacy Policy',
  },
];

const SERVICE_PAGES: PageSeo[] = CLINIC_SERVICES.map(service => ({
  path: `/services/${service.slug}`,
  title: service.title,
  description: service.description,
  keywords: service.keywords,
  heading: service.heading,
  intro: [service.intro, FEE_AND_HOURS],
  pageType: 'MedicalWebPage',
  breadcrumb: service.name,
}));

/** Every indexable route. Order matches the sitemap. */
export const SEO_PAGES: PageSeo[] = [...CORE_PAGES, ...SERVICE_PAGES];

export const getPageSeo = (path: string): PageSeo | undefined =>
  SEO_PAGES.find(page => page.path === path);

const openingHours = (days: string[], opens: string, closes: string) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: days.map(day => `https://schema.org/${day}`),
  opens,
  closes,
});

const buildClinic = (): JsonLd => ({
  '@type': 'MedicalClinic',
  '@id': ORGANIZATION_ID,
  name: CLINIC_NAME,
  url: absoluteUrl('/'),
  logo: {
    '@type': 'ImageObject',
    url: IMAGES.CLINIC_LOGO,
    width: 1254,
    height: 1254,
  },
  image: IMAGES.DOCTOR_PHOTO_ORIGINAL,
  description: `${CLINIC_SUMMARY} ${FEE_AND_HOURS}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CLINIC_STREET_ADDRESS,
    addressLocality: CLINIC_LOCALITY,
    addressRegion: CLINIC_REGION,
    postalCode: CLINIC_POSTAL_CODE,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CLINIC_LATITUDE,
    longitude: CLINIC_LONGITUDE,
  },
  hasMap: CLINIC_MAPS_URL,
  telephone: CLINIC_PHONE_SCHEMA,
  email: CLINIC_EMAIL,
  // Saturday is open except the 2nd and 4th Saturday (stated in description).
  openingHoursSpecification: [
    openingHours(
      ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday'],
      '18:00',
      '20:30',
    ),
    openingHours(['Sunday'], '10:30', '13:30'),
  ],
  medicalSpecialty: 'https://schema.org/Otolaryngologic',
  priceRange: '₹500 consultation',
  currenciesAccepted: 'INR',
  areaServed: {'@type': 'City', name: 'Agartala'},
  employee: {'@id': DOCTOR_ID},
  availableService: CLINIC_SERVICES.map(service => ({
    '@type': 'MedicalProcedure',
    name: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
  })),
  sameAs: [CLINIC_FACEBOOK_URL, CLINIC_MAPS_URL],
});

const buildDoctor = (): JsonLd => ({
  '@type': 'Person',
  '@id': DOCTOR_ID,
  name: DOCTOR_NAME,
  honorificPrefix: 'Dr.',
  givenName: 'Amlan',
  familyName: 'Debbarma',
  alternateName: 'Major Amlan Debbarma',
  url: absoluteUrl('/about'),
  image: IMAGES.DOCTOR_PHOTO_ORIGINAL,
  jobTitle: 'ENT, Head & Neck Surgeon and Allergy Specialist',
  description: `${DOCTOR_QUALIFICATIONS}, ${DOCTOR_SERVICE}. Endoscopic and microscopic ENT surgeon, trained in asthma and allergy management.`,
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'MBBS',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'MS ENT (Gold Medalist)',
    },
  ],
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Tripura State Medical Council registration',
    value: DOCTOR_REGISTRATION,
  },
  knowsAbout: [
    'Otolaryngology',
    'Sinus disorders',
    'Endoscopic nasal surgery',
    'Adenotonsillectomy',
    'Head and neck surgery',
    'Ear surgery',
    'Vertigo',
    'Allergy and asthma management',
    'ENT laser',
    'Coblation surgery',
  ],
  worksFor: {'@id': ORGANIZATION_ID},
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Tripura Medical College',
  },
  telephone: CLINIC_PHONE_SCHEMA,
});

const buildWebsite = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: CLINIC_NAME,
  url: absoluteUrl('/'),
  inLanguage: 'en-IN',
  publisher: {'@id': ORGANIZATION_ID},
});

const buildBreadcrumb = (page: PageSeo): JsonLd => {
  const items = [{name: 'Home', url: absoluteUrl('/')}];
  if (page.path.startsWith('/services/')) {
    items.push({name: 'Services', url: absoluteUrl('/services')});
  }
  items.push({
    name: page.breadcrumb ?? page.heading,
    url: absoluteUrl(page.path),
  });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

const buildWebPage = (page: PageSeo): JsonLd => {
  const url = absoluteUrl(page.path);
  const node: JsonLd = {
    '@type': page.pageType,
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: {'@id': WEBSITE_ID},
    about: {'@id': ORGANIZATION_ID},
  };
  if (page.path === '/about') node.mainEntity = {'@id': DOCTOR_ID};
  if (page.pageType === 'MedicalWebPage') {
    node.specialty = 'https://schema.org/Otolaryngologic';
    node.reviewedBy = {'@id': DOCTOR_ID};
  }
  if (page.breadcrumb) node.breadcrumb = buildBreadcrumb(page);
  return node;
};

/**
 * Clinic, doctor, and website nodes are on every page so each URL carries the
 * full identity. The page node is added for known routes.
 */
/**
 * FAQPage node for /faq, also rendered as static questions in faq.html.
 * Answers must match the visible FAQ page.
 */
export const buildFaqPage = (seo: PageSeo): JsonLd => ({
  '@type': 'FAQPage',
  '@id': `${absoluteUrl('/faq')}#faq`,
  name: seo.title,
  description: seo.description,
  url: absoluteUrl('/faq'),
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What ENT conditions do you treat?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We provide comprehensive ENT care including ear infections, hearing loss, tinnitus, vertigo, nasal congestion, sinusitis, allergies, asthma management, throat infections, tonsillitis, voice disorders, ENT laser now available in Agartala, advanced coblation surgeries, endoscopic sinus surgery, microscopic ear procedures, and allergy testing and treatment.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the consultation fees and payment options?',
      acceptedAnswer: {
        '@type': 'Answer',
        /* PRESERVED PhonePe:
            text: 'Consultation fee is ₹500 (Fixed). We accept online payment via PhonePe including UPI, Credit/Debit Cards, and Net Banking.First follow-up within 2 weeks is free (offline only).',
            text: 'Consultation fee is ₹500 (Fixed) and is payable at the clinic during your visit. Online payment via PhonePe is temporarily unavailable. First follow-up within 2 weeks is free (offline only).',
            */
        text: 'Consultation fee is ₹500 (Fixed). Book your appointment online; payment is collected during your visit. First follow-up within 2 weeks is free (offline only).',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the consultation hours?',
      acceptedAnswer: {
        '@type': 'Answer',
        text:
          CLINIC_SCHEDULE_SUMMARY + ' Online booking available on open days.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I book an appointment?',
      acceptedAnswer: {
        '@type': 'Answer',
        /* PRESERVED: (10 slots per day) ... (10 additional offline slots) */
        text: 'Book online through our Appointment page and pay the ₹500 consultation fee during your visit, or walk in during consultation hours. Contact us at +91 6033521499 or WhatsApp +91 6033521499 for assistance.',
      },
    },
    {
      '@type': 'Question',
      name: 'What payment methods are accepted?',
      acceptedAnswer: {
        '@type': 'Answer',
        /* PRESERVED PhonePe:
            text: 'We accept secure online payments through PhonePe payment gateway including UPI, Credit Cards, Debit Cards, and Net Banking. All payments are processed securely with PCI DSS compliance.',
            text: 'For online bookings, the ₹500 consultation fee is payable at the clinic location. Online PhonePe payment (UPI, cards, net banking) is temporarily unavailable and will be restored when the gateway is back online.',
            */
        text: 'Book online and pay during your visit. The ₹500 consultation fee for online bookings is collected at the counter during your visit. No online card or bank payment is taken on this website.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a consultation typically take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A typical consultation takes approximately 15-20 minutes, including medical history review, physical examination, diagnosis, treatment plan discussion, and prescription.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you treat children?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we provide ENT care for patients of all ages, including children. We treat ear infections, hearing problems, tonsillitis, adenoid issues, nasal congestion, allergies, and throat infections in children. Parents/guardians must accompany children during consultations.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a referral from another doctor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No referral is required. You can directly book an appointment for any ENT-related concerns. However, if referred by another doctor, please bring the referral letter, previous medical reports, and list of current medications.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide asthma and allergy management?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Dr. (Major) Amlan Debbarma is specially trained in asthma and allergy management. We offer comprehensive allergy testing including skin prick tests and serum-specific IgE testing, along with customized immunotherapy for long-term relief from allergic conditions and asthma management.',
      },
    },
  ],
  about: {'@id': ORGANIZATION_ID},
});

export const buildStructuredData = (path: string): JsonLd => {
  const graph: JsonLd[] = [buildClinic(), buildDoctor(), buildWebsite()];
  const page = getPageSeo(path);
  if (page) graph.push(buildWebPage(page));
  if (page?.path === '/faq') graph.push(buildFaqPage(page));
  return {'@context': 'https://schema.org', '@graph': graph};
};
