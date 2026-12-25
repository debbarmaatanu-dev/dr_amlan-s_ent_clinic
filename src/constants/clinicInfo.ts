/**
 * Clinic identity — single source of truth for name, address, phone, and map
 * data. These values must match the clinic's Google Business Profile exactly
 * (name, address wording, phone, pin). Update the profile and this file
 * together.
 */

export const SITE_URL = 'https://www.dr-major-amlan-ent.in';

export const CLINIC_NAME = "Major Amlan's ENT & Allergy Care";

/**
 * Always use the full form. A different doctor with the same name practises
 * nearby, so never use the bare "Dr Amlan Debbarma".
 */
export const DOCTOR_NAME = 'Dr. (Major) Amlan Debbarma';
export const DOCTOR_SHORT_NAME = 'Major Amlan';
export const DOCTOR_QUALIFICATIONS = 'MBBS, MS ENT (Gold Medalist)';
export const DOCTOR_SERVICE = 'Army Medical Corps (Retd.)';
export const DOCTOR_REGISTRATION = '00811 (TSMC)';

export const CLINIC_STREET_ADDRESS =
  'Capital Pathlab, near Lenskart, between Sankar Chowmuhani and Bijoy Kumar Chowmuhani, Krishna Nagar';
export const CLINIC_LOCALITY = 'Agartala';
export const CLINIC_REGION = 'Tripura';
export const CLINIC_POSTAL_CODE = '799001';
export const CLINIC_CITY_LINE = 'Agartala, West Tripura - 799001';
export const CLINIC_FULL_ADDRESS = `${CLINIC_STREET_ADDRESS}, ${CLINIC_CITY_LINE}`;

export const CLINIC_PHONE_DISPLAY = '+91 6033521499';
export const CLINIC_PHONE_E164 = '+916033521499';
export const CLINIC_PHONE_SCHEMA = '+91-6033521499';
export const CLINIC_EMAIL = 'debbarmaamlan@gmail.com';
export const CLINIC_CONSULTATION_FEE = '₹500';

/** Google Business Profile pin */
export const CLINIC_LATITUDE = 23.8383175;
export const CLINIC_LONGITUDE = 91.2732628;

/** Google Maps listing (CID of the clinic's Business Profile) */
export const CLINIC_MAPS_URL =
  'https://www.google.com/maps?cid=18442841581196584568';

export const CLINIC_FACEBOOK_URL =
  'https://www.facebook.com/profile.php?id=61583047875410';
