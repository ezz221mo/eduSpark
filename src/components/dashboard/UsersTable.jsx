import { Link } from "react-router-dom";
import styles from"../../assets/css/admin.module.css";

const UsersTable = () => {
  const users = [
    {
      avatar: "نأ",
      avatarBg: "#6366f1",
      name: "نور أحمد",
      role: "طالب",
      roleClass: "role-student",
      registered: "منذ ساعة",
      status: "نشط",
      statusClass: "status-active",
      actions: ["تعديل", "حظر"],
      dangerActionIndex: 1,
    },
    {
      avatar: "مع",
      avatarBg: "var(--primary)",
      name: "محمود علي",
      role: "معلم",
      roleClass: "role-teacher",
      registered: "منذ 3 ساعات",
      status: "معلّق",
      statusClass: "status-pending",
      actions: ["موافقة", "رفض"],
      dangerActionIndex: 1,
    },
    {
      avatar: "سك",
      avatarBg: "var(--accent)",
      name: "سلمى كمال",
      role: "طالب",
      roleClass: "role-student",
      registered: "أمس",
      status: "نشط",
      statusClass: "status-active",
      actions: ["تعديل", "حظر"],
      dangerActionIndex: 1,
    },
    {
      avatar: "يم",
      avatarBg: "#7c3aed",
      name: "يوسف مصطفى",
      role: "مسؤول",
      roleClass: "role-admin",
      registered: "منذ يومين",
      status: "نشط",
      statusClass: "status-active",
      actions: ["تعديل", "إيقاف"],
      dangerActionIndex: 1,
    },
    {
      avatar: "رح",
      avatarBg: "#dc2626",
      name: "ريم حسن",
      role: "طالب",
      roleClass: "role-student",
      registered: "منذ 3 أيام",
      status: "محظور",
      statusClass: "status-blocked",
      actions: ["إلغاء الحظر", "حذف"],
      dangerActionIndex: 1,
    },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>أحدث المستخدمين</span>
        <Link to="/UsersAdmin" className={styles["card-link"]}>
          عرض الكل
        </Link>
      </div>
      <div className={styles["table-wrap"]}>
        <table>
          <thead>
            <tr>
              <th>المستخدم</th>
              <th>الدور</th>
              <th>تاريخ التسجيل</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx}>
                <td>
                  <div className={styles["u-cell"]}>
                    <div
                      className={styles["u-avatar"]}
                      style={{ background: user.avatarBg }}
                    >
                      {user.avatar}
                    </div>
                    <strong>{user.name}</strong>
                  </div>
                </td>
                <td>
                  <span className={`${styles["role-badge"]} ${user.roleClass}`}>
                    {user.role}
                  </span>
                </td>
                <td style={{ color: "var(--muted)" }}>{user.registered}</td>
                <td>
                  <span className={`${styles["status-badge"]} ${user.statusClass}`}>
                    {user.status}
                  </span>
                </td>
                <td>
                  {user.actions.map((action, i) => (
                    <button
                      key={i}
                      className={`${styles["action-btn"]} ${
                        i === user.dangerActionIndex ? "danger" : ""
                      }`}
                    >
                      {action}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;