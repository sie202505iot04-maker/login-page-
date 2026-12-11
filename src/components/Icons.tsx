/**
 * Lightweight stroke icon set drawn with react-native-svg (no icon font needed,
 * so nothing extra to link in Gradle). 24x24 grid, 1.8px stroke.
 */
import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '../theme';

export interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

function base(
  { size = 20, color = colors.textMuted, strokeWidth = 1.8 }: IconProps,
  children: React.ReactNode,
) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </Svg>
  );
}

export const MailIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Rect x={3} y={5} width={18} height={14} rx={3} />
      <Path d="m4 7.5 7.1 5a1.6 1.6 0 0 0 1.8 0l7.1-5" />
    </>,
  );

export const LockIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Rect x={4.5} y={10.5} width={15} height={10} rx={2.6} />
      <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <Path d="M12 14.5v2" />
    </>,
  );

export const EyeIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Circle cx={12} cy={12} r={3} />
    </>,
  );

export const EyeOffIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M10.6 5.6A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.4 3.2" />
      <Path d="M6.6 6.6C4 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.4 9.4 0 0 0 5.4-1.6" />
      <Path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      <Path d="m3 3 18 18" />
    </>,
  );

export const UserIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Circle cx={12} cy={8} r={4} />
      <Path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
    </>,
  );

export const CheckIcon = (p: IconProps) =>
  base(p, <Path d="m5 12.5 4.5 4.5L19 7.5" />);

export const ArrowLeftIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M19 12H5" />
      <Path d="m11 6-6 6 6 6" />
    </>,
  );

export const AlertIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Circle cx={12} cy={12} r={9} />
      <Path d="M12 7.5v5" />
      <Path d="M12 16.2v.1" />
    </>,
  );

export const CheckCircleIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Circle cx={12} cy={12} r={9} />
      <Path d="m8 12.3 2.7 2.7L16 9.6" />
    </>,
  );

export const InfoIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Circle cx={12} cy={12} r={9} />
      <Path d="M12 11v5" />
      <Path d="M12 7.8v.1" />
    </>,
  );

export const LogOutIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M14 4.5h3.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H14" />
      <Path d="M10 16.5 5.5 12 10 7.5" />
      <Path d="M5.5 12H15" />
    </>,
  );

export const ShieldIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <Path d="m9 12 2.2 2.2L15.5 10" />
    </>,
  );

export const KeyIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Circle cx={8} cy={15} r={4} />
      <Path d="m10.8 12.2 8.7-8.7" />
      <Path d="m16.5 6.5 2.5 2.5" />
      <Path d="m14 9 2 2" />
    </>,
  );

export const ChartIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M4 20h16" />
      <Rect x={5.5} y={11} width={3} height={6} rx={1} />
      <Rect x={10.5} y={7} width={3} height={10} rx={1} />
      <Rect x={15.5} y={4} width={3} height={13} rx={1} />
    </>,
  );

export const CalendarIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Rect x={3.5} y={5} width={17} height={15.5} rx={3} />
      <Path d="M3.5 10h17" />
      <Path d="M8 3v4" />
      <Path d="M16 3v4" />
    </>,
  );

export const BellIcon = (p: IconProps) =>
  base(
    p,
    <>
      <Path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15l1.5-2Z" />
      <Path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
    </>,
  );

/** Google "G" mark in its official colours (for the Sign in with Google button). */
export function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5Z"
      />
      <Path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"
      />
      <Path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44Z"
      />
      <Path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5Z"
      />
    </Svg>
  );
}
