import styles from "../../assets/css/TeacherDashboard.module.css"
import { Link, useLocation } from "react-router-dom";

const navSections = [
  {
    title: "الرئيسية",
    items: [
      { label: "لوحة التحكم", icon: "🏠", path: "/dashboard", badge: 3 },
      { label: "الدورات", icon: "📚", path: "/courses" },
      { label: "الطلاب", icon: "👥", path: "/students" },
      { label: "الجدول الدراسي", icon: "📅", path: "/schedule" },
      { label: "المساعد الذكي", icon: "🤖", path: "/sparky" },
    ],
  },
  {
    title: "الأدوات",
    items: [
      { label: "الرسائل", icon: "💬", path: "/messages", badge: 5 },
      { label: "المكتبة", icon: "📖", path: "/library" },
      { label: "إنشاء درس", icon: "✏️", path: "/create-lesson" },
      { label: "الإعدادات", icon: "⚙️", path: "/settings" },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className={styles["sidebar"]}>
      {/* Logo */}
      <Link to="/" className={styles["sidebar-logo"]}>
        <div className={styles["logo-box"]}>E</div>
        <span className={styles["logo-name"]}>
          EVO<span>LVE</span>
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
                className={`nav-item ${isActive ? "active" : ""}`}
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
        <Link to="/profile" className={styles["profile-card"]}>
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