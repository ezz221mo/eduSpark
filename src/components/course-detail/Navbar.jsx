// components/Navbar.jsx
import React, { useState } from "react";
import { FaHome, FaBook, FaRobot, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import "../../assets/css/course-detail.module.css"

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <>
      <nav className={`navbar ${darkMode ? "dark" : ""}`}>
        <a href="/" className="logo">
          <span className="logo-box">Z</span> ZED
        </a>

        <div className="nav-links">
          <a href="/"><FaHome /> الرئيسية</a>
          <a href="/Courses"><FaBook /> الكورسات</a>
          <a href="/Sparky"><FaRobot /> المساعد الذكي</a>
          <a href="/TeachersPage">المعلمون</a>
          <button className="theme-toggle" onClick={toggleTheme}>
            <FaMoon />
          </button>
          <a href="/Register" className="get-started">ابدأ الآن</a>
        </div>

        <button className="menu-toggle" onClick={toggleDrawer}>
          <FaBars />
        </button>
      </nav>

      {drawerOpen && (
        <div className="mobile-nav-drawer">
          <div className="drawer-header">
            <a href="/" className="logo">
              <span className="logo-box">Z</span> ZED
            </a>
            <button className="drawer-close" onClick={toggleDrawer}>
              <FaTimes />
            </button>
          </div>
          <a href="/" className="drawer-link">الرئيسية</a>
          <a href="/Courses" className="drawer-link">الكورسات</a>
          <a href="/Sparky" className="drawer-link">المساعد الذكي</a>
          <a href="/TeachersPage" className="drawer-link">المعلمون</a>
          <a href="/Register" className="drawer-link drawer-cta">ابدأ الآن</a>
        </div>
      )}
    </>
  );
}