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
        <a href="/" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>E</div>
          <div>
            <span className={styles["logo-name"]}>EVO<span>LVE</span></span>
            <span className={styles["admin-tag"]}>ADMIN</span>
          </div>
        </a>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الرئيسية</div>
          <a href="/admin_dashboard" className={styles["nav-item"]}><span className={styles["nav-icon"]}>🏠</span> لوحة الإدارة<span className="nav-badge red">7</span></a>
          <a href="/users" className={styles["nav-item"]}><span className={styles["nav-icon"]}>👥</span> المستخدمون</a>
          <a href="/courses" className="nav-item active"><span className={styles["nav-icon"]}>📚</span> الدورات</a>
          <a href="/teachers" className={styles["nav-item"]}><span className={styles["nav-icon"]}>👨‍🏫</span> المعلمون</a>
          <a href="/students" className={styles["nav-item"]}><span className={styles["nav-icon"]}>🎓</span> الطلاب</a>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الإدارة</div>
          <a href="/reports" className={styles["nav-item"]}><span className={styles["nav-icon"]}>📊</span> التقارير</a>
          <a href="/payments" className={styles["nav-item"]}><span className={styles["nav-icon"]}>💳</span> المدفوعات<span className="nav-badge orange">3</span></a>
          <a href="/course_approvals" className={styles["nav-item"]}><span className={styles["nav-icon"]}>✅</span> قبول الكورسات</a>
          <a href="/schedule" className={styles["nav-item"]}><span className={styles["nav-icon"]}>📅</span> الجداول</a>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>النظام</div>
          <a href="/settings" className={styles["nav-item"]}><span className={styles["nav-icon"]}>⚙️</span> الإعدادات</a>
        </div>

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
    </>
  );
};

export default Sidebar;