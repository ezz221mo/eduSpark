import styles from "../../assets/css/ParentDashboard.module.css"

const WelcomeCard = () => {
  return (
    <div className={styles["welcome-section"]}>

      <div className={styles["welcome-header"]}>

        <div className={styles["user-info"]}>
          <div className={styles["user-avatar"]}>أح</div>

          <div>
            <div className={styles["greeting"]}> 2 : 48 مساء الخير</div>
            <div className={styles["user-name"]}>أحمد جمال</div>
          </div>
        </div>

        <div className={styles["header-actions"]}>
          <button className={styles["icon-btn"]}>
            <i className="fas fa-file-arrow-down"></i>
            التقرير
          </button>

          <button className={styles["premium-btn"]}>
            إدارة الاشتراك
          </button>
        </div>

      </div>

      <div className={styles["stats-row"]}>

        <div className={styles["stat-box"]}>
          <div className={styles["stat-value-lg"]}>85%</div>
          <div className={styles["stat-label"]}>
            نسبة إتمام الكورسات
          </div>
        </div>

        <div className={styles["stat-divider"]}></div>

        <div className="stat-box inline">
          <div className={styles["stat-icon-box"]}>
            <i className="fas fa-chart-line"></i>
          </div>

          <div>
            <div className={styles["stat-value-sm"]}>أفضل 5%</div>
            <div className={styles["stat-sublabel"]}>
              بين أقرانه في المنصة
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WelcomeCard;