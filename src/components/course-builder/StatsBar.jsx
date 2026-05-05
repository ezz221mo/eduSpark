import styles from "../../assets/css/course-builder.module.css"

export default function StatsBar() {
  return (
    <>
      {/* Stats */}
      <div className={styles["stats-bar"]} id="statsBar">
        
        <div className={styles["stat-chip"]}>
          <i className="fas fa-layer-group"></i>
          <div>
            <div className={styles["val"]} id="statSections">0</div>
            <div className={styles["lbl"]}>قسم</div>
          </div>
        </div>

        <div className={styles["stat-chip"]}>
          <i className="fas fa-play-circle"></i>
          <div>
            <div className={styles["val"]} id="statLessons">0</div>
            <div className={styles["lbl"]}>درس</div>
          </div>
        </div>

        <div className={styles["stat-chip"]}>
          <i className="fas fa-clock"></i>
          <div>
            <div className={styles["val"]} id="statHours">0</div>
            <div className={styles["lbl"]}>دقيقة</div>
          </div>
        </div>

        <div className={styles["stat-chip"]}>
          <i className="fas fa-video"></i>
          <div>
            <div className={styles["val"]} id="statVideos">0</div>
            <div className={styles["lbl"]}>فيديو</div>
          </div>
        </div>

        <div className={styles["stat-chip"]}>
          <i className="fas fa-question-circle"></i>
          <div>
            <div className={styles["val"]} id="statQuizzes">0</div>
            <div className={styles["lbl"]}>اختبار</div>
          </div>
        </div>

      </div>
    </>
  );
}