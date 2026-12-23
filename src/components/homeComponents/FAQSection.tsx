import type {ReactNode} from 'react';
import {useTheme} from '@/hooks/useTheme';
import {useNavigate} from 'react-router-dom';
import {ClinicScheduleSummaryText} from '@/components/ClinicScheduleSummaryText';

export const FAQSection = () => {
  const {actualTheme} = useTheme();
  const navigate = useNavigate();

  const bgColor = actualTheme === 'light' ? 'bg-gray-50' : 'bg-gray-700';
  const textColor = actualTheme === 'light' ? 'text-gray-700' : 'text-white';
  const cardBg = actualTheme === 'light' ? 'bg-white' : 'bg-gray-600';

  const quickFAQs: {
    question: string;
    answer: ReactNode;
    icon: string;
  }[] = [
    {
      question: 'What are the consultation hours?',
      answer: <ClinicScheduleSummaryText />,
      icon: 'fa-clock',
    },
    {
      question: 'What is the consultation fee?',
      // PRESERVED: answer: '₹500 (Fixed)',
      // PRESERVED PhonePe: '₹500 via secure online payment'
      answer: '₹500 (Fixed) — book online, pay during your visit',
      icon: 'fa-indian-rupee-sign',
    },
    {
      question: 'How to book an appointment?',
      // PRESERVED PhonePe: 'Book online with online payment, or walk-in'
      answer: 'Book online and pay during your visit, or walk in',
      icon: 'fa-calendar-check',
    },
  ];

  const handleViewAllFAQs = () => {
    void navigate('/faq');
    window.scrollTo(0, 0);
  };

  return (
    <section
      className={`${bgColor} py-16`}
      aria-labelledby="faq-section-heading">
      <div className="container mx-auto px-4">
        <header className="mb-12 text-center">
          <h2
            id="faq-section-heading"
            className={`text-3xl font-bold ${textColor} mb-4`}>
            Quick Answers
          </h2>
          <p className={`text-lg ${textColor} opacity-80`}>
            Common questions about Major Amlan&apos;s ENT &amp; Allergy Care
          </p>
        </header>

        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {quickFAQs.map((faq, index) => (
            <article
              key={index}
              className={`${cardBg} rounded-lg p-6 shadow-md`}>
              <div className="mb-4 flex items-center">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100"
                  aria-hidden="true">
                  <i
                    className={`fa-solid ${faq.icon} text-xl text-blue-600`}></i>
                </div>
              </div>
              <h3 className={`text-lg font-semibold ${textColor} mb-2`}>
                {faq.question}
              </h3>
              <p className={`${textColor} whitespace-pre-line opacity-80`}>
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleViewAllFAQs}
            type="button"
            className="cursor-pointer rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition-colors duration-200 hover:bg-blue-700 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:outline-none"
            aria-label="View all frequently asked questions">
            View All FAQs
            <i className="fa-solid fa-arrow-right ml-2" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </section>
  );
};
