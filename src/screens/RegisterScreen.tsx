import React, { useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import AuthLayout from '../components/AuthLayout';
import Checkbox from '../components/Checkbox';
import FormBanner from '../components/FormBanner';
import { LockIcon, MailIcon, UserIcon } from '../components/Icons';
import PasswordStrength from '../components/PasswordStrength';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import TextLink from '../components/TextLink';
import { useAuth } from '../context/AuthContext';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import { useShake } from '../hooks/useShake';
import type { AuthScreenProps } from '../navigation/types';
import { AuthError } from '../services/authService';
import { colors, radius, shadows, spacing, typography } from '../theme';
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateNewPassword,
} from '../utils/validation';

type Field = 'name' | 'email' | 'password' | 'confirm';
type Errors = Partial<Record<Field | 'terms', string | null>>;

export default function RegisterScreen({
  navigation,
}: AuthScreenProps<'Register'>) {
  const { register } = useAuth();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [agreed, setAgreed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);
  const anims = useEntranceAnimation(3);
  const { shake, shakeStyle } = useShake();

  const validators: Record<Field, (v: typeof values) => string | null> = {
    name: v => validateFullName(v.name),
    email: v => validateEmail(v.email),
    password: v => validateNewPassword(v.password),
    confirm: v => validateConfirmPassword(v.password, v.confirm),
  };

  const update = (field: Field) => (text: string) => {
    const next = { ...values, [field]: text };
    setValues(next);
    setFormError(null);
    if (errors[field]) {
      setErrors(e => ({ ...e, [field]: validators[field](next) }));
    }
    if (field === 'password' && errors.confirm && next.confirm) {
      setErrors(e => ({ ...e, confirm: validators.confirm(next) }));
    }
  };

  const blur = (field: Field) => () => {
    if (values[field]) {
      setErrors(e => ({ ...e, [field]: validators[field](values) }));
    }
  };

  const handleSubmit = async () => {
    if (loading) {
      return;
    }
    const next: Errors = {
      name: validators.name(values),
      email: validators.email(values),
      password: validators.password(values),
      confirm: validators.confirm(values),
      terms: agreed
        ? null
        : 'Please accept the Terms and Privacy Policy to continue.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      shake();
      return;
    }
    Keyboard.dismiss();
    setLoading(true);
    setFormError(null);
    try {
      const user = await register(values.name, values.email, values.password);
      navigation.popTo('Login', { registeredEmail: user.email });
    } catch (err) {
      setFormError(
        err instanceof AuthError
          ? err.message
          : 'Could not create your account. Please try again.',
      );
      shake();
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      header={<ScreenHeader onBack={() => navigation.goBack()} />}
      footer={
        <Animated.View style={[styles.footerRow, anims[2]]}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TextLink
            title="Sign in"
            onPress={() => navigation.goBack()}
            testID="go-login"
          />
        </Animated.View>
      }
    >
      <Animated.View style={[styles.hero, anims[0]]}>
        <Text style={styles.title} accessibilityRole="header">
          Create your account
        </Text>
        <Text style={styles.subtitle}>
          Join in seconds. Your demo account is stored only on this device.
        </Text>
      </Animated.View>

      <Animated.View style={[styles.card, anims[1], shakeStyle]}>
        {formError ? (
          <FormBanner
            tone="error"
            message={formError}
            testID="register-error"
          />
        ) : null}

        <TextField
          testID="name-input"
          label="Full name"
          icon={UserIcon}
          placeholder="Jane Cooper"
          value={values.name}
          onChangeText={update('name')}
          onBlur={blur('name')}
          error={errors.name}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => emailRef.current?.focus()}
          editable={!loading}
        />
        <TextField
          ref={emailRef}
          testID="register-email-input"
          label="Email address"
          icon={MailIcon}
          placeholder="name@company.com"
          value={values.email}
          onChangeText={update('email')}
          onBlur={blur('email')}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordRef.current?.focus()}
          editable={!loading}
        />
        <TextField
          ref={passwordRef}
          testID="register-password-input"
          label="Password"
          icon={LockIcon}
          placeholder="Create a strong password"
          value={values.password}
          onChangeText={update('password')}
          onBlur={blur('password')}
          error={errors.password}
          secureToggle
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => confirmRef.current?.focus()}
          editable={!loading}
        />
        <PasswordStrength password={values.password} />
        <TextField
          ref={confirmRef}
          testID="confirm-password-input"
          label="Confirm password"
          icon={LockIcon}
          placeholder="Re-enter your password"
          value={values.confirm}
          onChangeText={update('confirm')}
          onBlur={blur('confirm')}
          error={errors.confirm}
          secureToggle
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          editable={!loading}
        />

        <View style={styles.terms}>
          <Checkbox
            testID="terms-checkbox"
            checked={agreed}
            onChange={v => {
              setAgreed(v);
              if (v) {
                setErrors(e => ({ ...e, terms: null }));
              }
            }}
            label="I agree to the Terms & Privacy Policy"
          />
          {errors.terms ? (
            <Text style={styles.termsError}>{errors.terms}</Text>
          ) : null}
        </View>

        <PrimaryButton
          testID="create-account-button"
          title="Create Account"
          loadingTitle="Creating account…"
          onPress={handleSubmit}
          loading={loading}
        />
      </Animated.View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  hero: { marginBottom: spacing.xl },
  title: { ...typography.display, color: colors.text },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(227,230,239,0.8)',
    ...shadows.lg,
  },
  terms: { marginTop: spacing.xxs, marginBottom: spacing.xl },
  termsError: { ...typography.caption, color: colors.error, marginTop: 6 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: { ...typography.body, fontSize: 14, color: colors.textSecondary },
});
