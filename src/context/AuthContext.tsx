import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import * as authService from '../services/authService';
import type { Session, User } from '../services/authService';
import { getJSON, remove, setJSON, StorageKeys } from '../services/storage';

type AuthStatus = 'restoring' | 'signedOut' | 'signedIn';

interface PersistedSession extends Session {
  remembered: boolean;
}

interface AuthContextValue {
  status: AuthStatus;
  session: PersistedSession | null;
  /** Email saved by "Remember me", used to pre-fill the sign-in form. */
  rememberedEmail: string | null;
  signIn: (email: string, password: string, remember: boolean) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<User>;
  requestPasswordReset: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('restoring');
  const [session, setSession] = useState<PersistedSession | null>(null);
  const [rememberedEmail, setRememberedEmail] = useState<string | null>(null);

  // Restore a remembered session on cold start.
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [saved, email] = await Promise.all([
        getJSON<PersistedSession>(StorageKeys.session),
        getJSON<string>(StorageKeys.rememberedEmail),
      ]);
      if (!mounted) {
        return;
      }
      setRememberedEmail(email);
      if (saved?.token && saved.remembered) {
        setSession(saved);
        setStatus('signedIn');
      } else {
        setStatus('signedOut');
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const signIn = useCallback(
    async (email: string, password: string, remember: boolean) => {
      const result = await authService.signIn(email, password);
      const next: PersistedSession = { ...result, remembered: remember };
      if (remember) {
        await Promise.all([
          setJSON(StorageKeys.session, next),
          setJSON(StorageKeys.rememberedEmail, result.user.email),
        ]);
        setRememberedEmail(result.user.email);
      } else {
        await Promise.all([
          remove(StorageKeys.session),
          remove(StorageKeys.rememberedEmail),
        ]);
        setRememberedEmail(null);
      }
      setSession(next);
      setStatus('signedIn');
    },
    [],
  );

  const signOut = useCallback(async () => {
    await authService.signOut();
    await remove(StorageKeys.session);
    setSession(null);
    setStatus('signedOut');
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      session,
      rememberedEmail,
      signIn,
      signOut,
      register: authService.register,
      requestPasswordReset: authService.requestPasswordReset,
    }),
    [status, session, rememberedEmail, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
