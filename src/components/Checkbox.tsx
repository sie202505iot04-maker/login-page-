import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { colors, typography } from '../theme';
import { CheckIcon } from './Icons';

interface Props {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  testID?: string;
}

export default function Checkbox({ checked, onChange, label, testID }: Props) {
  const anim = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: checked ? 1 : 0,
      useNativeDriver: false,
      speed: 30,
      bounciness: 8,
    }).start();
  }, [checked, anim]);

  return (
    <Pressable
      testID={testID}
      onPress={() => onChange(!checked)}
      hitSlop={8}
      style={styles.row}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
    >
      <Animated.View
        style={[
          styles.box,
          {
            backgroundColor: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [colors.surface, colors.primary],
            }),
            borderColor: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [colors.borderStrong, colors.primary],
            }),
          },
        ]}
      >
        <Animated.View style={{ opacity: anim, transform: [{ scale: anim }] }}>
          <CheckIcon size={14} color="#fff" strokeWidth={3} />
        </Animated.View>
      </Animated.View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  box: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  label: { ...typography.body, fontSize: 14, color: colors.textSecondary },
});
