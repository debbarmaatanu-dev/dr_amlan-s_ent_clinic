/**
 * ENT service pages. Content uses only facts already published on this site
 * (services section, About page, FAQ). Have the doctor review any change to
 * this medical copy before it goes live.
 */

export interface ServiceQuestion {
  question: string;
  answer: string;
}

export interface ClinicService {
  slug: string;
  name: string;
  /** Page H1 */
  heading: string;
  /** Meta title */
  title: string;
  /** Meta description, about 150 characters */
  description: string;
  keywords: string;
  intro: string;
  conditions: string[];
  procedures: string[];
  questions: ServiceQuestion[];
}

export const CLINIC_SERVICES: ClinicService[] = [
  {
    slug: 'allergy-testing-immunotherapy',
    name: 'Allergy Testing & Immunotherapy',
    heading: 'Allergy Testing and Immunotherapy in Agartala',
    title: 'Allergy Testing & Immunotherapy in Agartala | Major Amlan',
    description:
      'Skin prick test, serum-specific IgE testing, and customized immunotherapy in Agartala with Dr. (Major) Amlan Debbarma, trained in allergy management.',
    keywords:
      'allergy test Agartala, allergy doctor Agartala, skin prick test Agartala, serum specific IgE test Tripura, allergy immunotherapy Agartala, asthma doctor Agartala',
    intro:
      'Dr. (Major) Amlan Debbarma is trained in asthma and allergy management. The clinic offers allergy testing and customized immunotherapy for long-term relief from allergic conditions.',
    conditions: [
      'Allergic conditions of the nose and airways',
      'Asthma (asthma management)',
      'Recurring allergy symptoms that need a cause identified',
    ],
    procedures: [
      'Skin prick test',
      'Serum-specific IgE testing',
      'Customized immunotherapy',
    ],
    questions: [
      {
        question: 'Is allergy testing available in Agartala?',
        answer:
          "Yes. Major Amlan's ENT & Allergy Care offers skin prick tests and serum-specific IgE testing in Agartala.",
      },
      {
        question: 'What is immunotherapy?',
        answer:
          'Immunotherapy is a customized long-term treatment for allergic conditions. The doctor decides whether it suits you after testing and consultation.',
      },
    ],
  },
  {
    slug: 'ent-laser-coblation-surgery',
    name: 'ENT Laser & Coblation Surgery',
    heading: 'ENT Laser and Coblation Surgery in Agartala',
    title: 'ENT Laser & Coblation Surgery in Agartala | Major Amlan',
    description:
      'ENT laser is now available in Agartala, with coblation care for tonsil, adenoid, turbinate, nasal polyp, and sleep apnea procedures.',
    keywords:
      'ENT laser Agartala, coblation surgery Agartala, tonsil surgery Agartala, adenoid surgery Tripura, turbinate reduction Agartala, nasal polyp surgery Agartala, sleep apnea surgery Tripura',
    intro:
      "ENT laser is now available in Agartala at Major Amlan's ENT & Allergy Care, along with advanced coblation surgeries for common nose and throat problems.",
    conditions: [
      'Enlarged tonsils and adenoids',
      'Enlarged turbinates (blocked nose)',
      'Nasal polyps',
      'Sleep apnea',
    ],
    procedures: [
      'ENT laser procedures',
      'Coblation tonsil and adenoid procedures',
      'Turbinate reduction',
      'Nasal polyp procedures',
    ],
    questions: [
      {
        question: 'Is ENT laser available in Agartala?',
        answer:
          "Yes. ENT laser is now available in Agartala at Major Amlan's ENT & Allergy Care.",
      },
      {
        question: 'Which procedures use coblation?',
        answer:
          'The clinic offers coblation care for tonsil, adenoid, turbinate, nasal polyp, and sleep apnea procedures. The doctor advises whether a procedure is needed after examination.',
      },
    ],
  },
  {
    slug: 'sinus-nasal-endoscopy',
    name: 'Sinus & Nasal Endoscopy',
    heading: 'Sinus Treatment and Nasal Endoscopy in Agartala',
    title: 'Sinus Treatment & Nasal Endoscopy in Agartala | Major Amlan',
    description:
      'Care for sinusitis, nasal congestion, and nasal polyps in Agartala, including nasal endoscopy and endoscopic nasal surgery by Dr. (Major) Amlan Debbarma.',
    keywords:
      'sinus doctor Agartala, sinusitis treatment Agartala, nasal endoscopy Agartala, endoscopic sinus surgery Tripura, blocked nose treatment Agartala',
    intro:
      'Dr. (Major) Amlan Debbarma is an otolaryngologist specializing in sinus disorders and endoscopic nasal surgery.',
    conditions: [
      'Sinusitis and sinus disorders',
      'Nasal congestion',
      'Nasal polyps',
    ],
    procedures: [
      'Nasal endoscopy',
      'Endoscopic sinus surgery',
      'Endoscopic nasal surgery',
    ],
    questions: [
      {
        question: 'Do you treat sinusitis?',
        answer:
          'Yes. The clinic treats sinusitis, nasal congestion, and nasal polyps, and offers nasal endoscopy and endoscopic sinus surgery.',
      },
      {
        question: 'Do I need a referral for nasal endoscopy?',
        answer:
          'No referral is required. Book an appointment directly and bring any previous reports.',
      },
    ],
  },
  {
    slug: 'ear-hearing-care',
    name: 'Ear & Hearing Care',
    heading: 'Ear and Hearing Care in Agartala',
    title: 'Ear Doctor in Agartala | Ear & Hearing Care | Major Amlan',
    description:
      'Care for ear infections, hearing loss, and tinnitus in Agartala, including endoscopic and microscopic ear surgery by Dr. (Major) Amlan Debbarma.',
    keywords:
      'ear doctor Agartala, ear specialist Agartala, ear infection treatment Agartala, hearing loss doctor Tripura, tinnitus treatment Agartala, ear surgery Agartala',
    intro:
      'The clinic provides assessment and treatment of ear problems for adults and children, including endoscopic and microscopic ear surgeries.',
    conditions: [
      'Ear infections',
      'Hearing loss',
      'Tinnitus (ringing in the ears)',
    ],
    procedures: [
      'Ear examination and assessment',
      'Microscopic ear procedures',
      'Endoscopic and microscopic ear surgeries',
    ],
    questions: [
      {
        question: 'Do you treat children with ear problems?',
        answer:
          'Yes. The clinic treats ear infections and hearing problems in children. A parent or guardian must accompany the child.',
      },
      {
        question: 'Is ear surgery available?',
        answer:
          'Yes. Dr. (Major) Amlan Debbarma performs endoscopic and microscopic ear surgeries when needed.',
      },
    ],
  },
  {
    slug: 'vertigo-balance-disorders',
    name: 'Vertigo & Balance Disorders',
    heading: 'Vertigo and Balance Disorder Treatment in Agartala',
    title: 'Vertigo Treatment in Agartala | Major Amlan',
    description:
      'Neurotological examination and treatment for dizziness, balance disorders, and vertigo in Agartala with Dr. (Major) Amlan Debbarma.',
    keywords:
      'vertigo doctor Agartala, vertigo treatment Agartala, dizziness doctor Tripura, balance disorder treatment Agartala',
    intro:
      'The clinic offers a comprehensive neurotological examination and treatment for patients with dizziness, balance disorders, and vertigo.',
    conditions: ['Vertigo', 'Dizziness', 'Balance disorders'],
    procedures: ['Neurotological examination', 'Vertigo and balance treatment'],
    questions: [
      {
        question: 'Can an ENT doctor treat vertigo?',
        answer:
          'Yes. Many causes of vertigo are related to the inner ear. Dr. (Major) Amlan Debbarma examines and treats vertigo and balance disorders.',
      },
    ],
  },
  {
    slug: 'throat-tonsil-voice-care',
    name: 'Throat, Tonsil & Voice Care',
    heading: 'Throat, Tonsil and Voice Care in Agartala',
    title: 'Throat & Tonsil Treatment in Agartala | Major Amlan',
    description:
      'Care for throat infections, tonsillitis, adenoid problems, and voice disorders in Agartala, including laryngoscopy and adenotonsillectomy.',
    keywords:
      'throat doctor Agartala, tonsillitis treatment Agartala, tonsil surgery Tripura, adenoid treatment Agartala, voice disorder doctor Agartala, laryngoscopy Agartala',
    intro:
      'Dr. (Major) Amlan Debbarma, ENT, Head & Neck Surgeon, treats throat, tonsil, and voice problems for adults and children.',
    conditions: [
      'Throat infections',
      'Tonsillitis',
      'Adenoid problems in children',
      'Voice disorders',
    ],
    procedures: [
      'Laryngoscopy',
      'Adenotonsillectomy',
      'Head and neck surgeries',
    ],
    questions: [
      {
        question: 'Do you treat tonsillitis in children?',
        answer:
          'Yes. The clinic treats tonsillitis, adenoid issues, and throat infections in children.',
      },
    ],
  },
];

export const getServiceBySlug = (slug: string): ClinicService | undefined =>
  CLINIC_SERVICES.find(service => service.slug === slug);
