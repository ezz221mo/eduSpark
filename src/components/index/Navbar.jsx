import styles from "../../assets/css/style.module.css"

const Navbar = () => {
  const goToVoice = () => {
    window.location.href = "/voice";
  };

  return (
    <nav>
      {/* Logo */}
      <a href="/" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
      </a>

      {/* Mobile menu */}
      <div className={styles["menu-toggle"]}>
        <i className="fas fa-bars"></i>
      </div>

      {/* Links */}
      <div className={styles["nav-links"]}>
        <a href="/">
          <i className="fas fa-home"></i> الرئيسية
        </a>

        <a href="/voice">
          <i className="fas fa-microphone"></i> الصوت
        </a>

        <a href="/courses">
          <i className="fas fa-book"></i> الكورسات
        </a>

        <a href="/sparky">
          <i className="fas fa-robot"></i> المساعد الذكي
        </a>

        {/* Button action */}
        <button className={styles["voice-btn"]} onClick={goToVoice}>
          <i className="fas fa-microphone"></i>
          المساعد الصوتي
        </button>

        <a href="/teachers">المعلمون</a>
        <a href="/dashboard">لوحة التحكم</a>

        <a href="/signup" className={styles["get-started"]}>
          ابدأ الآن
        </a>
      </div>
    </nav>
  );
};

export default Navbar;