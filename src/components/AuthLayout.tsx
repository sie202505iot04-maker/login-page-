import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, MAX_CONTENT_WIDTH, spacing } from '../theme';
import AuthBackground from './AuthBackground';

interface Props {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Shared shell for auth screens:
 *  - safe-area aware (edge-to-edge on Android 15+)
 *  - KeyboardAvoidingView + scroll so inputs are never hidden by the keyboard
 *  - content centred and width-capped for tablets / landscape / foldables
 */
export default function AuthLayout({ children, header, footer }: Props) {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <AuthBackground />
      <SafeAreaView
        style={styles.flex}
        edges={['top', 'bottom', 'left', 'right']}
      >
        {header}
        <KeyboardAvoidingView
          style={styles.flex}
          // 'padding' computes only the overlap with the keyboard, so it is
          // safe on Android whether or not the window was already resized.
          behavior="padding"
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            <View style={styles.content}>{children}</View>
            {footer ? <View style={styles.footer}>{footer}</View> : null}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  content: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
  footer: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    marginTop: spacing.xl,
  },
});
