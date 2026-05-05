import styles from "../../assets/css/teacherAdmin.module.css"
export default function Topbar({ onAdd }) {
  return (
   <header className={styles["topbar"]}>
        <div className={styles["topbar-left"]}>
            <button className={styles["hamburger"]} id="hamburger" onclick="toggleSidebar()"><span></span><span></span><span></span></button>
            <span className={styles["page-title"]}>👨‍🏫 إدارة المعلمين</span>
        </div>
        <div className={styles["topbar-right"]}>
            <button className={styles["icon-btn"]} onclick="toggleTheme()" id="themeBtn">🌙</button>
            <button className={styles["icon-btn"]}>🔔</button>
            <button className={styles["create-btn"]}>＋ إضافة معلم</button>
        </div>
    </header>
  );
}