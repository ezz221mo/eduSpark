import { Link } from "react-router-dom";
import styles from "../../../assets/css/dashboard.module.css"

export default function Navbar() {
  return (
    <nav className={styles["navbar"]}>
      {/* Logo */}
      <Link to="/" className={styles["logo-wrap"]}>
        <span className={styles["logo-box"]}>E</span> إيفولف
      </Link>

      {/* Mobile Button */}
      <button
        className={styles["menu-toggle"]}
        aria-label="فتح القائمة"
      >
        <i className="fas fa-bars"></i>
      </button>

      {/* Nav Links */}
      <ul className={styles["nav-links"]}>
        <li>
          <Link to="/">
            <i className="fas fa-home"></i> الرئيسية
          </Link>
        </li>

        <li>
          <Link to="/courses">
            <i className="fas fa-book"></i> الكورسات
          </Link>
        </li>

        <li>
          <Link to="/sparky">
            <i className="fas fa-robot"></i> مساعد الذكاء
          </Link>
        </li>

        <li>
          <Link to="/voice">
            <i className="fas fa-microphone"></i> المساعد الصوتي
          </Link>
        </li>

        <li>
          <Link to="/teachers">
            <i className="fas fa-chalkboard-teacher"></i> المعلمون
          </Link>
        </li>

        <li>
          <Link to="/dashboard" className="active">
            <i className="fas fa-chart-bar"></i> لوحة التحكم
          </Link>
        </li>

        <li>
          <button
            className={styles["nav-ask-sparky"]}
            onClick={() => (window.location.href = "/sparky")}
          >
            🤖 اسأل سباركي
          </button>
        </li>
      </ul>
    </nav>
  );
}