import axios from "axios";
import { API_BASE_URL } from "../config/apiConfig";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (!error.response) {
      return Promise.reject(
        Object.assign(new Error("تعذّر الاتصال بالخادم. يرجى المحاولة لاحقاً."), {
          isNetworkError: true,
        })
      );
    }

    if (status === 401) {
      const isDemoToken = localStorage.getItem("access_token")?.startsWith("mock_");
      if (!isDemoToken) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
      }
    }

    if (status === 429) {
      return Promise.reject(
        Object.assign(new Error("تم تجاوز الحد المسموح من الطلبات. يرجى الانتظار قليلاً."), {
          isRateLimited: true,
        })
      );
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
