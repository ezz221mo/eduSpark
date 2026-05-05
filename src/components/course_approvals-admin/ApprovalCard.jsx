import ApprovalActions from "./ApprovalActions";
import styles from "../../assets/css/CourseApprovalsPage.module.css"

export default function ApprovalCard({
  course,
  onApprove,
  onReject,
  openRejectModal
}) {
  return (
    <div className={`${styles["approval-card"]} ${course.status}`}>
      
      <div className={styles["ac-header"]}>
        <div className={styles["ac-thumb"]}>{course.emoji}</div>

        <div className={styles["ac-info"]}>
          <div className={styles["ac-title"]}>{course.title}</div>

          <div className={styles["ac-meta"]}>
            <span>{course.teacher}</span>
            <span>{course.subject}</span>
            <span>{course.level}</span>
            <span>{course.submitted}</span>
          </div>
        </div>
      </div>

      <div className={styles["ac-body"]}>
        <p>{course.desc}</p>

        <ApprovalActions
          status={course.status}
          onApprove={() => onApprove(course.id)}
          onReject={() => openRejectModal(course.id)}
        />
      </div>

    </div>
  );
}