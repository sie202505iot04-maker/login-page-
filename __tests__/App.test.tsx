import React from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import App from '../App';
import {
  __resetMockState,
  __setMockLatency,
} from '../src/services/authService';

beforeAll(() => __setMockLatency(0));
beforeEach(async () => {
  __resetMockState();
  await AsyncStorage.clear();
  jest.mocked(Alert.alert).mockRestore?.();
});

async function renderApp() {
  await render(<App />);
  await screen.findByTestId('sign-in-button');
}

async function signInAs(email: string, password: string) {
  await fireEvent.changeText(screen.getByTestId('email-input'), email);
  await fireEvent.changeText(screen.getByTestId('password-input'), password);
  await fireEvent.press(screen.getByTestId('sign-in-button'));
}

describe('Login screen', () => {
  it('renders all required elements', async () => {
    await renderApp();
    expect(screen.getByText('Welcome back')).toBeTruthy();
    expect(screen.getByText('Email address')).toBeTruthy();
    expect(screen.getByText('Password')).toBeTruthy();
    expect(screen.getByText('Remember me')).toBeTruthy();
    expect(screen.getByText('Forgot password?')).toBeTruthy();
    expect(screen.getByText('Sign in with Google')).toBeTruthy();
    expect(screen.getByText('Create account')).toBeTruthy();
    expect(screen.getByText('DEMO MODE')).toBeTruthy();
  });

  it('shows empty-field errors', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('sign-in-button'));
    expect(
      await screen.findByText('Please enter your email address.'),
    ).toBeTruthy();
    expect(screen.getByText('Please enter your password.')).toBeTruthy();
  });

  it('shows email format and password length errors', async () => {
    await renderApp();
    await signInAs('not-an-email', 'short');
    expect(await screen.findByText(/valid email address/)).toBeTruthy();
    expect(screen.getByText(/at least 8 characters/)).toBeTruthy();
  });

  it('toggles password visibility', async () => {
    await renderApp();
    const input = screen.getByTestId('password-input');
    expect(input.props.secureTextEntry).toBe(true);
    await fireEvent.press(screen.getByTestId('password-input-toggle'));
    expect(screen.getByTestId('password-input').props.secureTextEntry).toBe(
      false,
    );
  });

  it('handles invalid credentials', async () => {
    await renderApp();
    await signInAs('demo@sonydig.app', 'Wrong@1234');
    expect(await screen.findByTestId('login-error')).toBeTruthy();
    expect(
      screen.getByText(/email or password you entered is incorrect/),
    ).toBeTruthy();
  });

  it('opens the Google placeholder notice', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await renderApp();
    await fireEvent.press(screen.getByTestId('google-button'));
    expect(alert).toHaveBeenCalledWith(
      'Google Sign-In (placeholder)',
      expect.stringContaining('not connected to Google'),
      expect.any(Array),
    );
  });
});

describe('Auth flow', () => {
  it('signs in with demo credentials, then logs out', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('use-demo'));
    await fireEvent.press(screen.getByTestId('sign-in-button'));
    expect(await screen.findByTestId('dashboard')).toBeTruthy();
    expect(screen.getByText(/Alex/)).toBeTruthy();

    // Confirm the sign-out dialog by pressing its destructive button.
    jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => {
      buttons?.find(b => b.style === 'destructive')?.onPress?.();
    });
    await fireEvent.press(screen.getByTestId('logout-button'));
    expect(await screen.findByTestId('sign-in-button')).toBeTruthy();
  });

  it('persists the session only when Remember me is checked', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('remember-me'));
    await signInAs('demo@sonydig.app', 'Demo@1234');
    await screen.findByTestId('dashboard');
    expect(await AsyncStorage.getItem('@sonydig/session')).toContain(
      'demo@sonydig.app',
    );
    expect(await AsyncStorage.getItem('@sonydig/rememberedEmail')).toBe(
      '"demo@sonydig.app"',
    );
  });

  it('does not persist the session when Remember me is unchecked', async () => {
    await renderApp();
    await signInAs('demo@sonydig.app', 'Demo@1234');
    await screen.findByTestId('dashboard');
    expect(await AsyncStorage.getItem('@sonydig/session')).toBeNull();
  });

  it('restores a remembered session on launch', async () => {
    await AsyncStorage.setItem(
      '@sonydig/session',
      JSON.stringify({
        user: {
          id: 'demo-1',
          name: 'Alex Morgan',
          email: 'demo@sonydig.app',
          createdAt: '',
        },
        token: 'mock.x.y',
        signedInAt: new Date().toISOString(),
        provider: 'password',
        remembered: true,
      }),
    );
    await render(<App />);
    expect(await screen.findByTestId('dashboard')).toBeTruthy();
  });

  it('navigates to Forgot Password and sends a reset link', async () => {
    await renderApp();
    await fireEvent.changeText(
      screen.getByTestId('email-input'),
      'demo@sonydig.app',
    );
    await fireEvent.press(screen.getByTestId('go-forgot'));
    const input = await screen.findByTestId('forgot-email-input');
    expect(input.props.value).toBe('demo@sonydig.app');
    await fireEvent.press(screen.getByTestId('send-reset-button'));
    expect(await screen.findByTestId('reset-sent')).toBeTruthy();
    expect(screen.getByText('Check your inbox')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('reset-back-button'));
    expect(await screen.findByTestId('login-notice')).toBeTruthy();
  });

  it('registers a new account and signs in with it', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('go-register'));
    await screen.findByTestId('create-account-button');

    // Validation first
    await fireEvent.press(screen.getByTestId('create-account-button'));
    expect(
      await screen.findByText('Please enter your full name.'),
    ).toBeTruthy();
    expect(screen.getByText(/accept the Terms/)).toBeTruthy();

    await fireEvent.changeText(screen.getByTestId('name-input'), 'Jane Cooper');
    await fireEvent.changeText(
      screen.getByTestId('register-email-input'),
      'jane@example.com',
    );
    await fireEvent.changeText(
      screen.getByTestId('register-password-input'),
      'Valid@123',
    );
    await fireEvent.changeText(
      screen.getByTestId('confirm-password-input'),
      'Valid@123',
    );
    await fireEvent.press(screen.getByTestId('terms-checkbox'));
    await fireEvent.press(screen.getByTestId('create-account-button'));

    expect(
      await screen.findByText(/Account created successfully/),
    ).toBeTruthy();
    await waitFor(() =>
      expect(screen.getByTestId('email-input').props.value).toBe(
        'jane@example.com',
      ),
    );
    await fireEvent.changeText(
      screen.getByTestId('password-input'),
      'Valid@123',
    );
    await fireEvent.press(screen.getByTestId('sign-in-button'));
    expect(await screen.findByTestId('dashboard')).toBeTruthy();
    expect(screen.getByText(/Jane/)).toBeTruthy();
  });
});
