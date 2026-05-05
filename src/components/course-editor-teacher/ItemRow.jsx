import styles from "../../assets/css/course-editor-teacher.module.css";

const ItemRow = ({ item, index, type, onDelete }) => {
  return (
    <div className={styles["item-row"]}>

      <span className={styles["item-num"]}>
        {index + 1}
      </span>

      <div className={styles["item-info"]}>
        <div className={styles["item-title"]}>
          {item.title}
        </div>

        <div className={styles["item-meta"]}>
          {type === "quiz" && `⏱ ${item.time} دقيقة`}
          {type === "lecture" && `⏱ ${item.duration} دقيقة`}
          {type === "assignment" && `📅 ${item.due}`}
        </div>
      </div>

      <div className={styles["item-actions"]}>
        <button onClick={() => onDelete(type, item.id)}>
          🗑️
        </button>
      </div>

    </div>
  );
};
export default ItemRow;