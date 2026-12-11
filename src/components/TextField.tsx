import React, { forwardRef, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  type TextInputInstance,
  View,
} from 'react-native';
import { colors, radius, scale, spacing, typography } from '../theme';
import { AlertIcon, EyeIcon, EyeOffIcon, IconProps } from './Icons';

interface Props extends Omit<TextInputProps, 'style'> {
  label: string;
  icon?: React.ComponentType<IconProps>;
  error?: string | null;
  /** Renders a show/hide toggle and manages secureTextEntry internally. */
  secureToggle?: boolean;
  hint?: string;
  testID?: string;
}

const TextField = forwardRef<TextInputInstance, Props>(function TextFieldInner(
  {
    label,
    icon: Icon,
    error,
    secureToggle,
    secureTextEntry,
    hint,
    onFocus,
    onBlur,
    testID,
    ...inputProps
  },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
  const focusAnim = useRef(new Animated.Value(0)).current;
  const errorAnim = useRef(new Animated.Value(error ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: focused ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [focused, focusAnim]);

  useEffect(() => {
    Animated.timing(errorAnim, {
      toValue: error ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [error, errorAnim]);

  const borderColor = error
    ? colors.error
    : focusAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.border, colors.primary],
      });

  const iconColor = error
    ? colors.error
    : focused
    ? colors.primary
    : colors.textMuted;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Animated.View
        style={[
          styles.field,
          { borderColor },
          focused && styles.fieldFocused,
          !!error && styles.fieldError,
        ]}
      >
        {Icon ? (
          <View style={styles.leftIcon}>
            <Icon size={20} color={iconColor} />
          </View>
        ) : null}
        <TextInput
          ref={ref}
          testID={testID}
          style={styles.input}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.primaryLight}
          cursorColor={colors.primary}
          {...inputProps}
          secureTextEntry={secureToggle ? hidden : secureTextEntry}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
        />
        {secureToggle ? (
          <Pressable
            testID={testID ? `${testID}-toggle` : undefined}
            onPress={() => setHidden(h => !h)}
            hitSlop={12}
            style={styles.rightIcon}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          >
            {hidden ? (
              <EyeIcon size={20} color={colors.textSecondary} />
            ) : (
              <EyeOffIcon size={20} color={colors.textSecondary} />
            )}
          </Pressable>
        ) : null}
      </Animated.View>
      {error ? (
        <Animated.View
          style={[
            styles.errorRow,
            {
              opacity: errorAnim,
              transform: [
                {
                  translateY: errorAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-4, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <AlertIcon size={14} color={colors.error} strokeWidth={2} />
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {error}
          </Text>
        </Animated.View>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
});

export default TextField;

const FIELD_HEIGHT = scale(54);

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { ...typography.label, color: colors.text, marginBottom: spacing.xs },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: FIELD_HEIGHT,
    borderWidth: 1.5,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  fieldFocused: { backgroundColor: '#FCFCFF' },
  fieldError: { backgroundColor: colors.errorSoft },
  leftIcon: { marginRight: spacing.sm },
  rightIcon: { marginLeft: spacing.xs, padding: 2 },
  input: {
    ...typography.body,
    flex: 1,
    minWidth: 0,
    height: '100%',
    color: colors.text,
    paddingVertical: 0,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    gap: 6,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    flex: 1,
    marginTop: -1,
  },
  hint: { ...typography.caption, color: colors.textMuted, marginTop: 6 },
});
