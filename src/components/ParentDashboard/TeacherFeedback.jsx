import styles from "../../assets/css/ParentDashboard.module.css"

const TeacherFeedback = () => {
  return (
    <div className={styles["feedback-card"]}>

      <div className={styles["card-title"]}>تقييم المعلم</div>

      <div className={styles["teacher-info"]}>
        <div className={styles["teacher-avatar"]}>
          <i className="fas fa-user"></i>
        </div>

        <div>
          <div className={styles["teacher-name"]}>
            أ. سارة محمود
          </div>

          <div className={styles["feedback-time"]}>
            منذ 30 دقيقة
          </div>
        </div>
      </div>

      <div className={styles["feedback-message"]}>
          "أحمد أبلى بلاءً حسناً في النقاش الجماعي اليوم، وأظهر فهماً ممتازاً للمادة!"
      </div>
        <a href="#" className={styles["view-messages"]}>عرض كل الرسائل 
          <i className="fas fa-arrow-left"></i>
        </a>

    </div>
  );
};

export default TeacherFeedback;