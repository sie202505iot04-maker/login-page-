import React from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import BrandLogo from '../components/BrandLogo';
import { colors } from '../theme';

/** Shown for a moment on cold start while a remembered session is restored. */
export default function SplashScreen() {
  return (
    <View style={styles.root} testID="splash">
      <StatusBar barStyle="dark-content" />
      <BrandLogo size={72} />
      <ActivityIndicator color={colors.primary} style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  spinner: { marginTop: 28 },
});
