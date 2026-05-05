import styles from "../../assets/css/StudentsPage.module.css"

export default function StudentRow({ student }) {

  const getProgressColor = (progress) => {
    if (progress >= 75) return "var(--primary)";
    if (progress >= 50) return "var(--warning)";
    return "var(--danger)";
  };

  const progressColor = getProgressColor(student.progress);

  const progressStyle = {
    width: `${student.progress}%`,
    background: progressColor
  };

  return (
    <tr>

      {/* Student Info */}
      <td>
        <div className={styles["u-cell"]}>

          <div
            className={styles["u-avatar"]}
            style={{ background: student.color }}
          >
            {student.initials}
          </div>

          <div>
            <div className={styles["u-name"]}>{student.name}</div>
            <div className={styles["u-email"]}>{student.email}</div>
          </div>

        </div>
      </td>

      {/* Grade */}
      <td>{student.grade}</td>

      {/* Teacher */}
      <td>{student.teacher}</td>

      {/* Progress */}
      <td>
        <div className={styles["progress-wrap"]}>
          <div
            className={styles["progress-bar"]}
            style={progressStyle}
          />
        </div>
      </td>

      {/* Status */}
      <td>
        <span className={`status status-${student.status}`}>
          {student.status}
        </span>
      </td>

    </tr>
  );
}