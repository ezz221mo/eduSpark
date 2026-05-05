import styles from "../../assets/css/CourseApprovalsPage.module.css"
export default function ApprovalActions({
  status,
  onApprove,
  onReject
}) {
  switch (status) {
    case "pending":
      return (
        <>
          <button onClick={onApprove}>قبول</button>
          <button onClick={onReject}>رفض</button>
        </>
      );

    case "approved":
      return <button onClick={onReject}>سحب القبول</button>;

    case "rejected":
      return <button onClick={onApprove}>قبول مجدداً</button>;

    default:
      return null;
  }
}