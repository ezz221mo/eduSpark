import styles from "../../assets/css/style.module.css"
const ChatInput = ({ message, setMessage, sendMessage }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className={styles["chat-input-container"]}>
      <div className={styles["input-wrapper"]}>
        <input
          type="text"
          className="chat-input"
          id="chatInput"
          placeholder="اسألني أي شيء..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button className={styles["send-btn"]} onClick={sendMessage}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>

      <div className={styles["input-disclaimer"]}>
        سباركي قد يخطئ أحياناً. يُنصح أولياء الأمور بمتابعة تفاعلات أبنائهم مع الذكاء الاصطناعي.
      </div>
    </div>
  );
};

export default ChatInput;