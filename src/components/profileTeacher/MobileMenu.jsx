import styles from "../../assets/css/TeacherPage.module.css"

export default function MobileMenu({ open, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`mobile-nav-overlay ${open ? "open" : ""}`}
        onClick={onClose}
      />

      {/* Menu */}
      <ul className={`nav-links-mobile ${open ? "open" : ""}`}>
        <li>
          <a href="/" onClick={onClose}>
            <i className="fas fa-home" /> الرئيسية
          </a>
        </li>

        <li>
          <a href="/courses" onClick={onClose}>
            <i className="fas fa-book" /> الدورات
          </a>
        </li>

        <li>
          <a href="/sparky" onClick={onClose}>
            <i className="fas fa-robot" /> المساعد الذكي
          </a>
        </li>

        <li>
          <a href="/voice" onClick={onClose}>
            <i className="fas fa-microphone" /> المساعد الصوتي
          </a>
        </li>

        <li>
          <a href="/teachers" onClick={onClose}>
            <i className="fas fa-chalkboard-teacher" /> المعلمون
          </a>
        </li>

        <li>
          <a href="/dashboard" onClick={onClose}>
            <i className="fas fa-chart-bar" /> لوحة التحكم
          </a>
        </li>

        <li>
          <button
            className={styles["mobile-sparky"]}
            onClick={() => {
              window.location.href = "/sparky";
              onClose();
            }}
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