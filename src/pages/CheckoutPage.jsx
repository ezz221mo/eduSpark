import { Fragment, useState } from "react";

import CheckoutForm from "../components/CheckoutPage/CheckoutForm";
import PaymentMethods from "../components/CheckoutPage/PaymentMethods";
import OrderSummary from "../components/CheckoutPage/OrderSummary";
import PromoCode from "../components/CheckoutPage/PromoCode";
import NavBar from "../components/CheckoutPage/NavBar";
import Toast from "../components/CheckoutPage/Toast";
import styles from "../assets/css/Checkout.module.css"
import SuccessOverlay from "../components/CheckoutPage/SuccessOverlay";

export default function CheckoutPage() {
  const basePrice = 299;

  const [method, setMethod] = useState("card");
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
const [toast, setToast] = useState({
  show: false,
  message: "",
});
  const total = basePrice - promoDiscount;

  const processPayment = () => {
    setLoading(true);

    setTimeout(() => {
      const order = "#EVL-" + Math.floor(100000 + Math.random() * 900000);

      setOrderNumber(order);
      setLoading(false);
      setSuccessOpen(true);
    }, 2000);
  };
const showToast = (msg) => {
  setToast({ show: true, message: msg });

  setTimeout(() => {
    setToast({ show: false, message: "" });
  }, 2500);
};
  return (
    <Fragment>
      <NavBar />

      {/* PROGRESS */}
      <div className={styles["progress-bar-wrap"]}>
        <div className={styles["checkout-steps"]}>
          <div className={`${styles["cstep"]} ${styles["done"]}`}>
            <div className={styles["cstep-num"]}>✓</div>
            <div className={styles["cstep-label"]}>الكورس</div>
          </div>

          <div className={`${styles["cstep-line"]} ${styles["done"]}`}></div>

          <div className={`${styles["cstep"]} ${styles["active"]}`}>
            <div className={styles["cstep-num"]}>2</div>
            <div className={styles["cstep-label"]}>الدفع</div>
          </div>

          <div className={styles["cstep-line"]}></div>

          <div className={styles["cstep"]}>
            <div className={styles["cstep-num"]}>3</div>
            <div className={styles["cstep-label"]}>التأكيد</div>
          </div>
        </div>
      </div>

      <div className={styles["checkout-wrapper"]}>

        {/* LEFT */}
        <div className={styles["checkout-left"]}>

          <div className={styles["offer-timer"]}>
            <i className="fas fa-fire"></i>
            ينتهي العرض خلال: 00:00
          </div>

          <CheckoutForm />

          <PaymentMethods
            method={method}
            setMethod={setMethod}
          />

          <PromoCode
            basePrice={basePrice}
            setPromoDiscount={setPromoDiscount}
          />
        </div>

        {/* RIGHT */}
        <div className={styles["checkout-right"]}>
          <OrderSummary
            basePrice={basePrice}
            promoDiscount={promoDiscount}
            total={total}
            loading={loading}
            onPay={processPayment}
          />
        </div>
      </div>

      {/* TRUST */}
      <div className={styles["trust-strip"]}>
        <div className={styles["trust-item"]}>🔒 دفع آمن</div>
        <div className={styles["trust-item"]}>🛡️ بيانات محمية</div>
        <div className={styles["trust-item"]}>↩️ ضمان 30 يوم</div>
        <div className={styles["trust-item"]}>🎧 دعم 24/7</div>
        <div className={styles["trust-item"]}>🎓 شهادة معتمدة</div>
      </div>

      {/* SUCCESS MODAL */}
      <SuccessOverlay
        open={successOpen}
        orderNumber={orderNumber}
        amount={total}
        onClose={() => setSuccessOpen(false)}
      />
<Toast message={toast.message} show={toast.show} />
    </Fragment>
  );
}