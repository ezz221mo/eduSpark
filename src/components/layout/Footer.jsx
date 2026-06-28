import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/admin.module.css";

const Footer = () => {
  const { isAuthenticated } = useAuth();

  return (
    <footer>
      <div className={styles["footer-top"]}>
        <div>
          <Link to="/" className={styles["f-logo"]}>
            <div className={styles["f-logo-box"]}>Z</div>
            <span className={styles["f-logo-name"]}>Z<span>ED</span></span>
          </Link>
          <p className={styles["f-desc"]}>
            نجعل التعلم سحريًا للجيل القادم من المبدعين والعلماء والقادة بقوة الذكاء الاصطناعي.
          </p>
          <div className={styles["socials"]}>
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            <li><Link to="/courses">الدورات</Link></li>
            <li><Link to="/teachers">المعلمون</Link></li>
            {isAuthenticated && <li><Link to="/sparky">المساعد الذكي</Link></li>}
            <li><Link to="/about">عن المنصة</Link></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الحساب</h4>
          <ul>
            <li><Link to="/login">تسجيل الدخول</Link></li>
            <li><Link to="/register">إنشاء حساب</Link></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الدعم</h4>
          <div className={styles["ci-item"]}><i className="fas fa-envelope"></i> Zed@info.com</div>
          <div className={styles["ci-item"]}><i className="fas fa-phone"></i> +20 100 123 4567</div>
          <div className={styles["ci-item"]}><i className="fas fa-map-marker-alt"></i> 6th of October City, Cairo, Egypt</div>
        </div>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© 2026 ZED. جميع الحقوق محفوظة.</p>
        <div className={styles["footer-links"]}>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الخدمة</a>
          <a href="#">سياسة ملفات تعريف الارتباط</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
