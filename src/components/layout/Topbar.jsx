import { useTheme } from "../../hooks/useTheme";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/admin.module.css";

export default function Topbar({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className={styles["topbar"]}>
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} onClick={toggleSidebar} aria-label="القائمة">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={styles["search-bar"]}>
          <i className="fas fa-search"></i>
          <input type="text" placeholder="البحث في المستخدمين، الدورات، التقارير..." />
        </div>
      </div>

      <div className={styles["topbar-right"]}>
        <button className={styles["icon-btn"]} onClick={toggleTheme} title="تبديل المظهر">
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className={styles["icon-btn"]} title="التنبيهات">
          🔔<span className={styles["notif-dot"]}></span>
        </button>

        <button className={styles["icon-btn"]} title="التقارير" onClick={() => navigate("/reports")}>
          📊
        </button>

        <button className={styles["create-btn"]} onClick={() => navigate("/users")}>
          <span>＋</span>
          <span className={styles["btn-label"]}>مستخدم جديد</span>
        </button>

        <button
          onClick={handleLogout}
          title="تسجيل الخروج"
          style={{
            width: 38, height: 38, borderRadius: 10,
            background: "#fee2e2", border: "1px solid #fca5a5",
            color: "#dc2626", fontSize: 15, display: "flex",
            alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "all 0.2s", flexShrink: 0,
          }}
        >
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>
    </header>
  );
}
