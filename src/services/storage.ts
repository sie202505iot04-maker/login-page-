import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin, typed, failure-tolerant wrapper over AsyncStorage.
 * NOTE: AsyncStorage is NOT encrypted. In production, store auth tokens in
 * the Android Keystore (e.g. react-native-keychain / EncryptedSharedPreferences).
 */
const PREFIX = '@sonydig/';

export const StorageKeys = {
  session: `${PREFIX}session`,
  rememberedEmail: `${PREFIX}rememberedEmail`,
  registeredUsers: `${PREFIX}registeredUsers`,
} as const;

export async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function setJSON(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Non-fatal: the app keeps working with in-memory state.
  }
}

export async function remove(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // ignore
  }
}
