import {logger} from '../utils/logger';

/**
 * Admin sessions live in httpOnly cookies set by the backend, so page
 * scripts never see the session itself. The CSRF token is kept in memory
 * only and sent as `X-CSRF-Token` on every admin request.
 *
 * A localStorage flag marks that this browser signed in before, so public
 * visitors never trigger a session check on page load.
 */
const SESSION_FLAG_KEY = 'clinic_admin_session';

let csrfToken: string | null = null;
let expiredHandler: (() => void) | null = null;

const apiUrl = (path: string): string =>
  `${import.meta.env.VITE_API_BACKEND_URL}${path}`;

const setFlag = (on: boolean): void => {
  try {
    if (on) localStorage.setItem(SESSION_FLAG_KEY, '1');
    else localStorage.removeItem(SESSION_FLAG_KEY);
  } catch {
    // Storage can be blocked (private mode); the session still works.
  }
};

const hasFlag = (): boolean => {
  try {
    return localStorage.getItem(SESSION_FLAG_KEY) === '1';
  } catch {
    return false;
  }
};

const clearLocalSession = (): void => {
  csrfToken = null;
  setFlag(false);
};

/** Registers the callback that signs the admin out of the UI on a 401. */
export function onAdminSessionExpired(handler: (() => void) | null): void {
  expiredHandler = handler;
}

export type AdminSessionResult =
  | {ok: true; email: string}
  | {ok: false; error: string};

/**
 * Exchanges a fresh Firebase ID token for an admin session cookie.
 * The Turnstile token proves the login form was used by a person.
 */
export async function createAdminSession(
  idToken: string,
  turnstileToken: string,
): Promise<AdminSessionResult> {
  try {
    const response = await fetch(apiUrl('/api/auth/session'), {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-Turnstile-Token': turnstileToken,
      },
      body: JSON.stringify({idToken}),
    });
    const data = await response.json();

    if (response.ok && data.success && data.csrfToken && data.email) {
      csrfToken = data.csrfToken;
      setFlag(true);
      return {ok: true, email: data.email};
    }
    return {ok: false, error: data.error || 'Sign-in failed'};
  } catch (error) {
    logger.error('Admin session request failed:', error);
    return {ok: false, error: 'Sign-in failed. Please try again.'};
  }
}

/**
 * Restores the admin session after a page load.
 * Returns the admin email, or null when there is no valid session.
 */
export async function restoreAdminSession(): Promise<string | null> {
  if (!hasFlag()) return null;

  try {
    const response = await fetch(apiUrl('/api/auth/me'), {
      method: 'GET',
      credentials: 'include',
    });
    const data = await response.json();
    if (response.ok && data.success && data.csrfToken && data.email) {
      csrfToken = data.csrfToken;
      return data.email;
    }
    clearLocalSession();
    return null;
  } catch (error) {
    // Network failure: keep the flag so the next load can try again.
    logger.error('Admin session check failed:', error);
    return null;
  }
}

/** Ends the admin session on the backend and in this browser. */
export async function endAdminSession(): Promise<void> {
  try {
    if (csrfToken) {
      await fetch(apiUrl('/api/auth/logout'), {
        method: 'POST',
        credentials: 'include',
        headers: {'X-CSRF-Token': csrfToken},
      });
    }
  } catch (error) {
    logger.error('Admin logout request failed:', error);
  } finally {
    clearLocalSession();
  }
}

/**
 * fetch() for `/api/protected/*`: sends the session cookie and CSRF header.
 * Returns null when there is no session in this tab. A 401 clears the
 * session and signs the admin out of the UI.
 */
export async function adminFetch(
  path: string,
  init: {method: 'GET' | 'POST'; body?: string} = {method: 'GET'},
): Promise<Response | null> {
  if (!csrfToken) return null;

  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: 'include',
    headers: {'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken},
  });

  if (response.status === 401) {
    clearLocalSession();
    expiredHandler?.();
  }
  return response;
}
