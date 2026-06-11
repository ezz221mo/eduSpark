import styles from "../../../assets/css/dashboard.module.css"
export default function MobileMenu() {
  return (
    <>
      <div className={styles["mobile-nav-overlay"]} id="mobileOverlay"></div>

      <ul className={styles["nav-links-mobile"]} id="navLinksMobile">
        <li><a href="/index">الرئيسية</a></li>
        <li><a href="/Courses">الكورسات</a></li>
        <li><a href="/Sparky">مساعد الذكاء</a></li>
        <li><a href="/VoicePage">المساعد الصوتي</a></li>
        <li><a href="/TeachersPage">المعلمين</a></li>
        <li><a href="/UsersAdmin" className={styles["active"]}>لوحة التحكم</a></li>
      </ul>
    </>
  );
}