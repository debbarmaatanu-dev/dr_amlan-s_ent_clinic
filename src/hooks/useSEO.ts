import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {IMAGES} from '@/constants/images';
import {CLINIC_SCHEDULE_SUMMARY} from '@/constants/clinicSchedule';

const CLINIC_NAME = "Major Amlan's ENT & Allergy Care";

interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

const defaultSEO: SEOData = {
  title: `${CLINIC_NAME} | ENT Specialist in Agartala, Tripura`,
  description:
    `${CLINIC_NAME} is an ENT and allergy care centre in Agartala, Tripura for consultation, daycare procedures, and ENT surgery. ENT laser is now available in Agartala. Specialist care for sinus surgery, vertigo treatment, asthma management, allergy testing, advanced coblation surgeries, and endoscopic procedures. ` +
    CLINIC_SCHEDULE_SUMMARY +
    ' Book appointment online.',
  keywords:
    'ENT doctor Agartala, ENT specialist Tripura, otolaryngologist Agartala, Dr Amlan Debbarma, Major Amlan, ENT surgeon Tripura Medical College, asthma treatment, allergy management, ENT laser Agartala, coblation surgery, turbinate reduction, Sunday ENT Agartala, Wednesday closed',
  ogImage: IMAGES.CLINIC_LOGO,
};

const seoPages: Record<string, SEOData> = {
  '/': {
    title: `${CLINIC_NAME} | ENT Specialist in Agartala, Tripura`,
    description:
      `Book an appointment at ${CLINIC_NAME}, an ENT and allergy care centre in Agartala for consultation, daycare procedures, and ENT surgery, with Major Amlan Debbarma, MBBS, MS ENT (Gold Medalist), Army Medical Corps (Retd.). ENT laser is now available in Agartala. Specialist in sinus surgery, vertigo treatment, asthma management, allergy testing, and advanced coblation surgeries. ` +
      CLINIC_SCHEDULE_SUMMARY,
    keywords:
      'ENT doctor Agartala, book ENT appointment Tripura, Dr Amlan Debbarma ENT, Major Amlan, otolaryngologist Agartala, ENT specialist Tripura Medical College, sinus doctor Agartala, vertigo treatment Tripura, asthma treatment, allergy management, ENT laser Agartala, coblation surgery Agartala, turbinate reduction, Sunday ENT Agartala, Wednesday closed, MS ENT Gold Medalist',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/',
  },
  '/home': {
    title: `${CLINIC_NAME} | ENT Specialist in Agartala, Tripura`,
    description:
      `Book an appointment at ${CLINIC_NAME}, an ENT and allergy care centre in Agartala for consultation, daycare procedures, and ENT surgery, with Major Amlan Debbarma, MBBS, MS ENT (Gold Medalist), Army Medical Corps (Retd.). ENT laser is now available in Agartala. Specialist in sinus surgery, vertigo treatment, asthma management, allergy testing, and advanced coblation surgeries. ` +
      CLINIC_SCHEDULE_SUMMARY,
    keywords:
      'ENT doctor Agartala, book ENT appointment Tripura, Dr Amlan Debbarma ENT, Major Amlan, otolaryngologist Agartala, ENT specialist Tripura Medical College, sinus doctor Agartala, vertigo treatment Tripura, asthma treatment, allergy management, ENT laser Agartala, coblation surgery Agartala, turbinate reduction, Sunday ENT Agartala, Wednesday closed, MS ENT Gold Medalist',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/', // Same canonical as / - tells Google this is duplicate
  },
  '/about': {
    title:
      'About Dr. (Major) Amlan Debbarma - ENT, Head & Neck Surgeon and Allergy Specialist | Tripura Medical College',
    description: `Learn about Dr. (Major) Amlan Debbarma, MBBS, MS ENT (Gold Medalist), Army Medical Corps (Retd.) officer at ${CLINIC_NAME}, an ENT and allergy care centre in Agartala for consultation, daycare procedures, and ENT surgery. ENT, Head & Neck Surgeon and Allergy Specialist at Tripura Medical College. Specialist in endoscopic surgery, vertigo treatment, ENT laser, and advanced coblation surgeries.`,
    keywords:
      'Dr Amlan Debbarma biography, ENT Head Neck Surgeon Tripura Medical College, MS ENT Gold Medalist Agartala, Allergy Specialist Agartala, Army Medical Corps ENT, otolaryngologist background Tripura, ENT doctor qualifications Agartala, ENT laser Agartala, coblation surgery specialist',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/about',
  },
  '/contact': {
    title: `Contact ${CLINIC_NAME} Agartala | Book Appointment Tripura`,
    description:
      `Contact ${CLINIC_NAME} in Agartala, Tripura. Located at Capital pathlab, in between Sankar Chowmuhani and Bijoykumar Chowmuhani, near Lenskart. Call +91 6033521499 for appointments. ` +
      CLINIC_SCHEDULE_SUMMARY,
    keywords:
      'ENT care Agartala contact, Dr Amlan Debbarma phone number, Major Amlan ENT, ENT appointment Tripura, Capital Pathlab ENT Agartala, Sankar Chowmuhani, Bijoykumar Chowmuhani, Lenskart Agartala ENT, consultation hours Agartala, Sunday ENT Agartala, Wednesday closed',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/contact',
  },
  '/appointment': {
    title: `Book ENT Appointment Online - ${CLINIC_NAME} | ₹500 Consultation`,
    description:
      `Book an online appointment at ${CLINIC_NAME} with Major Amlan Debbarma in Agartala, Tripura. ₹500 consultation fee payable during your visit. ` +
      CLINIC_SCHEDULE_SUMMARY +
      /* PRESERVED: ' Secure online payment.' */ ' Payment collected during your visit.',
    keywords:
      'book ENT appointment online Agartala, ENT consultation fee Tripura, Dr Amlan Debbarma appointment, Major Amlan appointment, online ENT booking Agartala, ENT doctor appointment Tripura, Sunday ENT Agartala',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/appointment',
  },
  '/privacy-policy': {
    title: `Privacy Policy & Terms - ${CLINIC_NAME} Agartala`,
    description:
      `Privacy policy, terms & conditions, and refund policy for ${CLINIC_NAME}, Agartala, Tripura. Patient data protection and appointment policies. Consultation hours: ` +
      CLINIC_SCHEDULE_SUMMARY,
    keywords:
      'ENT privacy policy Agartala, Dr Amlan Debbarma terms conditions, patient data protection Tripura, ENT appointment refund policy, consultation hours Agartala, Sunday ENT Agartala, Wednesday closed',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/privacy-policy',
  },
  '/faq': {
    title: `FAQ - ${CLINIC_NAME} Agartala | Common Questions Answered`,
    description:
      `Frequently asked questions about ${CLINIC_NAME} in Agartala, Tripura. Find answers about consultation fees, consultation hours (` +
      CLINIC_SCHEDULE_SUMMARY +
      '), booking appointments online with payment during your visit, and ENT treatments.',
    keywords:
      'ENT FAQ Agartala, Dr Amlan Debbarma questions, ENT consultation fees Tripura, book online pay during visit, consultation hours Agartala, Sunday ENT Agartala, Wednesday closed, ENT appointment booking, ENT treatment questions',
    canonicalUrl: 'https://www.dr-major-amlan-ent.in/faq',
  },
};

