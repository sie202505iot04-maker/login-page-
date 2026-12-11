import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { colors } from '../theme';

/** Soft decorative gradient wash behind the auth screens. Purely visual. */
export default function AuthBackground() {
  const { width } = useWindowDimensions();
  const h = Math.min(360, width * 0.9);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={h} style={styles.svg}>
        <Defs>
          <LinearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#E0E7FF" stopOpacity={0.95} />
            <Stop offset="1" stopColor={colors.background} stopOpacity={1} />
          </LinearGradient>
          <RadialGradient id="glowA" cx="50%" cy="50%" r="50%">
            <Stop
              offset="0"
              stopColor={colors.primaryLight}
              stopOpacity={0.28}
            />
            <Stop offset="1" stopColor={colors.primaryLight} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="glowB" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={colors.accent} stopOpacity={0.22} />
            <Stop offset="1" stopColor={colors.accent} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={h} fill="url(#wash)" />
        <Circle
          cx={width * 0.12}
          cy={h * 0.18}
          r={width * 0.42}
          fill="url(#glowA)"
        />
        <Circle
          cx={width * 0.95}
          cy={h * 0.05}
          r={width * 0.38}
          fill="url(#glowB)"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  svg: { position: 'absolute', top: 0, left: 0 },
});
