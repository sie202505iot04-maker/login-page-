/**
 * ============================================================================
 *  MOCK AUTHENTICATION SERVICE — DEMO ONLY
 * ============================================================================
 *  Everything here runs locally on the device. There is NO backend, NO network
 *  call and NO real email delivery. It exists so the client can test the full
 *  user journey (sign in, errors, register, reset, sign out).
 *
 *  To go live, keep the same function signatures and replace each body with a
 *  call to your API (e.g. `fetch(`${API_URL}/auth/login`, ...)`). The UI and
 *  AuthContext do not need to change.
 * ============================================================================
 */
import { APP_CONFIG, DEMO_ACCOUNTS } from '../config/app';
import { normalizeEmail } from '../utils/validation';
import { getJSON, setJSON, StorageKeys } from './storage';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Session {
  user: User;
  token: string;
  signedInAt: string;
  provider: 'password';
}

export type AuthErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_IN_USE'
  | 'TOO_MANY_ATTEMPTS'
  | 'UNKNOWN';

export class AuthError extends Error {
  code: AuthErrorCode;
  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

interface StoredUser extends User {
  /** Demo only: plain text. A real backend must store a salted hash. */
  password: string;
}

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30_000;

let failedAttempts = 0;
let lockedUntil = 0;
let latencyMs: number = APP_CONFIG.mockLatencyMs;

/** Test hook: lets unit tests run without artificial delay. */
export function __setMockLatency(ms: number) {
  latencyMs = ms;
}

/** Test hook: resets lockout counters between tests. */
export function __resetMockState() {
  failedAttempts = 0;
  lockedUntil = 0;
}

const wait = (ms: number) =>
  new Promise<void>(resolve => setTimeout(resolve, ms));

const seededUsers: StoredUser[] = DEMO_ACCOUNTS.map((account, index) => ({
  id: `demo-${index + 1}`,
  name: account.name,
  email: account.email,
  password: account.password,
  createdAt: '2026-01-01T00:00:00.000Z',
}));

async function getAllUsers(): Promise<StoredUser[]> {
  const registered =
    (await getJSON<StoredUser[]>(StorageKeys.registeredUsers)) ?? [];
  return [...seededUsers, ...registered];
}

function toPublicUser({ password: _password, ...user }: StoredUser): User {
  return user;
}

function makeToken(): string {
  const rand = Math.random().toString(36).slice(2);
  return `mock.${Date.now().toString(36)}.${rand}`;
}

export async function signIn(
  email: string,
  password: string,
): Promise<Session> {
  await wait(latencyMs);

  if (Date.now() < lockedUntil) {
    const seconds = Math.ceil((lockedUntil - Date.now()) / 1000);
    throw new AuthError(
      'TOO_MANY_ATTEMPTS',
      `Too many failed attempts. Please try again in ${seconds}s.`,
    );
  }

  const users = await getAllUsers();
  const match = users.find(
    u => u.email === normalizeEmail(email) && u.password === password,
  );

  if (!match) {
    failedAttempts += 1;
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      failedAttempts = 0;
      lockedUntil = Date.now() + LOCKOUT_MS;
      throw new AuthError(
        'TOO_MANY_ATTEMPTS',
        'Too many failed attempts. Please wait 30 seconds and try again.',
      );
    }
    const left = MAX_FAILED_ATTEMPTS - failedAttempts;
    throw new AuthError(
      'INVALID_CREDENTIALS',
      `The email or password you entered is incorrect. ${left} attempt${
        left === 1 ? '' : 's'
      } remaining.`,
    );
  }

  failedAttempts = 0;
  return {
    user: toPublicUser(match),
    token: makeToken(),
    signedInAt: new Date().toISOString(),
    provider: 'password',
  };
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  await wait(latencyMs);
  const normalized = normalizeEmail(email);
  const users = await getAllUsers();
  if (users.some(u => u.email === normalized)) {
    throw new AuthError(
      'EMAIL_IN_USE',
      'An account with this email already exists. Try signing in instead.',
    );
  }
  const user: StoredUser = {
    id: `local-${Date.now().toString(36)}`,
    name: name.trim(),
    email: normalized,
    password,
    createdAt: new Date().toISOString(),
  };
  const registered =
    (await getJSON<StoredUser[]>(StorageKeys.registeredUsers)) ?? [];
  await setJSON(StorageKeys.registeredUsers, [...registered, user]);
  return toPublicUser(user);
}

/**
 * Mock password reset. Always resolves (a real API should also respond the same
 * way whether or not the email exists, to avoid leaking which emails are
 * registered). No email is actually sent.
 */
export async function requestPasswordReset(_email: string): Promise<void> {
  await wait(latencyMs);
}

export async function signOut(): Promise<void> {
  await wait(Math.min(latencyMs, 400));
}
