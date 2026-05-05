import UserRow from "./UserRow";
import styles from "../../assets/css/users.module.css";
import { deleteUserApi } from "../../services/userService";

export default function UsersTable({ users, setUsers }) {
  const handleDelete = async (id) => {
    try {
      await deleteUserApi(id);

      // حذف من UI بعد نجاح API
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.log(err.response?.data);
      alert("فشل حذف المستخدم");
    }
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>قائمة المستخدمين</span>

        <span style={{ fontSize: "13px", color: "var(--muted)" }}>
          يُعرض <strong>{users.length}</strong> من البيانات
        </span>
      </div>

      <div className={styles["table-wrap"]}>
        <table>
          <thead>
            <tr>
              <th>المستخدم</th>
              <th>الدور</th>
              <th>الانضمام</th>
              <th>آخر دخول</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onDelete={() => handleDelete(user.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}