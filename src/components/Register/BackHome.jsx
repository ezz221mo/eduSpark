import styles from "../../assets/css/regestir.module.css"

export default function BackHome() {
  return (
    <a href="index.html" className={styles["back-home"]}>
      <i className="fas fa-arrow-right"></i>
      <span>الرجوع للرئيسية</span>
    </a>
  );
}