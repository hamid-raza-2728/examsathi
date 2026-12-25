import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  apiRequest,
  clearStoredAuth,
  getStoredAuth,
  saveStoredAuth,
} from "../lib/api";

const AuthContext = createContext(null);

const LOCAL_USERS_KEY = "examsaathi_local_users";
export const LOCAL_ATTEMPTS_KEY = "examsaathi_my_attempts";

function isBackendOfflineError(error) {
  return (
    error instanceof TypeError ||
    error?.status === 502 ||
    error?.status === 503 ||
    error?.status === 504
  );
}

function isLocalToken(token) {
  return typeof token === "string" && token.startsWith("local-");
}

function readLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password) {
  try {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(`examsaathi:${password}`),
    );
    return [...new Uint8Array(digest)]
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    // Fallback sirf offline mode ke liye hai; asli password backend me BCrypt se save hota hai.
    let hash = 0;
    const value = `examsaathi:${password}`;
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    return `fallback-${hash}`;
  }
}

function publicUser(record) {
  const { passwordHash, ...user } = record;
  return user;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredAuth()?.user || null);
  const [token, setToken] = useState(() => getStoredAuth()?.token || null);
  const [authLoading, setAuthLoading] = useState(() => {
    const storedToken = getStoredAuth()?.token;
    return Boolean(storedToken && !isLocalToken(storedToken));
  });

  const persistSession = useCallback((nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    saveStoredAuth({ token: nextToken, user: nextUser });
  }, []);

  const clearSession = useCallback(() => {
    setToken(null);
    setUser(null);
    clearStoredAuth();
  }, []);

  // Page refresh par saved user ko backend se dobara verify/refresh karo.
  useEffect(() => {
    const stored = getStoredAuth();
    if (!stored?.token || isLocalToken(stored.token)) {
      return;
    }

    let cancelled = false;
    apiRequest("/api/auth/me", { token: stored.token })
      .then((freshUser) => {
        if (cancelled) return;
        persistSession(stored.token, freshUser);
      })
      .catch((error) => {
        if (cancelled) return;
        // Sirf 401 par logout; network band ho to saved data browser se hi dikhao.
        if (error.status === 401) clearSession();
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [clearSession, persistSession]);

  const registerLocal = useCallback(
    async ({ name, email, password, studentClass, stream, board, phone }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = readLocalUsers();
      if (users.some((item) => item.email === normalizedEmail)) {
        throw new Error("An account with this email already exists. Please login.");
      }

      const now = new Date().toISOString();
      const normalizedClass = studentClass || null;
      const record = {
        id: `local-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        passwordHash: await hashPassword(password),
        studentClass: normalizedClass,
        stream: normalizedClass === "12" ? stream || null : null,
        board: board || null,
        phone: phone || null,
        createdAt: now,
        lastLoginAt: now,
      };
      writeLocalUsers([...users, record]);
      persistSession(`local-${record.id}`, publicUser(record));
      return publicUser(record);
    },
    [persistSession],
  );

  const register = useCallback(
    async (data) => {
      try {
        const result = await apiRequest("/api/auth/register", {
          method: "POST",
          body: JSON.stringify(data),
        });
        persistSession(result.token, result.user);
        return result.user;
      } catch (error) {
        if (isBackendOfflineError(error)) {
          return registerLocal(data);
        }
        throw error;
      }
    },
    [persistSession, registerLocal],
  );

  const loginLocal = useCallback(
    async ({ email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = readLocalUsers();
      const record = users.find((item) => item.email === normalizedEmail);
      const passwordHash = await hashPassword(password);
      if (!record || record.passwordHash !== passwordHash) {
        throw new Error("Invalid email or password");
      }
      record.lastLoginAt = new Date().toISOString();
      writeLocalUsers(users);
      persistSession(`local-${record.id}`, publicUser(record));
      return publicUser(record);
    },
    [persistSession],
  );

  const login = useCallback(
    async (data) => {
      try {
        const result = await apiRequest("/api/auth/login", {
          method: "POST",
          body: JSON.stringify(data),
        });
        persistSession(result.token, result.user);
        return result.user;
      } catch (error) {
        if (isBackendOfflineError(error)) {
          return loginLocal(data);
        }
        throw error;
      }
    },
    [loginLocal, persistSession],
  );

  const logout = useCallback(async () => {
    const currentToken = token;
    clearSession();
    if (currentToken && !isLocalToken(currentToken)) {
      try {
        await apiRequest("/api/auth/logout", {
          method: "POST",
          token: currentToken,
        });
      } catch {
        // Logout par network error ignore karo; browser session already clear hai.
      }
    }
  }, [clearSession, token]);

  const updateProfile = useCallback(
    async (data) => {
      if (!token) throw new Error("Please login first.");

      if (isLocalToken(token)) {
        const users = readLocalUsers();
        const index = users.findIndex((item) => `local-${item.id}` === token);
        if (index === -1) throw new Error("Session expired. Please login again.");
        const normalizedClass = data.studentClass || null;
        users[index] = {
          ...users[index],
          name: data.name.trim(),
          studentClass: normalizedClass,
          stream: normalizedClass === "12" ? data.stream || null : null,
          board: data.board || null,
          phone: data.phone || null,
        };
        writeLocalUsers(users);
        const updated = publicUser(users[index]);
        persistSession(token, updated);
        return updated;
      }

      const updated = await apiRequest("/api/auth/me", {
        method: "PUT",
        token,
        body: JSON.stringify(data),
      });
      persistSession(token, updated);
      return updated;
    },
    [persistSession, token],
  );

  const fetchMyAttempts = useCallback(async () => {
    let localAttempts = [];
    try {
      const all = JSON.parse(localStorage.getItem(LOCAL_ATTEMPTS_KEY) || "[]");
      localAttempts = user?.email
        ? all.filter((item) => item.userEmail === user.email)
        : all;
    } catch {
      localAttempts = [];
    }

    if (!token || isLocalToken(token)) return localAttempts;

    try {
      const remote = await apiRequest("/api/auth/me/attempts", { token });
      const remoteAttempts = (remote || []).map((item) => ({
        id: `api-${item.id}`,
        subjectName: item.subjectName,
        score: item.score,
        totalQuestions: item.totalQuestions,
        attemptedQuestions: item.attemptedQuestions,
        submittedAt: item.submittedAt,
      }));
      return remoteAttempts.length ? remoteAttempts : localAttempts;
    } catch {
      return localAttempts;
    }
  }, [token, user?.email]);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoggedIn: Boolean(user && token),
      authLoading,
      login,
      register,
      logout,
      updateProfile,
      fetchMyAttempts,
    }),
    [authLoading, fetchMyAttempts, login, logout, register, token, updateProfile, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

export function saveLocalAttempt(attempt) {
  try {
    const all = JSON.parse(localStorage.getItem(LOCAL_ATTEMPTS_KEY) || "[]");
    all.unshift(attempt);
    localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(all.slice(0, 50)));
  } catch {
    // Storage full/blocked ho to test result page par koi asar nahi padna chahiye.
  }
}
