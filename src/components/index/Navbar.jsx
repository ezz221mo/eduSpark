import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo} onClick={close}>
        <span className={styles.logoBox}>Z</span> ZED
      </Link>

      <div className={styles.menuToggle} onClick={() => setIsOpen(v => !v)}>
        <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </div>

      <div className={isOpen ? styles.navLinksOpen : styles.navLinks}>
        <Link to="/" onClick={close}><i className="fas fa-home"></i> الرئيسية</Link>
        <Link to="/voice" onClick={close}><i className="fas fa-microphone"></i> الصوت</Link>
        <Link to="/courses" onClick={close}><i className="fas fa-book"></i> الكورسات</Link>
        <Link to="/cart" onClick={close}><i className="fas fa-shopping-cart"></i> السلة</Link>
        <Link to="/sparky" onClick={close}><i className="fas fa-robot"></i> المساعد الذكي</Link>
        <Link to="/teachers" onClick={close}><i className="fas fa-chalkboard-teacher"></i> المعلمون</Link>
        <Link to="/TeacherDashboard" onClick={close}><i className="fas fa-tachometer-alt"></i> لوحة التحكم</Link>
        <Link to="/Register" className={styles.getStarted} onClick={close}>ابدأ الآن</Link>
      </div>
    </nav>
  );
};

export default Navbar;
