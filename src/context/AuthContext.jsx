import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { hashPassword, storage, uid } from '../utils/helpers';

const USERS_KEY = 'luxora.users';
const SESSION_KEY = 'luxora.session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => storage.get(USERS_KEY, []));
  const [sessionId, setSessionId] = useState(() => storage.get(SESSION_KEY, null));

  const persistUsers = (next) => {
    setUsers(next);
    storage.set(USERS_KEY, next);
  };

  const user = useMemo(() => {
    const found = users.find((u) => u.id === sessionId);
    if (!found) return null;
    const { passwordHash, ...safe } = found;
    return safe;
  }, [users, sessionId]);

  const startSession = (id, remember) => {
    setSessionId(id);
    if (remember) storage.set(SESSION_KEY, id);
    else storage.remove(SESSION_KEY);
  };

  const register = useCallback(
    async ({ name, email, password }) => {
      const normalized = email.trim().toLowerCase();
      if (users.some((u) => u.email === normalized)) {
        throw new Error('An account with this email already exists. Please sign in instead.');
      }
      const newUser = {
        id: uid('USR'),
        name: name.trim(),
        email: normalized,
        phone: '',
        city: '',
        passwordHash: await hashPassword(password),
        createdAt: new Date().toISOString(),
      };
      persistUsers([...users, newUser]);
      startSession(newUser.id, true);
      return newUser;
    },
    [users],
  );

  const login = useCallback(
    async ({ email, password, remember = true }) => {
      const normalized = email.trim().toLowerCase();
      const found = users.find((u) => u.email === normalized);
      if (!found || found.passwordHash !== (await hashPassword(password))) {
        throw new Error('Incorrect email or password.');
      }
      startSession(found.id, remember);
      return found;
    },
    [users],
  );

  /** One-click demo account for portfolio reviewers. */
  const loginDemo = useCallback(async () => {
    const email = 'demo@luxora.dev';
    let found = users.find((u) => u.email === email);
    if (!found) {
      found = {
        id: 'USR-DEMO',
        name: 'Alex Morgan',
        email,
        phone: '+1 555 010 2030',
        city: 'London',
        passwordHash: await hashPassword('Demo1234'),
        createdAt: new Date().toISOString(),
      };
      persistUsers([...users, found]);
    }
    startSession(found.id, true);
    return found;
  }, [users]);

  const logout = useCallback(() => {
    setSessionId(null);
    storage.remove(SESSION_KEY);
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      persistUsers(users.map((u) => (u.id === sessionId ? { ...u, ...updates } : u)));
    },
    [users, sessionId],
  );

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), register, login, loginDemo, logout, updateProfile }),
    [user, register, login, loginDemo, logout, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
