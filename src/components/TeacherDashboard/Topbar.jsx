import styles from "../../assets/css/TeacherDashboard.module.css"
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { label: "الرئيسية", icon: "🏠", path: "/" },
  { label: "الدورات", icon: "📚", path: "/courses" },
  { label: "الذكاء الاصطناعي", icon: "🤖", path: "/sparky" },
  { label: "المعلم", icon: "👨‍🏫", path: "/dashboard" },
  { label: "الطالب", icon: "🎓", path: "/students" },
];

export default function Topbar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [dark, setDark] = useState(false);

  // clean logic بدل JSX معقد
  const handleThemeToggle = () => {
    const newTheme = !dark;
    setDark(newTheme);
    document.body.setAttribute("data-theme", newTheme ? "dark" : "");
  };

  return (
    <header className={styles["topbar"]}>
      {/* LEFT */}
      <div className={styles["topbar-left"]}>
        <button
          className={styles["hamburger"]}
          onClick={onToggleSidebar}
          aria-label="القائمة"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={styles["nav-pills"]}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.label}
                className={`${styles["pill"]} ${isActive ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span className={styles["pill-icon"]}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* RIGHT */}
      <div className={styles["topbar-right"]}>
        <button
          className={styles["icon-btn"]}
          onClick={handleThemeToggle}
          title="تبديل المظهر"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <button className={styles["icon-btn"]} title="الإشعارات">
          🔔
          <span className="notif-dot"></span>
        </button>

        <button
          className={styles["icon-btn"]}
          title="الجدول الدراسي"
          onClick={() => navigate("/schedule")}
        >
          📅
        </button>

        <button
          className={styles["create-btn"]}
          onClick={() => navigate("/create-lesson")}
        >
          <span>＋</span>
          <span className={styles["btn-label"]}>إنشاء درس</span>
        </button>
      </div>
    </header>
  );
}