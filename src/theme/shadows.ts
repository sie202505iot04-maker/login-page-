import { Platform, ViewStyle } from 'react-native';
import { colors } from './colors';

/** Soft, layered shadows. Android uses elevation, iOS uses shadow props. */
function make(
  elevation: number,
  opacity: number,
  blur: number,
  y: number,
): ViewStyle {
  return Platform.select<ViewStyle>({
    android: { elevation, shadowColor: colors.shadow },
    default: {
      shadowColor: colors.shadow,
      shadowOpacity: opacity,
      shadowRadius: blur,
      shadowOffset: { width: 0, height: y },
    },
  });
}

export const shadows = {
  sm: make(2, 0.06, 6, 2),
  md: make(6, 0.08, 14, 6),
  lg: make(12, 0.12, 24, 12),
};
