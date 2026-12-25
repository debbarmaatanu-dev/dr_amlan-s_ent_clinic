import React from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {
  CLINIC_CONSULTATION_FEE,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_E164,
  DOCTOR_NAME,
} from '@/constants/clinicInfo';
import {CLINIC_SCHEDULE_SUMMARY} from '@/constants/clinicSchedule';
import {getServiceBySlug} from '@/constants/services';
import {useSEO} from '@/hooks/useSEO';
import {useTheme} from '@/hooks/useTheme';
import {NotFound} from '@/pages/NotFound';

export const ServiceDetail = (): React.JSX.Element => {
  const {slug = ''} = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFound />;

  return <ServiceContent slug={slug} />;
};

const ServiceContent = ({slug}: {slug: string}): React.JSX.Element => {
  const service = getServiceBySlug(slug)!;
  const navigate = useNavigate();
  const {actualTheme} = useTheme();

  useSEO();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';

  const handleAppointmentPress = () => {
    void navigate('/appointment');
    scrollTo(0, 0);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex grow justify-center px-4 py-6 md:py-12 lg:px-8"
        role="main">
        <article className="w-full max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className={`mb-4 text-sm ${textSecondary}`}>
            <Link to="/" className="text-blue-600 hover:underline">
              Home
            </Link>
            {' / '}
            <Link to="/services" className="text-blue-600 hover:underline">
              Services
            </Link>
            {' / '}
            <span aria-current="page">{service.name}</span>
          </nav>

          <header className="mb-8">
            <h1 className={`mb-4 text-3xl font-bold md:text-4xl ${textColor}`}>
              {service.heading}
            </h1>
            <p className={`text-lg ${textSecondary}`}>{service.intro}</p>
          </header>

          <div className={`rounded-2xl ${bgColor} p-8 shadow-xl`}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <section aria-labelledby="conditions-heading">
                <h2
                  id="conditions-heading"
                  className={`mb-3 text-2xl font-bold ${textColor}`}>
                  Conditions treated
                </h2>
                <ul className={`list-disc space-y-1 pl-5 ${textSecondary}`}>
                  {service.conditions.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="procedures-heading">
                <h2
                  id="procedures-heading"
                  className={`mb-3 text-2xl font-bold ${textColor}`}>
                  Tests and procedures
                </h2>
                <ul className={`list-disc space-y-1 pl-5 ${textSecondary}`}>
                  {service.procedures.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            <section aria-labelledby="questions-heading" className="mt-8">
              <h2
                id="questions-heading"
                className={`mb-3 text-2xl font-bold ${textColor}`}>
                Common questions
              </h2>
              {service.questions.map(item => (
                <div key={item.question} className="mb-4">
                  <h3 className={`font-semibold ${textColor}`}>
                    {item.question}
                  </h3>
                  <p className={textSecondary}>{item.answer}</p>
                </div>
              ))}
            </section>

            <section
              aria-labelledby="visit-heading"
              className="mt-8 border-t border-gray-200 pt-6">
              <h2
                id="visit-heading"
                className={`mb-3 text-2xl font-bold ${textColor}`}>
                Visit the clinic
              </h2>
              <p className={`mb-2 ${textSecondary}`}>
                Consultation with {DOCTOR_NAME}. Fee: {CLINIC_CONSULTATION_FEE},
                paid at the clinic during your visit.
              </p>
              <p className={`mb-2 ${textSecondary}`}>
                {CLINIC_SCHEDULE_SUMMARY}
              </p>
              <p className={`mb-6 ${textSecondary}`}>
                Phone and WhatsApp:{' '}
                <a
                  href={`tel:${CLINIC_PHONE_E164}`}
                  className="text-blue-600 hover:text-blue-800">
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </p>
              <button
                type="button"
                className="w-fit cursor-pointer rounded-md bg-blue-600 px-6 py-3 text-white shadow-md transition-transform duration-180 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none active:scale-95"
                onClick={handleAppointmentPress}>
                Make an Appointment
              </button>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
};
