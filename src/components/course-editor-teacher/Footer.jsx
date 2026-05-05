import styles from"../../assets/css/course-editor-teacher.module.css";

const Footer = () => {
  const navigate = (url) => {
    window.location.href = url;
  };

  return (
    <footer>
      <div className={styles["footer-top"]}>
        <div>
          <a href="teacher_dashboard.html" className={styles["f-logo"]}>
            <div className={styles["f-logo-box"]}>E</div>
            <span className={styles["f-logo-name"]}>
              EVO<span>LVE</span>
            </span>
          </a>
          <p className={styles["f-desc"]}>
            نجعل التعلم سحريًا للجيل القادم من المبدعين والعلماء والقادة.
          </p>
          <div className="socials">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            <li><button onClick={() => navigate('courses.html')}>الدورات</button></li>
            <li><button onClick={() => navigate('students.html')}>الطلاب</button></li>
            <li><button onClick={() => navigate('sparky.html')}>المساعد الذكي</button></li>
            <li><button onClick={() => navigate('schedule.html')}>الجدول الدراسي</button></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">المدونة</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><button onClick={() => navigate('messages.html')}>تواصل معنا</button></li>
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
          <a href="#">الخصوصية</a>
          <a href="#">الشروط</a>
          <a href="#">ملفات تعريف الارتباط</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;