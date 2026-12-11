import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { APP_CONFIG } from '../config/app';
import { colors, shadows, typography } from '../theme';

interface Props {
  size?: number;
  showName?: boolean;
}

/**
 * BRAND LOGO PLACEHOLDER — swap the <Svg> below for the client's logo
 * (an SVG component or an <Image source={require('../assets/logo.png')} />).
 */
export default function BrandLogo({ size = 64, showName = true }: Props) {
  return (
    <View
      style={styles.row}
      accessibilityRole="image"
      accessibilityLabel={`${APP_CONFIG.brandName} logo`}
    >
      <View
        style={[
          styles.mark,
          { width: size, height: size, borderRadius: size * 0.3 },
        ]}
      >
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Defs>
            <LinearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={colors.primaryLight} />
              <Stop offset="1" stopColor={colors.primaryDark} />
            </LinearGradient>
          </Defs>
          <Rect width={64} height={64} rx={19} fill="url(#logoGrad)" />
          {/* Stylised "L" + light ray */}
          <Path
            d="M23 18v26h18"
            stroke="#fff"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <Path
            d="M33 20.5 44 20.5M38.5 15v11"
            stroke="#C7D2FE"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </Svg>
      </View>
      {showName ? (
        <Text style={styles.name}>{APP_CONFIG.brandName}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center' },
  mark: { ...shadows.md, backgroundColor: colors.primary, overflow: 'visible' },
  name: {
    ...typography.label,
    marginTop: 10,
    color: colors.textSecondary,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
  },
});
