// components/Sidebar.jsx
import React from "react";
import { FaChartBar, FaBookOpen, FaRobot } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

export default function Sidebar({ stats, relatedCourses }) {
  return (
    <div className={styles["sidebar-sticky"]}>
      {/* Course Stats */}
      <div className={styles["course-stats-card"]}>
        <h3><FaChartBar /> إحصائيات الكورس</h3>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>المستوى</span>
          <span className={styles["stat-value"]}><span className={styles["level-badge"]}>{stats?.level || "—"}</span></span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>المدة الكلية</span>
          <span className={styles["stat-value"]}>{stats?.hours || "—"}</span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>المحاضرات</span>
          <span className={styles["stat-value"]}>{stats?.lectures || "—"}</span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>الطلاب المسجلون</span>
          <span className={styles["stat-value"]}>{stats?.students || "—"}</span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>اللغة</span>
          <span className={styles["stat-value"]}>{stats?.language || "—"}</span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>آخر تحديث</span>
          <span className={styles["stat-value"]}>{stats?.updated || "—"}</span>
        </div>
        <div className={styles["stat-row"]}>
          <span className={styles["stat-label"]}>الشهادة</span>
          <span className={styles["stat-value"]} style={{ color: "var(--primary-green)" }}>✓ معتمدة</span>
        </div>
      </div>

      {/* Related Courses */}
      <div className={styles["course-stats-card"]}>
        <h3><FaBookOpen /> كورسات ذات صلة</h3>
        {relatedCourses?.map((course, idx) => (
          <div
            key={idx}
            className={styles["related-card"]}
            onClick={() => window.location.href = course.url}
            style={{ cursor: "pointer" }}
          >
            <img className={styles["related-thumb"]} src={course.thumb} alt={course.title} />
            <div className={styles["related-info"]}>
              <div className={styles["related-title"]}>{course.title}</div>
              <div className={styles["related-meta"]}>
                <span>★ {course.rating}</span>
                <span>{course.students} طالب</span>
              </div>
              <div className={styles["related-price"]}>{course.price}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sparky AI Promo */}
      <div style={{
        background: "linear-gradient(135deg, var(--primary-green), var(--primary-green-dark))",
        borderRadius: "20px",
        padding: "25px",
        color: "white",
        textAlign: "center"
      }}>
        <div style={{ fontSize: 36, marginBottom: 12 }}>🤖</div>
        <h3 style={{ marginBottom: 8 }}>سباركي هنا!</h3>
        <p style={{ fontSize: 13, opacity: 0.9, marginBottom: 16 }}>
          عندك سؤال عن الكورس؟ اسأل سباركي AI واحصل على إجابة فورية
        </p>
        <button
          onClick={() => window.location.href = "/sparky"}
          style={{
            background: "white",
            color: "var(--primary-green)",
            border: "none",
            padding: "12px 24px",
            borderRadius: "25px",
            fontWeight: 700,
            cursor: "pointer",
            width: "100%",
            transition: "transform 0.2s",
            fontFamily: "'Cairo', sans-serif"
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <FaRobot /> اسأل سباركي
        </button>
      </div>
    </div>
  );
}