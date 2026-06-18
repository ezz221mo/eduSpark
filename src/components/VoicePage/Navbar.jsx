import { Link } from "react-router-dom";
import styles from "../../assets/css/style.module.css";

export default function Navbar() {
  return (
    <nav>
      <Link to="/" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> ZED
      </Link>

      <div className={styles["menu-toggle"]} id="mobile-menu">
        <i className="fas fa-bars"></i>
      </div>

      <div className={styles["nav-links"]}>
        <Link to="/">
          <i className="fas fa-home"></i> الرئيسية
        </Link>

        <Link to="/courses">
          <i className="fas fa-book"></i> الكورسات
        </Link>

        <Link to="/sparky">
          <i className="fas fa-robot"></i> مساعد الذكاء
        </Link>

        <Link to="/voice" className={styles["voice-btn"]}>
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </Link>

        <Link to="/teachers">المعلمون</Link>

        <Link to="/Register" className="get-started">
          ابدأ الآن
        </Link>
      </div>
    </nav>
  );
}
