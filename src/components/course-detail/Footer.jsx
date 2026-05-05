// components/Footer.jsx
import React from "react";
import styles from "../../assets/css/course-detail.module.css"

const Footer = () => {
  return (
    <footer>
      <div className={styles["footer-container"]}>
        <div className={styles["footer-column"]}>
          <div className={styles["footer-logo"]}>
            <span className={styles["footer-logo-icon"]}>E</span> EVOLVE
          </div>
          <p className={styles["footer-description"]}>
            نجعل التعلم ممتعاً وملهماً للجيل القادم من المبدعين والعلماء والقادة.
          </p>
        </div>

        <div className={styles["footer-column"]}>
          <h4>المنصة</h4>
          <ul>
            <li><a href="/courses">الكورسات</a></li>
            <li><a href="/teachers">المعلمون</a></li>
            <li><a href="/sparky">المساعد الذكي</a></li>
          </ul>
        </div>

        <div className={styles["footer-column"]}>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">من نحن</a></li>
            <li><a href="#">قصص النجاح</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>

        <div className={styles["footer-column"]}>
          <h4>الدعم الفني</h4>
          <ul>
            <li><a href="mailto:hello@evolve.com">hello@evolve.com</a></li>
            <li><a href="tel:+15550001234">+1 (555) 000-1234</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <p>© 2026 EVOLVE Platform. جميع الحقوق محفوظة.</p>
        <div style={{ display: "flex", gap: "20px" }}>
          <a href="#" style={{ color: "var(--text-muted)", textDecoration: "none" }}>سياسة الخصوصية</a>
          <a href="#" style={{ color: "var(--text-muted)", textDecoration: "none" }}>شروط الاستخدام</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;