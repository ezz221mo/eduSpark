// components/MobileDrawer.jsx
import React from "react";
import { FaHome, FaBook, FaRobot, FaChalkboardTeacher, FaBolt, FaTimes } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

const MobileDrawer = ({ closeDrawer }) => {
  return (
    <div className={styles["mobile-nav-drawer"]}>
      <div className={styles["drawer-header"]}>
        <a href="/" className={styles["logo"]} style={{ fontSize: '18px' }}>
          <span className={styles["logo-box"]}>E</span> EVOLVE
        </a>
        <button className={styles["drawer-close"]} onClick={closeDrawer}>
          <FaTimes />
        </button>
      </div>

      <a className={styles["drawer-link"]} href="/"><FaHome /> الرئيسية</a>
      <a className={styles["drawer-link"]} href="/courses"><FaBook /> الكورسات</a>
      <a className={styles["drawer-link"]} href="/sparky"><FaRobot /> المساعد الذكي</a>
      <a className={styles["drawer-link"]} href="/teachers"><FaChalkboardTeacher /> المعلمون</a>

      <div style={{ marginTop: 10, borderTop: '1px solid var(--border-color)', paddingTop: 15, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <a href="/sign" className={`${styles["drawer-link"]} ${styles["drawer-cta"]}`}><FaBolt /> ابدأ الآن</a>
      </div>
    </div>
  );
};

export default MobileDrawer;