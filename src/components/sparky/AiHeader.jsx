import styles from "../../assets/css/style.module.css"
const AiHeader = () => {
  return (
    <>
      <div className={styles["ai-header"]}>
        <div className={styles["ai-badge"]}>مساعد التعلم الذكي</div>
        <h1>كيف يمكنني مساعدتك في التعلم اليوم؟</h1>
        <p>
          سباركي هنا لمساعدتك على فهم المواضيع المعقدة، والعثور على أفضل الكورسات،
          والبقاء على المسار الصحيح نحو أهدافك.
        </p>
      </div>
    </>
  );
};

export default AiHeader;