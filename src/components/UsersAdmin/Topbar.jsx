import styles from "../../assets/css/users.module.css";

const Topbar = ({ toggleSidebar, toggleTheme, onOpenModal }) => {
  return (
    <header className={styles["topbar"]}>
      <div className={styles["topbar-left"]}>
        <button
          className={styles["hamburger"]}
          id="hamburger"
          onClick={toggleSidebar}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <span className={styles["page-title"]}>👥 إدارة المستخدمين</span>
      </div>

      <div className={styles["topbar-right"]}>
        <button
          className={styles["icon-btn"]}
          onClick={toggleTheme}
          id="themeBtn"
        >
          🌙
        </button>

        <button className={styles["icon-btn"]}>🔔</button>

        <button
  className={styles["create-btn"]}
  onClick={onOpenModal}
>
  ＋ مستخدم جديد
</button>
      </div>
    </header>
  );
};

export default Topbar;