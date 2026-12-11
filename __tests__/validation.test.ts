import {
  getPasswordStrength,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateLoginPassword,
  validateNewPassword,
} from '../src/utils/validation';

describe('validateEmail', () => {
  it('requires a value', () => {
    expect(validateEmail('')).toMatch(/enter your email/i);
    expect(validateEmail('   ')).toMatch(/enter your email/i);
  });
  it.each([
    'plainaddress',
    'a@b',
    'a@b.c',
    'name@domain..com',
    'with space@x.com',
    '@no-local.com',
  ])('rejects %s', value =>
    expect(validateEmail(value)).toMatch(/valid email/i),
  );
  it.each([
    'demo@sonydig.app',
    'first.last+tag@sub.company.co.uk',
    '  Demo@Sonydig.App  ',
  ])('accepts %s', value => expect(validateEmail(value)).toBeNull());
});

describe('validateLoginPassword', () => {
  it('requires a value', () =>
    expect(validateLoginPassword('')).toMatch(/enter your password/i));
  it('enforces minimum length', () =>
    expect(validateLoginPassword('short')).toMatch(/at least 8/));
  it('accepts 8+ characters', () =>
    expect(validateLoginPassword('Demo@1234')).toBeNull());
});

describe('registration rules', () => {
  it('requires all password rules', () => {
    expect(validateNewPassword('alllowercase1!')).toMatch(/uppercase/);
    expect(validateNewPassword('NoNumbers!!')).toMatch(/number/);
    expect(validateNewPassword('NoSymbol123')).toMatch(/special/);
    expect(validateNewPassword('Valid@123')).toBeNull();
  });
  it('scores strength', () => {
    expect(getPasswordStrength('')).toBe(0);
    expect(getPasswordStrength('abc')).toBe(1);
    expect(getPasswordStrength('Valid@123')).toBe(4);
  });
  it('checks confirmation', () => {
    expect(validateConfirmPassword('a', '')).toMatch(/confirm/i);
    expect(validateConfirmPassword('Valid@123', 'Valid@124')).toMatch(
      /do not match/,
    );
    expect(validateConfirmPassword('Valid@123', 'Valid@123')).toBeNull();
  });
  it('validates names', () => {
    expect(validateFullName('')).toMatch(/full name/);
    expect(validateFullName('J')).toMatch(/at least 2/);
    expect(validateFullName('R2-D2')).toMatch(/only contain letters/);
    expect(validateFullName("Zoë O'Brien-Smith")).toBeNull();
  });
});
