import { useState } from "react";
import styles from "../../assets/css/Checkout.module.css"
export default function CheckoutForm({ onChange }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "EG",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updated = {
      ...form,
      [name]: value,
    };

    setForm(updated);

    // إرسال البيانات للأب (CheckoutPage)
    if (onChange) onChange(updated);
  };

  return (
    <div className={styles["section-card"]}>

      {/* Header */}
      <div className={styles["section-head"]}>
        <div className={styles["section-head-icon"]}>👤</div>
        <div>
          <h3>بيانات الطالب</h3>
          <p>معلومات الحساب والتواصل</p>
        </div>
      </div>

      {/* Body */}
      <div className={styles["section-body"]}>

        {/* Name */}
        <div className={styles["field-row"]}>

          <div className={styles["field"]}>
            <label>الاسم الأول *</label>
            <div className={styles["input-wrap"]}>
              <input
                type="text"
                name="firstName"
                placeholder="محمد"
                value={form.firstName}
                onChange={handleChange}
              />
              <i className="fas fa-user field-icon"></i>
            </div>
          </div>

          <div className={styles["field"]}>
            <label>الاسم الأخير *</label>
            <div className={styles["input-wrap"]}>
              <input
                type="text"
                name="lastName"
                placeholder="أحمد"
                value={form.lastName}
                onChange={handleChange}
              />
              <i className="fas fa-user field-icon"></i>
            </div>
          </div>

        </div>

        {/* Email */}
        <div className={styles["field"]}>
          <label>البريد الإلكتروني *</label>
          <div className={styles["input-wrap"]}>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={form.email}
              onChange={handleChange}
            />
            <i className="fas fa-envelope field-icon"></i>
          </div>

          <small className={styles["hint"]}>
            ستصلك تفاصيل الكورس على هذا البريد
          </small>
        </div>

        {/* Phone */}
        <div className={styles["field"]}>
          <label>رقم الهاتف *</label>
          <div className={styles["input-wrap"]}>
            <input
              type="tel"
              name="phone"
              placeholder="01xxxxxxxxx"
              value={form.phone}
              onChange={handleChange}
            />
            <i className="fas fa-phone field-icon"></i>
          </div>
        </div>

        {/* Country */}
        <div className={styles["field"]}>
          <label>الدولة</label>

          <div className={styles["input-wrap"]}>
            <select
              name="country"
              value={form.country}
              onChange={handleChange}
            >
              <option value="EG">🇪🇬 مصر</option>
              <option value="SA">🇸🇦 السعودية</option>
              <option value="AE">🇦🇪 الإمارات</option>
              <option value="KW">🇰🇼 الكويت</option>
              <option value="QA">🇶🇦 قطر</option>
              <option value="BH">🇧🇭 البحرين</option>
              <option value="JO">🇯🇴 الأردن</option>
              <option value="LB">🇱🇧 لبنان</option>
              <option value="MA">🇲🇦 المغرب</option>
              <option value="DZ">🇩🇿 الجزائر</option>
              <option value="TN">🇹🇳 تونس</option>
            </select>

            <i className="fas fa-globe field-icon"></i>
          </div>
        </div>

      </div>
    </div>
  );
}