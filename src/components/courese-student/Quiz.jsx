import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function Quiz({ lecture }) {
  return (
    <div className={styles["lecture-quiz"]}>
      <h3>اختبار: {lecture.title}</h3>
      {lecture.quiz ? (
        <ul>
          {lecture.quiz.questions.map((q, idx) => (
            <li key={idx}>
              <strong>سؤال {idx + 1}:</strong> {q.question}
            </li>
          ))}
        </ul>
      ) : (
        <p>لا يوجد اختبار لهذه المحاضرة.</p>
      )}
    </div>
  );
}