import React, { useState } from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function Pricing({ course, update }) {
  const p = course.price;

  const [type, setType] = useState("paid");

  const updatePrice = (key, value) => {
    update("price", {
      ...p,
      [key]: Number(value),
    });
  };

  const getDiscountPercent = () => {
    if (!p.original || !p.discount) return 0;
    return Math.round(((p.original - p.discount) / p.original) * 100);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>💰</div>
        <div>
          <h3>التسعير</h3>
          <p>حدد سعر الكورس أو اجعله مجانياً</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        {/* Price Type */}
        <div className={styles["field"]}>
          <label>نوع الوصول</label>

          <div className="diff-group">
            <div
              className={`diff-pill ${type === "paid" ? "selected" : ""}`}
              onClick={() => setType("paid")}
            >
              💳 مدفوع
            </div>

            <div
              className={`diff-pill ${type === "free" ? "selected" : ""}`}
              onClick={() => setType("free")}
            >
              🎁 مجاني
            </div>

            <div
              className={`diff-pill ${type === "sub" ? "selected" : ""}`}
              onClick={() => setType("sub")}
            >
              🔑 اشتراك
            </div>
          </div>
        </div>

        {/* Price Fields */}
        {type === "paid" && (
          <div>
            <div className={styles["price-grid"]}>
              <div className={styles["field"]}>
                <label>
                  السعر الأصلي (ج.م) <span className={styles["req"]}>*</span>
                </label>
                <input
                  type="number"
                  value={p.original}
                  min="0"
                  onChange={(e) => updatePrice("original", e.target.value)}
                />
              </div>

              <div className={styles["field"]}>
                <label>السعر بعد الخصم (ج.م)</label>
                <input
                  type="number"
                  value={p.discount}
                  min="0"
                  onChange={(e) => updatePrice("discount", e.target.value)}
                />
              </div>

              <div className={styles["field"]}>
                <label>رمز العملة</label>
                <select
                  value={p.currency}
                  onChange={(e) =>
                    update("price", { ...p, currency: e.target.value })
                  }
                >
                  <option value="ج.م">ج.م (جنيه)</option>
                  <option value="$">$ (دولار)</option>
                  <option value="€">€ (يورو)</option>
                  <option value="ر.س">ر.س (ريال)</option>
                  <option value="د.إ">د.إ (درهم)</option>
                </select>
              </div>
            </div>

            {/* Preview */}
            <div className={styles["discount-preview"]}>
              <span className={styles["old"]}>
                {p.original} {p.currency}
              </span>

              <span>←</span>

              <span className={styles["new"]}>
                {p.discount} {p.currency}
              </span>

              <span className={styles["badge"]}>{getDiscountPercent()}% خصم</span>
            </div>

            <div className={styles["price-note"]}>
              <i className="fas fa-info-circle"></i>
              تظهر هذه الأسعار في صفحة تفاصيل الكورس وبطاقة التسجيل.
            </div>
          </div>
        )}

        {type === "free" && (
          <div className={styles["price-note"]}>
            هذا الكورس سيكون مجاني بالكامل للطلاب.
          </div>
        )}

        {type === "sub" && (
          <div className={styles["price-note"]}>
            سيتم ربط الكورس بنظام اشتراك شهري أو سنوي.
          </div>
        )}
      </div>
    </div>
  );
}