import React from "react";
import styles from "../../assets/css/style.module.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Navbar() {
  return (
    <nav>
      <a href="#" className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
      </a>

      <div className={styles["nav-links"]}>
        <a href="#">
          <i className="fas fa-home"></i> الرئيسية
        </a>

        <a href="#" className={styles["cart-link"]}>
          <i className="fas fa-shopping-cart"></i>
          <span id="cart-count">0</span>
        </a>

        <a href="#">
          <i className="fas fa-book"></i> الكورسات
        </a>

        <a href="#">
          <i className="fas fa-robot"></i> المساعد الذكي
        </a>

        <button
          onClick={() => (window.location.href = "voice.html")}
          className={styles["voice-btn"]}
        >
          <i className="fas fa-microphone"></i> المساعد الصوتي
        </button>

        <a href="#">
          <i className="fas fa-chalkboard-teacher"></i> المعلمون
        </a>

        <a href="#" className={styles["get-started"]}>
          <i className="fas fa-user-plus"></i> ابدأ الآن
        </a>
      </div>
    </nav>
  );
}