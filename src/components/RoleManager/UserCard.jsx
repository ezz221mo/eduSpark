import styles from "../../assets/css/RoleManager.module.css"

const UserCard = ({ user, onChangeRole }) => {
  if (!user) return null;

  return (
    <div className={styles["user-card"]}>

      {/* User Info */}
      <div className={styles["user-info"]}>

        {/* Name */}
        <div className={styles["user-info-item"]}>
          <div className={styles["user-info-icon"]}>👤</div>

          <div className={styles["user-info-text"]}>
            <div className={styles["user-info-label"]}>الاسم</div>

            <div className={styles["user-info-value"]}>
              {user.first_name || "---"} {user.last_name || "---"}
            </div>
          </div>
        </div>

        {/* Email */}
        <div className={styles["user-info-item"]}>
          <div className={styles["user-info-icon"]}>📧</div>

          <div className={styles["user-info-text"]}>
            <div className={styles["user-info-label"]}>البريد الإلكتروني</div>

            <div className={styles["user-info-value"]} dir="ltr">
              {user.email}
            </div>
          </div>
        </div>

        {/* Role */}
        <div className={styles["user-info-item"]}>
          <div className={styles["user-info-icon"]}>🎭</div>

          <div className={styles["user-info-text"]}>
            <div className={styles["user-info-label"]}>الدور الحالي</div>

            <div className={styles["user-info-value"]}>
              <span className={styles["role-badge"]}>
                {user.role || "غير محدد"}
              </span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className={styles["user-info-item"]}>
          <div className={styles["user-info-icon"]}>⚡</div>

          <div className={styles["user-info-text"]}>
            <div className={styles["user-info-label"]}>حالة الحساب</div>

            <div className={styles["user-info-value"]}>
              {user.is_active ? "✅ نشط" : "❌ غير نشط"}
            </div>
          </div>
        </div>

      </div>

      {/* Role Selector */}
      <select
        value={user.role}
        onChange={(e) =>
          onChangeRole(user.id, e.target.value)
        }
        className={styles["role-select"]}
      >
        <option value="Student">📚 طالب</option>
        <option value="Parent">👪 ولي أمر</option>
        <option value="Instructor">👨‍🏫 مدرب</option>
        <option value="Admin">👑 مشرف</option>
      </select>

      {/* Button */}
      <button
        className={`${styles["btn"]} ${styles["btn-primary"]}`}
        onClick={() =>
          onChangeRole(user.id, user.role)
        }
      >
        تغيير الدور
      </button>

      {/* Note */}
      <div className={styles["update-note"]}>
        <i className="fas fa-sync-alt"></i>
        تم تحديث الدور! قد تحتاج إلى{" "}
        <strong>تسجيل الخروج وتسجيل الدخول مجدداً</strong>
      </div>

    </div>
  );
};

export default UserCard;