import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  Login: { registeredEmail?: string; resetEmail?: string } | undefined;
  Register: undefined;
  ForgotPassword: { email?: string } | undefined;
};

export type AppStackParamList = {
  Dashboard: undefined;
};

export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;
