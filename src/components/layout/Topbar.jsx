import { useTheme } from "../../hooks/useTheme";
import { useNavigate } from "react-router-dom"; // إذا تستخدم React Router
import styles from "../../assets/css/admin.module.css";

export default function Topbar({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate(); // للتنقل الداخلي بدون إعادة تحميل

  const go = (path) => {
    navigate(path); // يستخدم React Router
  };

  return (
    <header className={styles["topbar"]}>
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={styles["search-bar"]}>
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="البحث في المستخدمين، الدورات، التقارير..."
          />
        </div>
      </div>

      <div className={styles["topbar-right"]}>
        <button
          className={styles["icon-btn"]}
          onClick={toggleTheme}
          title="تبديل المظهر"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className={styles["icon-btn"]} title="التنبيهات">
          🔔<span className={styles["notif-dot"]}></span>
        </button>

        <button
          className={styles["icon-btn"]}
          title="التقارير"
          onClick={() => go("/reports")}
        >
          📊
        </button>

        <button className={styles["create-btn"]} onClick={() => go("/users")}>
          <span>＋</span>
          <span className={styles["btn-label"]}>مستخدم جديد</span>
        </button>
      </div>
    </header>
  );
}