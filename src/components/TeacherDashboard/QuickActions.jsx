import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/TeacherDashboard.module.css"

const actions = [
  { label: "رسالة", icon: "💬", path: "/messages" },
  { label: "الحضور", icon: "✅", path: "/attendance" },
  { label: "المكتبة", icon: "📖", path: "/library" },
  { label: "سباركي", icon: "🤖", path: "/sparky" },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className={styles["card"]}>
      <div className={styles["card-header"]}>
        <span className={styles["card-title"]}>إجراءات سريعة</span>
      </div>

      <div className={styles["quick-actions"]}>
        {actions.map((action) => (
          <button
            key={action.label}
            className={styles["qa-btn"]}
            onClick={() => navigate(action.path)}
          >
            <span className={styles["qa-icon"]}>{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}