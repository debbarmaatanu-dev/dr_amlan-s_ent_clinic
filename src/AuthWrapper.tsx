import React, {type ReactNode, useEffect} from 'react';
import {useAppStore} from './appStore/appStore';
import {isAllowedAdminEmail} from '@/services/authHelpers';
import {
  onAdminSessionExpired,
  restoreAdminSession,
} from '@/services/adminSession';

export const AuthWrapper = ({
  children,
}: {
  children: ReactNode;
}): React.ReactNode => {
  const setUser = useAppStore(state => state.setUser);
  const initializeTheme = useAppStore(state => state.initializeTheme);

  // Initialize theme from cookie on app load (synchronous)
  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  // Restore an admin session in the background (non-blocking). It only
  // calls the backend when this browser has signed in before, so public
  // visitors make no extra request. Admin UI waits on authInitialized.
  useEffect(() => {
    let cancelled = false;

    onAdminSessionExpired(() => setUser(null));

    void restoreAdminSession().then(email => {
      if (cancelled) return;
      setUser(email && isAllowedAdminEmail(email) ? {email} : null);
    });

    return () => {
      cancelled = true;
      onAdminSessionExpired(null);
    };
  }, [setUser]);

  // Render immediately without waiting for auth check
  return children;
};
