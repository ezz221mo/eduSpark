import { Link } from "react-router-dom";
import styles from "../../assets/css/courses-admin.module.css";

const Sidebar = () => {
  const toggleSidebar = () => {
    ["sidebar","overlay","hamburger"].forEach(id =>
      document.getElementById(id)?.classList.toggle("open")
    );
  };
  const closeSidebar = () => {
    ["sidebar","overlay","hamburger"].forEach(id =>
      document.getElementById(id)?.classList.remove("open")
    );
  };

  return (
    <>
      <div className={styles["sidebar-overlay"]} id="overlay" onClick={closeSidebar}></div>
      <aside className={styles["sidebar"]} id="sidebar">
        <Link to="/AdminDashboard" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>E</div>
          <div>
            <span className={styles["logo-name"]}>ZED<span></span></span>
            <span className={styles["admin-tag"]}>ADMIN</span>
          </div>
        </Link>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الرئيسية</div>
          <Link to="/AdminDashboard" className={styles["nav-item"]}><span className={styles["nav-icon"]}>🏠</span> لوحة الإدارة<span className="nav-badge red">7</span></Link>
          <Link to="/UsersAdmin" className={styles["nav-item"]}><span className={styles["nav-icon"]}>👥</span> المستخدمون</Link>
          <Link to="/CoursesAdmin" className={`${styles["nav-item"]} ${styles["active"]}`}><span className={styles["nav-icon"]}>📚</span> الدورات</Link>
          <Link to="/TeachersAdmin" className={styles["nav-item"]}><span className={styles["nav-icon"]}>👨‍🏫</span> المعلمون</Link>
          <Link to="/StudentsPage" className={styles["nav-item"]}><span className={styles["nav-icon"]}>🎓</span> الطلاب</Link>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الإدارة</div>
          <Link to="/Reports" className={styles["nav-item"]}><span className={styles["nav-icon"]}>📊</span> التقارير</Link>
          <Link to="/Payments" className={styles["nav-item"]}><span className={styles["nav-icon"]}>💳</span> المدفوعات<span className="nav-badge orange">3</span></Link>
          <Link to="/CourseApprovalsPage" className={styles["nav-item"]}><span className={styles["nav-icon"]}>✅</span> قبول الكورسات</Link>
          <Link to="/Schedule" className={styles["nav-item"]}><span className={styles["nav-icon"]}>📅</span> الجداول</Link>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>النظام</div>
          <Link to="/Settings" className={styles["nav-item"]}><span className={styles["nav-icon"]}>⚙️</span> الإعدادات</Link>
          <Link to="/AboutUs" className={styles["nav-item"]}><span className={styles["nav-icon"]}>ℹ️</span> عن المنصة</Link>
        </div>

        <div className={styles["sidebar-profile"]}>
          <Link to="/ProfileAdmin" className={styles["profile-card"]}>
            <div className={styles["p-avatar"]}>أد</div>
            <div>
              <div className={styles["p-name"]}>أ. أحمد الإداري</div>
              <div className={styles["p-role"]}>مسؤول النظام</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;