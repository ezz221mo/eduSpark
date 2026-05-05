import styles from "../../assets/css/forget.module.css"

const IconCircle = ({ icon }) => {
  return (
    <div className={styles["icon-circle"]}>
      <i className={`fas ${icon}`}></i>
    </div>
  );
};

export default IconCircle;