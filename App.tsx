/**
 * Sonydig — Login demo app
 * React Native CLI · TypeScript · Android
 *
 * Auth is MOCKED for client demonstration. See src/services/authService.ts.
 */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
