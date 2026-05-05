import axios from "axios";

export const getUsers = async (params) => {
  const token = localStorage.getItem("access_token");

  const res = await axios.get(
    "https://evolve.techcrafter.dev/api/v1/users",
    {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

export const deleteUserApi = async (userId) => {
  const token = localStorage.getItem("access_token");

  const res = await axios.delete(
    `https://evolve.techcrafter.dev/api/v1/users/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};