import { Link } from "react-router-dom";
import styles from "../../assets/css/regestir.module.css"

export default function BackHome() {
  return (
    <Link to="/" className={styles["back-home"]}>
      <i className="fas fa-arrow-right"></i>
      <span>الرجوع للرئيسية</span>
    </Link>
  );
}