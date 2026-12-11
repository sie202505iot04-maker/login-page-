import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

/**
 * Returns `count` animated styles that fade & slide up in a staggered cascade.
 * Runs on the native driver for 60fps.
 */
export function useEntranceAnimation(count: number, stagger = 70, delay = 60) {
  const values = useRef(
    Array.from({ length: count }, () => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    Animated.stagger(
      stagger,
      values.map(v =>
        Animated.timing(v, {
          toValue: 1,
          duration: 520,
          delay,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ),
    ).start();
  }, [values, stagger, delay]);

  return values.map(v => ({
    opacity: v,
    transform: [
      {
        translateY: v.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }),
      },
    ],
  }));
}
