import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function QandA({ lecture }) {
  return (
    <div className={styles["lecture-qanda"]}>
      <h3>الأسئلة والإجابات: {lecture.title}</h3>
      {lecture.qanda && lecture.qanda.length > 0 ? (
        <ul>
          {lecture.qanda.map((item, idx) => (
            <li key={idx}>
              <strong>سؤال:</strong> {item.question}<br/>
              <strong>إجابة:</strong> {item.answer}
            </li>
          ))}
        </ul>
      ) : (
        <p>لا توجد أسئلة وإجابات لهذه المحاضرة.</p>
      )}
    </div>
  );
}