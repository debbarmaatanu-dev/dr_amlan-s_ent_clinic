import {GoogleAuthProvider, signInWithPopup, signOut} from 'firebase/auth';
import type {Dispatch, MouseEvent, SetStateAction} from 'react';
import type {AdminUser} from '@/appStore/adminSlice';
import {auth} from './firebase';
import {isAllowedAdminEmail} from './authHelpers';
import {createAdminSession} from './adminSession';

/**
 * Handle admin Google login.
 * Google signs in through Firebase, then the backend swaps the ID token for
 * an httpOnly session cookie. The Firebase client session is dropped right
 * after, so no token stays readable by page scripts.
 */
export const handleAdminGoogleLogin = async (
  e: MouseEvent<HTMLButtonElement>,
  allowedAdminEmails: string[],
  turnstileToken: string | null,
  setError: Dispatch<SetStateAction<string | null>>,
  setLoading: Dispatch<SetStateAction<boolean>>,
  setSuccess: Dispatch<SetStateAction<boolean>>,
  setSuccessMessage: Dispatch<SetStateAction<string>>,
  setAdmin: (user: AdminUser | null) => void,
) => {
  e.preventDefault();

  if (!turnstileToken) {
    setError('❌ Please wait for the security check to finish');
    return;
  }

  const provider = new GoogleAuthProvider();
  setLoading(true);

  try {
    const result = await signInWithPopup(auth, provider);

    if (!result) {
      setLoading(false);
      setError('❌ Error fetching data!');
      setSuccessMessage('');
      return;
    }

    const userEmail = result.user.email;

    if (!isAllowedAdminEmail(userEmail, allowedAdminEmails)) {
      await signOut(auth);
      setLoading(false);
      setError('❌ Not a registered admin!');
      setSuccessMessage('');
      return;
    }

    const idToken = await result.user.getIdToken();
    const session = await createAdminSession(idToken, turnstileToken);
    await signOut(auth);

    if (!session.ok) {
      setLoading(false);
      setError('❌ ' + session.error);
      setSuccessMessage('');
      return;
    }

    setLoading(false);
    setSuccess(true);
    setSuccessMessage('✅ Login successful!');

    setTimeout(() => {
      setSuccess(false);
      setSuccessMessage('');
      setAdmin({email: session.email});
      setError(null);
      window.scrollTo(0, 0);
    }, 2000);
  } catch (error: unknown) {
    setLoading(false);
    setError('❌ Google login failed: ' + (error as Error).message);
  }
};
