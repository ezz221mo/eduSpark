import styles from "../../assets/css/style.module.css"
const footerLinks = [
  {
    title: "المنصة",
    links: [
      { label: "الدورات", path: "/courses" },
      { label: "المعلمون", path: "/teachers" },
      { label: "المساعد الذكي", path: "/sparky" },
      { label: "مسار التعلم", path: "/learning-path" },
    ],
  },
  {
    title: "الشركة",
    links: [
      { label: "المقالات", path: "/articles" },
      { label: "من نحن", path: "/about" },
      { label: "قصص النجاح", path: "/success" },
      { label: "تواصل معنا", path: "/contact" },
    ],
  },
];
export default function Footer() {
  return (
    <footer>
      <div className={styles["footer-container"]}>

        {/* Logo Section */}
        <div className={styles["footer-column"]}>
          <div className={styles["footer-logo"]}>
            <span className={styles["footer-logo-icon"]}>Z</span> ZED
          </div>

          <p className={styles["footer-description"]}>
            نجعل التعلم ساحراً للجيل القادم من المبدعين والعلماء والقادة من خلال الذكاء الاصطناعي.
          </p>

          <div className={styles["social-links"]}>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-linkedin-in" /></a>
            <a href="#"><i className="fab fa-github" /></a>
          </div>
        </div>

        {/* Dynamic Links */}
        {footerLinks.map((section) => (
          <div className={styles["footer-column"]} key={section.title}>
            <h4>{section.title}</h4>

            <ul>
              {section.links.map((link) => (
                <li key={link.label}>
                  <a href={link.path}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Support */}
        <div className={styles["footer-column"]}>
          <h4>الدعم</h4>

          <ul className={styles["contact-info"]}>
            <li><i className="fas fa-envelope" /> hello@eduspark.com</li>
            <li><i className="fas fa-phone" /> +1 (555) 000-1234</li>
            <li><i className="fas fa-map-marker-alt" /> Silicon Valley, CA</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles["footer-bottom"]}>
        <p>© 2026 منصة EduSpark. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-bottom-links"]}>
          <a href="/privacy">سياسة الخصوصية</a>
          <a href="/terms">شروط الخدمة</a>
          <a href="/cookies">سياسة ملفات تعريف الارتباط</a>
        </div>
      </div>
    </footer>
  );
}