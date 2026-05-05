import styles from "../../../assets/css/dashboard.module.css"
export default function MobileMenu() {
  return (
    <>
      <div className={styles["mobile-nav-overlay"]} id="mobileOverlay"></div>

      <ul className={styles["nav-links-mobile"]} id="navLinksMobile">
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="courses.html">الكورسات</a></li>
        <li><a href="sparky.html">مساعد الذكاء</a></li>
        <li><a href="voice.html">المساعد الصوتي</a></li>
        <li><a href="teachers.html">المعلمين</a></li>
        <li><a href="dashboard.html" className={styles["active"]}>لوحة التحكم</a></li>
      </ul>
    </>
  );
}