import { Link } from "react-router-dom";
import styles from "../../assets/css/TeacherPage.module.css";

export default function MobileMenu({ open, onClose }) {
  return (
    <>
      <div
        className={`mobile-nav-overlay ${open ? "open" : ""}`}
        onClick={onClose}
      />

      <ul className={`nav-links-mobile ${open ? "open" : ""}`}>
        <li><Link to="/" onClick={onClose}><i className="fas fa-home" /> الرئيسية</Link></li>
        <li><Link to="/Courses" onClick={onClose}><i className="fas fa-book" /> الدورات</Link></li>
        <li><Link to="/Sparky" onClick={onClose}><i className="fas fa-robot" /> المساعد الذكي</Link></li>
        <li><Link to="/VoicePage" onClick={onClose}><i className="fas fa-microphone" /> المساعد الصوتي</Link></li>
        <li><Link to="/teachers" onClick={onClose}><i className="fas fa-chalkboard-teacher" /> المعلمون</Link></li>
        <li><Link to="/TeacherDashboard" onClick={onClose}><i className="fas fa-chart-bar" /> لوحة التحكم</Link></li>
        <li>
          <button
            className={styles["mobile-sparky"]}
            onClick={() => { window.location.href = "/Sparky"; onClose(); }}
          >
            🤖 اسأل سباركي
          </button>
        </li>
        <li>
          <button className={styles["mobile-schedule"]} onClick={onClose}>
            📅 الجدول
          </button>
        </li>
      </ul>
    </>
  );
}
