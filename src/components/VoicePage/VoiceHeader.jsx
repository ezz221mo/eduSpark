import styles from "../../assets/css/style.module.css"

export default function VoiceHeader() {
  return (
    <div className={styles["voice-header"]}>
      <div className={styles["ai-badge"]}>المساعد الصوتي الذكي</div>
      <h1>تحدث مع إيفولف</h1>
      <p>اسأل أي شيء بكلماتك الخاصة</p>
    </div>
  );
}