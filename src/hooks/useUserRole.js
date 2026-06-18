// import { useState } from "react";
// import {
//   fetchUsers,
//   updateUserRole,
//   fetchMe,
//   getToken,
// } from "./api";

// export const useUserRole = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const searchUser = async (email) => {
//     const token = getToken();
//     setLoading(true);

//     try {
//       const data = await fetchUsers(token);

//       const users = Array.isArray(data)
//         ? data
//         : data.data || [];

//       const found = users.find(
//         (u) =>
//           u.email?.toLowerCase() === email.toLowerCase()
//       );

//       setUser(found || null);
//       return found;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const changeRole = async (userId, role) => {
//     const token = getToken();

//     await updateUserRole(userId, role, token);

//     const updatedMe = await fetchMe(token);
//     localStorage.setItem(
//       "userData",
//       JSON.stringify(updatedMe)
//     );

//     return updatedMe;
//   };

//   return {
//     user,
//     loading,
//     searchUser,
//     changeRole,
//   };
// };