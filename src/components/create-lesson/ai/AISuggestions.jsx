import React from "react";
import styles from "../../../assets/css/create-lesson.module.css"
export default function AISuggestions({
  onGenerateObjectives,
  onSuggestTags,
  onWriteDescription,
  onGenerateQuiz,
  onGenerateRequirements,
}) {
  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>🤖</div>
        <div>
          <h3>مقترحات الذكاء الاصطناعي</h3>
          <p>مساعد ذكي لإنشاء محتوى الكورس</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        <div className={styles["ai-chip"]} onClick={onGenerateObjectives}>
          <span className={styles["ai-chip-icon"]}>🎯</span>
          <div className={styles["ai-chip-text"]}>
            <div>توليد الأهداف</div>
            <div className={styles["ai-chip-sub"]}>إنشاء أهداف التعلم تلقائياً</div>
          </div>
        </div>

        <div className={styles["ai-chip"]} onClick={onSuggestTags}>
          <span className={styles["ai-chip-icon"]}>🔖</span>
          <div className={styles["ai-chip-text"]}>
            <div>اقتراح الوسوم</div>
            <div className={styles["ai-chip-sub"]}>وسوم مناسبة للكورس</div>
          </div>
        </div>

        <div className={styles["ai-chip"]} onClick={onWriteDescription}>
          <span className={styles["ai-chip-icon"]}>📝</span>
          <div className={styles["ai-chip-text"]}>
            <div>كتابة الوصف</div>
            <div className={styles["ai-chip-sub"]}>وصف تلقائي للكورس</div>
          </div>
        </div>

        <div className={styles["ai-chip"]} onClick={onGenerateQuiz}>
          <span className={styles["ai-chip-icon"]}>❓</span>
          <div className={styles["ai-chip-text"]}>
            <div>توليد اختبار</div>
            <div className={styles["ai-chip-sub"]}>أسئلة تقييمية</div>
          </div>
        </div>

        <div className={styles["ai-chip"]} onClick={onGenerateRequirements}>
          <span className={styles["ai-chip-icon"]}>📌</span>
          <div className={styles["ai-chip-text"]}>
            <div>اقتراح المتطلبات</div>
            <div className={styles["ai-chip-sub"]}>ما يحتاجه الطالب</div>
          </div>
        </div>
      </div>
    </div>
  );
}