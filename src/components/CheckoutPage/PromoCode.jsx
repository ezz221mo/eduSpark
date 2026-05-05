import { useState } from "react";
import styles from "../../assets/css/Checkout.module.css"

export default function PromoCode({ basePrice, setPromoDiscount }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(""); // success | error | ""

  const PROMOS = {
    EVOLVE20: 20,
    SPARKY10: 10,
    FIRST50: 50,
  };

  const applyPromo = () => {
    const c = code.trim().toUpperCase();

    if (PROMOS[c]) {
      const discount = Math.round((basePrice * PROMOS[c]) / 100);
      setPromoDiscount(discount);
      setStatus("success");
    } else {
      setPromoDiscount(0);
      setStatus("error");
    }
  };

  return (
    <div className={styles["section-card"]}>
      
      {/* HEADER */}
      <div className={styles["section-head"]}>
        <div className={styles["section-head-icon"]}>🎁</div>
        <div>
          <h3>كود الخصم</h3>
          <p>هل لديك كود؟ أدخله هنا</p>
        </div>
      </div>

      {/* BODY */}
      <div className={styles["section-body"]}>

        <div className={styles["promo-wrap"]}>
          <input
            type="text"
            placeholder="مثال: EVOLVE20"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ textTransform: "uppercase" }}
          />

          <button className={styles["promo-btn"]} onClick={applyPromo}>
            تطبيق
          </button>
        </div>

        {/* SUCCESS */}
        {status === "success" && (
          <div className={styles["promo-success"]}>
            <i className="fas fa-check-circle"></i>{" "}
            تم تطبيق كود الخصم بنجاح 🎉
          </div>
        )}

        {/* ERROR */}
        {status === "error" && (
          <div className={styles["promo-error"]}>
            <i className={`${styles["fas"]} ${styles["fa-times-circle"]}`}></i>{" "}
            الكود غير صحيح أو منتهي الصلاحية
          </div>
        )}
      </div>
    </div>
  );
}