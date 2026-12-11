import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Keyboard,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import AuthLayout from '../components/AuthLayout';
import BrandLogo from '../components/BrandLogo';
import Checkbox from '../components/Checkbox';
import DemoCredentials from '../components/DemoCredentials';
import Divider from '../components/Divider';
import FormBanner from '../components/FormBanner';
import { GoogleIcon, LockIcon, MailIcon } from '../components/Icons';
import PrimaryButton from '../components/PrimaryButton';
import TextField from '../components/TextField';
import TextLink from '../components/TextLink';
import { useAuth } from '../context/AuthContext';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import { useShake } from '../hooks/useShake';
import type { AuthScreenProps } from '../navigation/types';
import { AuthError } from '../services/authService';
import {
  colors,
  isSmallDevice,
  radius,
  shadows,
  spacing,
  typography,
} from '../theme';
import { validateEmail, validateLoginPassword } from '../utils/validation';

type Errors = { email?: string | null; password?: string | null };

export default function LoginScreen({
  navigation,
  route,
}: AuthScreenProps<'Login'>) {
  const { signIn, rememberedEmail } = useAuth();

  const [email, setEmail] = useState(rememberedEmail ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(!!rememberedEmail);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState({ email: false, password: false });
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const passwordRef = useRef<TextInputInstance>(null);
  const mounted = useRef(true);
  const anims = useEntranceAnimation(4);
  const { shake, shakeStyle } = useShake();

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // Messages passed back from Register / Forgot Password.
  useEffect(() => {
    const registered = route.params?.registeredEmail;
    const reset = route.params?.resetEmail;
    if (registered) {
      setEmail(registered);
      setPassword('');
      setErrors({});
      setFormError(null);
      setNotice(
        'Account created successfully. Sign in with your new password.',
      );
      navigation.setParams({ registeredEmail: undefined });
    } else if (reset) {
      setEmail(reset);
      setFormError(null);
      setNotice(
        'Reset link sent (simulated). Sign in once you have a new password.',
      );
      navigation.setParams({ resetEmail: undefined });
    }
  }, [route.params?.registeredEmail, route.params?.resetEmail, navigation]);

  const onChangeEmail = (value: string) => {
    setEmail(value);
    setFormError(null);
    if (touched.email || errors.email) {
      setErrors(e => ({ ...e, email: validateEmail(value) }));
    }
  };

  const onChangePassword = (value: string) => {
    setPassword(value);
    setFormError(null);
    if (touched.password || errors.password) {
      setErrors(e => ({ ...e, password: validateLoginPassword(value) }));
    }
  };

  const handleSubmit = async () => {
    if (loading) {
      return;
    }
    const next: Errors = {
      email: validateEmail(email),
      password: validateLoginPassword(password),
    };
    setErrors(next);
    setTouched({ email: true, password: true });
    setNotice(null);
    if (next.email || next.password) {
      setFormError(null);
      shake();
      return;
    }

    Keyboard.dismiss();
    setFormError(null);
    setLoading(true);
    try {
      await signIn(email, password, remember);
      // On success the navigator swaps to the Dashboard automatically.
    } catch (err) {
      if (!mounted.current) {
        return;
      }
      const message =
        err instanceof AuthError
          ? err.message
          : 'Something went wrong. Please check your connection and try again.';
      setFormError(message);
      setPassword('');
      shake();
    } finally {
      if (mounted.current) {
        setLoading(false);
      }
    }
  };

  const handleGoogle = () => {
    Alert.alert(
      'Google Sign-In (placeholder)',
      'This button is a UI placeholder in the demo build and is not connected to Google.\n\n' +
        'To enable it, add @react-native-google-signin/google-signin with your OAuth client ID ' +
        'and SHA-1 fingerprint from Google Cloud Console. See README → "Going to production".',
      [{ text: 'Got it' }],
    );
  };

  const useDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrors({});
    setFormError(null);
  };

  return (
    <AuthLayout
      footer={
        <Animated.View style={[styles.footerRow, anims[3]]}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TextLink
            testID="go-register"
            title="Create account"
            onPress={() => navigation.navigate('Register')}
          />
        </Animated.View>
      }
    >
      <Animated.View style={[styles.hero, anims[0]]}>
        <BrandLogo size={isSmallDevice ? 52 : 60} />
        <Text style={styles.title} accessibilityRole="header">
          Welcome back
        </Text>
        <Text style={styles.subtitle}>
          Sign in to continue to your workspace.
        </Text>
      </Animated.View>

      <Animated.View style={[styles.card, anims[1], shakeStyle]}>
        {formError ? (
          <FormBanner tone="error" message={formError} testID="login-error" />
        ) : notice ? (
          <FormBanner tone="success" message={notice} testID="login-notice" />
        ) : null}

        <TextField
          testID="email-input"
          label="Email address"
          icon={MailIcon}
          placeholder="name@company.com"
          value={email}
          onChangeText={onChangeEmail}
          onBlur={() => {
            setTouched(t => ({ ...t, email: true }));
            if (email) {
              setErrors(e => ({ ...e, email: validateEmail(email) }));
            }
          }}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          importantForAutofill="yes"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordRef.current?.focus()}
          editable={!loading}
        />

        <TextField
          ref={passwordRef}
          testID="password-input"
          label="Password"
          icon={LockIcon}
          placeholder="Enter your password"
          value={password}
          onChangeText={onChangePassword}
          onBlur={() => {
            setTouched(t => ({ ...t, password: true }));
            if (password) {
              setErrors(e => ({
                ...e,
                password: validateLoginPassword(password),
              }));
            }
          }}
          error={errors.password}
          secureToggle
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          editable={!loading}
        />

        <View style={styles.optionsRow}>
          <Checkbox
            testID="remember-me"
            checked={remember}
            onChange={setRemember}
            label="Remember me"
          />
          <TextLink
            testID="go-forgot"
            title="Forgot password?"
            onPress={() =>
              navigation.navigate('ForgotPassword', { email: email.trim() })
            }
          />
        </View>

        <PrimaryButton
          testID="sign-in-button"
          title="Sign In"
          loadingTitle="Signing in…"
          onPress={handleSubmit}
          loading={loading}
        />

        <Divider label="or continue with" />

        <PrimaryButton
          testID="google-button"
          variant="outline"
          title="Sign in with Google"
          icon={<GoogleIcon size={20} />}
          onPress={handleGoogle}
          disabled={loading}
        />
      </Animated.View>

      <Animated.View style={anims[2]}>
        <DemoCredentials onUse={useDemo} />
      </Animated.View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginBottom: isSmallDevice ? spacing.lg : spacing.xl,
  },
  title: {
    ...typography.display,
    color: colors.text,
    marginTop: isSmallDevice ? spacing.md : spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: isSmallDevice ? spacing.lg : spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(227,230,239,0.8)',
    ...shadows.lg,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: spacing.xl,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  footerText: { ...typography.body, fontSize: 14, color: colors.textSecondary },
});
