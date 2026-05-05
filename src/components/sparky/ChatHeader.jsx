import styles from "../../assets/css/style.module.css"
const ChatHeader = () => {
  return (
    <div className={styles["chat-header"]}>
      <div className={styles["bot-avatar"]}>✨</div>

      <div className={styles["bot-info"]}>
        <div className={styles["bot-name"]}>سباركي AI</div>

        <div className={styles["bot-status"]}>
          <span className={styles["status-indicator"]}></span>
          دائماً جاهز للمساعدة
        </div>
      </div>

      <button className={styles["mode-toggle"]}>
        🎙️ وضع الأمان للأطفال مفعّل
      </button>
    </div>
  );
};

export default ChatHeader;