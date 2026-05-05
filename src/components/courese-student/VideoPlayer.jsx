import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function VideoPlayer({ lecture }) {
  return (
    <div className={styles["lecture-video"]}>
      <h2>{lecture.title}</h2>
      <video controls width="100%">
        <source src={lecture.videoUrl} type="video/mp4" />
        المتصفح الخاص بك لا يدعم عرض الفيديو.
      </video>
    </div>
  );
}