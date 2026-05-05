import React from "react";
import styles from "../../assets/css/admin.module.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <>
      {/* ── SIDEBAR ── */}
      <aside className={styles["sidebar"]} id="sidebar">
        <Link to="index.html" className={styles["sidebar-logo"]}>
          <div className={styles["logo-box"]}>E</div>
          <div>
            <span className={styles["logo-name"]}>
              EVO<span>LVE</span>
            </span>
            <span className={styles["admin-tag"]}>ADMIN</span>
          </div>
        </Link>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الرئيسية</div>
          <Link to="/AdminDashboard" className={`${styles["nav-item"]} ${styles["active"]}`}>
            <span className={styles["nav-icon"]}>🏠</span> لوحة الإدارة
            <span className={`${styles["nav-badge"]} ${styles["red"]}`}>7</span>
          </Link>
          <Link to="/UsersAdmin" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>👥</span> المستخدمون
          </Link>
          <Link to="/Courses" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📚</span> الدورات
          </Link>
          <Link to="/TeachersPage" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>👨‍🏫</span> المعلمون
          </Link>
          <Link to="/StudentHome" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>🎓</span> الطلاب
          </Link>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>الإدارة</div>
          <Link to="/Reports" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📊</span> التقارير
          </Link>
          <Link to="#" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>💳</span> المدفوعات
            <span className="nav-badge orange">3</span>
          </Link>
          <Link to="#" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📢</span> الإعلانات
          </Link>
          <Link to="#" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📅</span> الجداول
          </Link>
        </div>

        <div className={styles["sidebar-section"]}>
          <div className={styles["sidebar-label"]}>النظام</div>
          <Link to="Sparky" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>🤖</span> المساعد الذكي
          </Link>
          <Link to="logs.html" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>📋</span> سجلات النظام
          </Link>
          <Link to="/settings" className={styles["nav-item"]}>
            <span className={styles["nav-icon"]}>⚙️</span> الإعدادات
          </Link>
        </div>

        <div className={styles["sidebar-profile"]}>
          <Link to="profile_admin.html" className={styles["profile-card"]}>
            <div className={styles["p-avatar"]}>أد</div>
            <div>
              <div className={styles["p-name"]}>أ. أحمد الإداري</div>
              <div className={styles["p-role"]}>مسؤول النظام</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;