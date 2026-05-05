import styles from "../../assets/css/style.module.css"
const Footer = () => {
  return (
    <footer>
      <div className={styles["footer-container"]}>
        <div className={styles["footer-column"]}>
          <div className={styles["footer-logo"]}>
            <span className={styles["footer-logo-icon"]}>E</span> EduSpark
          </div>

          <p className={styles["footer-description"]}>
            نجعل التعلم ممتعاً وملهماً للجيل القادم من المبدعين والعلماء والقادة من خلال قوة الذكاء الاصطناعي.
          </p>

          <div className={styles["social-links"]}>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
        </div>

        <div className={styles["footer-column"]}>
          <h4>المنصة</h4>
          <ul>
            <li><a href="#">الكورسات</a></li>
            <li><a href="#">المعلمون</a></li>
            <li><a href="#">المساعد الذكي</a></li>
            <li><a href="#">مسار التعلم</a></li>
          </ul>
        </div>

        <div className={styles["footer-column"]}>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">المقالات</a></li>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>

        <div className={styles["footer-column"]}>
          <h4>الدعم الفني</h4>
          <ul className={styles["contact-info"]}>
            <li><i className="fas fa-envelope"></i> hello@eduspark.com</li>
            <li><i className="fas fa-phone"></i> +1 (555) 000-1234</li>
            <li><i className="fas fa-map-marker-alt"></i> سيليكون فالي، كاليفورنيا</li>
          </ul>
        </div>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© 2026 EduSpark Platform. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-bottom-links"]}>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الاستخدام</a>
          <a href="#">سياسة الكوكيز</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;