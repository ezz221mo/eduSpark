import styles from "../../assets/css/ParentDashboard.module.css";
const Footer = () => {
  return (
    <footer>
      <div className={styles["footer-grid"]}>
        <div>
          <div className={styles["footer-logo-wrap"]}>
            <div className={styles["logo-box"]}>
              <i className="fas fa-book-open"></i>
            </div>
            <span className={styles["logo-text"]}>EduSpark</span>
          </div>

          <p className={styles["footer-desc"]}>
            نجعل التعلم ممتعاً وملهماً للجيل القادم من الطلاب والعلماء والمبدعين.
          </p>

          <div className={styles["social-links"]}>
            <a href="#" className={styles["social-link"]}><i className="fab fa-facebook-f"></i></a>
            <a href="#" className={styles["social-link"]}><i className="fab fa-twitter"></i></a>
            <a href="#" className={styles["social-link"]}><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className={styles["social-link"]}><i className="fab fa-github"></i></a>
          </div>
        </div>

        <div className={styles["footer-col"]}>
          <h5>المنصة</h5>
          <ul>
            <li><a href="#">الكورسات</a></li>
            <li><a href="#">المعلمون</a></li>
            <li><a href="#">المساعد الذكي</a></li>
            <li><a href="#">مسار التعلم</a></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h5>الشركة</h5>
          <ul>
            <li><a href="#">المقالات</a></li>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h5>الدعم الفني</h5>
          <ul>
            <li>
              <i className="fas fa-envelope"></i>
              <a href="mailto:hello@eduspark.com">hello@eduspark.com</a>
            </li>
            <li>
              <i className="fas fa-phone"></i>
              <a href="tel:+18550301234">+1 (855) 030-1234</a>
            </li>
            <li>
              <i className="fas fa-location-dot"></i>
              <span>سيليكون فالي، كاليفورنيا</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© 2026 EduSpark Platform. جميع الحقوق محفوظة</p>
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