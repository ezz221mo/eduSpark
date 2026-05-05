import CourseCard from "./CourseCard";
import styles from "../../assets/css/courses-teacher.module.css"

export default function CoursesGrid({ courses, openDetail, SUBJECTS }) {

  if (!courses.length) {
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        لا توجد كورسات 😕
      </div>
    );
  }

  return (
    <div className={styles["courses-grid"]}>
      {courses.map((c, i) => (
        <CourseCard
          key={c.id}
          course={c}
          index={i}
          openDetail={openDetail}
          SUBJECTS={SUBJECTS}
        />
      ))}
    </div>
  );
}