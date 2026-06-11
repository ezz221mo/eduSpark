import { Link } from "react-router-dom";
import styles from "../../assets/css/student-style.module.css"

export default function NavBar() {
  return (
    <nav className={styles["nav-bar"]}>
      <div className={styles["logo"]}>
        <div className={styles["logo-icon"]}>E</div>
        EduSpark
      </div>

      <ul className={styles["nav-links"]}>
        <li><Link to="/">🏠 Home</Link></li>
        <li><Link to="/Courses">📚 Courses</Link></li>
        <li><a href="#articles">📰 Articles</a></li>
      </ul>
    </nav>
  );
}