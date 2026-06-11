import { Link, useLocation } from "react-router-dom";
import styles from "../../assets/css/StudentsPage.module.css";

const menu = [
  {
    section: "الرئيسية",
    items: [
      { label: "لوحة الإدارة",  icon: "🏠", to: "/AdminDashboard",      badge: 7,  badgeColor: "red" },
      { label: "المستخدمون",    icon: "👥", to: "/UsersAdmin" },
      { label: "الدورات",       icon: "📚", to: "/CoursesAdmin" },
      { label: "المعلمون",      icon: "👨‍🏫", to: "/TeachersAdmin" },
      { label: "الطلاب",        icon: "🎓", to: "/StudentsPage" },
    ],
  },
  {
    section: "الإدارة",
    items: [
      { label: "التقارير",       icon: "📊", to: "/Reports" },
      { label: "المدفوعات",      icon: "💳", to: "#",                    badge: 3, badgeColor: "orange" },
      { label: "قبول الكورسات", icon: "✅", to: "/CourseApprovalsPage" },
      { label: "الجداول",        icon: "📅", to: "/Schedule" },
    ],
  },
  {
    section: "النظام",
    items: [
      { label: "الإعدادات", icon: "⚙️", to: "/Settings" },
      { label: "عن المنصة", icon: "ℹ️", to: "/AboutUs" },
    ],
  },
];

const Sidebar = () => {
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

      {menu.map((section) => (
        <div className={styles["sidebar-section"]} key={section.section}>
          <div className={styles["sidebar-label"]}>{section.section}</div>

          {section.items.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`${styles["nav-item"]} ${isActive ? styles["active"] : ""}`}
              >
                <span className={styles["nav-icon"]}>{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className={`${styles["nav-badge"]} ${item.badgeColor ? styles[item.badgeColor] : ""}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      ))}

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
  );
};

export default Sidebar;
