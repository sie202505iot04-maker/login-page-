import { Platform, TextStyle } from 'react-native';
import { scale } from './metrics';

const family = Platform.select({ android: 'sans-serif', default: undefined });
const familyMedium = Platform.select({
  android: 'sans-serif-medium',
  default: undefined,
});

export const typography = {
  display: {
    fontFamily: familyMedium,
    fontSize: scale(30),
    lineHeight: scale(38),
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  title: {
    fontFamily: familyMedium,
    fontSize: scale(22),
    lineHeight: scale(30),
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontFamily: family,
    fontSize: scale(15),
    lineHeight: scale(22),
    fontWeight: '400',
  },
  body: {
    fontFamily: family,
    fontSize: scale(15),
    lineHeight: scale(21),
    fontWeight: '400',
  },
  label: {
    fontFamily: familyMedium,
    fontSize: scale(13),
    lineHeight: scale(18),
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  button: {
    fontFamily: familyMedium,
    fontSize: scale(16),
    lineHeight: scale(22),
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  caption: {
    fontFamily: family,
    fontSize: scale(12.5),
    lineHeight: scale(17),
    fontWeight: '400',
  },
} satisfies Record<string, TextStyle>;
