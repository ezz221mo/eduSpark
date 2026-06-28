/**
 * Mock User Store
 * In-memory user registry backed by localStorage.
 * All functions here are synchronous.
 *
 * IMPORTANT: This is purely for mock/dev mode.
 * Remove when the real backend is connected (set USE_MOCK = false).
 */

const STORAGE_KEY = "zed_mock_users";

export const ADMIN_EMAIL    = "ezz78356@gmail.com";
const        ADMIN_PASSWORD = "Ezzabc123321";

const ADMIN_USER = {
  email:       ADMIN_EMAIL,
  role:        "admin",
  name:        "المسؤول",
  registeredAt: "2024-01-01T00:00:00.000Z",
  isAdminFixed: true,
};

function readUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

function writeUsers(users) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(users)); }
  catch {}
}

export function getAllUsers() {
  return readUsers();
}

export function findUserByEmail(email) {
  if (!email) return null;
  const lc = email.toLowerCase().trim();
  if (lc === ADMIN_EMAIL.toLowerCase()) return { ...ADMIN_USER };
  return readUsers().find((u) => u.email.toLowerCase() === lc) || null;
}

export function findStudentByEmail(email) {
  const user = findUserByEmail(email);
  return user && user.role === "student" ? user : null;
}

export function isEmailTaken(email) {
  return !!findUserByEmail(email);
}

/**
 * Validates login credentials.
 * Throws { code: "NOT_FOUND" | "WRONG_PASSWORD" } on failure.
 * Returns the user object on success.
 */
export function validateLogin(username, password) {
  const lc = username.toLowerCase().trim();

  if (lc === ADMIN_EMAIL.toLowerCase()) {
    if (password !== ADMIN_PASSWORD) throw { code: "WRONG_PASSWORD" };
    return { ...ADMIN_USER };
  }

  const users = readUsers();
  const user  = users.find((u) => u.email.toLowerCase() === lc);
  if (!user) throw { code: "NOT_FOUND" };
  if (user.password !== password) throw { code: "WRONG_PASSWORD" };
  return { ...user };
}

/**
 * Persists a new user to the store.
 * Does NOT validate — callers must check duplicates first.
 */
export function registerUser(userData) {
  const users = readUsers();
  users.push({ ...userData, registeredAt: new Date().toISOString() });
  writeUsers(users);
}

/**
 * Links a child email to a parent user's account in the store.
 */
export function addChildToParent(parentEmail, childEmail) {
  const users  = readUsers();
  const idx    = users.findIndex((u) => u.email.toLowerCase() === parentEmail.toLowerCase());
  if (idx === -1) return;
  const parent = users[idx];
  const children = parent.children || [];
  if (!children.includes(childEmail.toLowerCase())) {
    children.push(childEmail.toLowerCase());
  }
  users[idx] = { ...parent, children };
  writeUsers(users);

  const stored = localStorage.getItem("userData");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed.email?.toLowerCase() === parentEmail.toLowerCase()) {
        parsed.children = children;
        localStorage.setItem("userData", JSON.stringify(parsed));
      }
    } catch {}
  }
}
