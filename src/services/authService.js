import axiosInstance from "../api/axios";
import { USE_MOCK } from "../config/apiConfig";
import { mockLoginUser, mockSignupUser, mockForgotPassword } from "./mockAuthService";

/**
 * Login
 * Toggle USE_MOCK in src/config/apiConfig.js to switch between real and mock.
 */
export const loginUser = async (userName, password) => {
  if (USE_MOCK) return mockLoginUser(userName, password);

  const params = new URLSearchParams();
  params.append("grant_type", "password");
  params.append("username", userName);
  params.append("password", password);

  const response = await axiosInstance.post("/auth/login", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return response.data;
};

/**
 * Register — extraData is stored in mock mode (name, birthdate, etc.)
 */
export const signupUser = async (email, password, role, extraData = {}) => {
  if (USE_MOCK) return mockSignupUser(email, password, role, extraData);

  const params = new URLSearchParams();
  params.append("email", email);
  params.append("password", password);
  params.append("role", role);

  const response = await axiosInstance.post("/auth/register", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return response.data;
};

/**
 * Forgot Password
 */
export const forgotPassword = async (email) => {
  if (USE_MOCK) return mockForgotPassword(email);

  const res = await axiosInstance.post("/auth/forgot-password", {
    email: email.trim(),
  });
  return res.data;
};
