import styles from "../../assets/css/Checkout.module.css"

export default function NavBar({ onToggleTheme, theme }) {
  return (
    <>
    <nav className={styles["navbar"]}>

      {/* Back */}
      <a href="/course-detail" className={styles["nav-back"]}>
        <i className="fas fa-arrow-right"></i> العودة للكورس
      </a>

      {/* Logo */}
      <a href="/" className={styles["nav-logo"]}>
        <span className={styles["nav-logo-box"]}>E</span> EVOLVE
      </a>

      {/* Right Side */}
      <div className={styles["nav-right"]}>

        <div className={styles["nav-secure"]}>
          <i className="fas fa-lock"></i>
          <span>دفع آمن ومشفّر</span>
        </div>

        {/* Theme Button */}
        <button
          className={styles["theme-btn"]}
          onClick={onToggleTheme}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

      </div>

    </nav>
    </>
  );
}