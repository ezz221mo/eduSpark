import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/studentTeacher.module.css"

export default function Sidebar({ active = "students" }) {
  const navigate = useNavigate();

  const menu = [
    {
      section: "الرئيسية",
      items: [
        { label: "لوحة التحكم", icon: "🏠", path: "/dashboard" },
        { label: "الدورات", icon: "📚", path: "/courses" },
        { label: "الطلاب", icon: "👥", path: "/students" },
        { label: "الجدول الدراسي", icon: "📅", path: "/schedule" },
        { label: "المساعد الذكي", icon: "🤖", path: "/sparky" },
      ],
    },
    {
      section: "الأدوات",
      items: [
        { label: "الرسائل", icon: "💬", path: "/messages", badge: 5 },
        { label: "المكتبة", icon: "📖", path: "/library" },
        { label: "الإعدادات", icon: "⚙️", path: "/settings" },
      ],
    },
  ];

  return (
    <aside className={styles["sidebar"]} id="sidebar">

      {/* LOGO */}
      <div className={styles["sidebar-logo"]} onClick={() => navigate("/")}>
        <div className={styles["logo-box"]}>E</div>
        <span className={styles["logo-name"]}>
          EVO<span>LVE</span>
        </span>
      </div>

      {/* MENU */}
      {menu.map((section, i) => (
        <div className={styles["sidebar-section"]} key={i}>
          <div className={styles["sidebar-label"]}>{section.section}</div>

          {section.items.map((item, idx) => (
            <button
              key={idx}
              className={`nav-item ${
                active === item.label ? "active" : ""
              }`}
              onClick={() => navigate(item.path)}
            >
              <span className={styles["nav-icon"]}>{item.icon}</span>
              {item.label}

              {item.badge && (
                <span className={styles["nav-badge"]}>{item.badge}</span>
              )}
            </button>
          ))}
        </div>
      ))}

      {/* PROFILE */}
      <div className={styles["sidebar-profile"]}>
        <div className={styles["profile-card"]} onClick={() => navigate("/profile")}>
          <div className={styles["p-avatar"]}>مأ</div>
          <div>
            <div className={styles["p-name"]}>أ. محمد أندرسون</div>
            <div className={styles["p-role"]}>معلم</div>
          </div>
        </div>
      </div>

    </aside>
  );
}