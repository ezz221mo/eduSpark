import { Link } from "react-router-dom";
import styles from "../../assets/css/admin.module.css";

const ActivityFeed = () => {
  const activities = [
    {
      icon: "✅",
      iconBg: "#eef3ee",
      text: (
        <>
          <strong>محمود علي</strong> سجّل كمعلم جديد
        </>
      ),
      time: "منذ 3 ساعات",
    },
    {
      icon: "🚨",
      iconBg: "#fee2e2",
      text: (
        <>
          <strong>تحذير:</strong> فشل تسجيل الدخول 5 مرات لحساب unknown
        </>
      ),
      time: "منذ 5 ساعات",
    },
    {
      icon: "💳",
      iconBg: "#ede9fe",
      text: (
        <>
          دفعة جديدة بقيمة <strong>$299</strong> من نور أحمد
        </>
      ),
      time: "منذ 7 ساعات",
    },
    {
      icon: "📢",
      iconBg: "#fffbeb",
      text: (
        <>
          تم نشر إعلان جديد <strong>"إجازة منتصف العام"</strong>
        </>
      ),
      time: "أمس، 11:30 ص",
    },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>سجل النشاط</span>
        <Link to="/SystemLogs" className={styles["card-link"]}>
          السجل الكامل
        </Link>
      </div>
      <div className={styles["activity-feed"]}>
        {activities.map((act, idx) => (
          <div className={styles["activity-item"]} key={idx}>
            <div className={styles["act-icon"]} style={{ background: act.iconBg }}>
              {act.icon}
            </div>
            <div className={styles["act-body"]}>
              <div className={styles["act-text"]}>{act.text}</div>
              <div className={styles["act-time"]}>{act.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;