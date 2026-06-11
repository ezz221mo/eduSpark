import { Link } from "react-router-dom";
import styles from "../../assets/css/style.module.css";

export default function Navbar() {
  return (
    <nav>
      <Link to="/" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> إيفولف
      </Link>

      <div className={styles["menu-toggle"]} id="mobile-menu">
        <i className="fas fa-bars"></i>
      </div>

      <div className={styles["nav-links"]}>
        <Link to="/index">
          <i className="fas fa-home"></i> الرئيسية
        </Link>

        <Link to="/Courses">
          <i className="fas fa-book"></i> الكورسات
        </Link>

        <Link to="/Sparky">
          <i className="fas fa-robot"></i> مساعد الذكاء
        </Link>

        <button className={styles["voice-btn"]}>
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </button>

        <Link to="/teachers">المعلمون</Link>

        <Link to="/Register" className="get-started">
          ابدأ الآن
        </Link>
      </div>
    </nav>
  );
}
