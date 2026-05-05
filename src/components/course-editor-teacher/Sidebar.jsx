import { useNavigate, useLocation } from "react-router-dom";
import styles from "../../assets/css/course-editor-teacher.module.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainLinks = [
    { label: "لوحة التحكم", icon: "🏠", path: "/teacher_dashboard" },
    { label: "الدورات", icon: "📚", path: "/courses" },
    { label: "الطلاب", icon: "👥", path: "/students" },
    { label: "الجدول الدراسي", icon: "📅", path: "/schedule" },
    { label: "المساعد الذكي", icon: "🤖", path: "/sparky" },
  ];

  const toolLinks = [
    { label: "الرسائل", icon: "💬", path: "/messages", badge: 5 },
    { label: "المكتبة", icon: "📖", path: "/library" },
    { label: "الإعدادات", icon: "⚙️", path: "/settings" },
  ];

  const renderNavItem = (item) => {
    const isActive = location.pathname === item.path;

    return (
      <button
        key={item.path}
        className={`nav-item ${isActive ? "active" : ""}`}
        onClick={() => navigate(item.path)}
      >
        <span className={styles["nav-icon"]}>{item.icon}</span>
        {item.label}
        {item.badge && (
          <span className={styles["nav-badge"]}>{item.badge}</span>
        )}
      </button>
    );
  };

  return (
    <aside className={styles["sidebar"]}>
      {/* Logo */}
      <div className={styles["sidebar-logo"]} onClick={() => navigate("/")}>
        <div className={styles["logo-box"]}>E</div>
        <span className={styles["logo-name"]}>
          EVO<span>LVE</span>
        </span>
      </div>

      {/* Main Section */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الرئيسية</div>
        {mainLinks.map(renderNavItem)}
      </div>

      {/* Tools Section */}
      <div className={styles["sidebar-section"]}>
        <div className={styles["sidebar-label"]}>الأدوات</div>
        {toolLinks.map(renderNavItem)}
      </div>

      {/* Profile */}
      <div className={styles["sidebar-profile"]}>
        <div
          className={styles["profile-card"]}
          onClick={() => navigate("/profile_teacher")}
        >
          <div className={styles["p-avatar"]}>مأ</div>
          <div>
            <div className={styles["p-name"]}>أ. محمد أندرسون</div>
            <div className={styles["p-role"]}>معلم</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;