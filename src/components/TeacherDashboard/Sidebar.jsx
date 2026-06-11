import styles from "../../assets/css/TeacherDashboard.module.css"
import { Link, useLocation } from "react-router-dom";

const navSections = [
  {
    title: "الرئيسية",
    items: [
      { label: "لوحة التحكم", icon: "🏠", path: "/TeacherDashboard", badge: 3 },
      { label: "الدورات", icon: "📚", path: "/TeacherCourses" },
      { label: "الطلاب", icon: "👥", path: "/studentTeacher" },
      { label: "الجدول الدراسي", icon: "📅", path: "/Schedule" },
      { label: "المساعد الذكي", icon: "🤖", path: "/Sparky" },
    ],
  },
  {
    title: "الأدوات",
    items: [
      { label: "الرسائل", icon: "💬", path: "/Messages", badge: 5 },
      { label: "المكتبة", icon: "📖", path: "/Library" },
      { label: "إنشاء درس", icon: "✏️", path: "/CreateLesson" },
      { label: "الإعدادات", icon: "⚙️", path: "/Settings" },
      { label: "عن المنصة", icon: "ℹ️", path: "/AboutUs" },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className={styles["sidebar"]}>
      {/* Logo */}
      <Link to="/" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>Z</div>
        <span className={styles["logo-name"]}>
          Z<span>ED</span>
        </span>
      </Link>

      {/* Sections */}
      {navSections.map((section) => (
        <div key={section.title} className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>{section.title}</div>

          {section.items.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`${styles["nav-item"]} ${isActive ? styles["active"] : ""}`}
              >
                <span className={styles["nav-icon"]}>{item.icon}</span>
                {item.label}

                {item.badge && (
                  <span className={styles["nav-badge"]}>{item.badge}</span>
                )}
              </Link>
            );
          })}
        </div>
      ))}

      {/* Profile */}
      <div className={styles["sidebar-profile"]}>
        <Link to="/TeacherPage" className={styles["profile-card"]}>
          <div className={styles["p-avatar"]}>مأ</div>
          <div>
            <div className={styles["p-name"]}>أ. محمد أندرسون</div>
            <div className={styles["p-role"]}>معلم</div>
          </div>
        </Link>
      </div>
    </aside>
  );
}