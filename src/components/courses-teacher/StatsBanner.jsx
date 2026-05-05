import styles from "../../assets/css/courses-teacher.module.css"

const StatsBanner = () => {
  return (
    <>
      <div className={styles["stats-banner"]}>
        <div className={styles["sb-card"]}>
          <div className={styles["sb-icon"]} style={{ background: "#eef3ee" }}>
            📚
          </div>
          <div>
            <div className={styles["sb-val"]}>6</div>
            <div className={styles["sb-lbl"]}>إجمالي الكورسات</div>
          </div>
        </div>

        <div className={styles["sb-card"]}>
          <div className={styles["sb-icon"]} style={{ background: "#FEF3C7" }}>
            👥
          </div>
          <div>
            <div className={styles["sb-val"]}>128</div>
            <div className={styles["sb-lbl"]}>إجمالي الطلاب</div>
          </div>
        </div>

        <div className={styles["sb-card"]}>
          <div className={styles["sb-icon"]} style={{ background: "#EEF2FF" }}>
            📝
          </div>
          <div>
            <div className={styles["sb-val"]}>34</div>
            <div className={styles["sb-lbl"]}>إجمالي الدروس</div>
          </div>
        </div>

        <div className={styles["sb-card"]}>
          <div className={styles["sb-icon"]} style={{ background: "#fce7f3" }}>
            ⭐
          </div>
          <div>
            <div className={styles["sb-val"]}>4.8</div>
            <div className={styles["sb-lbl"]}>متوسط التقييم</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatsBanner;