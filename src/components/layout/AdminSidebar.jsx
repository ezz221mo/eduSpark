import { Link, useLocation } from "react-router-dom";
import styles from "../../assets/css/admin.module.css";

const adminNav = [
  {
    title: "الرئيسية",
    items: [
      { label: "لوحة الإدارة", icon: "🏠", to: "/AdminDashboard", badge: 7, badgeColor: "red" },
      { label: "المستخدمون",   icon: "👥", to: "/UsersAdmin" },
      { label: "الدورات",      icon: "📚", to: "/CoursesAdmin" },
      { label: "المعلمون",     icon: "👨‍🏫", to: "/TeachersAdmin" },
      { label: "الطلاب",       icon: "🎓", to: "/students" },
    ],
  },
  {
    title: "الإدارة",
    items: [
      { label: "التقارير",      icon: "📊", to: "/reports" },
      { label: "المدفوعات",     icon: "💳", to: "/payments", badge: 3, badgeColor: "orange" },
      { label: "قبول الكورسات", icon: "✅", to: "/CourseApprovalsPage" },
      { label: "الجداول",       icon: "📅", to: "/schedule" },
    ],
  },
  {
    title: "النظام",
    items: [
      { label: "الإعدادات", icon: "⚙️", to: "/settings" },
      { label: "عن المنصة", icon: "ℹ️", to: "/AboutUs" },
    ],
  },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {isOpen && (
        <div
          className={`${styles["sidebar-overlay"]} ${styles["open"]}`}
          onClick={onClose}
        />
      )}

      <aside className={`${styles["sidebar"]} ${isOpen ? styles["open"] : ""}`}>
        <Link to="/AdminDashboard" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>Z</div>
          <div>
            <span className={styles["logo-name"]}>Z<span>ED</span></span>
            <span className={styles["admin-tag"]}>ADMIN</span>
          </div>
        </Link>

        {adminNav.map((section) => (
          <div key={section.title} className={styles["sidebar-section"]}>
            <div className={styles["sidebar-label"]}>
              <Link to={"/"} > 
                Home
              </Link>
              </div>

            {section.items.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${styles["nav-item"]} ${isActive ? styles["active"] : ""}`}
                  onClick={onClose}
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
          <Link to="/ProfileAdmin" className={styles["profile-card"]} onClick={onClose}>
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
}
