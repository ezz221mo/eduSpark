import styles from "../../assets/css/student-style.module.css"

export default function CoursesSection({ courses = [] }) {
  return (
    <div className={styles["courses-section"]}>
      <div className={styles["section-header"]}>
        <h3>My Courses</h3>
        <a href="#" className={styles["view-all"]}>View All →</a>
      </div>

      <div className={styles["courses-grid"]}>
        {courses.map((course, index) => (
          <div className={styles["course-card"]} key={index}>
            <div className={styles["course-thumbnail"]}>
              {course.icon}
            </div>

            <div className={styles["course-info"]}>
              <h4 className={styles["course-title"]}>
                {course.title}
              </h4>

              <p className={styles["course-progress"]}>
                Progress: {course.progress}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}