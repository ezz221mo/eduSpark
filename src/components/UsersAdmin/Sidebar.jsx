import { Link } from "react-router-dom";
import styles from "../../assets/css/users.module.css";

const Sidebar = () => {
  return (
    <aside className={styles["sidebar"]} id="sidebar">
      <Link to="/index" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>E</div>
        <div>
          <span className={styles["logo-name"]}>
            EVO<span>LVE</span>
          </span>
          <span className={styles["admin-tag"]}>ADMIN</span>
        </div>
      </Link>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الرئيسية</div>

        <Link to="/AdminDashboard" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🏠</span> لوحة الإدارة
          <span className="nav-badge red">7</span>
        </Link>

        <Link to="/users" className={`${styles["nav-item"]} ${styles["active"]}`}>
          <span className={styles["nav-icon"]}>👥</span> المستخدمون
        </Link>

        <Link to="/courses" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📚</span> الدورات
        </Link>

        <Link to="/teachers" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>👨‍🏫</span> المعلمون
        </Link>

        <Link to="/students" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🎓</span> الطلاب
        </Link>
      </div>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الإدارة</div>

        <Link to="reports" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📊</span> التقارير
        </Link>

        <Link to="/payments" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>💳</span> المدفوعات
          <span className="nav-badge orange">3</span>
        </Link>

        <Link to="/course_approvals" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>✅</span> قبول الكورسات
        </Link>

        <Link to="/schedule" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📅</span> الجداول
        </Link>
      </div>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>النظام</div>

        <Link to="/settings" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>⚙️</span> الإعدادات
        </Link>
      </div>

      <div className={styles["sidebar-profile"]}>
        <Link href="#" className={styles["profile-card"]}>
          <div className={styles["p-avatar"]}>أد</div>
          <div>
            <div className={styles["p-name"]}>أ. أحمد الإداري</div>
            <div className={styles["p-role"]}>مسؤول النظام</div>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;