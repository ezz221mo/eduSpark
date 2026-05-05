import styles from "../../assets/css/admin.module.css";

const QuickActions = ({ go }) => {
  const actions = [
    { label: "مستخدم", icon: "👤", className: "indigo", path: "users.html" },
    { label: "تقرير", icon: "📊", className: "", path: "reports.html" },
    { label: "إعلان", icon: "📢", className: "", path: "announcements.html" },
    { label: "الإعدادات", icon: "⚙️", className: "", path: "settings.html" },
  ];

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>إجراءات سريعة</span>
      </div>
      <div className={styles["quick-actions"]}>
        {actions.map((action, idx) => (
          <button
            key={idx}
            className={`${styles["qa-btn"]} ${action.className}`}
            onClick={() => go(action.path)}
          >
            <span className={styles["qa-icon"]}>{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;