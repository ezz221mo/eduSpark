import styles from "../../assets/css/forget.module.css"
const AuthHeader = ({ title, text }) => {
  return (
    <div className={styles["auth-header"]}>
      <h2>{title}</h2>
      <p id="feedbackText">{text}</p>
    </div>
  );
};

export default AuthHeader;