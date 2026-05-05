import styles from "../../assets/css/TeacherPage.module.css"

export default function Navbar({ onMenu }) {
  return (
    <nav className={styles["navbar"]}>
      {/* Logo */}
      <a href="/" className={styles["logo-wrap"]}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
      </a>

      {/* Links */}
      <ul className={styles["nav-links"]}>
        <li>
          <a href="/"><i className="fas fa-home" /> الرئيسية</a>
        </li>

        <li>
          <a href="/courses"><i className="fas fa-book" /> الدورات</a>
        </li>

        <li>
          <a href="/sparky">
            <i className="fas fa-robot" /> المساعد الذكي{" "}
            <span className={styles["nav-badge"]}>جديد</span>
          </a>
        </li>

        <li>
          <a href="/voice">
            <i className="fas fa-microphone" /> المساعد الصوتي
          </a>
        </li>

        <li>
          <a href="/teachers" className={styles["active"]}>
            <i className="fas fa-chalkboard-teacher" /> المعلمون
          </a>
        </li>

        <li>
          <a href="/dashboard">
            <i className="fas fa-chart-bar" /> لوحة التحكم
          </a>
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

      {/* Right actions */}
      <button className={styles["nav-schedule"]} id="headerSchedule">
        📅 الجدول
      </button>

      {/* Mobile menu button */}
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