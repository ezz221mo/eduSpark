import styles from "../../assets/css/regestir.module.css"
export default function AuthIllustration() {
  return (
    <div className={styles["illustration-content"]}>
        <h3>✨ انضم لعائلة EVOLVE</h3>
        <ul className={styles["features-list"]}>
            <li><i className="fas fa-check-circle"></i> +20,000 طالب نشط</li>
            <li><i className="fas fa-check-circle"></i> +1000 كورس تعليمي</li>
            <li><i className="fas fa-check-circle"></i> معلمون معتمدون</li>
            <li><i className="fas fa-check-circle"></i> شهادات معترف بها</li>
        </ul>
    </div>
  );
}