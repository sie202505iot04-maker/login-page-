import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AuthLayout from '../components/AuthLayout';
import FormBanner from '../components/FormBanner';
import { MailIcon, ShieldIcon } from '../components/Icons';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import TextLink from '../components/TextLink';
import { useAuth } from '../context/AuthContext';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import { useShake } from '../hooks/useShake';
import type { AuthScreenProps } from '../navigation/types';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { normalizeEmail, validateEmail } from '../utils/validation';

const RESEND_COOLDOWN = 30;

export default function ForgotPasswordScreen({
  navigation,
  route,
}: AuthScreenProps<'ForgotPassword'>) {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState(route.params?.email ?? '');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const anims = useEntranceAnimation(2);
  const { shake, shakeStyle } = useShake();
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }
    const t = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const send = async () => {
    const err = validateEmail(email);
    setError(err);
    if (err) {
      shake();
      return;
    }
    Keyboard.dismiss();
    setLoading(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
      setCooldown(RESEND_COOLDOWN);
      successAnim.setValue(0);
      Animated.timing(successAnim, {
        toValue: 1,
        duration: 480,
        easing: Easing.out(Easing.back(1.4)),
        useNativeDriver: true,
      }).start();
    } catch {
      setError('Could not send the reset link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const backToLogin = () =>
    navigation.popTo(
      'Login',
      sent ? { resetEmail: normalizeEmail(email) } : undefined,
    );

  return (
    <AuthLayout
      header={<ScreenHeader onBack={() => navigation.goBack()} />}
      footer={
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Remembered it? </Text>
          <TextLink
            title="Back to sign in"
            onPress={backToLogin}
            testID="forgot-back-login"
          />
        </View>
      }
    >
      {sent ? (
        <Animated.View
          testID="reset-sent"
          style={[
            styles.card,
            styles.center,
            {
              opacity: successAnim,
              transform: [
                {
                  scale: successAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.94, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={[styles.iconCircle, styles.iconSuccess]}>
            <MailIcon size={30} color={colors.success} strokeWidth={1.9} />
          </View>
          <Text style={[styles.title, styles.textCenter]}>
            Check your inbox
          </Text>
          <Text style={[styles.subtitle, styles.textCenter]}>
            If an account exists for{' '}
            <Text style={styles.strong}>{normalizeEmail(email)}</Text>, you'll
            receive a link to reset your password shortly.
          </Text>
          <View style={styles.fullWidth}>
            <FormBanner
              tone="info"
              message="Demo mode: no email is actually sent. Connect a backend to deliver real reset emails."
            />
            <PrimaryButton
              title="Back to Sign In"
              onPress={backToLogin}
              testID="reset-back-button"
            />
            <View style={styles.resendRow}>
              {cooldown > 0 ? (
                <Text style={styles.footerText}>
                  Resend available in {cooldown}s
                </Text>
              ) : (
                <TextLink
                  title="Resend link"
                  onPress={send}
                  testID="resend-link"
                />
              )}
            </View>
          </View>
        </Animated.View>
      ) : (
        <>
          <Animated.View style={[styles.hero, anims[0]]}>
            <View style={styles.iconCircle}>
              <ShieldIcon size={30} color={colors.primary} strokeWidth={1.9} />
            </View>
            <Text style={styles.title} accessibilityRole="header">
              Forgot password?
            </Text>
            <Text style={styles.subtitle}>
              Enter the email linked to your account and we'll send you a secure
              link to reset your password.
            </Text>
          </Animated.View>
          <Animated.View style={[styles.card, anims[1], shakeStyle]}>
            <TextField
              testID="forgot-email-input"
              label="Email address"
              icon={MailIcon}
              placeholder="name@company.com"
              value={email}
              onChangeText={v => {
                setEmail(v);
                if (error) {
                  setError(validateEmail(v));
                }
              }}
              error={error}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              returnKeyType="send"
              onSubmitEditing={send}
              editable={!loading}
            />
            <PrimaryButton
              testID="send-reset-button"
              title="Send Reset Link"
              loadingTitle="Sending…"
              onPress={send}
              loading={loading}
              style={styles.submit}
            />
          </Animated.View>
        </>
      )}
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  hero: { marginBottom: spacing.xl },
  center: { alignItems: 'center' },
  textCenter: { textAlign: 'center' },
  fullWidth: { width: '100%', marginTop: spacing.xl },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  iconSuccess: { backgroundColor: colors.successSoft },
  title: { ...typography.display, color: colors.text },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: 8,
  },
  strong: { color: colors.text, fontWeight: '600' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(227,230,239,0.8)',
    ...shadows.lg,
  },
  submit: { marginTop: spacing.xs },
  resendRow: { alignItems: 'center', marginTop: spacing.lg },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: { ...typography.body, fontSize: 14, color: colors.textSecondary },
});
