import { Link } from "react-router-dom";
import styles from "../../assets/css/TeacherDashboard.module.css"

const platformLinks = [
  { label: "الدورات", path: "/courses" },
  { label: "المعلمون", path: "/teachers" },
  { label: "المساعد الذكي", path: "/sparky" },
  { label: "مسار التعلم", path: "/learning-path" },
];

const companyLinks = [
  { label: "المقالات", path: "/articles" },
  { label: "من نحن", path: "/about" },
  { label: "قصص النجاح", path: "/success-stories" },
  { label: "تواصل معنا", path: "/contact" },
];

export default function Footer() {
  return (
    <footer>
      <div className={styles["footer-top"]}>
        {/* Logo + Description */}
        <div>
          <Link to="/" className={styles["f-logo"]}>
            <div className={styles["f-logo-box"]}>E</div>
            <span className={styles["f-logo-name"]}>
              EVO<span>LVE</span>
            </span>
          </Link>

          <p className={styles["f-desc"]}>
            نجعل التعلم سحريًا للجيل القادم من المبدعين والعلماء والقادة بقوة الذكاء الاصطناعي.
          </p>

          <div className={styles["socials"]}>
            <a href="#"><i className="fab fa-facebook-f" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin-in" /></a>
          </div>
        </div>

        {/* Platform */}
        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            {platformLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className={styles["footer-col"]}>
          <h4>الدعم</h4>

          <div className={styles["ci-item"]}>
            <i className="fas fa-envelope" />
            hello@evolve.com
          </div>

          <div className={styles["ci-item"]}>
            <i className="fas fa-phone" />
            +1 (555) 000-1234
          </div>

          <div className={styles["ci-item"]}>
            <i className="fas fa-map-marker-alt" />
            وادي السيليكون، كاليفورنيا
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles["footer-bottom"]}>
        <p>© 2025 EVOLVE. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-links"]}>
          <Link to="/privacy">سياسة الخصوصية</Link>
          <Link to="/terms">شروط الخدمة</Link>
          <Link to="/cookies">سياسة ملفات تعريف الارتباط</Link>
        </div>
      </div>
    </footer>
  );
}