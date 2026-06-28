/**
 * Mock Auth Service
 * Simulates backend responses when USE_MOCK = true.
 * All functions match the exact signature of the real authService exports.
 */

const delay = (ms = 600) => new Promise((res) => setTimeout(res, ms));

const ROLE_MAP = {
  student: "student",
  teacher: "teacher",
  admin:   "admin",
  parent:  "parent",
};

/**
 * Mock login — succeeds for any credentials.
 * Username hint: type "student", "teacher", "admin", or "parent"
 * to get that role. Any other username defaults to "student".
 */
export const mockLoginUser = async (userName, _password) => {
  await delay();
  const lc = userName.trim().toLowerCase();
  const role = ROLE_MAP[lc] || "student";
  return {
    access_token:  `mock_access_${role}_token`,
    refresh_token: `mock_refresh_${role}_token`,
    token_type:    "bearer",
    role,
    name: lc.charAt(0).toUpperCase() + lc.slice(1) || "مستخدم",
    email: `${lc}@demo.zed`,
  };
};

/**
 * Mock register — succeeds for any valid input.
 */
export const mockSignupUser = async (email, _password, role) => {
  await delay();
  const normalizedRole = (role || "student").toLowerCase();
  return {
    access_token:  `mock_access_${normalizedRole}_token`,
    refresh_token: `mock_refresh_${normalizedRole}_token`,
    token_type:    "bearer",
    role:          normalizedRole,
    email,
  };
};

/**
 * Mock forgot-password — always returns success.
 */
export const mockForgotPassword = async (_email) => {
  await delay();
  return { message: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني." };
};
