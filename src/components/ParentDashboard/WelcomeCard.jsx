import { useAuth } from "../../context/AuthContext";
import styles from "../../assets/css/ParentDashboard.module.css";

const WelcomeCard = () => {
  const { user } = useAuth();
  const name = user?.name || "ولي الأمر";
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "صباح الخير" : hour < 17 ? "مساء الخير" : "مساء النور";
  const timeStr = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={styles["welcome-section"]}>
      <div className={styles["welcome-header"]}>
        <div className={styles["user-info"]}>
          <div className={styles["user-avatar"]}>{initials}</div>
          <div>
            <div className={styles["greeting"]}>{timeStr} {greeting}</div>
            <div className={styles["user-name"]}>{name}</div>
            <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{user?.email}</div>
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
          <div className={styles["stat-label"]}>نسبة إتمام الكورسات</div>
        </div>
        <div className={styles["stat-divider"]}></div>
        <div className="stat-box inline">
          <div className={styles["stat-icon-box"]}>
            <i className="fas fa-chart-line"></i>
          </div>
          <div>
            <div className={styles["stat-value-sm"]}>أفضل 5%</div>
            <div className={styles["stat-sublabel"]}>بين أقرانه في المنصة</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
