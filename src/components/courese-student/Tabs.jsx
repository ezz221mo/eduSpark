import React from "react";
import styles from "../../assets/css/courese-student.module.css"
export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "video", label: "🎬 الفيديو" },
    { id: "notes", label: "📝 الملاحظات" },
    { id: "lab", label: "🧪 المختبر" },
    { id: "quiz", label: "❓ الاختبار" },
    { id: "assignment", label: "📋 الواجب" },
    { id: "qanda", label: "💬 Q&A" },
  ];

  return (
    <div className={styles["tabs"]}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`${styles["tab-btn"]} ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}