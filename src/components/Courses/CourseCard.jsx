import React from "react";
import styles from "../../assets/css/style.module.css";

export default function CourseCard({ course, onSelect }) {
  return (
    <div className={styles["course-card"]} data-category={course.category}>
      
      <div className={styles["course-image-container"]}>
        <img src={course.image} alt={course.title} />

        <span className={styles["course-badge"]}>الأكثر طلباً</span>
        <span className={styles["course-rating"]}>⭐ {course.rating}</span>
      </div>

      <div className={styles["course-content"]}>
        <h3 className={styles["course-title"]}>{course.title}</h3>

        <p className={styles["course-instructor"]}>
          المدرّس: {course.instructor}
        </p>

        <div className={styles["course-stats"]}>
          <span className={styles["stat-item"]}>📚 {course.lessons} درس</span>
          <span className={styles["stat-item"]}>⏱️ {course.duration}</span>
        </div>

        <div className={styles["course-meta"]}>
          <span>⭐ {course.rating}</span>
          <span>👥 {course.students}</span>
        </div>

        <div className={styles["course-footer"]}>
          <span>{course.price} ج.م</span>

          <button className={styles["enroll-btn"]}>
            اشترك الآن
          </button>

          <button onClick={() => onSelect?.(course)}>
            انتقل
          </button>
        </div>
      </div>
    </div>
  );
}