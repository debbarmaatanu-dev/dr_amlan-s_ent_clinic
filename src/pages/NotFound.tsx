import React from 'react';
import {Link} from 'react-router-dom';
import {useSEO} from '@/hooks/useSEO';
import {useTheme} from '@/hooks/useTheme';

/** Unknown routes. useSEO marks them noindex because they have no SEO entry. */
export const NotFound = (): React.JSX.Element => {
  const {actualTheme} = useTheme();

  useSEO();

  const textColor = actualTheme === 'light' ? 'text-gray-800' : 'text-white';
  const textSecondary =
    actualTheme === 'light' ? 'text-gray-600' : 'text-gray-200';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className={`mb-4 text-4xl font-bold ${textColor}`}>Page not found</h1>
      <p className={`mb-8 text-lg ${textSecondary}`}>
        This page does not exist. It may have moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="rounded-md bg-blue-600 px-6 py-3 text-white shadow-md hover:bg-blue-700">
          Go to home page
        </Link>
        <Link
          to="/services"
          className="rounded-md border border-blue-600 px-6 py-3 text-blue-600 hover:bg-blue-50">
          ENT services
        </Link>
      </div>
    </div>
  );
};
