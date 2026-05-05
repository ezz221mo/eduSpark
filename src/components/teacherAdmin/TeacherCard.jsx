import styles from "../../assets/css/teacherAdmin.module.css"
export default function TeacherCard({ teacher }) {
  const statusDot = {
    "نشط": "dot-active",
    "في الانتظار": "dot-pending",
    "موقوف": "dot-inactive"
  };

  return (
    <div className={styles["teacher-card"]}>
      <div className={styles["tc-cover"]} style={{ background: teacher.cover }}>
        <div className={styles["tc-avatar"]} style={{ background: teacher.color }}>
          {teacher.initials}
        </div>
      </div>

      <div className={styles["tc-body"]}>
        <div className={styles["tc-header"]}>
          <h4>{teacher.name}</h4>

          <span className={`status-dot ${statusDot[teacher.status]}`} />
        </div>

        <p className={styles["tc-subject"]}>{teacher.subject}</p>

        <div className={styles["rating"]}>
          ⭐ {teacher.rating}
        </div>

        <div className={styles["tc-stats"]}>
          <div>{teacher.courses} كورس</div>
          <div>{teacher.students} طالب</div>
        </div>

        <div className={styles["tc-actions"]}>
          <button>عرض</button>
          <button>كورسات</button>
          <button className={styles["danger"]}>تعليق</button>
        </div>
      </div>
    </div>
  );
}