import styles from "../../assets/css/style.module.css"
const BotWelcomeMessage = ({ sendQuickAction }) => {
  return (
    <div className="message bot-message">
      <div className={styles["message-content"]}>
        مرحباً! أنا سباركي، مساعدك الذكي للتعلم. كيف يمكنني مساعدتك اليوم؟ يمكنني شرح درس، أو التوصية بكورس، أو مساعدتك في بناء مسار تعليمي مخصص!
      </div>

      <div className={styles["quick-actions"]}>
        <button
          className={styles["quick-action-btn"]}
          onClick={() => sendQuickAction("اشرح لي المجموعة الشمسية")}
        >
          💡 اشرح المجموعة الشمسية
        </button>

        <button
          className={styles["quick-action-btn"]}
          onClick={() => sendQuickAction("أوصي لي بكورس برمجة")}
        >
          📚 أوصي بكورس برمجة
        </button>

        <button
          className={styles["quick-action-btn"]}
          onClick={() => sendQuickAction("أنشئ لي مسار تعلم رياضيات")}
        >
          🎯 أنشئ مسار تعلم رياضيات
        </button>
      </div>
    </div>
  );
};

export default BotWelcomeMessage;