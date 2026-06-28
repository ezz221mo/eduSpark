import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, role, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate("/");
  };

  const dashboardPath = ROLE_DASHBOARD[role];

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo} onClick={close}>
        <span className={styles.logoBox}>Z</span> ZED
      </Link>

      <button
        className={styles.menuToggle}
        onClick={() => setIsOpen((v) => !v)}
        aria-label="القائمة"
        aria-expanded={isOpen}
      >
        <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </button>

      <div className={isOpen ? styles.navLinksOpen : styles.navLinks}>
        <Link to="/" onClick={close}>
          <i className="fas fa-home"></i> الرئيسية
        </Link>
        <Link to="/courses" onClick={close}>
          <i className="fas fa-book"></i> الكورسات
        </Link>
        <Link to="/teachers" onClick={close}>
          <i className="fas fa-chalkboard-teacher"></i> المعلمون
        </Link>
        <Link to="/voice" onClick={close}>
          <i className="fas fa-microphone"></i> الصوت
        </Link>

        {isAuthenticated && (
          <Link to="/sparky" onClick={close}>
            <i className="fas fa-robot"></i> المساعد الذكي
          </Link>
        )}

        {isAuthenticated && role === "student" && (
          <Link to="/cart" onClick={close}>
            <i className="fas fa-shopping-cart"></i> السلة
          </Link>
        )}

        {isAuthenticated ? (
          <>
            {dashboardPath && (
              <Link to={dashboardPath} onClick={close}>
                <i className="fas fa-tachometer-alt"></i> لوحة التحكم
              </Link>
            )}
            <button
              className={styles.userMenuBtn}
              onClick={handleLogout}
            >
              <span className={styles.userAvatar}>
                {user?.name?.[0] || user?.email?.[0] || ROLE_LABEL[role]?.[0] || "Z"}
              </span>
              <span className={styles.userLabel}>{ROLE_LABEL[role]}</span>
              <i className="fas fa-sign-out-alt" style={{ fontSize: 12, opacity: 0.7 }}></i>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={close}>
              <i className="fas fa-sign-in-alt"></i> تسجيل الدخول
            </Link>
            <Link to="/register" className={styles.getStarted} onClick={close}>
              ابدأ الآن
            </Link>
          </>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
