import React, { useState } from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function Requirements({ course, update }) {
  const [input, setInput] = useState("");

  const addRequirement = () => {
    if (!input.trim()) return;

    const updated = [...(course.requirements || []), input];
    update("requirements", updated);

    setInput("");
  };

  const removeRequirement = (index) => {
    const updated = course.requirements.filter((_, i) => i !== index);
    update("requirements", updated);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>📌</div>
        <div>
          <h3>المتطلبات المسبقة</h3>
          <p>ما يحتاجه الطالب قبل البدء</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        <div className={styles["req-list-items"]}>
          {course.requirements?.map((req, index) => (
            <div className={styles["req-item"]} key={index}>
              <div className={styles["req-bullet"]}></div>
              <div className={styles["req-text"]}>{req}</div>

              <button
                type="button"
                className={styles["obj-del"]}
                onClick={() => removeRequirement(index)}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className={styles["add-obj-row"]}>
          <input
            type="text"
            placeholder="أضف متطلباً مسبقاً..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addRequirement()}
          />

          <button
            type="button"
            className={styles["add-obj-btn"]}
            onClick={addRequirement}
          >
            + إضافة
          </button>
        </div>
      </div>
    </div>
  );
}