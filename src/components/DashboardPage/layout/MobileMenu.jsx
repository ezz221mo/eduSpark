import styles from "../../../assets/css/dashboard.module.css"
export default function MobileMenu() {
  return (
    <>
      <div className={styles["mobile-nav-overlay"]} id="mobileOverlay"></div>

      <ul className={styles["nav-links-mobile"]} id="navLinksMobile">
        <li><a href="/">الرئيسية</a></li>
        <li><a href="/courses">الكورسات</a></li>
        <li><a href="/sparky">مساعد الذكاء</a></li>
        <li><a href="/voice">المساعد الصوتي</a></li>
        <li><a href="/teachers">المعلمين</a></li>
        <li><a href="/UsersAdmin" className={styles["active"]}>لوحة التحكم</a></li>
      </ul>
    </>
  );
}