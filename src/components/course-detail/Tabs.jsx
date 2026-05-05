// components/Tabs.jsx
import React, { useState } from "react";
import { FaGraduationCap, FaInfoCircle, FaList, FaChalkboardTeacher, FaStar, FaCheckSquare } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

export default function Tabs({ overview, curriculum, instructor, reviews }) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className={styles["tabs-component"]}>
      {/* Tabs Buttons */}
      <div className={styles["tabs-container"]}>
        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          نظرة عامة
        </button>
        <button
          className={`tab-btn ${activeTab === "curriculum" ? "active" : ""}`}
          onClick={() => setActiveTab("curriculum")}
        >
          المنهج
        </button>
        <button
          className={`tab-btn ${activeTab === "instructor" ? "active" : ""}`}
          onClick={() => setActiveTab("instructor")}
        >
          المدرب
        </button>
        <button
          className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          التقييمات
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className={styles["tab-panel"]}>
          <div className={styles["section-block"]}>
            <h2><FaGraduationCap /> ماذا ستتعلم</h2>
            <div className={styles["learn-grid"]}>
              {overview?.learnItems?.map((item, idx) => (
                <div key={idx} className={styles["learn-item"]}>{item}</div>
              ))}
            </div>
          </div>

          <div className={styles["section-block"]}>
            <h2><FaCheckSquare /> المتطلبات</h2>
            <ul className={styles["req-list"]}>
              {overview?.requirements?.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>

          <div className={styles["section-block"]}>
            <h2><FaInfoCircle /> وصف الكورس</h2>
            <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.8 }}>
              {overview?.fullDescription}
            </p>
          </div>
        </div>
      )}

      {/* Curriculum Tab */}
      {activeTab === "curriculum" && (
        <div className={styles["tab-panel"]}>
          <div className={styles["section-block"]}>
            <div className={styles["curriculum-header"]}>
              <div>
                <h2 style={{ marginBottom: 5 }}><FaList /> محتوى الكورس</h2>
                <p className={styles["curriculum-summary"]}>{curriculum?.summary || "جارٍ التحميل..."}</p>
              </div>
              <button className={styles["expand-all-btn"]} onClick={curriculum?.onExpandAll}>توسيع الكل</button>
            </div>
            <div className={styles["curriculum-accordions"]}>
              {curriculum?.items?.map((item, idx) => (
                <div key={idx} className={styles["curriculum-item"]}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instructor Tab */}
      {activeTab === "instructor" && (
        <div className={styles["tab-panel"]}>
          <div className={styles["section-block"]}>
            <h2><FaChalkboardTeacher /> عن المدرب</h2>
            <div className={styles["instructor-card"]}>
              <img className={styles["instructor-photo"]} src={instructor?.photo} alt="المدرب" />
              <div className={styles["instructor-info"]}>
                <h3>{instructor?.name || "—"}</h3>
                <div className={styles["instructor-role"]}>{instructor?.role || "—"}</div>
                <div className={styles["instructor-quick-stats"]}>{instructor?.stats || "—"}</div>
                <p className={styles["instructor-bio"]}>{instructor?.bio || "—"}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === "reviews" && (
        <div className={styles["tab-panel"]}>
          <div className={styles["section-block"]}>
            <h2><FaStar /> تقييمات الطلاب</h2>
            <div className={styles["reviews-overview"]}>
              <div className={styles["rating-big"]}>
                <div className={styles["num"]}>{reviews?.rating || "—"}</div>
                <div className={styles["stars"]}>★★★★★</div>
                <p>تقييم الكورس</p>
              </div>
              <div className={styles["rating-bars"]}>
                {reviews?.distribution?.map((r, idx) => (
                  <div key={idx} className={styles["rating-bar-row"]}>
                    <span className={styles["rating-bar-label"]}>{r.star} ★</span>
                    <div className={styles["bar-track"]}>
                      <div className={styles["bar-fill"]} style={{ width: `${r.percent}%` }}></div>
                    </div>
                    <span className={styles["bar-pct"]}>{r.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles["reviews-grid"]}>
              {reviews?.items?.map((rev, idx) => (
                <div key={idx} className={styles["review-item"]}>{rev}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}