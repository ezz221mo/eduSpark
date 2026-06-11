import { Link } from "react-router-dom";
import styles from "../../assets/css/style.module.css";

const Navbar = () => {
  return (
    <nav>
      <Link to="/" className={styles["logo"]}>
        <span className={styles["logo-box"]}>Z</span> ZED
      </Link>

      <div className={styles["menu-toggle"]}>
        <i className="fas fa-bars"></i>
      </div>

      <div className={styles["nav-links"]}>
        <Link to="/">
          <i className="fas fa-home"></i> الرئيسية
        </Link>

        <Link to="/voice">
          <i className="fas fa-microphone"></i> الصوت
        </Link>

        <Link to="/Courses">
          <i className="fas fa-book"></i> الكورسات
        </Link>

        <Link to="/Sparky">
          <i className="fas fa-robot"></i> المساعد الذكي
        </Link>

        <button className={styles["voice-btn"]} onClick={() => (window.location.href = "/VoicePage")}>
          <i className="fas fa-microphone"></i>
          المساعد الصوتي
        </button>

        <Link to="/teachers">المعلمون</Link>
        <Link to="/TeacherDashboard">لوحة التحكم</Link>

        <Link to="/Register" className={styles["get-started"]}>
          ابدأ الآن
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
