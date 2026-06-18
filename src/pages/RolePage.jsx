// import { useState } from "react";
// import SearchUser from "../components/RoleManager/SearchUser";
// import UserCard from "../components/RoleManager/UserCard";
// import Alert from "../components/RoleManager/Alert";
// import { useUserRole } from "../hooks/useUserRole";
// import styles from "../assets/css/RoleManager.module.css";

// const RolePage = () => {
//   const { user, searchUser, changeRole, loading } =
//     useUserRole();

//   const [alert, setAlert] = useState(null);

//   const handleSearch = async (email) => {
//     const result = await searchUser(email);

//     if (!result) {
//       setAlert({
//         message: "المستخدم غير موجود",
//         type: "error",
//       });
//     } else {
//       setAlert({
//         message: "تم العثور على المستخدم",
//         type: "success",
//       });
//     }
//   };

//   const handleRoleChange = async (id, role) => {
//     await changeRole(id, role);

//     setAlert({
//       message: "تم تحديث الدور بنجاح",
//       type: "success",
//     });
//   };

//   return (<>
//     <div className={styles["container"]}>

//       <div className={styles["header"]}>
//         <h1 style={{color:"black"}}>مانجا رولز</h1>
//         <h2>إدارة أدوار المستخدمين</h2>
//     </div>

//       <SearchUser
//         onSearch={handleSearch}
//         loading={loading}
//       />
// <UserCard
//         user={user}
//         onChangeRole={handleRoleChange}
//       />
//       <div className={`${styles["manga-decoration"]}${styles["decoration-1"]}`}>⚡</div>
//     <div className={`${styles["manga-decoration"]}${styles["decoration-2"]}`}>💫</div>
//     </div>
//       <Alert
//         message={alert?.message}
//         type={alert?.type}
//       />

//       </>

    
//   );
// };

// export default RolePage;