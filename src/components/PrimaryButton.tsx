import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { colors, radius, scale, shadows, spacing, typography } from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  loadingTitle?: string;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  icon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

/**
 * Button with press-scale feedback and an inline loading state.
 * While loading it is disabled to prevent double submits.
 */
export default function PrimaryButton({
  title,
  onPress,
  loading = false,
  loadingTitle,
  disabled = false,
  variant = 'primary',
  icon,
  style,
  testID,
}: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const isDisabled = disabled || loading;

  const animateTo = (toValue: number) =>
    Animated.spring(scaleAnim, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();

  const v = VARIANTS[variant];

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }] },
        variant === 'primary' && shadows.md,
        styles.radius,
        style,
      ]}
    >
      <Pressable
        testID={testID}
        onPress={onPress}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        disabled={isDisabled}
        android_ripple={{ color: v.ripple, borderless: false }}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        style={[
          styles.base,
          { backgroundColor: v.bg, borderColor: v.border },
          isDisabled && !loading && styles.disabled,
        ]}
      >
        <View style={styles.inner}>
          {loading ? (
            <ActivityIndicator
              color={v.fg}
              size="small"
              style={styles.spinner}
            />
          ) : icon ? (
            <View style={styles.icon}>{icon}</View>
          ) : null}
          <Text style={[styles.text, { color: v.fg }]} numberOfLines={1}>
            {loading && loadingTitle ? loadingTitle : title}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const VARIANTS = {
  primary: {
    bg: colors.primary,
    fg: colors.textOnPrimary,
    border: colors.primary,
    ripple: 'rgba(255,255,255,0.18)',
  },
  outline: {
    bg: colors.surface,
    fg: colors.text,
    border: colors.border,
    ripple: 'rgba(67,56,202,0.08)',
  },
  ghost: {
    bg: 'transparent',
    fg: colors.primary,
    border: 'transparent',
    ripple: 'rgba(67,56,202,0.08)',
  },
  danger: {
    bg: colors.surface,
    fg: colors.error,
    border: '#FECACA',
    ripple: 'rgba(220,38,38,0.08)',
  },
} as const;

const styles = StyleSheet.create({
  radius: { borderRadius: radius.md },
  base: {
    height: scale(54),
    borderRadius: radius.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    overflow: 'hidden',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: { marginRight: spacing.sm },
  icon: { marginRight: spacing.sm },
  text: { ...typography.button },
  disabled: { opacity: 0.55 },
});
