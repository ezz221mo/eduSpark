import style from "../../../assets/css/dashboard.module.css"

export default function CourseCard({ course }) {
  return (
    <div className={style["course-card"]} data-status={course.status}>
      
      {course.completed && (
        <div className={style["completed-badge"]}>✅ مكتمل</div>
      )}

      <div
        className={style["course-thumbnail-placeholder"]}
        style={{ background: course.bg }}
      >
        {course.icon}
      </div>

      <div className={style["course-body"]}>
        <span className={`course-category ${course.categoryClass}`}>
          {course.category}
        </span>

        <div className={style["course-name"]}>{course.title}</div>

        <div className={style["course-meta"]}>
          <span>📖 {course.lessons} دروس</span>
          <span>⏱️ {course.duration}</span>
        </div>

        <div className={style["course-progress-wrap"]}>
          <div className={style["course-progress-label"]}>
            <span>{course.progressLabel}</span>
            <span>{course.progress}%</span>
          </div>

          <div className={style["course-progress-bar"]}>
            <div
              className={`course-progress-fill ${
                course.status === "completed" ? "completed" : ""
              }`}
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        <button className={`btn-course ${course.actionType}`}>
          {course.actionLabel}
        </button>
      </div>
    </div>
  );
}