export const useSEO = (customSEO?: Partial<SEOData>) => {
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const pageSEO = seoPages[currentPath] || defaultSEO;
    const finalSEO = {...pageSEO, ...customSEO};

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
    updateMetaTag(
      'og:image',
      finalSEO.ogImage || defaultSEO.ogImage!,
      'property',
    );
    updateMetaTag(
      'og:url',
      finalSEO.canonicalUrl ||
        `https://www.dr-major-amlan-ent.in${currentPath}`,
      'property',
    );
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
      finalSEO.ogImage || defaultSEO.ogImage!,
      'name',
    );

    // Additional SEO tags
    updateMetaTag('robots', 'index, follow', 'name');
    updateMetaTag('author', 'Dr. (Major) Amlan Debbarma', 'name');
    updateMetaTag('geo.region', 'IN-TR', 'name');
    updateMetaTag('geo.placename', 'Agartala, Tripura', 'name');
    updateMetaTag('geo.position', '23.838351;91.270935', 'name');
    updateMetaTag('ICBM', '23.838351, 91.270935', 'name');

    // Canonical URL
    updateCanonicalLink(
      finalSEO.canonicalUrl ||
        `https://www.dr-major-amlan-ent.in${currentPath}`,
    );

    // JSON-LD Structured Data
    updateStructuredData(finalSEO, currentPath);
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

