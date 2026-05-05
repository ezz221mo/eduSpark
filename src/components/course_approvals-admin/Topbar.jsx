import styles from "../../assets/css/CourseApprovalsPage.module.css";
import { useState } from "react";

export default function Topbar({ onToggleSidebar }) {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);
    document.body.setAttribute("data-theme", newTheme ? "dark" : "");
  };

  return (
    <>
      {/* Topbar */}
      <header className={styles["topbar"]}>
        <div className={styles["topbar-left"]}>
          
          <button
            className={styles["hamburger"]}
            onClick={onToggleSidebar}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <span className={styles["page-title"]}>
            ✅ قبول كورسات المعلمين
          </span>
        </div>

        <div className={styles["topbar-right"]}>
          <button className={styles["icon-btn"]} onClick={toggleTheme}>
            {dark ? "☀️" : "🌙"}
          </button>

          <button className={styles["icon-btn"]}>🔔</button>
        </div>
      </header>

      {/* Content */}
      <div className={styles["content"]}>
        
        {/* Stats */}
        <div className={styles["stats-mini"]}>

          <div className={styles["sm-card"]}>
            <div className={styles["sm-icon"]} style={{ background: "#FEF3C7" }}>
              ⏳
            </div>
            <div>
              <div className={styles["sm-val"]}>5</div>
              <div className={styles["sm-lbl"]}>في الانتظار</div>
            </div>
          </div>

          <div className={styles["sm-card"]}>
            <div className={styles["sm-icon"]} style={{ background: "#D1FAE5" }}>
              ✅
            </div>
            <div>
              <div className={styles["sm-val"]}>142</div>
              <div className={styles["sm-lbl"]}>مقبولة</div>
            </div>
          </div>

          <div className={styles["sm-card"]}>
            <div className={styles["sm-icon"]} style={{ background: "#FEE2E2" }}>
              ❌
            </div>
            <div>
              <div className={styles["sm-val"]}>18</div>
              <div className={styles["sm-lbl"]}>مرفوضة</div>
            </div>
          </div>

          <div className={styles["sm-card"]}>
            <div className={styles["sm-icon"]}style={{ background: "#eff6ff" }}>
              📈
            </div>
            <div>
              <div className={styles["sm-val"]}>88%</div>
              <div className={styles["sm-lbl"]}>معدل القبول</div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}