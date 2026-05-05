import styles from "../../assets/css/CourseApprovalsPage.module.css"

export default function FilterTabs({ filter, setFilter }) {
  const tabs = [
    { key: "pending", label: "⏳ في الانتظار" },
    { key: "approved", label: "✅ مقبولة" },
    { key: "rejected", label: "❌ مرفوضة" },
    { key: "all", label: "📋 الكل" },
  ];

  return (
    <div className={styles["filter-tabs"]}>
      {tabs.map(t => (
        <button
          key={t.key}
          className={`${styles["ftab"]} ${filter === t.key ? "active" : ""}`}
          onClick={() => setFilter(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}