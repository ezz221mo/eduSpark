// const API_BASE_URL = "https://zed.techcrafter.dev/api/v1";

// export const getToken = () => localStorage.getItem("accessToken");

// export const fetchUsers = async (token) => {
//   const res = await fetch(
//     `${API_BASE_URL}/users?page=1&page_size=50`,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     }
//   );

//   if (!res.ok) throw new Error("Failed to fetch users");

//   return res.json();
// };

// export const updateUserRole = async (userId, role, token) => {
//   const res = await fetch(
//     `${API_BASE_URL}/users/${userId}/role`,
//     {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({ role }),
//     }
//   );

//   if (!res.ok) throw new Error("Failed to update role");

//   return res.json();
// };

// export const fetchMe = async (token) => {
//   const res = await fetch(`${API_BASE_URL}/users/me`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });

//   if (!res.ok) throw new Error("Failed to fetch user");

//   return res.json();
// };