import ApprovalCard from "./ApprovalCard";
import styles from "../../assets/css/CourseApprovalsPage.module.css"

export default function ApprovalList({
  courses,
  onApprove,
  onReject,
  openRejectModal
}) {
  if (courses.length === 0) {
    return <p>لا توجد كورسات</p>;
  }

  return (
    <div className={styles["approvals-list"]}>
      {courses.map(c => (
        <ApprovalCard
          key={c.id}
          course={c}
          onApprove={onApprove}
          onReject={onReject}
          openRejectModal={openRejectModal}
        />
      ))}
    </div>
  );
}