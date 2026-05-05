import AiHeader from "../components/sparky/AiHeader";
import BotWelcomeMessage from "../components/sparky/BotWelcomeMessage";
import ChatHeader from "../components/sparky/ChatHeader";
import ChatInput from "../components/sparky/ChatInput";
import Footer from "../components/sparky/Footer";
import NavLink from "../components/sparky/NavLink";
import styles from "../assets/css/style.module.css"
const Sparky = () => {
  return (
    <>
      <NavLink />

      <div className={styles["container"]}>
        <AiHeader />

        <div className={styles["chat-container"]}>
          <ChatHeader />

          <div className={styles["chat-messages"]} id="chatMessages">
            <BotWelcomeMessage />

            <div className={styles["typing-indicator"]} id="typingIndicator">
              <div className={styles["typing-dot"]}></div>
              <div className={styles["typing-dot"]}></div>
              <div className={styles["typing-dot"]}></div>
            </div>
          </div>

          <ChatInput />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Sparky;