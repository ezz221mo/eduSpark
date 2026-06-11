import { Link, useLocation } from "react-router-dom";
import styles from "../../assets/css/course-builder.module.css";

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <aside className={styles["sidebar"]} id="sidebar">
        <Link to="/index" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>Z</div>
          <span className={styles["logo-name"]}>Z<span>ED</span></span>
        </Link>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الرئيسية</div>
          <Link to="/TeacherDashboard" className={`${styles["nav-item"]} ${isActive("/TeacherDashboard") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>🏠</span> لوحة التحكم
          </Link>
          <Link to="/TeacherCourses" className={`${styles["nav-item"]} ${isActive("/TeacherCourses") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>📚</span> الكورسات
          </Link>
          <Link to="/studentTeacher" className={`${styles["nav-item"]} ${isActive("/studentTeacher") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>👥</span> الطلاب
          </Link>
          <Link to="#" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📅</span> الجدول
          </Link>
          <Link to="/Sparky" className={`${styles["nav-item"]} ${isActive("/Sparky") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>🤖</span> المساعد الذكي
          </Link>
          <Link to="/Schedule" className={`${styles["nav-item"]} ${isActive("/Schedule") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>📅</span> الجدول
          </Link>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الأدوات</div>
          <Link to="/Messages" className={`${styles["nav-item"]} ${isActive("/Messages") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>💬</span> الرسائل
            <span className={styles["nav-badge"]}>5</span>
          </Link>
          <Link to="/Library" className={`${styles["nav-item"]} ${isActive("/Library") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>📖</span> المكتبة
          </Link>
          <Link to="/CreateLesson" className={`${styles["nav-item"]} ${isActive("/CreateLesson") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>✏️</span> إنشاء كورس
          </Link>
          <Link to="/courseBuilder" className="nav-item active">
            <span className={styles["nav-icon"]}>📐</span> منهج الكورس
          </Link>
          <Link to="/Settings" className={`${styles["nav-item"]} ${isActive("/Settings") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>⚙️</span> الإعدادات
          </Link>
          <Link to="/AboutUs" className={`${styles["nav-item"]} ${isActive("/AboutUs") ? styles["active"] : ""}`}>
            <span className={styles["nav-icon"]}>ℹ️</span> عن المنصة
          </Link>
        </div>

        <div className={styles["sidebar-profile"]}>
          <Link to="/TeacherPage" className={styles["profile-card"]}>
            <div className={styles["p-avatar"]}>م أ</div>
            <div>
              <div style={{ fontSize: "12.5px", fontWeight: 700, color: "var(--text)" }}>
                د. أحمد السيد
              </div>
              <div style={{ fontSize: "10.5px", color: "var(--muted)" }}>معلم</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
