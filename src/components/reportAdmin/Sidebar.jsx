import styles from "../../assets/css/ReportsPage.module.css"

export default function Sidebar() {
  return (
    <aside className={styles["sidebar"]} id="sidebar">
      <a href="index.html" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>E</div>

        <div>
          <span className={styles["logo-name"]}>
            EVO<span>LVE</span>
          </span>
          <span className={styles["admin-tag"]}>ADMIN</span>
        </div>
      </a>

      {/* الرئيسية */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الرئيسية</div>

        <a href="admin_dashboard.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🏠</span>
          لوحة الإدارة
          <span className="nav-badge red">7</span>
        </a>

        <a href="users.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>👥</span>
          المستخدمون
        </a>

        <a href="courses_admin.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📚</span>
          الدورات
        </a>

        <a href="teachers.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>👨‍🏫</span>
          المعلمون
        </a>

        <a href="students.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🎓</span>
          الطلاب
        </a>
      </div>

      {/* الإدارة */}
      <div className="sidebar-section">
        <div className={styles["sidebar-label"]}>الإدارة</div>

        <a href="reports.html" className="nav-item active">
          <span className={styles["nav-icon"]}>📊</span>
          التقارير
        </a>

        <a href="payments.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>💳</span>
          المدفوعات
          <span className="nav-badge orange">3</span>
        </a>

        <a href="course_approvals.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>✅</span>
          قبول الكورسات
        </a>

        <a href="schedule.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📅</span>
          الجداول
        </a>
      </div>

      {/* النظام */}
      <div className="sidebar-section">
        <div className={styles["sidebar-label"]}>النظام</div>

        <a href="settings.html" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>⚙️</span>
          الإعدادات
        </a>
      </div>

      {/* البروفايل */}
      <div className={styles["sidebar-profile"]}>
        <a href="#" className={styles["profile-card"]}>
          <div className={styles["p-avatar"]}>أد</div>

          <div>
            <div className={styles["p-name"]}>أ. أحمد الإداري</div>
            <div className={styles["p-role"]}>مسؤول النظام</div>
          </div>
        </a>
      </div>
    </aside>
  );
}