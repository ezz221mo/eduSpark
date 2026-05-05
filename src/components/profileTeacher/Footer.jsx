import styles from "../../assets/css/TeacherPage.module.css"
export default function Footer() {
  const platformLinks = [
    "الدورات",
    "المعلمون",
    "المساعد الذكي",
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
    { icon: "fas fa-phone", text: "+966 55 000 1234" },
    { icon: "fas fa-map-marker-alt", text: "الرياض، المملكة العربية السعودية" },
  ];

  const socialLinks = [
    "fab fa-instagram",
    "fab fa-twitter",
    "fab fa-linkedin-in",
    "fab fa-github",
  ];

  return (
    <footer>

      <div className={styles["footer-container"]}>

        {/* Brand */}
        <div className={styles["footer-col"]}>
          <div className={styles["footer-logo-row"]}>
            <span className={styles["footer-logo-box"]}>E</span> EVOLVE
          </div>

          <p className={styles["footer-description"]}>
            نجعل التعلم سحريًا للجيل القادم من المبدعين والعلماء والقادة بقوة الذكاء الاصطناعي.
          </p>

          <div className={styles["social-links"]}>
            {socialLinks.map((icon, i) => (
              <a key={i} href="#">
                <i className={icon}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Platform */}
        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            {platformLinks.map((item, i) => (
              <li key={i}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            {companyLinks.map((item, i) => (
              <li key={i}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className={styles["footer-col"]}>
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
        <p>© 2026 Evolve Platform. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-bottom-links"]}>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الخدمة</a>
          <a href="#">سياسة ملفات تعريف الارتباط</a>
        </div>
      </div>

    </footer>
  );
}