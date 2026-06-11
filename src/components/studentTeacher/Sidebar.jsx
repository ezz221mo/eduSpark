import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/studentTeacher.module.css";

export default function Sidebar({ isOpen, active = "students" }) {
  const navigate = useNavigate();

  const menu = [
    {
      section: "الرئيسية",
      items: [
        { label: "لوحة التحكم", icon: "🏠", path: "/TeacherDashboard" },
        { label: "الدورات", icon: "📚", path: "/Courses" },
        { label: "الطلاب", icon: "👥", path: "/students" },
        { label: "الجدول الدراسي", icon: "📅", path: "/Schedule" },
        { label: "المساعد الذكي", icon: "🤖", path: "/Sparky" },
      ],
    },
    {
      section: "الأدوات",
      items: [
        { label: "الرسائل", icon: "💬", path: "/Messages", badge: 5 },
        { label: "المكتبة", icon: "📖", path: "/Library" },
        { label: "الإعدادات", icon: "⚙️", path: "/Settings" },
        { label: "عن المنصة", icon: "ℹ️", path: "/AboutUs" },
      ],
    },
  ];

  return (
    <aside className={`${styles["sidebar"]} ${isOpen ? styles["open"] : ""}`} id="sidebar">

      {/* LOGO */}
      <div className={styles["sidebar-logo"]} onClick={() => navigate("/")}>
        <div className={styles["logo-box"]}>E</div>
        <span className={styles["logo-name"]}>
          ZED<span></span>
        </span>
      </div>

      {/* MENU */}
      {menu.map((section, i) => (
        <div className={styles["sidebar-section"]} key={i}>
          <div className={styles["sidebar-label"]}>{section.section}</div>

          {section.items.map((item, idx) => (
            <button
              key={idx}
              className={`${styles["nav-item"]} ${
                active === item.label ? styles["active"] : ""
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
        <div className={styles["profile-card"]} onClick={() => navigate("/TeacherPage")}>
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