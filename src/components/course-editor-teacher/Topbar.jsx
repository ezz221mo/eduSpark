import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/course-editor-teacher.module.css";

const Topbar = ({
  title,
  onToggleSidebar,
  onToggleTheme,
  onSave
}) => {
  const navigate = useNavigate();

  return (
    <header className={styles["topbar"]}>
      
      {/* LEFT */}
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} onClick={onToggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={styles["breadcrumb"]}>
          <span
            className={styles["breadcrumb-link"]}
            onClick={() => navigate("/courses")}
          >
            📚 الدورات
          </span>

          <span className={styles["breadcrumb-sep"]}>‹</span>

          <span className={styles["breadcrumb-current"]}>
            {title || "دورة بدون عنوان"}
          </span>
        </nav>
      </div>

      {/* RIGHT */}
      <div className={styles["topbar-right"]}>
        
        {/* Theme */}
        <button
          className={styles["icon-btn"]}
          onClick={onToggleTheme}
          title="تبديل المظهر"
        >
          🌙
        </button>

        {/* Notifications */}
        <button
          className={styles["icon-btn"]}
          onClick={() => navigate("/messages")}
          title="الإشعارات"
        >
          🔔
          <span className={styles["notif-dot"]}></span>
        </button>

        {/* Back */}
        <button
          className={styles["back-btn"]}
          onClick={() => navigate("/courses")}
        >
          › <span className={styles["back-label"]}>رجوع</span>
        </button>

        {/* Save */}
        <button className={styles["save-btn"]} onClick={onSave}>
          <span>💾</span>
          <span className={styles["save-label"]}>حفظ التغييرات</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;