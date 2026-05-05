import styles from "../../assets/css/sign.module.css"

export default function BackHomeLink() {
  return (
    <a href="/" className={styles["back-home"]}>
      <i className="fas fa-arrow-right"></i>
      <span>الرجوع للرئيسية</span>
    </a>
  );
}