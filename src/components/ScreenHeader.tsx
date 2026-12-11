import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme';
import { ArrowLeftIcon } from './Icons';

export default function ScreenHeader({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.row}>
      <Pressable
        testID="back-button"
        onPress={onBack}
        hitSlop={10}
        style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <ArrowLeftIcon size={20} color={colors.text} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, paddingTop: spacing.xs },
  btn: {
    width: 42,
    height: 42,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  pressed: { opacity: 0.7 },
});
