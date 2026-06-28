import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/TeacherDashboard.module.css";

const teacherNav = [
  {
    title: "الرئيسية",
    items: [
      { label: "لوحة التحكم",   icon: "🏠", to: "/TeacherDashboard", badge: 3 },
      { label: "الدورات",        icon: "📚", to: "/TeacherCourses" },
      { label: "الطلاب",         icon: "👥", to: "/studentTeacher" },
      { label: "الجدول الدراسي", icon: "📅", to: "/schedule" },
      { label: "المساعد الذكي",  icon: "🤖", to: "/sparky" },
    ],
  },
  {
    title: "الأدوات",
    items: [
      { label: "الرسائل",   icon: "💬", to: "/messages", badge: 5 },
      { label: "المكتبة",   icon: "📖", to: "/library" },
      { label: "إنشاء درس", icon: "✏️", to: "/CreateLesson" },
      { label: "الإعدادات", icon: "⚙️", to: "/settings" },
    ],
  },
];

export default function TeacherSidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)
    : "مأ";

  return (
    <>
      {isOpen && (
        <div
          className={`${styles["sidebar-overlay"]} ${styles["open"]}`}
          onClick={onClose}
        />
      )}

      <aside className={`${styles["sidebar"]} ${isOpen ? styles["open"] : ""}`}>
        <Link to="/" className={styles["sidebar-logo"]} onClick={onClose}>
          <div className={styles["logo-box"]}>Z</div>
          <span className={styles["logo-name"]}>Z<span>ED</span></span>
        </Link>

        {teacherNav.map((section) => (
          <div key={section.title} className={styles["sidebar-section"]}>
            <div className={styles["sidebar-label"]}>{section.title}</div>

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
                    <span className={styles["nav-badge"]}>{item.badge}</span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}

        <div className={styles["sidebar-profile"]}>
          <Link to="/profile" className={styles["profile-card"]} onClick={onClose}>
            <div className={styles["p-avatar"]}>{initials}</div>
            <div>
              <div className={styles["p-name"]}>{user?.name || "أ. محمد أندرسون"}</div>
              <div className={styles["p-role"]}>معلم</div>
            </div>
          </Link>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              marginTop: 8,
              padding: "9px 12px",
              background: "#fee2e2",
              border: "1px solid #fca5a5",
              borderRadius: 10,
              color: "#dc2626",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            <i className="fas fa-sign-out-alt"></i> تسجيل الخروج
          </button>
        </div>
      </aside>
    </>
  );
}
