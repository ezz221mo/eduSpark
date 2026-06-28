import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import styles from "./Navbar.module.css";

const ROLE_DASHBOARD = {
  student: "/StudentHome",
  parent: "/ParentDashboard",
  teacher: "/TeacherDashboard",
  admin: "/AdminDashboard",
};

const ROLE_LABEL = {
  student: "الطالب",
  parent: "ولي الأمر",
  teacher: "المعلم",
  admin: "المسؤول",
};

const NavLink = ({ to, icon, children, onClick }) => {
  const { pathname } = useLocation();
  const isActive = pathname === to || (to !== "/" && pathname.startsWith(to));
  return (
    <Link
      to={to}
      className={`${isActive ? styles.active : ""}`}
      onClick={onClick}
    >
      {icon && <i className={`fas ${icon}`}></i>}
      {children}
    </Link>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user, role, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate("/");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dashboardPath = ROLE_DASHBOARD[role];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>
      {/* Logo */}
      <Link to="/" className={styles.logo} onClick={close}>
        <span className={styles.logoBox}>Z</span>
        <span className={styles.logoText}>
          Z<em>ED</em>
        </span>
      </Link>

      {/* Hamburger */}
      <button
        className={styles.menuToggle}
        onClick={() => setIsOpen((v) => !v)}
        aria-label="القائمة"
        aria-expanded={isOpen}
      >
        <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </button>

      {/* Nav links */}
      <div className={isOpen ? styles.navLinksOpen : styles.navLinks}>
        <NavLink to="/" icon="fa-home" onClick={close}>الرئيسية</NavLink>
        <NavLink to="/courses" icon="fa-book-open" onClick={close}>الكورسات</NavLink>
        <NavLink to="/teachers" icon="fa-chalkboard-teacher" onClick={close}>المعلمون</NavLink>
        <NavLink to="/about" icon="fa-circle-info" onClick={close}>عن ZED</NavLink>
        <NavLink to="/voice" icon="fa-microphone" onClick={close}>الصوت</NavLink>

        {isAuthenticated && (
          <NavLink to="/sparky" icon="fa-robot" onClick={close}>
            المساعد الذكي
          </NavLink>
        )}

        {isAuthenticated && role === "student" && (
          <NavLink to="/cart" icon="fa-shopping-cart" onClick={close}>
            السلة
          </NavLink>
        )}

        {isAuthenticated ? (
          <>
            {dashboardPath && (
              <NavLink
                to={dashboardPath}
                icon="fa-gauge-high"
                onClick={close}
              >
                لوحة التحكم
              </NavLink>
            )}
            <button className={styles.userMenuBtn} onClick={handleLogout}>
              <span className={styles.userAvatar}>
                {user?.name?.[0] ||
                  user?.email?.[0] ||
                  ROLE_LABEL[role]?.[0] ||
                  "Z"}
              </span>
              <span className={styles.userLabel}>{ROLE_LABEL[role]}</span>
              <i
                className="fas fa-right-from-bracket"
                style={{ fontSize: 11, opacity: 0.6 }}
              ></i>
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" icon="fa-right-to-bracket" onClick={close}>
              تسجيل الدخول
            </NavLink>
            <Link
              to="/register"
              className={styles.getStarted}
              onClick={close}
            >
              ابدأ الآن
            </Link>
          </>
        )}
      </div>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
