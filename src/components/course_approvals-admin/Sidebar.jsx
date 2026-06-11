import { Link, useLocation } from "react-router-dom";
import styles from "../../assets/css/CourseApprovalsPage.module.css";

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className={styles["sidebar"]} id="sidebar">

      <Link to="/index" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>Z</div>
        <div>
          <span className={styles["logo-name"]}>Z<span>ED</span></span>
          <span className={styles["admin-tag"]}>ADMIN</span>
        </div>
      </Link>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الرئيسية</div>

        <Link to="/AdminDashboard" className={`${styles["nav-item"]} ${location.pathname === "/AdminDashboard" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>🏠</span>
          لوحة الإدارة
          <span className={`${styles["nav-badge"]} ${styles["red"]}`}>7</span>
        </Link>

        <Link to="/UsersAdmin" className={`${styles["nav-item"]} ${location.pathname === "/UsersAdmin" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>👥</span>
          المستخدمون
        </Link>

        <Link to="/CoursesAdmin" className={`${styles["nav-item"]} ${location.pathname === "/CoursesAdmin" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>📚</span>
          الدورات
        </Link>

        <Link to="/TeachersAdmin" className={`${styles["nav-item"]} ${location.pathname === "/TeachersAdmin" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>👨‍🏫</span>
          المعلمون
        </Link>

        <Link to="/StudentsPage" className={`${styles["nav-item"]} ${location.pathname === "/StudentsPage" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>🎓</span>
          الطلاب
        </Link>
      </div>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الإدارة</div>

        <Link to="/Reports" className={`${styles["nav-item"]} ${location.pathname === "/Reports" ? styles["active"] : ""}`}>
          <span className={styles["nav-icon"]}>📊</span>
          التقارير
        </Link>

        <Link to="/Payments" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>💳</span>
          المدفوعات
          <span className={styles["nav-badge"]}>3</span>
        </Link>

        <Link to="/CourseApprovalsPage" className={`${styles["nav-item"]} ${location.pathname === "/CourseApprovalsPage" ? "nav-item active" : ""}`}>
          <span className={styles["nav-icon"]}>✅</span>
          قبول الكورسات
          <span className={styles["nav-badge"]}>5</span>
        </Link>

        <Link to="#" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📅</span>
          الجداول
        </Link>
      </div>

      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>النظام</div>

        <Link to="/Settings" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>⚙️</span>
          الإعدادات
        </Link>
        <Link to="/AboutUs" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>ℹ️</span>
          عن المنصة
        </Link>
      </div>

      <div className={styles["sidebar-profile"]}>
        <Link to="#" className={styles["profile-card"]}>
          <div className={styles["p-avatar"]}>أد</div>
          <div>
            <div className={styles["p-name"]}>أ. أحمد الإداري</div>
            <div className={styles["p-role"]}>مسؤول النظام</div>
          </div>
        </Link>
      </div>

    </aside>
  );
}
