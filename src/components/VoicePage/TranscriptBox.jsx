import styles from "../../assets/css/style.module.css"

export default function TranscriptBox({ text, response }) {
  if (!text) return null;

  return (
    <div className={`${styles["transcript-box"]} ${styles["active"]}`}>
      
      <div className={styles["transcript-label"]}>قلت:</div>

      <div className={styles["transcript-text"]}>
        {text}
      </div>

      {response && (
        <div className={styles["response-box"]}>
          {response}
        </div>
      )}

    </div>
  );
}