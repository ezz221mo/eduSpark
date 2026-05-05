import styles from "../../assets/css/users.module.css";

const StatsMini = () => {
  return (
    <div className={styles["stats-mini"]}>
      <div className={styles["sm-card"]}>
        <div className={styles["sm-icon"]} style={{ background: "#eef3ee" }}>
          👥
        </div>
        <div>
          <div className={styles["sm-val"]}>2,847</div>
          <div className={styles["sm-lbl"]}>إجمالي</div>
        </div>
      </div>

      <div className={styles["sm-card"]}>
        <div className={styles["sm-icon"]} style={{ background: "#eff6ff" }}>
          🎓
        </div>
        <div>
          <div className={styles["sm-val"]}>2,214</div>
          <div className={styles["sm-lbl"]}>طلاب</div>
        </div>
      </div>

      <div className={styles["sm-card"]}>
        <div
          className={styles["sm-icon"]}
          style={{ background: "var(--primary-light)" }}
        >
          👨‍🏫
        </div>
        <div>
          <div className={styles["sm-val"]}>519</div>
          <div className={styles["sm-lbl"]}>معلمون</div>
        </div>
      </div>

      <div className={styles["sm-card"]}>
        <div className={styles["sm-icon"]} style={{ background: "#ede9fe" }}>
          🛡️
        </div>
        <div>
          <div className={styles["sm-val"]}>114</div>
          <div className={styles["sm-lbl"]}>إداريون</div>
        </div>
      </div>
    </div>
  );
};

export default StatsMini;