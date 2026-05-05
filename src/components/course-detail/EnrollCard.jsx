// components/EnrollCard.jsx
import React from "react";
import { FaShoppingCart, FaUnlock } from "react-icons/fa";
import "../../assets/css/course-detail.module.css"

export default function EnrollCard({ price, discount, onEnroll }) {
  return (
    <div className="enroll-card">
      <h3>سعر الكورس</h3>
      <div className="price-row">
        {discount ? <span className="original-price">{price} $</span> : null}
        <span className="discounted-price">{discount || price} $</span>
      </div>
      <button className="enroll-btn" onClick={onEnroll}>
        <FaShoppingCart /> سجل الآن
      </button>
      <p><FaUnlock /> الوصول الفوري إلى الكورس</p>
    </div>
  );
}