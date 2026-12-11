/* eslint-env jest */
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

// Animated timing callbacks fire from Jest's timer shim outside act(); these
// warnings are noise for UI-flow tests, so filter just that message.
const originalError = console.error;
jest.spyOn(console, 'error').mockImplementation((msg, ...args) => {
  if (typeof msg === 'string' && msg.includes('not wrapped in act(')) {
    return;
  }
  originalError(msg, ...args);
});
