import {afterEach, beforeEach, describe, expect, it, jest} from '@jest/globals';
import type * as AdminSession from './adminSession';

type SessionModule = typeof AdminSession;

const fetchMock = jest.fn() as jest.MockedFunction<typeof fetch>;

const reply = (body: unknown, status = 200) =>
  ({ok: status < 400, status, json: async () => body}) as Response;

/** Fresh module per test, so the in-memory CSRF token starts empty. */
const loadModule = (): SessionModule => {
  let mod: SessionModule | undefined;
  jest.isolateModules(() => {
    mod = require('./adminSession') as SessionModule;
  });
  return mod!;
};

describe('adminSession', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    fetchMock.mockReset();
    global.fetch = fetchMock;
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('makes no request on load for a browser that never signed in', async () => {
    const session = loadModule();
    await expect(session.restoreAdminSession()).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
    await expect(session.adminFetch('/api/protected/x')).resolves.toBeNull();
  });

  it('creates a session and sends cookies plus the CSRF header', async () => {
    const session = loadModule();
    fetchMock.mockResolvedValueOnce(
      reply({success: true, email: 'admin1@test.com', csrfToken: 'csrf-1'}),
    );

    await expect(
      session.createAdminSession('id-token', 'ts-token'),
    ).resolves.toEqual({ok: true, email: 'admin1@test.com'});
    expect(fetchMock).toHaveBeenCalledWith(
      'http://backend.test/api/auth/session',
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Turnstile-Token': 'ts-token',
        },
        body: JSON.stringify({idToken: 'id-token'}),
      },
    );
    expect(localStorage.getItem('clinic_admin_session')).toBe('1');

    fetchMock.mockResolvedValueOnce(reply({success: true}));
    await session.adminFetch('/api/protected/clinic-status');
    expect(fetchMock).toHaveBeenLastCalledWith(
      'http://backend.test/api/protected/clinic-status',
      {
        method: 'GET',
        credentials: 'include',
        headers: {'Content-Type': 'application/json', 'X-CSRF-Token': 'csrf-1'},
      },
    );
  });

  it('returns the backend error when sign-in is refused', async () => {
    const session = loadModule();
    fetchMock.mockResolvedValueOnce(
      reply({success: false, error: 'Access denied'}, 403),
    );

    await expect(
      session.createAdminSession('id-token', 'ts-token'),
    ).resolves.toEqual({ok: false, error: 'Access denied'});
    expect(localStorage.getItem('clinic_admin_session')).toBeNull();
  });

  it('restores a session after reload and clears a dead one', async () => {
    localStorage.setItem('clinic_admin_session', '1');
    const session = loadModule();

    fetchMock.mockResolvedValueOnce(
      reply({success: true, email: 'admin1@test.com', csrfToken: 'csrf-2'}),
    );
    await expect(session.restoreAdminSession()).resolves.toBe(
      'admin1@test.com',
    );
    expect(fetchMock).toHaveBeenCalledWith('http://backend.test/api/auth/me', {
      method: 'GET',
      credentials: 'include',
    });

    fetchMock.mockResolvedValueOnce(reply({success: false}, 401));
    await expect(session.restoreAdminSession()).resolves.toBeNull();
    expect(localStorage.getItem('clinic_admin_session')).toBeNull();
  });

  it('signs the admin out of the UI when a request gets 401', async () => {
    const session = loadModule();
    const expired = jest.fn();
    session.onAdminSessionExpired(expired);
    fetchMock.mockResolvedValueOnce(
      reply({success: true, email: 'admin1@test.com', csrfToken: 'csrf-1'}),
    );
    await session.createAdminSession('id-token', 'ts-token');

    fetchMock.mockResolvedValueOnce(reply({}, 401));
    await session.adminFetch('/api/protected/clinic-status');

    expect(expired).toHaveBeenCalled();
    expect(localStorage.getItem('clinic_admin_session')).toBeNull();
    await expect(session.adminFetch('/api/protected/x')).resolves.toBeNull();
  });

  it('logs out on the backend and clears local state', async () => {
    const session = loadModule();
    fetchMock.mockResolvedValueOnce(
      reply({success: true, email: 'admin1@test.com', csrfToken: 'csrf-1'}),
    );
    await session.createAdminSession('id-token', 'ts-token');

    fetchMock.mockResolvedValueOnce(reply({success: true}));
    await session.endAdminSession();

    expect(fetchMock).toHaveBeenLastCalledWith(
      'http://backend.test/api/auth/logout',
      {
        method: 'POST',
        credentials: 'include',
        headers: {'X-CSRF-Token': 'csrf-1'},
      },
    );
    expect(localStorage.getItem('clinic_admin_session')).toBeNull();
  });
});
