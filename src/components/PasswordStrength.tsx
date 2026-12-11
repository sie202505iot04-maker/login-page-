import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import {
  getPasswordStrength,
  PASSWORD_RULES,
  STRENGTH_LABELS,
} from '../utils/validation';
import { CheckIcon } from './Icons';

const STRENGTH_COLORS = ['#E3E6EF', '#DC2626', '#F59E0B', '#0EA5E9', '#059669'];

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) {
    return null;
  }
  const strength = getPasswordStrength(password);
  return (
    <View style={styles.wrapper} testID="password-strength">
      <View style={styles.barRow}>
        {[1, 2, 3, 4].map(i => (
          <View
            key={i}
            style={[
              styles.bar,
              {
                backgroundColor:
                  i <= strength ? STRENGTH_COLORS[strength] : colors.border,
              },
            ]}
          />
        ))}
        <Text style={[styles.label, { color: STRENGTH_COLORS[strength] }]}>
          {STRENGTH_LABELS[strength]}
        </Text>
      </View>
      <View style={styles.rules}>
        {PASSWORD_RULES.map(rule => {
          const ok = rule.test(password);
          return (
            <View key={rule.id} style={styles.rule}>
              <View style={[styles.dot, ok && styles.dotOk]}>
                {ok ? (
                  <CheckIcon size={9} color="#fff" strokeWidth={3.5} />
                ) : null}
              </View>
              <Text style={[styles.ruleText, ok && styles.ruleOk]}>
                {rule.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: -spacing.xs, marginBottom: spacing.md },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bar: { flex: 1, height: 4, borderRadius: 2 },
  label: { ...typography.label, fontSize: 12, width: 52, textAlign: 'right' },
  rules: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.xs },
  rule: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingVertical: 3,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  dotOk: { backgroundColor: colors.success },
  ruleText: { ...typography.caption, fontSize: 12, color: colors.textMuted },
  ruleOk: { color: colors.textSecondary },
});
