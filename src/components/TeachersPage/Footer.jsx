import styles from "../../assets/css/style.module.css"
const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Courses", path: "/courses" },
      { label: "Teachers", path: "/teachers" },
      { label: "AI Assistant", path: "/sparky" },
      { label: "Learning Path", path: "/learning-path" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Articles", path: "/articles" },
      { label: "About Us", path: "/about" },
      { label: "Success Stories", path: "/success" },
      { label: "Contact", path: "/contact" },
    ],
  },
];
export default function Footer() {
  return (
    <footer>
      <div className={styles["footer-container"]}>

        {/* Logo Section */}
        <div className={styles["footer-column"]}>
          <div className={styles["footer-logo"]}>
            <span className={styles["footer-logo-icon"]}>E</span> EVOLVE
          </div>

          <p className={styles["footer-description"]}>
            Making learning magical for the next generation of creators, scientists, and leaders through AI.
          </p>

          <div className={styles["social-links"]}>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-linkedin-in" /></a>
            <a href="#"><i className="fab fa-github" /></a>
          </div>
        </div>

        {/* Dynamic Links */}
        {footerLinks.map((section) => (
          <div className={styles["footer-column"]} key={section.title}>
            <h4>{section.title}</h4>

            <ul>
              {section.links.map((link) => (
                <li key={link.label}>
                  <a href={link.path}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Support */}
        <div className={styles["footer-column"]}>
          <h4>Support</h4>

          <ul className={styles["contact-info"]}>
            <li><i className="fas fa-envelope" /> hello@eduspark.com</li>
            <li><i className="fas fa-phone" /> +1 (555) 000-1234</li>
            <li><i className="fas fa-map-marker-alt" /> Silicon Valley, CA</li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles["footer-bottom"]}>
        <p>© 2026 EduSpark Platform. All rights reserved.</p>

        <div className={styles["footer-bottom-links"]}>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
          <a href="/cookies">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}