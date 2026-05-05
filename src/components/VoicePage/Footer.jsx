import styles from "../../assets/css/style.module.css"
const socialLinks = [
  { icon: "fab fa-instagram", url: "#" },
  { icon: "fab fa-twitter", url: "#" },
  { icon: "fab fa-linkedin-in", url: "#" },
  { icon: "fab fa-github", url: "#" },
];

const platformLinks = [
  "الكورسات",
  "المعلمون",
  "مساعد الذكاء",
  "مسار التعلم",
];

const companyLinks = [
  "المقالات",
  "من نحن",
  "قصص النجاح",
  "تواصل معنا",
];

const supportInfo = [
  { icon: "fas fa-envelope", text: "hello@eduspark.com" },
  { icon: "fas fa-phone", text: "+1 (555) 000-1234" },
  { icon: "fas fa-map-marker-alt", text: "وادي السيليكون، كاليفورنيا" },
];

export default function Footer() {
  return (
    <footer className={styles["footer"]}>

      <div className={styles["footer-container"]}>

        {/* Logo Section */}
        <div className={styles["footer-column"]}>
          <div className={styles["footer-logo"]}>
            <span className={styles["footer-logo-icon"]}>E</span> إيفولف
          </div>

          <p className={styles["footer-description"]}>
            نجعل التعلم ساحرًا للجيل القادم من المبدعين والعلماء والقادة من خلال قوة الذكاء الاصطناعي.
          </p>

          <div className={styles["social-links"]}>
            {socialLinks.map((s, i) => (
              <a key={i} href={s.url}>
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Platform */}
        <div className={styles["footer-column"]}>
          <h4>المنصة</h4>
          <ul>
            {platformLinks.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className={styles["footer-column"]}>
          <h4>الشركة</h4>
          <ul>
            {companyLinks.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className={styles["footer-column"]}>
          <h4>الدعم</h4>
          <ul className={styles["contact-info"]}>
            {supportInfo.map((item, i) => (
              <li key={i}>
                <i className={item.icon}></i> {item.text}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles["footer-bottom"]}>
        <p>© 2026 منصة إيفولف. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-bottom-links"]}>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الخدمة</a>
          <a href="#">سياسة الكوكيز</a>
        </div>
      </div>

    </footer>
  );
}