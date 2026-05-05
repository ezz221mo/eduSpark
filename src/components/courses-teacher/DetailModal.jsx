import styles from "../../assets/css/courses-teacher.module.css"

export default function DetailModal({ course, onClose, SUBJECTS }) {

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className={styles["detail-panel"]} onClick={(e) => e.stopPropagation()}>

        <div
          className={styles["detail-banner"]}
          style={{ background: course.color }}
        >
          {course.emoji}
        </div>

        <div className={styles["detail-body"]}>
          <h2>{course.name}</h2>

          <div>
            {course.grade} · {SUBJECTS[course.subject]}
          </div>

          <div className={styles["detail-grid"]}>
            <div>{course.students} طالب</div>
            <div>{course.lessons.length} درس</div>
            <div>{course.progress}%</div>
          </div>

          <button onClick={onClose}>إغلاق</button>
        </div>
      </div>
    </div>
  );
}