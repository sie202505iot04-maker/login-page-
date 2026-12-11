/**
 * Pure validation helpers. Each returns an error message, or `null` when valid.
 * Kept framework-free so they are trivial to unit test.
 */

// Pragmatic RFC 5322 subset: local@domain.tld, no spaces, TLD >= 2 chars.
const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

export const PASSWORD_MIN_LENGTH = 8;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateEmail(email: string): string | null {
  const value = email.trim();
  if (!value) {
    return 'Please enter your email address.';
  }
  if (value.length > 254 || !EMAIL_REGEX.test(value) || value.includes('..')) {
    return 'Please enter a valid email address, e.g. name@company.com.';
  }
  return null;
}

/** Sign-in password check: presence and minimum length only. */
export function validateLoginPassword(password: string): string | null {
  if (!password) {
    return 'Please enter your password.';
  }
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  return null;
}

export interface PasswordRule {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: 'length',
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    test: v => v.length >= PASSWORD_MIN_LENGTH,
  },
  { id: 'upper', label: 'One uppercase letter', test: v => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter', test: v => /[a-z]/.test(v) },
  { id: 'number', label: 'One number', test: v => /\d/.test(v) },
  {
    id: 'symbol',
    label: 'One special character',
    test: v => /[^A-Za-z0-9]/.test(v),
  },
];

/** Registration password check: must satisfy every rule. */
export function validateNewPassword(password: string): string | null {
  if (!password) {
    return 'Please create a password.';
  }
  const failed = PASSWORD_RULES.find(rule => !rule.test(password));
  if (failed) {
    return `Password needs: ${failed.label.toLowerCase()}.`;
  }
  return null;
}

export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return 0;
  }
  const passed = PASSWORD_RULES.filter(rule => rule.test(password)).length;
  const bonus = password.length >= 12 ? 1 : 0;
  const score = Math.min(4, Math.max(1, passed - 1 + bonus));
  return score as PasswordStrength;
}

export const STRENGTH_LABELS: Record<PasswordStrength, string> = {
  0: '',
  1: 'Weak',
  2: 'Fair',
  3: 'Good',
  4: 'Strong',
};

export function validateConfirmPassword(
  password: string,
  confirm: string,
): string | null {
  if (!confirm) {
    return 'Please confirm your password.';
  }
  if (password !== confirm) {
    return 'Passwords do not match.';
  }
  return null;
}

export function validateFullName(name: string): string | null {
  const value = name.trim();
  if (!value) {
    return 'Please enter your full name.';
  }
  if (value.length < 2) {
    return 'Name must be at least 2 characters.';
  }
  if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) {
    return 'Name can only contain letters, spaces, apostrophes and hyphens.';
  }
  return null;
}
