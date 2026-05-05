import styles from "../../assets/css/StudentsPage.module.css"

export default function Topbar({
  onToggleSidebar,
  onToggleTheme,
  title = "🎓 إدارة الطلاب"
}) {

  return (
    <header className={styles["topbar"]}>

      {/* Left */}
      <div className={styles["topbar-left"]}>

        <button
          className={styles["hamburger"]}
          onClick={onToggleSidebar}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <span className={styles["page-title"]}>
          {title}
        </span>

      </div>

      {/* Right */}
      <div className={styles["topbar-right"]}>

        <button
          className={styles["icon-btn"]}
          onClick={onToggleTheme}
        >
          🌙
        </button>

        <button className={styles["icon-btn"]}>
          🔔
        </button>

      </div>

    </header>
  );
}