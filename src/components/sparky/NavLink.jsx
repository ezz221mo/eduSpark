import styles from "../../assets/css/style.module.css"
const NavLink = () => {
  return (
    <nav>
      <a href="#" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
      </a>

      <div className={styles["menu-toggle"]} id="mobile-menu">
        <i className="fas fa-bars"></i>
      </div>

      <div className={styles["nav-links"]}>
        <a href="index.html">
          <i className="fas fa-home"></i> الرئيسية
        </a>

        <a href="courses.html">
          <i className="fas fa-book"></i> الكورسات
        </a>

        <a href="sparky.html">
          <i className="fas fa-robot"></i> المساعد الذكي
        </a>

        {/* زر بدل button + href */}
        <button className={styles["voice-btn"]}>
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </button>

        <a href="#">المعلمون</a>

        <a href="#" className={styles["get-started"]}>
          ابدأ الآن
        </a>
      </div>
    </nav>
  );
};

export default NavLink;