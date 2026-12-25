import React from 'react';
import {Link} from 'react-router-dom';
import {CLINIC_SERVICES} from '@/constants/services';
import {useSEO} from '@/hooks/useSEO';
import {useTheme} from '@/hooks/useTheme';

export const Services = (): React.JSX.Element => {
  const {actualTheme} = useTheme();

  useSEO();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex grow justify-center px-4 py-6 md:py-12 lg:px-8"
        role="main">
        <section className="w-full max-w-7xl">
          <header className="flex flex-col items-center justify-center py-5 text-center">
            <h1
              className={`relative mb-6 inline-block text-4xl font-bold tracking-wide ${textColor}`}>
              ENT Services in Agartala
              <span className="absolute right-0 -bottom-1 h-1 w-1/2 rounded bg-yellow-400"></span>
            </h1>
            <p className={`max-w-3xl text-lg ${textSecondary}`}>
              Ear, nose, throat, head and neck, and allergy care at Major
              Amlan&apos;s ENT &amp; Allergy Care, led by Dr. (Major) Amlan
              Debbarma, MBBS, MS ENT (Gold Medalist).
            </p>
          </header>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_SERVICES.map(service => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className={`block h-full rounded-xl ${bgColor} p-8 shadow-lg transition-transform duration-180 hover:shadow-xl focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:outline-none active:scale-95`}>
                  <h2 className="mb-3 text-2xl font-bold text-blue-600">
                    {service.name}
                  </h2>
                  <p className={textSecondary}>{service.intro}</p>
                  <span className="mt-4 inline-block font-medium text-blue-600 underline">
                    Learn more
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};
