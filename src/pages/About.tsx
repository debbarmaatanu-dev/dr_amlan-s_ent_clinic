import React, {useState} from 'react';
import {ClipLoader} from '@/components/ClipLoader';
import {useTheme} from '@/hooks/useTheme';
import {useSEO} from '@/hooks/useSEO';
import {IMAGES} from '@/constants/images';
import {CLINIC_SERVICES} from '@/constants/services';
import {Link} from 'react-router-dom';

const aboutPhoto = IMAGES.DOCTOR_PHOTO_ABOUT;

export const About = (): React.JSX.Element => {
  const [loading, setLoading] = useState(true);
  const {actualTheme} = useTheme();

  // SEO optimization for about page
  useSEO();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';
  const gradient =
    actualTheme === 'light'
      ? 'from-blue-100 via-blue-100 to-green-100'
      : 'from-blue-900 via-blue-950 to-green-900';

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex grow items-center justify-center px-4 py-6 md:py-12 lg:px-8"
        role="main">
        <section className="w-full max-w-7xl">
          <header className="flex flex-col items-center justify-center py-5">
            <h1
              className={`relative mb-6 inline-block text-4xl font-bold tracking-wide ${textColor}`}>
              About Dr. (Major) Amlan Debbarma
              <span className="absolute right-0 -bottom-1 h-1 w-1/2 rounded bg-yellow-400"></span>
            </h1>
          </header>
          <article
            className={`overflow-hidden rounded-2xl ${bgColor} shadow-xl`}>
            {/* Header Section - Split Design */}
            <div
              className={`grid grid-cols-1 bg-linear-to-br ${gradient} md:grid-cols-2`}>
              {/* Left Box - Image */}
              <div className="flex items-center justify-center p-8 md:p-12 lg:p-16">
                <div className="relative aspect-2/3 w-full max-w-md overflow-hidden rounded-3xl shadow-2xl">
                  {loading && (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-gray-100"
                      aria-label="Loading doctor image">
                      <ClipLoader size={40} color="#3B82F6" loading={loading} />
                    </div>
                  )}
                  <img
                    src={aboutPhoto}
                    alt="Dr. (Major) Amlan Debbarma, ENT surgeon in Agartala"
                    className={`h-full w-full object-cover transition-opacity duration-300 ${
                      loading ? 'opacity-0' : 'opacity-100'
                    }`}
                    onLoad={() => setLoading(false)}
                    loading="eager"
                    fetchPriority="high"
                    width={400}
                    height={600}
                    decoding="async"
                  />
                </div>
              </div>

              {/* Right Box - Text Content */}
              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <h2
                  className={`mb-3 cursor-text text-2xl font-bold ${textColor} md:text-3xl lg:text-4xl`}>
                  Dr. (Major) Amlan Debbarma
                  <span className="mt-1 block">Army Medical Corps (Retd.)</span>
                  <span className="mt-1 block">
                    ENT, Head &amp; Neck Surgeon and Allergy Specialist
                  </span>
                </h2>
                <p className="text-md mb-3 cursor-text font-semibold text-blue-600 md:text-lg">
                  MBBS, MS ENT (Gold Medalist), Endoscopic and Microscopic ENT
                  surgeon. Regn no: 00811 (TSMC)
                </p>
                <p
                  className={`mb-6 cursor-text text-base ${textSecondary} md:text-lg`}>
                  Dr. (Major) Amlan Debbarma is an otolaryngologist specializing
                  in sinus disorders, endoscopic nasal surgery,
                  adenotonsillectomy, head and neck surgeries, endoscopic and
                  microscopic ear surgeries, vertigo, allergy treatment, ENT
                  laser, and advanced coblation surgeries. With a wide range of
                  clinical experience, service was rendered in the Army Medical
                  Corps, including combat duties during counter-terrorism
                  operations in Jammu and Kashmir, along with medical care
                  provided to troops to keep them fighting fit in the Siachen
                  Glacier, the highest battlefield in the world. Currently
                  working as an ENT Surgeon at Tripura Medical College,
                  dedication remains focused on providing patient-centered,
                  evidence-based care for both adults and children. He consults
                  at Major Amlan&apos;s ENT &amp; Allergy Care, an ENT and
                  allergy care centre in Agartala for consultation, daycare
                  procedures, and ENT surgery.
                </p>
              </div>
            </div>
          </article>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <section
              className={`rounded-2xl ${bgColor} p-8 shadow-xl`}
              aria-labelledby="qualifications-heading">
              <h2
                id="qualifications-heading"
                className={`mb-4 text-2xl font-bold ${textColor}`}>
                Qualifications and experience
              </h2>
              <ul
                className={`list-disc space-y-2 pl-5 text-base ${textSecondary}`}>
                <li>MBBS, MS ENT (Gold Medalist)</li>
                <li>Registration no: 00811 (TSMC)</li>
                <li>
                  Army Medical Corps (Retd.), including combat duties in Jammu
                  and Kashmir and medical care for troops in the Siachen Glacier
                </li>
                <li>ENT Surgeon at Tripura Medical College</li>
                <li>Endoscopic and microscopic ENT surgeon</li>
                <li>Trained in asthma and allergy management</li>
              </ul>
            </section>

            <section
              className={`rounded-2xl ${bgColor} p-8 shadow-xl`}
              aria-labelledby="care-areas-heading">
              <h2
                id="care-areas-heading"
                className={`mb-4 text-2xl font-bold ${textColor}`}>
                Areas of care
              </h2>
              <ul className="space-y-2 text-base">
                {CLINIC_SERVICES.map(service => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-blue-600 underline hover:text-blue-800">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
};
