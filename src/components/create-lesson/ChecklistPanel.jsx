import React from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function ChecklistPanel({ course }) {
  const checks = [
    {
      label: "إضافة عنوان الكورس",
      valid: !!course.title,
    },
    {
      label: "اختيار التخصص",
      valid: !!course.subject,
    },
    {
      label: "كتابة وصف الكورس",
      valid: !!course.desc,
    },
    {
      label: "تحديد سعر الكورس",
      valid: course.price?.original > 0,
    },
    {
      label: "إضافة أهداف التعلم",
      valid: course.objectives.length > 0,
    },
    {
      label: "إضافة متطلبات",
      valid: course.requirements.length > 0,
    },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>✅</div>
        <div>
          <h3>قائمة الاكتمال</h3>
          <p>تأكد من جاهزية الكورس قبل النشر</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        {checks.map((item, index) => (
          <div key={index} className={styles["chk-item"]}>
            <span>{item.valid ? "✅" : "⭕"}</span>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}