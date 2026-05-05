import styles from "../../assets/css/forget.module.css"
const BackHome = () => {
  return (
    <a href="index.html" className={styles["back-home"]}>
     <i className="fas fa-arrow-right"></i>
        <span>الرجوع للرئيسية</span>
    </a>
  );
};

export default BackHome;