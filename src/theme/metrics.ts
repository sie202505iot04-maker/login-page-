import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

/** Reference device: 390 x 844 dp (a typical modern Android phone). */
const BASE_WIDTH = 390;

/**
 * Moderately scales a size by screen width so the layout feels right on
 * small (320dp) and large (480dp+) Android phones without over-scaling.
 */
export function scale(size: number, factor = 0.5): number {
  const ratio = Math.min(Math.max(width / BASE_WIDTH, 0.82), 1.25);
  return PixelRatio.roundToNearestPixel(size + (size * ratio - size) * factor);
}

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

/** Content never stretches wider than this (tablets, foldables, landscape). */
export const MAX_CONTENT_WIDTH = 460;

export const isSmallDevice = width < 360 || height < 680;
