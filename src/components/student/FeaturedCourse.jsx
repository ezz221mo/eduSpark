import styles from "../../assets/css/student-style.module.css"

export default function FeaturedCourse({
  title = "Space Science: The Solar System",
  subtitle = "You left off at Module 4: The Gas Giants",
  onContinue
}) {
  return (
    <div className={styles["featured-course"]}>
      <span className={styles["featured-badge"]}>🚀 FEATURED</span>

      <h2>{title}</h2>

      <p>{subtitle}</p>

      <button
        className={styles["continue-btn"]}
        onClick={onContinue}
      >
        Continue Journey ▶
      </button>
    </div>
  );
}