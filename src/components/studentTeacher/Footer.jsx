import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/studentTeacher.module.css"

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className={styles["footer"]}>

      {/* TOP */}
      <div className={styles["footer-top"]}>

        {/* BRAND */}
        <div>
          <div
            className={styles["f-logo"]}
            onClick={() => navigate("/dashboard")}
          >
            <div className={styles["f-logo-box"]}>E</div>
            <span className={styles["f-logo-name"]}>
              EVO<span>LVE</span>
            </span>
          </div>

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

        {/* PLATFORM */}
        <div className={styles["footer-col"]}>
          <h4>المنصة</h4>
          <ul>
            <li onClick={() => navigate("/courses")}>الدورات</li>
            <li onClick={() => navigate("/students")}>الطلاب</li>
            <li onClick={() => navigate("/sparky")}>المساعد الذكي</li>
            <li onClick={() => navigate("/schedule")}>الجدول الدراسي</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div className={styles["footer-col"]}>
          <h4>الشركة</h4>
          <ul>
            <li>من نحن</li>
            <li>المدونة</li>
            <li>قصص النجاح</li>
            <li onClick={() => navigate("/messages")}>تواصل معنا</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className={styles["footer-col"]}>
          <h4>الدعم</h4>

          <div className={styles["ci-item"]}>
            <i className="fas fa-envelope"></i> hello@evolve.com
          </div>

          <div className={styles["ci-item"]}>
            <i className="fas fa-phone"></i> +1 (555) 000-1234
          </div>

          <div className={styles["ci-item"]}>
            <i className="fas fa-map-marker-alt"></i> وادي السيليكون، كاليفورنيا
          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className={styles["footer-bottom"]}>

        <p>© 2025 EVOLVE. جميع الحقوق محفوظة.</p>

        <div className={styles["footer-links"]}>
          <span>سياسة الخصوصية</span>
          <span>شروط الخدمة</span>
          <span>سياسة ملفات تعريف الارتباط</span>
        </div>

      </div>

    </footer>
  );
}