import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/cart.module.css"
export default function CartNavbar() {
  const navigate = useNavigate();

  return (
    <nav>
      <div className={styles["logo"]}>
        <span className={styles["logo-box"]}>E</span> EVOLVE
      </div>

      <button className={styles["back-link"]} onClick={() => navigate("/courses")}>
        <i className="fas fa-arrow-left"></i> Back to Courses
      </button>
    </nav>
  );
}