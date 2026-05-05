import styles from "../../assets/css/courses-teacher.module.css"
export default function CourseCard({ course, index, openDetail, SUBJECTS }) {

  return (
    <div
      className={styles["course-card"]}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => openDetail(course)}
    >
      <div
        className={styles["course-banner"]}
        style={{ background: course.color }}
      >
        {course.emoji}
      </div>

      <div className={styles["course-body"]}>
        <div className={styles["course-subject"]}>
          {SUBJECTS[course.subject]}
        </div>

        <div className={styles["course-name"]}>{course.name}</div>

        <div className={styles["course-meta"]}>
          <span>👥 {course.students}</span>
          <span>📋 {course.lessons.length}</span>
          <span>🎓 {course.grade}</span>
        </div>

        <div className={styles["course-progress-wrap"]}>
          <div>{course.progress}%</div>
          <div className={styles["progress-bar"]}>
            <div
              className={styles["progress-fill"]}
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        <button
          className="course-btn primary"
          onClick={(e) => {
            e.stopPropagation();
            openDetail(course);
          }}
        >
          فتح ←
        </button>
      </div>
    </div>
  );
}