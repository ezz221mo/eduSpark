import styles from "../../assets/css/course-builder.module.css"

export default function Sidebar() {
  return (
    <>
      {/* ══ SIDEBAR ══ */}
      <aside className={styles["sidebar"]} id="sidebar">
        <a href="index.html" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>E</div>
          <span className={styles["logo-name"]}>
            EVO<span>LVE</span>
          </span>
        </a>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الرئيسية</div>
          <a href="teacher_dashboard.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>🏠</span> لوحة التحكم
          </a>
          <a href="courses.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📚</span> الكورسات
          </a>
          <a href="students.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>👥</span> الطلاب
          </a>
          <a href="schedule.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📅</span> الجدول
          </a>
          <a href="sparky.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>🤖</span> المساعد الذكي
          </a>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الأدوات</div>
          <a href="messages.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>💬</span> الرسائل
            <span className={styles["nav-badge"]}>5</span>
          </a>
          <a href="library.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📖</span> المكتبة
          </a>
          <a href="create-lesson.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>✏️</span> إنشاء كورس
          </a>
          <a href="#" className="nav-item active">
            <span className={styles["nav-icon"]}>📐</span> منهج الكورس
          </a>
          <a href="settings.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>⚙️</span> الإعدادات
          </a>
        </div>

        <div className={styles["sidebar-profile"]}>
          <a href="profile_teacher.html" className={styles["profile-card"]}>
            <div className={styles["p-avatar"]}>م أ</div>
            <div>
              <div style={{ fontSize: "12.5px", fontWeight: 700, color: "var(--text)" }}>
                د. أحمد السيد
              </div>
              <div style={{ fontSize: "10.5px", color: "var(--muted)" }}>
                معلم
              </div>
            </div>
          </a>
        </div>
      </aside>
    </>
  );
}