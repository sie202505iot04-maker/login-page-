import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { AlertIcon, CheckCircleIcon, InfoIcon } from './Icons';

type Tone = 'error' | 'success' | 'info';

interface Props {
  tone: Tone;
  message: string;
  testID?: string;
}

const TONES = {
  error: {
    bg: colors.errorSoft,
    fg: colors.error,
    border: '#FECACA',
    Icon: AlertIcon,
  },
  success: {
    bg: colors.successSoft,
    fg: colors.success,
    border: '#A7F3D0',
    Icon: CheckCircleIcon,
  },
  info: {
    bg: colors.primarySoft,
    fg: colors.primary,
    border: '#C7D2FE',
    Icon: InfoIcon,
  },
};

/** Inline, screen-reader friendly status message for form-level feedback. */
export default function FormBanner({ tone, message, testID }: Props) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 1,
      duration: 260,
      useNativeDriver: true,
    }).start();
  }, [message, anim]);

  const t = TONES[tone];
  return (
    <Animated.View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={[
        styles.box,
        { backgroundColor: t.bg, borderColor: t.border, opacity: anim },
        {
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [-6, 0],
              }),
            },
          ],
        },
      ]}
    >
      <t.Icon size={18} color={t.fg} strokeWidth={2} />
      <Text style={[styles.text, { color: t.fg }]}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  text: { ...typography.caption, fontSize: 13.5, lineHeight: 19, flex: 1 },
});
