import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_ACCOUNTS } from '../src/config/app';
import {
  __resetMockState,
  __setMockLatency,
  AuthError,
  register,
  signIn,
} from '../src/services/authService';

beforeAll(() => __setMockLatency(0));
beforeEach(async () => {
  __resetMockState();
  await AsyncStorage.clear();
});

describe('mock authService', () => {
  it('signs in every demo account (email is case-insensitive)', async () => {
    for (const acc of DEMO_ACCOUNTS) {
      const session = await signIn(acc.email.toUpperCase(), acc.password);
      expect(session.user.email).toBe(acc.email);
      expect(session.token).toMatch(/^mock\./);
      expect(session.user).not.toHaveProperty('password');
    }
  });

  it('rejects wrong credentials with remaining attempts', async () => {
    await expect(signIn('demo@sonydig.app', 'Wrong@1234')).rejects.toMatchObject({
      code: 'INVALID_CREDENTIALS',
      message: expect.stringMatching(/4 attempts remaining/),
    });
  });

  it('locks out after 5 failures', async () => {
    for (let i = 0; i < 4; i++) {
      await expect(
        signIn('demo@sonydig.app', 'nope-nope'),
      ).rejects.toBeInstanceOf(AuthError);
    }
    await expect(signIn('demo@sonydig.app', 'nope-nope')).rejects.toMatchObject({
      code: 'TOO_MANY_ATTEMPTS',
    });
    // Even the right password is refused while locked.
    await expect(signIn('demo@sonydig.app', 'Demo@1234')).rejects.toMatchObject({
      code: 'TOO_MANY_ATTEMPTS',
    });
  });

  it('registers a new user who can then sign in', async () => {
    const user = await register('Jane Cooper', 'Jane@Example.com', 'Valid@123');
    expect(user.email).toBe('jane@example.com');
    const session = await signIn('jane@example.com', 'Valid@123');
    expect(session.user.name).toBe('Jane Cooper');
  });

  it('refuses duplicate emails', async () => {
    await expect(
      register('Dup', 'demo@sonydig.app', 'Valid@123'),
    ).rejects.toMatchObject({
      code: 'EMAIL_IN_USE',
    });
  });
});
