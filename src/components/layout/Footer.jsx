import styles from "../../assets/css/admin.module.css";

const Footer = () => {
  return (
    <footer>
      <div className={styles["footer-top"]}>
        <div>
          <a href="index.html" className={styles["f-logo"]}>
            <div className={styles["f-logo-box"]}>E</div>
            <span className={styles["f-logo-name"]}>EVO<span>LVE</span></span>
          </a>
          <p className={styles["f-desc"]}>
            نجعل التعلم سحريًا للجيل القادم من المبدعين والعلماء والقادة بقوة الذكاء الاصطناعي.
          </p>
          <div className={styles["socials"]}>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            <li><a href="courses.html">الدورات</a></li>
            <li><a href="#">المعلمون</a></li>
            <li><a href="sparky.html">المساعد الذكي</a></li>
            <li><a href="#">مسار التعلم</a></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">المقالات</a></li>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الدعم</h4>
          <div className={styles["ci-item"]}><i className="fas fa-envelope"></i> hello@evolve.com</div>
          <div className={styles["ci-item"]}><i className="fas fa-phone"></i> +1 (555) 000-1234</div>
          <div className={styles["ci-item"]}><i className="fas fa-map-marker-alt"></i> وادي السيليكون، كاليفورنيا</div>
        </div>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© 2025 EVOLVE. جميع الحقوق محفوظة.</p>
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