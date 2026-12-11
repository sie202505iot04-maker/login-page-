import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { APP_CONFIG, DEMO_ACCOUNTS } from '../config/app';
import { colors, radius, spacing, typography } from '../theme';
import { KeyIcon } from './Icons';

interface Props {
  onUse: (email: string, password: string) => void;
}

/**
 * Visible only in demo builds (APP_CONFIG.demoMode). Lets the client fill
 * the form with a demo account in one tap. Remove for production.
 */
export default function DemoCredentials({ onUse }: Props) {
  if (!APP_CONFIG.demoMode) {
    return null;
  }
  const account = DEMO_ACCOUNTS[0];
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>DEMO MODE</Text>
        </View>
        <Text style={styles.note}>Mock sign-in · no server</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.creds}>
          <Text style={styles.cred} selectable>
            {account.email}
          </Text>
          <Text style={styles.cred} selectable>
            {account.password}
          </Text>
        </View>
        <Pressable
          testID="use-demo"
          onPress={() => onUse(account.email, account.password)}
          style={({ pressed }) => [styles.useBtn, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Fill in demo credentials"
        >
          <KeyIcon size={15} color={colors.primary} strokeWidth={2} />
          <Text style={styles.useText}>Use</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C7D2FE',
    backgroundColor: 'rgba(238,242,255,0.7)',
    padding: spacing.sm,
    marginTop: spacing.lg,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  note: { ...typography.caption, color: colors.textSecondary },
  body: { flexDirection: 'row', alignItems: 'center' },
  creds: { flex: 1 },
  cred: {
    ...typography.caption,
    fontSize: 13,
    color: colors.text,
    fontFamily: 'monospace',
  },
  useBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  useText: { ...typography.label, color: colors.primary },
  pressed: { opacity: 0.7 },
});
