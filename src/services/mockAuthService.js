/**
 * Mock Auth Service
 * Full simulation of backend auth using the local mockUserStore.
 * Set USE_MOCK = false in src/config/apiConfig.js to switch to real API.
 */

import {
  validateLogin,
  isEmailTaken,
  registerUser,
  ADMIN_EMAIL,
} from "./mockUserStore";

const delay = (ms = 700) => new Promise((res) => setTimeout(res, ms));

function makeErr(detail, message) {
  const err = new Error(message);
  err.response = { data: { detail } };
  return err;
}

/** Login — username treated as email */
export const mockLoginUser = async (userName, password) => {
  await delay();
  try {
    const user = validateLogin(userName.trim(), password);
    return {
      access_token:  `mock_access_${user.role}_${Date.now()}`,
      refresh_token: `mock_refresh_${user.role}_${Date.now()}`,
      token_type:    "bearer",
      role:          user.role,
      name:          user.name || "",
      email:         user.email,
      birthdate:     user.birthdate || null,
      registeredAt:  user.registeredAt || null,
      children:      user.children || [],
    };
  } catch (err) {
    if (err.code === "NOT_FOUND")      throw makeErr("user not found",         "هذا الحساب غير موجود.");
    if (err.code === "WRONG_PASSWORD") throw makeErr("incorrect password",      "كلمة المرور غير صحيحة.");
    throw err;
  }
};

/** Register — creates a new user in the store */
export const mockSignupUser = async (email, password, role, extraData = {}) => {
  await delay();

  if (email.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase()) {
    throw makeErr("reserved admin email", "هذا البريد الإلكتروني محجوز للمسؤول.");
  }

  if (isEmailTaken(email)) {
    throw makeErr("email already registered", "هذا البريد الإلكتروني مسجل مسبقاً.");
  }

  const normalizedRole = (role || "student").toLowerCase();
  const userData = {
    email:    email.toLowerCase().trim(),
    password,
    role:     normalizedRole,
    ...extraData,
  };

  registerUser(userData);

  return {
    access_token:  `mock_access_${normalizedRole}_${Date.now()}`,
    refresh_token: `mock_refresh_${normalizedRole}_${Date.now()}`,
    token_type:    "bearer",
    role:          normalizedRole,
    email:         userData.email,
    name:          extraData.name || "",
    birthdate:     extraData.birthdate || null,
    registeredAt:  new Date().toISOString(),
  };
};

/** Forgot password — always succeeds in mock mode */
export const mockForgotPassword = async (_email) => {
  await delay();
  return { message: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني." };
};
