import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../assets/css/style.module.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav>
      <Link to="/index" className={styles["logo"]}>
        <span className={styles["logo-box"]}>Z</span> ZED
      </Link>

      <div className={styles["nav-links"]}>
        <Link to="/index">
          <i className="fas fa-home"></i> الرئيسية
        </Link>

        <Link to="/cart" className={styles["cart-link"]}>
          <i className="fas fa-shopping-cart"></i>
          <span id="cart-count">0</span>
        </Link>

        <Link to="/Courses">
          <i className="fas fa-book"></i> الكورسات
        </Link>

        <Link to="/Sparky">
          <i className="fas fa-robot"></i> المساعد الذكي
        </Link>

        <button
          onClick={() => navigate("/VoicePage")}
          className={styles["voice-btn"]}
        >
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </button>

        <Link to="/TeachersPage">
          <i className="fas fa-chalkboard-teacher"></i> المعلمون
        </Link>

        <Link to="/Register" className={styles["get-started"]}>
          <i className="fas fa-user-plus"></i> ابدأ الآن
        </Link>
      </div>
    </nav>
  );
}
