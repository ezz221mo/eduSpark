import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

export const ROLES = {
  GUEST: "guest",
  STUDENT: "student",
  PARENT: "parent",
  TEACHER: "teacher",
  ADMIN: "admin",
};

const ROLE_HOME = {
  [ROLES.GUEST]: "/",
  [ROLES.STUDENT]: "/StudentHome",
  [ROLES.PARENT]: "/ParentDashboard",
  [ROLES.TEACHER]: "/TeacherDashboard",
  [ROLES.ADMIN]: "/AdminDashboard",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    const token = localStorage.getItem("access_token");
    if (stored && token) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("userData");
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((userData) => {
    const normalizedUser = {
      ...userData,
      role: (userData.role || ROLES.STUDENT).toLowerCase(),
    };
    setUser(normalizedUser);
    localStorage.setItem("userData", JSON.stringify(normalizedUser));
    if (userData.access_token) {
      localStorage.setItem("access_token", userData.access_token);
    }
    if (userData.refresh_token) {
      localStorage.setItem("refresh_token", userData.refresh_token);
    }
    return ROLE_HOME[normalizedUser.role] || "/";
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("userData");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }, []);

  const role = user?.role || ROLES.GUEST;
  const isAuthenticated = !!user;

  const hasRole = useCallback(
    (...roles) => roles.map((r) => r.toLowerCase()).includes(role),
    [role]
  );

  return (
    <AuthContext.Provider
      value={{ user, role, isAuthenticated, loading, login, logout, hasRole, ROLES, ROLE_HOME }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
