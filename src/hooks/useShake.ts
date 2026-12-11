import { useCallback, useRef } from 'react';
import { Animated, Easing } from 'react-native';

/** Subtle horizontal shake used to draw attention to a failed submit. */
export function useShake() {
  const value = useRef(new Animated.Value(0)).current;

  const shake = useCallback(() => {
    value.setValue(0);
    Animated.sequence(
      [10, -10, 7, -7, 3, 0].map(toValue =>
        Animated.timing(value, {
          toValue,
          duration: 55,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ),
    ).start();
  }, [value]);

  return { shakeStyle: { transform: [{ translateX: value }] }, shake };
}
