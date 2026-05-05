import styles from "../../assets/css/student-style.module.css"

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer-content"]}>

        {/* Brand Section */}
        <div className={styles["footer-section"]}>
          <div className="logo footer-logo">
            <div className="logo-icon">E</div>
            EduSpark
          </div>

          <p className={styles["footer-description"]}>
            Making learning magical for students everywhere through the power of edtech
          </p>

          <div className={styles["social-links"]}>
            <a href="#" className={styles["social-icon"]}>📘</a>
            <a href="#" className={styles["social-icon"]}>🐦</a>
            <a href="#" className={styles["social-icon"]}>📷</a>
            <a href="#" className={styles["social-icon"]}>💼</a>
          </div>
        </div>

        {/* Platform */}
        <div className={styles["footer-section"]}>
          <h4>Platform</h4>
          <ul>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Teachers</a></li>
            <li><a href="#">AI Assistant</a></li>
            <li><a href="#">Learning Path</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className={styles["footer-section"]}>
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Success Stories</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className={styles["footer-section"]}>
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">hello@eduspark.com</a></li>
            <li><a href="#">+1 (800) 555-1234</a></li>
            <li><a href="#">Silicon Valley, CA</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles["footer-bottom"]}>
        <p>© 2026 EduSpark Platform. All rights reserved</p>

        <div className={styles["footer-links"]}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}