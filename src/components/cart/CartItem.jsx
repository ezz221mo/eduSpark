import styles from "../../assets/css/cart.module.css"
export default function CartItem({ item, index, onRemove }) {
  return (
    <div className={styles["cart-item-card"]}>
      <div className={styles["item-img-wrapper"]}>
        <img src={item.image} alt="" />

        <button
          className={styles["remove-item-overlay"]}
          onClick={() => onRemove(index)}
        >
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div className={styles["item-details"]}>
        <h4>{item.title}</h4>
        <p>
          <i className="fas fa-user-tie"></i> {item.instructor}
        </p>
        <div className={styles["price-tag"]}>{item.price}</div>
      </div>
    </div>
  );
}