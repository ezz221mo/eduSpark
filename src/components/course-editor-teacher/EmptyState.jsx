import styles from "../../assets/css/course-editor-teacher.module.css";

const EmptyState = ({ icon, title }) => (
  <div className={styles["empty-items"]}>
    <div>{icon}</div>
    <div>لا توجد {title} بعد</div>
    <div>ابدأ بإضافة عنصر جديد</div>
  </div>
);
export default EmptyState;