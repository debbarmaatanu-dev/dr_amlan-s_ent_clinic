import React, {type ReactNode, useEffect} from 'react';
import {useAppStore} from './appStore/appStore';
import {resolveAdminUser} from '@/services/authHelpers';

export const AuthWrapper = ({
  children,
}: {
  children: ReactNode;
}): React.ReactNode => {
  const setUser = useAppStore(state => state.setUser);
  const setAuthInitialized = useAppStore(state => state.setAuthInitialized);
  const initializeTheme = useAppStore(state => state.initializeTheme);

  // Initialize theme from cookie on app load (synchronous)
  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  // Initialize auth state asynchronously in background (non-blocking).
  // Firebase is imported on demand so it stays out of the main bundle and
  // does not delay the first paint; admin UI waits on authInitialized.
  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    void Promise.all([import('@/services/firebase'), import('firebase/auth')])
      .then(([{auth}, {onIdTokenChanged}]) => {
        if (cancelled) return;

        // Check immediately for an existing session
        setUser(resolveAdminUser(auth.currentUser));

        // Set up listener for auth state changes
        unsubscribe = onIdTokenChanged(auth, user => {
          setUser(resolveAdminUser(user));
          setAuthInitialized(true);
        });
      })
      .catch(() => {
        // Without Firebase the public site still works; stop the admin
        // placeholder from waiting forever.
        if (!cancelled) setAuthInitialized(true);
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [setUser, setAuthInitialized]);

  // Render immediately without waiting for auth check
  return children;
};
