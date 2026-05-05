import styles from "../../assets/css/ReportsPage.module.css"

export default function Topbar() {
  const toggleSidebar = () => {
    document.getElementById("sidebar")?.classList.toggle("open");
  };

  const toggleTheme = () => {
    const isDark = document.body.getAttribute("data-theme") === "dark";
    document.body.setAttribute("data-theme", isDark ? "" : "dark");
  };

  return (
    <header className={styles["topbar"]}>
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <span className={styles["page-title"]}>📊 التقارير والإحصائيات</span>
      </div>

      <div className={styles["topbar-right"]}>
        <button className={styles["icon-btn"]} onClick={toggleTheme}>
          🌙
        </button>

        <button className={styles["export-btn"]}>
          📥 تصدير PDF
        </button>
      </div>
    </header>
  );
}