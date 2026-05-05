import { useState } from "react";
import styles from "../../assets/css/Checkout.module.css"

export default function PaymentMethods() {
  const [method, setMethod] = useState("card");

  return (
    <div className={styles["section-card"]}>
      {/* HEADER */}
      <div className={styles["section-head"]}>
        <div className={styles["section-head-icon"]}>💳</div>
        <div>
          <h3>طريقة الدفع</h3>
          <p>اختر الطريقة الأنسب لك</p>
        </div>
      </div>

      <div className={styles["section-body"]}>

        {/* METHODS */}
        <div className={styles["pay-methods"]}>
          {[
            { id: "card", label: "بطاقة بنكية", icon: "💳" },
            { id: "vodafone", label: "فودافون كاش", icon: "📱" },
            { id: "instapay", label: "إنستاباي", icon: "⚡" },
            { id: "installment", label: "تقسيط", icon: "🗓️" }
          ].map((m) => (
            <div
              key={m.id}
              className={`${styles["pay-method"]} ${method === m.id ? "selected" : ""}`}
              onClick={() => setMethod(m.id)}
            >
              <div className={styles["pay-method-icon"]}>{m.icon}</div>
              <div className={styles["pay-method-label"]}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* CARD */}
        {method === "card" && (
          <div className={`${styles["pay-panel"]} ${styles["active"]}`}>
            <div className={styles["field"]}>
              <label>رقم البطاقة *</label>
              <div className={styles["card-number-wrap"]}>
                <input type="text" placeholder="0000 0000 0000 0000" />
              </div>
            </div>

            <div className={styles["field"]}>
              <label>اسم حامل البطاقة *</label>
              <input type="text" placeholder="كما هو مكتوب على البطاقة" />
            </div>

            <div className={styles["field-row"]}>
              <div className={styles["field"]}>
                <label>تاريخ الانتهاء *</label>
                <input type="text" placeholder="MM/YY" />
              </div>

              <div className={styles["field"]}>
                <label>CVV *</label>
                <input type="text" placeholder="***" />
              </div>
            </div>
          </div>
        )}

        {/* VODAFONE */}
        {method === "vodafone" && (
          <div className={`${styles["pay-panel"]} ${styles["active"]}`}>
            <div className={styles["field"]}>
              <label>رقم فودافون كاش *</label>
              <input type="tel" placeholder="01xxxxxxxxx" />
            </div>
          </div>
        )}

        {/* INSTAPAY */}
        {method === "instapay" && (
          <div className={`${styles["pay-panel"]} ${styles["active"]}`} style={{ textAlign: "center" }}>
            <h3>الدفع عبر إنستاباي</h3>
            <button onClick={() => alert("فتح Instapay")}>
              فتح التطبيق
            </button>
          </div>
        )}

        {/* INSTALLMENT */}
        {method === "installment" && (
          <div className={`${styles["pay-panel"]} ${styles["active"]}`}>
            <p>نظام التقسيط سيتم عرضه هنا</p>
          </div>
        )}
      </div>
    </div>
  );
}