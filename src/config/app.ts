/**
 * App-wide configuration.
 *
 * ⚠️  DEMO MODE: authentication in this build is MOCKED on-device.
 * No network requests are made and no real accounts exist.
 * Replace `services/authService.ts` with real API calls before production.
 */
export const APP_CONFIG = {
  brandName: 'Sonydig',
  tagline: 'Your workspace, beautifully organised',
  /** Shows the "Demo mode" ribbon and demo credential hints in the UI. */
  demoMode: true,
  /** Simulated network latency for the mock API, in ms. */
  mockLatencyMs: 1200,
} as const;

/** Demo credentials for client testing (mock auth only). */
export const DEMO_ACCOUNTS = [
  {
    name: 'Alex Morgan',
    email: 'demo@sonydig.app',
    password: 'Demo@1234',
  },
  {
    name: 'Client Reviewer',
    email: 'client@sonydig.app',
    password: 'Review@2026',
  },
] as const;
