import React from 'react';
import { Pressable, StyleSheet, Text, TextStyle } from 'react-native';
import { colors, typography } from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  style?: TextStyle;
  testID?: string;
}

export default function TextLink({ title, onPress, style, testID }: Props) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="link"
      testID={testID}
    >
      {({ pressed }) => (
        <Text style={[styles.text, pressed && styles.pressed, style]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: { ...typography.label, fontSize: 14, color: colors.primary },
  pressed: { opacity: 0.6 },
});
