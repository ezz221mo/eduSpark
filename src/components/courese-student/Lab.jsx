import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function Lab({ lecture }) {
  return (
    <div className={styles["lecture-lab"]}>
      <h3>نشاط مختبري: {lecture.title}</h3>
      {lecture.lab ? (
        <div>
          <p>{lecture.lab.description}</p>
          {lecture.lab.files?.length > 0 && (
            <ul>
              {lecture.lab.files.map((file, idx) => (
                <li key={idx}><a href={file.url} target="_blank" rel="noreferrer">{file.name}</a></li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p>لا يوجد نشاط مختبري لهذه المحاضرة.</p>
      )}
    </div>
  );
}