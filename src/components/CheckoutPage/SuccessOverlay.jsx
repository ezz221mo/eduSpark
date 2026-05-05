import styles from "../../assets/css/Checkout.module.css"

export default function SuccessOverlay({
  open,
  orderNumber,
  amount,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className={styles["success-overlay"]} onClick={onClose}>
      <div
        className={styles["success-card"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["confetti-emoji"]}>🎉</div>

        <div className={styles["success-circle"]} style={{ marginTop: "16px" }}>
          <svg viewBox="0 0 52 52">
            <path d="M14 27 L22 35 L38 18" />
          </svg>
        </div>

        <h2>تم الدفع بنجاح! 🚀</h2>

        <p>
          مبروك! أنت الآن مسجّل في الكورس.<br />
          تم إرسال التفاصيل إلى بريدك الإلكتروني.
        </p>

        <div className={styles["success-order"]}>
          <div>
            <div className={styles["label"]}>رقم الطلب</div>
            <div className={styles["val"]}>{orderNumber}</div>
          </div>

          <div>
            <div className={styles["label"]}>المبلغ</div>
            <div className={styles["val"]}>{amount} ج.م</div>
          </div>
        </div>

        <div className={styles["success-btns"]}>
          <button
            className={styles["success-btn-main"]}
            onClick={() => (window.location.href = "/dashboard")}
          >
            <i className={`${styles["fas"]} ${styles["fa-play"]}`}></i> ابدأ التعلم الآن
          </button>

          <button
            className={styles["success-btn-sec"]}
            onClick={onClose}
          >
            <i className={`${styles["fas"]} ${styles["fa-receipt"]}`}></i> إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}