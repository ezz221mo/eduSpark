import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://evolve.techcrafter.dev/api/v1", 
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ interceptor على instance نفسه
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      window.location.href = "/login";
    }

    if (status === 429) {
      console.warn("Too many requests - rate limit hit");
    }

    return Promise.reject(error);
  }
);
export default axiosInstance;