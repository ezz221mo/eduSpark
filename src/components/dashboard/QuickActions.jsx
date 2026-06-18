import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/admin.module.css";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    { label: "مستخدم", icon: "👤", className: "indigo", path: "/UsersAdmin" },
    { label: "تقرير", icon: "📊", className: "", path: "/reports" },
    { label: "إعلان", icon: "📢", className: "", path: "/messages" },
    { label: "الإعدادات", icon: "⚙️", className: "", path: "/settings" },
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
            onClick={() => navigate(action.path)}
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