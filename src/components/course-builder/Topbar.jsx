import { Link } from "react-router-dom";
import styles from "../../assets/css/course-builder.module.css"

export default function Topbar({ toggleSidebar, toggleTheme, publishCurriculum }) {
  return (
    <header className={styles["topbar"]}>
      
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <span>📐 منهج الكورس</span>
      </div>

      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          fontSize: "12px",
          color: "var(--muted)",
        }}
      >
        <Link
          to="/CreateLesson"
          style={{
            color: "var(--green)",
            textDecoration: "none",
            fontWeight: "700",
          }}
        >
          إنشاء كورس
        </Link>
        <i className="fas fa-chevron-left" style={{ fontSize: "10px" }}></i>
        <span style={{ color: "var(--text)", fontWeight: "700" }}>
          منهج الكورس
        </span>
      </nav>

      <div className={styles["topbar-right"]}>
        <button className={styles["icon-btn"]} onClick={toggleTheme} id="themeBtn">
          🌙
        </button>

        <button className={styles["icon-btn"]} title="الإشعارات">
          🔔
          <span className={styles["notif-dot"]}></span>
        </button>

        <button className="btn btn-ghost">
          💾 حفظ
        </button>

        <button className="btn btn-primary" onClick={publishCurriculum}>
          <span className={styles["btn-spinner"]} id="pubSpinner"></span>
          🚀 نشر الكورس
        </button>
      </div>

    </header>
  );
}