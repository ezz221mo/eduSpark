import styles from "../../assets/css/ParentDashboard.module.css"

const PremiumBadge = () => {
  return (
    <div className={styles["premium-badge"]}>
      <div className={styles["premium-icon"]}>⭐</div>

      <div>
        <div className={styles["premium-label"]}>مشترك في</div>
        <div className={styles["premium-title"]}>
          باقة العائلة المميزة
        </div>
      </div>
    </div>
  );
};

export default PremiumBadge;