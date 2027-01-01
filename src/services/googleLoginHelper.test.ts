import {afterEach, beforeEach, describe, expect, it, jest} from '@jest/globals';
import type {MouseEvent} from 'react';
import {handleAdminGoogleLogin} from './googleLoginHelper';
import {createAdminSession} from './adminSession';

const mockSignInWithPopup = jest.fn();
const mockSignOut = jest.fn();

jest.mock('firebase/auth', () => ({
  GoogleAuthProvider: jest.fn().mockImplementation(() => ({})),
  signInWithPopup: (...args: unknown[]) => mockSignInWithPopup(...args),
  signOut: (...args: unknown[]) => mockSignOut(...args),
}));

jest.mock('./firebase', () => ({
  auth: {currentUser: null},
}));

jest.mock('./adminSession', () => ({
  createAdminSession: jest.fn(),
}));

const createSessionMock = jest.mocked(createAdminSession);

describe('handleAdminGoogleLogin', () => {
  const setError = jest.fn();
  const setLoading = jest.fn();
  const setSuccess = jest.fn();
  const setSuccessMessage = jest.fn();
  const setAdmin = jest.fn();
  const scrollTo = jest.fn();

  const event = {
    preventDefault: jest.fn(),
  } as unknown as MouseEvent<HTMLButtonElement>;

  const googleUser = (email: string) => ({
    email,
    getIdToken: async () => 'id-token',
  });

  const login = (turnstileToken: string | null = 'ts-token') =>
    handleAdminGoogleLogin(
      event,
      ['admin1@test.com'],
      turnstileToken,
      setError,
      setLoading,
      setSuccess,
      setSuccessMessage,
      setAdmin,
    );

  beforeEach(() => {
    jest.useFakeTimers();
    mockSignInWithPopup.mockReset();
    mockSignOut.mockReset();
    createSessionMock.mockReset();
    for (const fn of [
      setError,
      setLoading,
      setSuccess,
      setSuccessMessage,
      setAdmin,
      scrollTo,
    ]) {
      fn.mockReset();
    }
    Object.defineProperty(window, 'scrollTo', {
      configurable: true,
      value: scrollTo,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('asks for the security check before opening Google', async () => {
    await login(null);

    expect(setError).toHaveBeenCalledWith(
      '❌ Please wait for the security check to finish',
    );
    expect(mockSignInWithPopup).not.toHaveBeenCalled();
  });

  it('rejects non-admin emails and signs them out', async () => {
    mockSignInWithPopup.mockResolvedValue({
      user: googleUser('random@test.com'),
    });

    await login();

    expect(setLoading).toHaveBeenCalledWith(false);
    expect(setError).toHaveBeenCalledWith('❌ Not a registered admin!');
    expect(mockSignOut).toHaveBeenCalled();
    expect(createSessionMock).not.toHaveBeenCalled();
    expect(setAdmin).not.toHaveBeenCalled();
  });

  it('creates a backend session, drops Firebase, then sets the admin', async () => {
    mockSignInWithPopup.mockResolvedValue({
      user: googleUser('admin1@test.com'),
    });
    createSessionMock.mockResolvedValue({ok: true, email: 'admin1@test.com'});

    await login();

    expect(createSessionMock).toHaveBeenCalledWith('id-token', 'ts-token');
    expect(mockSignOut).toHaveBeenCalled();
    expect(setSuccessMessage).toHaveBeenCalledWith('✅ Login successful!');
    expect(setAdmin).not.toHaveBeenCalled();

    jest.advanceTimersByTime(2000);

    expect(setAdmin).toHaveBeenCalledWith({email: 'admin1@test.com'});
    expect(setError).toHaveBeenCalledWith(null);
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it('shows the backend error when the session is refused', async () => {
    mockSignInWithPopup.mockResolvedValue({
      user: googleUser('admin1@test.com'),
    });
    createSessionMock.mockResolvedValue({
      ok: false,
      error: 'Security check failed. Please try again.',
    });

    await login();

    expect(mockSignOut).toHaveBeenCalled();
    expect(setError).toHaveBeenCalledWith(
      '❌ Security check failed. Please try again.',
    );
    expect(setAdmin).not.toHaveBeenCalled();
  });

  it('surfaces Google popup failures', async () => {
    mockSignInWithPopup.mockRejectedValue(new Error('popup closed'));

    await login();

    expect(setLoading).toHaveBeenCalledWith(false);
    expect(setError).toHaveBeenCalledWith(
      '❌ Google login failed: popup closed',
    );
  });
});
