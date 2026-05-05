import styles from "../../assets/css/style.module.css"

export default function TeacherCard({ teacher }) {
  return (
    <div className={styles["teacher-card"]}>
      <div className={styles["teacher-header"]}>
        <img src={teacher.img} className={styles["teacher-avatar"]} />

        <div className={styles["teacher-basic-info"]}>
          <div className={styles["teacher-rating"]}>
            ⭐ {teacher.rating} • {teacher.students} students
          </div>
        </div>
      </div>

      <h3>{teacher.name}</h3>
      <p className={styles["teacher-specialty"]}>{teacher.subject}</p>
      <p className={styles["teacher-bio"]}>{teacher.bio}</p>

      <div className={styles["teacher-tags"]}>
        {teacher.tags.map((tag) => (
          <span key={tag} className={styles["tag"]}>{tag}</span>
        ))}
      </div>

      <div className={styles["teacher-stats"]}>
        📚 {teacher.courses} Courses
      </div>

      <button className={styles["btn-view-profile"]}>
        View Profile
      </button>
    </div>
  );
}