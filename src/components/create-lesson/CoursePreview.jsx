import React from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function CoursePreview({ course }) {
  const price = course.price;

  return (
    <div className={styles["lesson-preview"]}>
      <div className={styles["preview-label"]}>✨ معاينة مباشرة</div>

      {/* Title */}
      <div className={styles["preview-title"]}>
        {course.title || "عنوان الكورس"}
      </div>

      {/* Category */}
      <div className={styles["preview-cat"]}>
        {course.subject || "التخصص"} · {course.grade || "المستوى"} ·{" "}
        {course.duration || 0} ساعة
      </div>

      {/* Rating */}
      <div className={styles["preview-rating"]}>
        <span className={styles["preview-stars"]}>★★★★★</span>
        <span style={{ fontSize: 12, opacity: 0.8 }}>
          4.9 (جديد)
        </span>
      </div>

      {/* Instructor */}
      <div className={styles["preview-instructor"]}>
        <div className={styles["preview-instructor-dot"]}>م أ</div>
        <span style={{ fontSize: 12, opacity: 0.9 }}>
          د. أحمد السيد
        </span>
      </div>

      {/* Price */}
      <div className={styles["preview-price-row"]}>
        <span className={styles["preview-price-new"]}>
          {price?.discount || 0} {price?.currency}
        </span>

        <span className={styles["preview-price-old"]}>
          {price?.original || 0} {price?.currency}
        </span>

        <span className={styles["preview-discount-badge"]}>
          {price?.original && price?.discount
            ? Math.round(
                ((price.original - price.discount) / price.original) * 100
              )
            : 0}
          % خصم
        </span>
      </div>

      {/* Meta */}
      <div className={styles["preview-meta-row"]}>
        <div className={styles["preview-meta-item"]}>
          ⏱ {course.duration || 0} ساعة
        </div>

        <div className={styles["preview-meta-item"]}>
          🌐 {course.lang || "العربية"}
        </div>

        <div className={styles["preview-meta-item"]}>📜 شهادة</div>
      </div>

      {/* Tags */}
      <div className={styles["preview-tags"]}>
        {course.tags?.length ? (
          course.tags.map((tag, index) => (
            <div className={styles["preview-tag"]} key={index}>
              {tag}
            </div>
          ))
        ) : (
          <>
            <div className={styles["preview-tag"]}>python</div>
            <div className={styles["preview-tag"]}>برمجة</div>
          </>
        )}
      </div>
    </div>
  );
}