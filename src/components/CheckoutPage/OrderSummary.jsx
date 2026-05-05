import styles from "../../assets/css/Checkout.module.css"

export default function OrderSummary({
  basePrice,
  promoDiscount,
  total,
  loading,
  onPay,
}) {
  return (
    <div>
      <div className={styles["order-summary-card"]}>

        {/* HEADER */}
        <div className={styles["order-summary-head"]}>
          <img
            className={styles["course-thumb-mini"]}
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=300&q=80"
            alt="الكورس"
          />

          <div>
            <h3>ملخص طلبك</h3>
            <p>كورس واحد · دفع آمن</p>
          </div>
        </div>

        {/* BODY */}
        <div className={styles["order-summary-body"]}>

          <div className={styles["course-title-mini"]}>
            Python للمبتدئين: من الصفر للاحتراف
          </div>

          {/* PRICE BREAKDOWN */}
          <div className={styles["price-breakdown"]}>

            <div className={styles["price-row-item"]}>
              <span className={styles["label"]}>سعر الكورس</span>
              <span className={styles["value"]}>{basePrice} ج.م</span>
            </div>

            {promoDiscount > 0 && (
              <div className={`${styles["price-row-item"]} ${styles["discount"]}`}>
                <span className={styles["label"]}>خصم الكود</span>
                <span className={styles["value"]}>- {promoDiscount} ج.م</span>
              </div>
            )}

            <div className={styles["price-divider"]}></div>

            <div className={styles["price-total"]}>
              <span className={styles["label"]}>المجموع الكلي</span>
              <span className={styles["value"]}>{total} ج.م</span>
            </div>
          </div>

          {/* FEATURES */}
          <div className={styles["course-features"]}>
            <div className={styles["feat-item"]}>♾️ وصول مدى الحياة</div>
            <div className={styles["feat-item"]}>📱 متاح على الجوال والكمبيوتر</div>
            <div className={styles["feat-item"]}>🎓 شهادة معتمدة</div>
            <div className={styles["feat-item"]}>🤖 دعم سباركي AI</div>
          </div>

          {/* PAY BUTTON */}
          <div style={{ marginTop: "18px" }}>
            <button
              className={styles["submit-btn"]}
              onClick={onPay}
              disabled={loading}
            >
              {loading ? "جاري المعالجة..." : `إتمام الدفع — ${total} ج.م`}
            </button>

            <div className={styles["security-row"]}>
              <div className={styles["security-badge"]}>🔒 SSL آمن</div>
              <div className={styles["security-badge"]}>🛡️ مشفّر 256-bit</div>
              <div className={styles["security-badge"]}>↩️ ضمان 30 يوم</div>
            </div>
          </div>
        </div>
      </div>

      {/* GUARANTEE */}
      <div className={styles["guarantee-badge"]}>
        <strong>ضمان استرداد المال خلال 30 يوم</strong>
        <p>إذا لم تكن راضياً، نعيد لك كامل المبلغ.</p>
      </div>
    </div>
  );
}