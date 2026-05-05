import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function Assignment({ lecture }) {
  return (
    <div className={styles["lecture-assignment"]}>
      <h3>واجب: {lecture.title}</h3>
      {lecture.assignment ? (
        <div>
          <p>{lecture.assignment.description}</p>
          <p>تاريخ التسليم: {lecture.assignment.dueDate}</p>
          {lecture.assignment.files?.length > 0 && (
            <ul>
              {lecture.assignment.files.map((file, idx) => (
                <li key={idx}><a href={file.url} target="_blank" rel="noreferrer">{file.name}</a></li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p>لا يوجد واجب لهذه المحاضرة.</p>
      )}
    </div>
  );
}