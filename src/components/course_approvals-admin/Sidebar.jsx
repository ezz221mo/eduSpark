import styles from "../../assets/css/CourseApprovalsPage.module.css";
// إذا تستخدم React Router
// import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className={styles["sidebar"]} id="sidebar">
      
      <a href="/" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>E</div>
        <div>
          <span className={styles["logo-name"]}>
            EVO<span>LVE</span>
          </span>
          <span className={styles["admin-tag"]}>ADMIN</span>
        </div>
      </a>

      {/* القسم الأول */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الرئيسية</div>

        <a href="/admin_dashboard" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🏠</span>
          لوحة الإدارة
          <span className={`${styles["nav-badge"]} ${styles["red"]}`}>7</span>
        </a>

        <a href="/users" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>👥</span>
          المستخدمون
        </a>

        <a href="/courses" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📚</span>
          الدورات
        </a>

        <a href="/teachers" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>👨‍🏫</span>
          المعلمون
        </a>

        <a href="/students" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>🎓</span>
          الطلاب
        </a>
      </div>

      {/* الإدارة */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الإدارة</div>

        <a href="/reports" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📊</span>
          التقارير
        </a>

        <a href="/payments" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>💳</span>
          المدفوعات
          <span className="nav-badge orange">3</span>
        </a>

        <a href="/course-approvals" className="nav-item active">
          <span className={styles["nav-icon"]}>✅</span>
          قبول الكورسات
          <span className="nav-badge orange">5</span>
        </a>

        <a href="/schedule" className={styles["nav-item"]}>
          <span className={styles["nav-icon"]}>📅</span>
          الجداول
        </a>
      </div>

      {/* النظام */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>النظام</div>

        <a href="/settings" className={styles["nav-item"]}>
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