import { useState } from "react";
import styles from "../../assets/css/style.module.css"

export default function MicSection({ setText, setResponse }) {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    if (isListening) {
      stop();
    } else {
      start();
    }
  };

  const start = () => {
    setIsListening(true);

    // simulation (بدل Speech API)
    setTimeout(() => {
      const sample = "شرح الدرس مرة أخرى";
      setText(sample);

      setTimeout(() => {
        setResponse("🎓 شرح مبسط للدرس بطريقة سهلة...");
        setIsListening(false);
      }, 1500);
    }, 1500);
  };

  const stop = () => {
    setIsListening(false);
  };

  return (
    <div className={styles["mic-container"]}>

      {/* Microphone Button */}
      <button
        className={`${styles["mic-button"]} ${isListening ? "active" : ""}`}
        onClick={toggleListening}
      >
        <svg
          className={styles["mic-icon"]}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
          <line x1="12" y1="19" x2="12" y2="23"></line>
          <line x1="8" y1="23" x2="16" y2="23"></line>
        </svg>
      </button>

      {/* Status */}
      <div className={styles["mic-status"]}>
        {isListening ? "جاري الاستماع..." : "اضغط وتحدث"}
      </div>

      {/* Sound Wave */}
      {isListening && (
        <div className={styles["sound-wave"]}>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
          <div className={styles["sound-bar"]}></div>
        </div>
      )}

      {/* Spinner */}
      {isListening && <div className={styles["spinner"]}></div>}
    </div>
  );
}