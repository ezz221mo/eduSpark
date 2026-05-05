import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function Notes({ lecture }) {
  return (
    <div className={styles["lecture-notes"]}>
      <h3>ملاحظات {lecture.title}</h3>
      {lecture.notes && lecture.notes.length > 0 ? (
        <ul>
          {lecture.notes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      ) : (
        <p>لا توجد ملاحظات لهذه المحاضرة.</p>
      )}
    </div>
  );
}