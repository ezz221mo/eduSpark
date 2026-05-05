import { useNavigate } from "react-router-dom";
import styles from "../../assets/css/cart.module.css"
export default function EmptyCart() {
  const navigate = useNavigate();

  return (
    <div className={`${styles["cart-grid"]} ${styles["empty-state"]}`}>
      <div className={styles["empty-cart-msg"]}>
        <i className="fas fa-shopping-basket"></i>
        <h2>Your cart is empty!</h2>
        <p>Start adding some amazing courses now.</p>

        <button
          className={styles["shop-now-btn"]}
          onClick={() => navigate("/courses")}
        >
          Explore Courses
        </button>
      </div>
    </div>
  );
}