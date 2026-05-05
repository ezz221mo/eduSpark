import React, { useState } from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function LearningObjectives({ course, update }) {
  const [input, setInput] = useState("");

  const addObjective = () => {
    if (!input.trim()) return;

    const updated = [...(course.objectives || []), input];
    update("objectives", updated);

    setInput("");
  };

  const removeObjective = (index) => {
    const updated = course.objectives.filter((_, i) => i !== index);
    update("objectives", updated);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>🎯</div>
        <div>
          <h3>ماذا سيتعلم الطالب؟</h3>
          <p>أهداف التعلم تظهر في صفحة الكورس</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        <div className={styles["obj-list"]}>
          {course.objectives?.map((obj, index) => (
            <div className={styles["obj-item"]} key={index}>
              <div className={styles["obj-dot"]}></div>
              <div className={styles["obj-text"]}>{obj}</div>

              <button
                type="button"
                className={styles["obj-del"]}
                onClick={() => removeObjective(index)}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className={styles["add-obj-row"]}>
          <input
            type="text"
            placeholder="أضف هدفاً تعليمياً..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addObjective()}
          />

          <button
            type="button"
            className={styles["add-obj-btn"]}
            onClick={addObjective}
          >
            + إضافة
          </button>
        </div>
      </div>
    </div>
  );
}