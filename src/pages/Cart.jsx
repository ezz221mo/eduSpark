import CartNavbar from "../components/cart/CartNavbar";
import CartList from "../components/cart/CartList";
import CartSummary from "../components/cart/CartSummary";
import EmptyCart from "../components/cart/EmptyCart";

import { useCart } from "../hooks/useCart";

import styles from "../assets/css/cart.module.css";

export default function Cart() {
  const { cart, removeItem, totalPrice } = useCart();

  return (
    <div className={styles["container"]}>
      <CartNavbar />

      <h1 className={styles["page-title"]}>Shopping Cart</h1>

      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <CartList cart={cart} onRemove={removeItem} />

          <CartSummary
            totalItems={cart.length}
            totalPrice={totalPrice}
          />
        </>
      )}
    </div>
  );
}