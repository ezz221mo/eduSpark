import { Link } from "react-router-dom";
import styles from "../../assets/css/ParentDashboard.module.css"

const Navbar =()=>{
    return(<>
    {/* <!-- NAV --> */}
<nav className="nav">
  <a href="#" className={styles["logo"]}>
    <div className={styles["logo-box"]}><i className="fas fa-book-open"></i></div>
    <span className={styles["logo-text"]}>EduSpark</span>
  </a>
  <button className={styles["menu-toggle" ]}id="menuToggle">&#9776;</button>
  <div className={styles["nav-links"]} id="mainNav">
    <Link to="/" className={styles["active"]}><i className="fas fa-home"></i> الرئيسية</Link>
    <Link to="/Courses"><i className="fas fa-book"></i> الكورسات</Link>
    <Link to="/Sparky"><i className="fas fa-robot"></i> المساعد الذكي</Link>
  </div>
  <div className={styles["nav-right"]}>
    <button className={styles["theme-btn"]} id="themeToggle"><i className="fas fa-moon"></i></button>
  </div>
</nav>
    </>)
}
export default Navbar;