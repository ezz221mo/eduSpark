import axios from "../api/axios";

export const loginUser = async (userName, password) => {
  const params = new URLSearchParams();

  params.append("grant_type", "password");
  params.append("username", userName); // API عندك يستخدم username
  params.append("password", password);

  const response = await axios.post("/auth/login", params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
};
export const signupUser = async (email, password, role) => {
  const params = new URLSearchParams();

  params.append("email", email);
  params.append("password", password);
  params.append("role", role);

  const response = await axios.post("/auth/signup", params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
};

export const forgotPassword = async (email) => {
  const res = await axios.post(
    "https://evolve.techcrafter.dev/api/v1/auth/forgot-password",
    {
      email: email.trim()
    }
  );

  return res.data;
};

