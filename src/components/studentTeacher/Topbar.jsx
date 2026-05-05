import styles from "../../assets/css/studentTeacher.module.css"

export default function Topbar({
  title = "👥 الطلاب",
  onToggleSidebar,
  onToggleTheme,
  onAddStudent,
}) {
  return (
    <header className={styles["topbar"]}>

      {/* LEFT */}
      <div className={styles["topbar-left"]}>

        <button
          className={styles["hamburger"]}
          onClick={onToggleSidebar}
          aria-label="toggle sidebar"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <span className={styles["page-title"]}>{title}</span>
      </div>

      {/* RIGHT */}
      <div className={styles["topbar-right"]}>

        <button
          className={styles["icon-btn"]}
          onClick={onToggleTheme}
          title="تبديل المظهر"
        >
          🌙
        </button>

        <button
          className={styles["icon-btn"]}
          onClick={() => (window.location.href = "/messages")}
          title="الرسائل"
        >
          🔔 <span className={styles["notif-dot"]}></span>
        </button>

        <button
          className={styles["icon-btn"]}
          onClick={() => (window.location.href = "/schedule")}
          title="الجدول"
        >
          📅
        </button>

        <button className={styles["create-btn"]} onClick={onAddStudent}>
          <span>＋</span>
          <span className={styles["btn-label"]}>إضافة طالب</span>
        </button>

      </div>

    </header>
  );
}