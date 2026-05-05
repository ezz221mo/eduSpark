const menuItems = [
  { id: "dashboard", label: "لوحة التحكم", icon: "📊" },
  { id: "courses", label: "كورساتي", icon: "📚" },
  { id: "achievements", label: "الإنجازات", icon: "🏆" },
];
import styles from "../../../assets/css/dashboard.module.css"

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className={styles["sidebar"]}>
      {/* User Profile */}
      <div className={styles["user-profile"]}>
        <div className={styles["user-avatar"]}>🐱</div>

        <div>
          <div className={styles["user-name"]}>محمود عادل</div>
          <div className={styles["user-level"]}>المستوى 1 - مستكشف</div>
          <div className={styles["user-xp"]}>0 / 1000 XP</div>
        </div>
      </div>

      {/* Menu */}
      <ul className={styles["sidebar-menu"]}>
        {menuItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setActiveTab(item.id)}
              className={activeTab === item.id ? "active" : ""}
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