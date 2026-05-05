import styles from "../../assets/css/CourseApprovalsPage.module.css"

export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className={`${styles["toast"]} ${toast.type}`}>
      {toast.msg}
    </div>
  );
}