const updateStructuredData = (seo: SEOData, currentPath: string) => {
  // Remove existing structured data
  const existingScript = document.querySelector(
    'script[type="application/ld+json"]',
  );
  if (existingScript) {
    existingScript.remove();
  }

  let structuredData;

  if (currentPath === '/' || currentPath === '/home') {
    // Medical Organization + Doctor schema for homepage
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalOrganization',
          '@id': 'https://www.dr-major-amlan-ent.in/#organization',
          name: CLINIC_NAME,
          url: 'https://www.dr-major-amlan-ent.in/',
          logo: {
            '@type': 'ImageObject',
            url: IMAGES.CLINIC_LOGO,
            width: 1254,
            height: 1254,
          },
          image: IMAGES.DOCTOR_PHOTO_ORIGINAL,
          description: `${CLINIC_NAME} is an ENT and allergy care centre in Agartala, Tripura for consultation, daycare procedures, and ENT surgery, providing comprehensive ear, nose, throat, head and neck, allergy treatments, ENT laser, and advanced coblation surgeries. ENT laser is now available in Agartala. Consultation hours: Monday, Tuesday, Thursday and Friday 6:00 PM to 8:30 PM; Saturday 6:00 PM to 8:30 PM except the 2nd and 4th Saturday; Sunday 10:30 AM to 1:30 PM. Closed every Wednesday and on the 2nd and 4th Saturday of each month.`,
          address: {
            '@type': 'PostalAddress',
            streetAddress:
              'Capital pathlab, in between Sankar Chowmuhani and Bijoykumar Chowmuhani, near Lenskart',
            addressLocality: 'Agartala',
            addressRegion: 'Tripura',
            postalCode: '799001',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 23.838351,
            longitude: 91.270935,
          },
          telephone: '+91-6033521499',
          email: 'debbarmaamlan@gmail.com',
          openingHours: [
            'Mo 18:00-20:30',
            'Tu 18:00-20:30',
            'Th 18:00-20:30',
            'Fr 18:00-20:30',
            'Su 10:30-13:30',
          ],
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
              opens: '18:00',
              closes: '20:30',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: 'Sunday',
              opens: '10:30',
              closes: '13:30',
            },
          ],
          medicalSpecialty: 'Otolaryngology',
          priceRange: '₹₹',
        },
        {
          '@type': 'Physician',
          '@id': 'https://www.dr-major-amlan-ent.in/#doctor',
          name: 'Dr. (Major) Amlan Debbarma',
          givenName: 'Amlan',
          familyName: 'Debbarma',
          honorificPrefix: 'Dr.',
          honorificSuffix: 'MBBS, MS ENT (Gold Medalist)',
          url: 'https://www.dr-major-amlan-ent.in/about',
          image: IMAGES.DOCTOR_PHOTO_ORIGINAL,
          jobTitle: 'ENT Surgeon',
          description:
            'MBBS, MS ENT (Gold Medalist), Army Medical Corps (Retd.), Endoscopic and Microscopic ENT surgeon at Tripura Medical College',
          medicalSpecialty: [
            'Otolaryngology',
            'Endoscopic Surgery',
            'Vertigo Treatment',
            'Allergy Testing',
            'Asthma Management',
            'Coblation Surgery',
            'ENT Laser',
          ],
          alumniOf: 'Tripura Medical College',
          memberOf: {
            '@type': 'MedicalOrganization',
            name: 'Tripura Medical College',
          },
          worksFor: {
            '@id': 'https://www.dr-major-amlan-ent.in/#organization',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress:
              'Capital pathlab, in between Sankar Chowmuhani and Bijoykumar Chowmuhani, near Lenskart',
            addressLocality: 'Agartala',
            addressRegion: 'Tripura',
            postalCode: '799001',
            addressCountry: 'IN',
          },
          telephone: '+91-6033521499',
          email: 'debbarmaamlan@gmail.com',
        },
        {
          '@type': 'WebSite',
          '@id': 'https://www.dr-major-amlan-ent.in/#website',
          name: CLINIC_NAME,
          url: 'https://www.dr-major-amlan-ent.in/',
        },
      ],
    };
  } else if (currentPath === '/faq') {
    // FAQPage schema for FAQ page
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: seo.title,
      description: seo.description,
      url: 'https://www.dr-major-amlan-ent.in/faq',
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
              CLINIC_SCHEDULE_SUMMARY +
              ' Online booking available on open days.',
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
            text: 'Yes, Major Amlan Debbarma is specially trained in asthma and allergy management. We offer comprehensive allergy testing including skin prick tests and serum-specific IgE testing, along with customized immunotherapy for long-term relief from allergic conditions and asthma management.',
          },
        },
      ],
      about: {
        '@type': 'MedicalOrganization',
        name: CLINIC_NAME,
      },
    };
  } else {
    // Basic WebPage schema for other pages
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seo.title,
      description: seo.description,
      url: `https://www.dr-major-amlan-ent.in${currentPath}`,
      isPartOf: {
        '@type': 'WebSite',
        name: CLINIC_NAME,
        url: 'https://www.dr-major-amlan-ent.in/',
      },
      about: {
        '@type': 'MedicalOrganization',
        name: CLINIC_NAME,
      },
    };
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(structuredData);
  document.head.appendChild(script);
};
