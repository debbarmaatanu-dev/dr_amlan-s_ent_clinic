import {useTheme} from '@/hooks/useTheme';
import {IMAGES} from '@/constants/images';
import {Link} from 'react-router-dom';

const vertigoImage = IMAGES.VERTIGO_ICON;
const entImage = IMAGES.ENT_ICON;

export const ServicesSection = (): React.JSX.Element => {
  const {actualTheme} = useTheme();

  const bgColor = actualTheme === 'light' ? 'bg-white' : 'bg-gray-500';
  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';
  return (
    <section
      className={`mx-auto w-full ${bgColor} py-16`}
      aria-labelledby="services-heading">
      <div className="container mx-auto max-w-7xl px-4">
        <header className="mb-12 text-center">
          <h2
            id="services-heading"
            className={`mb-4 text-3xl font-bold ${textColor} md:text-4xl`}>
            Offered ENT Services
          </h2>
          <p className={`text-lg ${textSecondary}`}>
            Comprehensive ear, nose, and throat care.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* ENT Consultation */}
          <article
            className="rounded-xl bg-cyan-700 p-8 shadow-lg"
            itemScope
            itemType="https://schema.org/MedicalProcedure">
            <figure className="mb-4">
              <img
                src={entImage}
                alt="ENT Consultation icon - Comprehensive ear, nose, throat examination"
                className="h-16 w-16 object-contain brightness-0 invert"
                width="64"
                height="64"
                loading="lazy"
              />
            </figure>
            <h3 className="mb-3 text-2xl font-bold text-white" itemProp="name">
              ENT Consultation
            </h3>
            <p className="text-white" itemProp="description">
              Complete assessment and management of ear, nose, and throat
              disorders for patients of all ages.
            </p>
            <Link
              to="/services"
              className="mt-4 inline-block font-medium text-white underline underline-offset-4"
              aria-label="Learn more about ENT services">
              Learn more
            </Link>
          </article>

          {/* ENT laser and advanced Coblation surgeries */}
          <article
            className="rounded-xl bg-blue-700 p-8 shadow-lg"
            itemScope
            itemType="https://schema.org/MedicalProcedure">
            <figure className="mb-4">
              <i
                className="fa-solid fa-briefcase-medical text-5xl text-white"
                aria-label="ENT laser and advanced Coblation surgeries icon"
                role="img"></i>
            </figure>
            <h3 className="mb-3 text-2xl font-bold text-white" itemProp="name">
              ENT Laser and Coblation
            </h3>
            <p className="text-white" itemProp="description">
              ENT laser is now available in Agartala, with advanced coblation
              care for tonsil, adenoid, turbinate, nasal polyp, and sleep apnea
              procedures.
            </p>
            <Link
              to="/services/ent-laser-coblation-surgery"
              className="mt-4 inline-block font-medium text-white underline underline-offset-4"
              aria-label="Learn more about ENT laser and coblation">
              Learn more
            </Link>
          </article>

          {/* Allergy Testing & Immunotherapy */}
          <article
            className="rounded-xl bg-lime-400 p-8 shadow-lg"
            itemScope
            itemType="https://schema.org/MedicalProcedure">
            <figure className="mb-4">
              <i
                className="fa-solid fa-vial-circle-check text-5xl text-gray-800"
                aria-label="Allergy testing icon"
                role="img"></i>
            </figure>
            <h3
              className="mb-3 text-2xl font-bold text-gray-800"
              itemProp="name">
              Allergy Testing & Immunotherapy
            </h3>
            <p className="text-gray-800" itemProp="description">
              <strong>Skin prick test / Serum-specific IgE</strong> testing and
              customized immunotherapy for long-term relief from allergic
              conditions.
            </p>
            <Link
              to="/services/allergy-testing-immunotherapy"
              className="mt-4 inline-block font-medium text-gray-800 underline underline-offset-4"
              aria-label="Learn more about allergy testing and immunotherapy">
              Learn more
            </Link>
          </article>

          {/* Vertigo & Balance Disorders */}
          <article
            className="rounded-xl bg-purple-800 p-8 shadow-lg"
            itemScope
            itemType="https://schema.org/MedicalProcedure">
            <figure className="mb-4">
              <img
                src={vertigoImage}
                alt="Vertigo treatment icon - Balance disorder and dizziness treatment"
                className="mb-4 h-16 w-16 object-contain brightness-0 invert"
                width="64"
                height="64"
                loading="lazy"
              />
            </figure>
            <h3 className="mb-3 text-2xl font-bold text-white" itemProp="name">
              Vertigo & Balance Disorders
            </h3>
            <p className="text-white" itemProp="description">
              Comprehensive neurotological examination and treatment for
              patients suffering from dizziness, balance disorders and vertigo.
            </p>
            <Link
              to="/services/vertigo-balance-disorders"
              className="mt-4 inline-block font-medium text-white underline underline-offset-4"
              aria-label="Learn more about vertigo and balance treatment">
              Learn more
            </Link>
          </article>

          {/* Endoscopic & Advanced Procedures */}
          <article
            className="rounded-xl border-2 border-cyan-400 bg-white p-8 shadow-lg sm:col-span-2 lg:col-span-1"
            itemScope
            itemType="https://schema.org/MedicalProcedure">
            <figure className="mb-7">
              <i
                className="fa-solid fa-microscope text-5xl text-cyan-400"
                aria-label="Endoscopic surgery icon"
                role="img"></i>
            </figure>
            <h3
              className="mb-3 text-2xl font-bold text-gray-800"
              itemProp="name">
              Endoscopic & Advanced Procedures
            </h3>
            <p className="text-gray-600" itemProp="description">
              Modern ENT procedures including nasal endoscopy, laryngoscopy, and
              minimally invasive treatments.
            </p>
            <Link
              to="/services/sinus-nasal-endoscopy"
              className="mt-4 inline-block font-medium text-cyan-700 underline underline-offset-4"
              aria-label="Learn more about endoscopic and sinus procedures">
              Learn more
            </Link>
          </article>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-block rounded-md bg-blue-600 px-6 py-3 font-medium text-white shadow-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
            View all ENT services
          </Link>
        </div>
      </div>
    </section>
  );
};
