import React, {useEffect, useRef, useState, Suspense, lazy} from 'react';
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import {
  WhatsAppIcon,
  UpArrowIcon,
  FacebookIcon,
} from './appComponents/bottomFloatingIcons/bottomFloatingIcons';
import {NavBar} from './appComponents/nav/topNavbar/Navbar';
import {Footer} from './appComponents/nav/footer/Footer';
import {ProtectedRoute} from './appComponents/ProtectedRoute';
import {IdentityAnnouncementNotice} from './appComponents/IdentityAnnouncementNotice';
// Home is the main landing page: loaded with the main bundle so the hero
// does not wait for an extra network round trip (LCP).
import {Home} from './pages/Home';

// Lazy load the other pages for better code splitting
const About = lazy(() =>
  import('./pages/About').then(module => ({default: module.About})),
);
const Contact = lazy(() =>
  import('./pages/Contact').then(module => ({default: module.Contact})),
);
const PrivacyPolicy = lazy(() =>
  import('./pages/PrivacyPolicy').then(module => ({
    default: module.PrivacyPolicy,
  })),
);
const FAQ = lazy(() =>
  import('./pages/FAQ').then(module => ({default: module.FAQ})),
);
const Appointment = lazy(() =>
  import('./pages/Appointment').then(module => ({default: module.Appointment})),
);
const Login = lazy(() =>
  import('./pages/Login').then(module => ({default: module.Login})),
);
const Services = lazy(() =>
  import('./pages/Services').then(module => ({default: module.Services})),
);
const ServiceDetail = lazy(() =>
  import('./pages/ServiceDetail').then(module => ({
    default: module.ServiceDetail,
  })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then(module => ({default: module.NotFound})),
);

// Placeholder component for routes without content yet
// const PlaceholderPage = ({title}: {title: string}) => {
//   return (
//     <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
//       <div className="text-center">
//         <h1 className="mb-4 text-4xl font-bold text-gray-800">{title}</h1>
//         <p className="mb-8 text-lg text-gray-600">
//           This page is under construction.
//         </p>
//         <p className="text-gray-500">Content will be added soon.</p>
//       </div>
//     </div>
//   );
// };

const Routing = () => {
  const [floatingIconVisible, setFloatingIconVisible] = useState<boolean>(true);

  return (
    <Router>
      <RoutesWrapper
        floatingIconVisible={floatingIconVisible}
        setFloatingIconVisible={setFloatingIconVisible}
      />
    </Router>
  );
};

const RoutesWrapper = ({
  floatingIconVisible,
  setFloatingIconVisible,
}: {
  floatingIconVisible: boolean;
  setFloatingIconVisible: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const location = useLocation();
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerVisible, setFooterVisible] = useState(false);

  // Hide Facebook + WhatsApp icons as soon as any part of the footer
  // enters the viewport — footer already has those links so they'd duplicate.
  // Reappears the moment the user scrolls even slightly back up.
  useEffect(() => {
    const node = footerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      {threshold: 0},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Start each newly opened page at the top (links such as the home service
  // cards). Back/forward (POP) keeps the browser's own scroll restoration.
  const navigationType = useNavigationType();
  const lastPathname = useRef(location.pathname);
  useEffect(() => {
    if (lastPathname.current === location.pathname) return;
    lastPathname.current = location.pathname;
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [location.pathname, navigationType]);

  // Check if the current path is "/pdf-viewer"
  const hiddenRoutes = ['/admin-login', '/payment-confirmation'];
  const currentDisAllowedIcon = hiddenRoutes.includes(location.pathname);

  useEffect(() => {
    if (currentDisAllowedIcon) {
      setFloatingIconVisible(false);
    } else {
      setFloatingIconVisible(true);
    }
  }, [currentDisAllowedIcon, setFloatingIconVisible]);

  return (
    <div className="flex min-h-screen w-full max-w-screen flex-col">
      <IdentityAnnouncementNotice />
      <NavBar />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
                <p className="text-gray-600">Loading...</p>
              </div>
            </div>
          }>
          <Routes>
            <Route path={'/'} element={<Home />} />
            <Route path={'/home'} element={<Home />} />
            <Route path={'/services'} element={<Services />} />
            <Route path={'/services/:slug'} element={<ServiceDetail />} />
            <Route path={'/about'} element={<About />} />
            <Route path={'/contact'} element={<Contact />} />
            <Route path={'/privacy-policy'} element={<PrivacyPolicy />} />
            <Route path={'/faq'} element={<FAQ />} />
            <Route path={'/appointment'} element={<Appointment />} />
            <Route
              path={'/admin-login'}
              element={
                <ProtectedRoute>
                  <Login />
                </ProtectedRoute>
              }
            />
            <Route path={'*'} element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <div ref={footerRef}>
        <Footer />
      </div>

      {/* Conditionally render floating icons */}
      {floatingIconVisible && !footerVisible && <FacebookIcon />}
      {floatingIconVisible && !footerVisible && <WhatsAppIcon />}
      {floatingIconVisible && <UpArrowIcon />}
    </div>
  );
};

export default Routing;
