import styles from "../../assets/css/course-editor-teacher.module.css";
import EmptyState from "../../components/course-editor-teacher/EmptyState"
import ItemRow from "./ItemRow";
const SectionCard = ({
  title,
  icon,
  bgColor,
  items = [],
  type,
  onAdd,
  onDelete
}) => {
  return (
    <div className={styles["section-card"]}>

      {/* Header */}
      <div className={styles["section-header"]}>
        <div className={styles["sec-left"]}>
          <div
            className={styles["sec-icon"]}
            style={{ background: bgColor }}
          >
            {icon}
          </div>

          <span className={styles["sec-title"]}>{title}</span>

          <span className={styles["sec-count"]}>
            {items.length}
          </span>
        </div>

        <button
          className={`add-btn ${
            type === "quiz"
              ? "purple"
              : type === "lecture"
              ? "green"
              : "amber"
          }`}
          onClick={() => onAdd(type)}
        >
          <span>＋</span>
          <span className={styles["add-label"]}>
            إضافة {title.slice(0, -1)}
          </span>
        </button>
      </div>

      {/* List */}
      <div className={styles["items-list"]}>
        {items.length === 0 ? (
          <EmptyState icon={icon} title={title} />
        ) : (
          items.map((item, index) => (
            <ItemRow
              key={item.id}
              item={item}
              index={index}
              type={type}
              onDelete={onDelete}
            />
          ))
        )}
      </div>

    </div>
  );
};

export default SectionCard;