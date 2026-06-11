import { Link, useNavigate } from "react-router-dom";
import styles from "../../assets/css/course-editor-teacher.module.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer>
      <div className={styles["footer-top"]}>
        <div>
          <Link to="/TeacherDashboard" className={styles["f-logo"]}>
            <div className={styles["f-logo-box"]}>Z</div>
            <span className={styles["f-logo-name"]}>
              Z<span>ED</span>
            </span>
          </Link>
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
            <li><button onClick={() => navigate('/Courses')}>الدورات</button></li>
            <li><button onClick={() => navigate('/StudentsPage')}>الطلاب</button></li>
            <li><button onClick={() => navigate('/Sparky')}>المساعد الذكي</button></li>
            <li><button onClick={() => navigate('/Schedule')}>الجدول الدراسي</button></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">المدونة</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><button onClick={() => navigate('/Messages')}>تواصل معنا</button></li>
          </ul>
        </div>

        <div className={styles["footer-col"]}>
          <h4>الدعم</h4>
          <div className={styles["ci-item"]}><i className="fas fa-envelope"></i> hello@zed.com</div>
          <div className={styles["ci-item"]}><i className="fas fa-phone"></i> +1 (555) 000-1234</div>
          <div className={styles["ci-item"]}><i className="fas fa-map-marker-alt"></i> وادي السيليكون، كاليفورنيا</div>
        </div>
      </div>

      <div className={styles["footer-bottom"]}>
        <p>© 2026 ZED. جميع الحقوق محفوظة.</p>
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