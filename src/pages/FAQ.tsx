import React, {useState} from 'react';
import {useTheme} from '@/hooks/useTheme';
import {useSEO} from '@/hooks/useSEO';

import {IMAGES} from '@/constants/images';
import {
  CLINIC_HOURS_EVENING,
  CLINIC_HOURS_SUNDAY,
} from '@/constants/clinicSchedule';

const logo = IMAGES.CLINIC_LOGO;

interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
  category: string;
}

export const FAQ = (): React.JSX.Element => {
  const {actualTheme} = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useSEO();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';
  const borderColor =
    actualTheme === 'light' ? 'border-gray-200' : 'border-gray-700';
  const hoverBg =
    actualTheme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-gray-700';

  const faqData: FAQItem[] = [
    {
      question: 'What ENT conditions do you treat?',
      answer: (
        <div>
          <p className="mb-2">We provide comprehensive ENT care including:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Ear infections, hearing loss, tinnitus, and vertigo</li>
            <li>Nasal congestion, sinusitis, and allergies</li>
            <li>Throat infections, tonsillitis, and voice disorders</li>
            <li>
              ENT laser, now available in Agartala, and advanced Coblation
              surgeries (tonsil, adenoid, turbinate, polyp, sleep apnea
              surgeries)
            </li>
            <li>Asthma management and respiratory ENT conditions</li>
            <li>Endoscopic sinus surgery and microscopic ear procedures</li>
            <li>Allergy testing and immunotherapy treatment</li>
          </ul>
        </div>
      ),
      category: 'Services',
    },
    {
      question: 'What are the consultation fees and payment options?',
      answer: (
        <div>
          <p className="mb-2">
            <strong>Consultation Fee:</strong> ₹500 (Fixed)
          </p>
          {/* PRESERVED PhonePe wording:
          <p className="mb-2">
            <strong>Payment Methods:</strong> Online payment via PhonePe (UPI,
            Credit/Debit Cards, Net Banking)
          </p>
          <p className="mb-2">
            <strong>Payment:</strong> The consultation fee will be collected at
            the clinic during your visit. Online payment via PhonePe is
            temporarily unavailable.
          </p>
          */}
          <p className="mb-2">
            <strong>Payment:</strong> Book your slot online; the ₹500
            consultation fee is payable during your visit.
          </p>
        </div>
      ),
      category: 'Fees',
    },
    {
      question: 'What are the consultation hours?',
      answer: (
        <div>
          <p className="mb-2">
            <strong>Evening consultation:</strong> {CLINIC_HOURS_EVENING}{' '}
            (Monday, Tuesday, Thursday, Friday, and Saturdays except 2nd &amp;
            4th)
          </p>
          <p className="mb-2">
            <strong>Sunday:</strong> {CLINIC_HOURS_SUNDAY} (online booking
            available)
          </p>
          <p className="mb-2">
            <strong>Closed:</strong> Every Wednesday; 2nd &amp; 4th Saturday of
            each month
          </p>
        </div>
      ),
      category: 'Timings',
    },
    {
      question: 'How do I book an appointment?',
      answer: (
        <div>
          <p className="mb-2">
            {/* PRESERVED: 10 online slots available per day. */}
            <strong>Online Booking:</strong> Visit our Appointment page and fill
            the booking form. Online booking is open. Book online and pay during
            your visit — you will receive a confirmation receipt after booking;
            the consultation fee is collected during your visit.
          </p>
          <p className="mb-2">
            {/* PRESERVED: 10 additional offline slots available. */}
            <strong>Offline Booking:</strong> Walk in during consultation hours.
            Offline slots are handled at the counter.
          </p>
          <p className="mb-2">
            <strong>Contact:</strong> Call +91 6033521499 or WhatsApp +91
            6033521499 for assistance.
          </p>
        </div>
      ),
      category: 'Booking',
    },
    {
      question: 'What payment methods are accepted?',
      answer: (
        <div>
          {/* PRESERVED PhonePe payment methods:
          <p className="mb-2">
            We accept secure online payments through PhonePe payment gateway:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>UPI (Google Pay, PhonePe, Paytm, etc.)</li>
            <li>Credit Cards (Visa, Mastercard, Amex, RuPay)</li>
            <li>Debit Cards (All major banks)</li>
            <li>Net Banking</li>
          </ul>
          <p className="mt-2 text-sm">
            All payments are processed securely through PhonePe, an
            RBI-authorized payment gateway with PCI DSS compliance. We do not
            store any card or bank details.
          </p>
          <p className="mb-2">
            For online bookings, the ₹500 consultation fee is payable at the
            clinic location during your visit.
          </p>
          <p className="text-sm">
            Online payment through PhonePe (UPI, cards, and net banking) is
            temporarily unavailable and will be restored when the payment
            gateway is back online.
          </p>
          */}
          <p className="mb-2">
            <strong>Book online, pay during your visit:</strong> Online bookings
            reserve your slot. The ₹500 consultation fee is collected at the
            counter during your visit. No online card or bank payment is taken
            on this website.
          </p>
          <p className="text-sm">
            You may pay the consultation fee during your visit by cash or other
            methods accepted at the counter.
          </p>
        </div>
      ),
      category: 'Payment',
    },
    {
      question: 'How long does a consultation typically take?',
      answer: (
        <div>
          <p className="mb-2">
            A typical consultation takes approximately{' '}
            <strong>15-20 minutes</strong>, depending on the complexity of your
            condition.
          </p>
          <p className="mb-2">This includes:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Medical history review</li>
            <li>Physical examination</li>
            <li>Diagnosis and treatment plan discussion</li>
            <li>Prescription and follow-up instructions</li>
          </ul>
          <p className="mt-2">
            For procedures requiring endoscopy or detailed examination,
            additional time may be needed.
          </p>
        </div>
      ),
      category: 'Consultation',
    },
    {
      question: 'Do you treat children?',
      answer: (
        <div>
          <p className="mb-2">
            Yes, we provide ENT care for patients of all ages, including
            children.
          </p>
          <p className="mb-2">Common pediatric ENT conditions we treat:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Ear infections and hearing problems</li>
            <li>Tonsillitis and adenoid issues</li>
            <li>Nasal congestion and allergies</li>
            <li>Throat infections</li>
          </ul>
          <p className="mt-2">
            Parents/guardians must accompany children during consultations.
          </p>
        </div>
      ),
      category: 'Services',
    },
    {
      question: 'Do I need a referral from another doctor?',
      answer: (
        <div>
          <p className="mb-2">
            <strong>No referral is required.</strong> You can directly book an
            appointment with us for any ENT-related concerns.
          </p>
          <p className="mb-2">
            However, if you have been referred by another doctor, please bring:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Referral letter or prescription</li>
            <li>Previous medical reports and test results</li>
            <li>List of current medications</li>
          </ul>
          <p className="mt-2">
            This helps us provide more comprehensive and informed care.
          </p>
        </div>
      ),
      category: 'General',
    },
    {
      question: 'Do you provide asthma and allergy management?',
      answer: (
        <div>
          <p className="mb-2">
            <strong>
              Yes, Dr. (Major) Amlan Debbarma is specially trained in asthma and
              allergy management.
            </strong>
          </p>
          <p className="mb-2">
            Our comprehensive allergy and asthma services include:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>
              <strong>Skin prick tests</strong> for allergen identification
            </li>
            <li>
              <strong>Serum-specific IgE testing</strong> for detailed allergy
              profiling
            </li>
            <li>
              <strong>Customized immunotherapy</strong> for long-term relief
            </li>
            <li>
              <strong>Asthma management</strong> and respiratory ENT care
            </li>
            <li>Environmental allergy counseling</li>
          </ul>
          <p className="mt-2">
            We focus on identifying specific triggers and providing tailored
            treatment plans for lasting relief from allergic conditions and
            asthma.
          </p>
        </div>
      ),
      category: 'Services',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex grow items-center justify-center px-4 py-6 md:py-12 lg:px-8"
        role="main">
        <section className="w-full max-w-5xl">
          <header className="flex flex-col items-center justify-center py-5">
            <div
              className={`mb-6 flex shrink-0 items-center justify-center rounded-2xl bg-white p-3 shadow-lg`}>
              <img
                src={logo}
                alt="Major Amlan's ENT & Allergy Care Logo"
                className="h-40 w-40 object-contain"
                width="160"
                height="160"
                loading="lazy"
              />
            </div>
            <h1
              className={`relative mb-6 inline-block text-4xl font-bold tracking-wide ${textColor}`}>
              Frequently Asked Questions
              <span className="absolute right-0 -bottom-1 h-1 w-1/2 rounded bg-yellow-400"></span>
            </h1>
            <p className={`text-center text-lg ${textSecondary}`}>
              Find answers to common questions about Major Amlan&apos;s ENT
              &amp; Allergy Care, services, and appointments
            </p>
          </header>

          <article
            className={`overflow-hidden rounded-2xl ${bgColor} shadow-xl`}>
            <div className="space-y-2 p-8 md:p-12">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className={`border-b ${borderColor} last:border-b-0`}>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className={`flex w-full items-center justify-between rounded-md py-4 text-left ${hoverBg} transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none`}
                    aria-expanded={openIndex === index}
                    aria-controls={`faq-answer-${index}`}>
                    <h2
                      id={`faq-question-${index}`}
                      className={`text-lg font-semibold ${textColor} pr-4`}>
                      {faq.question}
                    </h2>
                    <i
                      className={`fa-solid ${openIndex === index ? 'fa-chevron-up' : 'fa-chevron-down'} ${textColor} transition-transform duration-200`}
                      aria-hidden="true"></i>
                  </button>
                  {openIndex === index && (
                    <div
                      id={`faq-answer-${index}`}
                      className={`pb-4 ${textSecondary}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}>
                      {typeof faq.answer === 'string' ? (
                        <p>{faq.answer}</p>
                      ) : (
                        faq.answer
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>

          <div className={`mt-8 text-center ${textSecondary}`}>
            <p className="mb-4">Still have questions?</p>
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <a
                href="tel:+916033521499"
                className="rounded-md font-semibold text-blue-600 hover:text-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none">
                Call: +91 6033521499
              </a>
              <span className="hidden sm:inline">|</span>
              <a
                href="https://wa.me/916033521499"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md font-semibold text-blue-600 hover:text-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none">
                WhatsApp: +91 6033521499
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
