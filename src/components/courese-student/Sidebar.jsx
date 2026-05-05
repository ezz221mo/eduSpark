import React, { useState } from "react";
import styles from "../../assets/css/courese-student.module.css";

export default function Sidebar({ lectures, currentIdx, setCurrentIdx, completedLectures }) {
  
  // حماية lectures من أن تكون undefined
  const safeLectures = Array.isArray(lectures) ? lectures : [];

  // تهيئة الأقسام المفتوحة بشكل آمن
  const [openSections, setOpenSections] = useState(
    safeLectures.map(() => true)
  );

  const toggleSection = (idx) => {
    setOpenSections((prev) =>
      prev.map((v, i) => (i === idx ? !v : v))
    );
  };

  return (
    <aside className={styles["curriculum-sidebar"]} id="curriculumSidebar">
      
      <a href="#" className={styles["cs-logo"]}>
        <div className={styles["logo-box"]}>E</div>
        <span className={styles["logo-name"]}>
          EVO<span>LVE</span>
        </span>
      </a>

      <a href="#" className={styles["cs-back"]}>← العودة إلى كورساتي</a>

      <div className={styles["cs-course-info"]}>
        <div className={styles["cs-course-tag"]}>🔬 علوم · الصف التاسع</div>
        <div className={styles["cs-course-title"]}>مقدمة في البناء الضوئي</div>

        <div className={styles["cs-progress-wrap"]}>
          <div className={styles["cs-progress-label"]}>
            <span>تقدّمك</span>
            <span>
              {Math.round(
                (completedLectures.size / (safeLectures.length || 1)) * 100
              )}
              %
            </span>
          </div>

          <div className={styles["cs-progress-bar"]}>
            <div
              className={styles["cs-progress-fill"]}
              style={{
                width: `${(completedLectures.size / (safeLectures.length || 1)) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles["curriculum-list"]}>
        {safeLectures.map((section, sIdx) => (
          <div
            key={sIdx}
            className={`${styles["section-card"]} ${
              openSections[sIdx] ? styles["sc-open"] : ""
            }`}
          >
            <div
              className={styles["section-header"]}
              onClick={() => toggleSection(sIdx)}
            >
              <div className={styles["sec-grid-icon"]}>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <rect x="1" y="1" width="6" height="6" rx="1" />
                  <rect x="9" y="1" width="6" height="6" rx="1" />
                  <rect x="1" y="9" width="6" height="6" rx="1" />
                  <rect x="9" y="9" width="6" height="6" rx="1" />
                </svg>
              </div>

              <div className={styles["sec-text"]}>
                <div className={styles["section-title"]}>{section.title}</div>
                <div className={styles["section-meta"]}>{section.meta}</div>
              </div>

              <div className={styles["section-chevron"]}>▾</div>
            </div>

            {openSections[sIdx] && (
              <div className={styles["section-items"]}>
                {(section.items || []).map((lec) => {
                  const isDone = completedLectures.has(lec.id);
                  const isActive = currentIdx === lec.id;

                  return (
                    <div
                      key={lec.id}
                      className={`${styles["lecture-item"]} ${
                        isDone ? styles["done"] : ""
                      } ${isActive ? styles["active"] : ""}`}
                      onClick={() => setCurrentIdx(lec.id)}
                    >
                      <div
                        className={`${styles["lec-icon"]} ${
                          styles[lec.type]
                        } ${isDone ? styles["done"] : ""}`}
                      >
                        {isDone
                          ? "✓"
                          : lec.type === "video"
                          ? "▶"
                          : lec.type === "quiz"
                          ? "❓"
                          : lec.type === "assignment"
                          ? "📋"
                          : lec.type === "lab"
                          ? "🧪"
                          : lec.type === "locked"
                          ? "🔒"
                          : ""}
                      </div>

                      <div className={styles["lec-info"]}>
                        <div
                          className={`${styles["lec-title"]} ${
                            isDone ? styles["done-text"] : ""
                          }`}
                          style={{
                            color: lec.type === "locked" ? "var(--muted)" : ""
                          }}
                        >
                          {lec.title}
                        </div>
                        <div className={styles["lec-meta"]}>{lec.meta}</div>
                      </div>

                      {isDone && (
                        <span
                          className={styles["lec-check"]}
                          style={{ color: "#22c55e" }}
                        >
                          ✓
                        </span>
                      )}

                      {isActive && !isDone && (
                        <span
                          style={{
                            fontSize: "10px",
                            background: "var(--primary)",
                            color: "#fff",
                            padding: "2px 7px",
                            borderRadius: "20px",
                            fontWeight: 700,
                            flexShrink: 0
                          }}
                        >
                          الآن
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}