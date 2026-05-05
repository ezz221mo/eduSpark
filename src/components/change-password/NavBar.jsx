import { useTheme } from "../../hooks/useTheme";
import styles from "../../assets/css/change-password.module.css"
const NavBar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav>
      <a href="#" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span>
        EVOLVE
      </a>

    <div className={styles["nav-links"]}>
        <a href="#"><i className="fas fa-home"></i> الرئيسية</a>
        <a href="#"><i className="fas fa-book"></i> الكورسات</a>
        <a href="#"><i className="fas fa-chalkboard-teacher"></i> المعلمون</a>
        <a href="#"><i className="fas fa-robot"></i> المدرس الذكي</a>
        <a href="#" className={styles["get-started"]}>ابدأ الآن</a>
      </div>

      <button
        className={styles["theme-toggle"]}
        onClick={toggleTheme}
        title="تبديل المظهر"
      >
        <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
      </button>
    </nav>
  );
};

export default NavBar;