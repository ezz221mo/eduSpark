import { Link } from "react-router-dom";
import styles from "../../assets/css/TeacherPage.module.css";

export default function Navbar({ onMenu }) {
  return (
    <nav className={styles["navbar"]}>
      <Link to="/" className={styles["logo-wrap"]}>
        <span className={styles["logo-box"]}>Z</span> ZED
      </Link>

      <ul className={styles["nav-links"]}>
        <li><Link to="/"><i className="fas fa-home" /> الرئيسية</Link></li>
        <li><Link to="/Courses"><i className="fas fa-book" /> الدورات</Link></li>
        <li>
          <Link to="/Sparky">
            <i className="fas fa-robot" /> المساعد الذكي{" "}
            <span className={styles["nav-badge"]}>جديد</span>
          </Link>
        </li>
        <li><Link to="/VoicePage"><i className="fas fa-microphone" /> المساعد الصوتي</Link></li>
        <li>
          <Link to="/teachers" className={styles["active"]}>
            <i className="fas fa-chalkboard-teacher" /> المعلمون
          </Link>
        </li>
        <li><Link to="/TeacherDashboard"><i className="fas fa-chart-bar" /> لوحة التحكم</Link></li>
        <li>
          <button
            className={styles["nav-ask-sparky"]}
            onClick={() => (window.location.href = "/Sparky")}
          >
            🤖 اسأل سباركي
          </button>
        </li>
      </ul>

      <button className={styles["nav-schedule"]} id="headerSchedule">
        📅 الجدول
      </button>

      <button
        className={styles["menu-toggle"]}
        onClick={onMenu}
        aria-label="فتح القائمة"
      >
        <i className="fas fa-bars" />
      </button>
    </nav>
  );
}
