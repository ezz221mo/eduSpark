import { useState, useEffect } from "react";
import styles from "../../assets/css/courses-admin.module.css";

const Topbar = () => {
  const [theme, setTheme] = useState("");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "" : "dark");
  };

  const toggleSidebar = () => {
    ["sidebar","overlay","hamburger"].forEach(id => 
      document.getElementById(id)?.classList.toggle("open")
    );
  };

  return (
    <header className={styles["topbar"]}>
      <div className={styles["topbar-left"]}>
        <button className={styles["hamburger"]} id="hamburger" onClick={toggleSidebar}>
          <span></span><span></span><span></span>
        </button>
        <span className={styles["page-title"]}>📚 إدارة الدورات</span>
      </div>
      <div className={styles["topbar-right"]}>
        <button className={styles["icon-btn"]} onClick={toggleTheme} id="themeBtn">
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button className={styles["icon-btn"]}>🔔</button>
      </div>
    </header>
  );
};

export default Topbar;