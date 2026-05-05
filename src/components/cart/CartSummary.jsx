import CartItem from "./CartItem";
import styles from "../../assets/css/cart.module.css"
export default function CartList({ cart, onRemove }) {
  return (
    <div className={styles["cart-grid"]}>
      {cart.map((item, index) => (
        <CartItem
          key={index}
          item={item}
          index={index}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}