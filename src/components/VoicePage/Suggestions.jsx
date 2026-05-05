import styles from "../../assets/css/style.module.css"

const suggestions = [
  "اشرح لي الدرس مرة أخرى",
  "لم أفهم هذا الجزء",
  "هل يمكنك إعطائي مثالاً؟",
];

export default function Suggestions({ onSelect }) {
  return (
    <div className={styles["suggestions"]}>
      <h3>يمكنك أن تسأل مثلاً:</h3>

      <div className={styles["suggestion-cards"]}>
        {suggestions.map((item, index) => (
          <div
            key={index}
            className={styles["suggestion-card"]}
            onClick={() => onSelect(item)}
          >
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}