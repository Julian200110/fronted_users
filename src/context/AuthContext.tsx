import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../services/api";
import type {
  LoginCredentials,
  RegisterPayload,
  ProfileUpdate,
  User,
} from "../types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  updateProfile: (changes: ProfileUpdate) => Promise<void>;
  logout: () => Promise<void>;
}

const SESSION_KEY = "he_session";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface StoredSession {
  user: User;
  token: string;
}

function readSession(): StoredSession | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = readSession();
    if (session) {
      setUser(session.user);
      setToken(session.token);
    }
    setLoading(false);
  }, []);

  const persist = useCallback((session: StoredSession) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session.user);
    setToken(session.token);
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const { user, token } = await api.login(credentials);
      persist({ user, token });
    },
    [persist]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      await api.register(payload);
      const { user, token } = await api.login({
        email: payload.email,
        password: payload.password,
      });
      persist({
        user: {
          ...user,
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email,
        },
        token,
      });
    },
    [persist]
  );

  const updateProfile = useCallback(
    async (changes: ProfileUpdate) => {
      if (!user || !token) throw new Error("No hay sesión activa");
      await api.updateProfile(user.id, changes, token);
      persist({ user: { ...user, ...changes }, token });
    },
    [user, token, persist]
  );

  const logout = useCallback(async () => {
    if (token) {
      try {
        await api.logout(token);
      } catch {
      }
    }
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setToken(null);
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, loading, login, register, updateProfile, logout }),
    [user, token, loading, login, register, updateProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
}
