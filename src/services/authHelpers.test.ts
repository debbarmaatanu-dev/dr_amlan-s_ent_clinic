import {describe, expect, it} from '@jest/globals';
import {getConfiguredAdminEmails, isAllowedAdminEmail} from './authHelpers';

describe('authHelpers', () => {
  it('reads configured admin emails from env', () => {
    expect(getConfiguredAdminEmails()).toEqual([
      'admin1@test.com',
      'admin2@test.com',
    ]);
  });

  it('checks allowlist membership', () => {
    expect(isAllowedAdminEmail('admin1@test.com')).toBe(true);
    expect(isAllowedAdminEmail('other@test.com')).toBe(false);
    expect(isAllowedAdminEmail(null)).toBe(false);
    expect(isAllowedAdminEmail(undefined, ['a@b.com'])).toBe(false);
  });
});
