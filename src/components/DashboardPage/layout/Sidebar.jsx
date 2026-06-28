import { useAuth } from "../../../context/AuthContext";
import styles from "../../../assets/css/dashboard.module.css";

const menuItems = [
  { id: "dashboard",     label: "لوحة التحكم", icon: "📊" },
  { id: "courses",       label: "كورساتي",      icon: "📚" },
  { id: "achievements",  label: "الإنجازات",    icon: "🏆" },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const { user } = useAuth();
  const name     = user?.name  || "طالب";
  const email    = user?.email || "";
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2) || "ط";

  return (
    <aside className={styles["sidebar"]}>
      <div className={styles["user-profile"]}>
        <div className={styles["user-avatar"]} style={{ fontSize: 22, background: "linear-gradient(135deg,#89b084,#4e8b57)" }}>
          {initials}
        </div>
        <div>
          <div className={styles["user-name"]}>{name}</div>
          <div className={styles["user-level"]}>المستوى 1 - مستكشف</div>
          <div className={styles["user-xp"]}>0 / 1000 نقطة</div>
        </div>
      </div>

      <ul className={styles["sidebar-menu"]}>
        {menuItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setActiveTab?.(item.id)}
              className={activeTab === item.id ? styles["active"] : ""}
              style={{ width: "100%", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 12, padding: "12px 15px", borderRadius: 10, color: activeTab === item.id ? "#fff" : "#666", backgroundColor: activeTab === item.id ? "#66bb6a" : "transparent", transition: "all 0.2s" }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
