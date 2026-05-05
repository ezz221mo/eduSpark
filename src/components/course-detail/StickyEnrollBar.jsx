// components/StickyEnrollBar.jsx
import React from "react";
import { FaBolt } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

const StickyEnrollBar = ({ price = "429 ج.م", oldPrice = "850 ج.م", enrollNow }) => {
  return (
    <>
      {/* Sticky Bottom Bar */}
      <div className={styles["sticky-enroll-bar"]} id="stickyBar">
        <div>
          <div className={styles["sticky-price"]} id="stickyPrice">{price}</div>
          <div className={styles["sticky-old-price"]} id="stickyOldPrice">{oldPrice}</div>
        </div>
        <button className={styles["sticky-enroll-btn"]} onClick={enrollNow}>
          <FaBolt /> سجّل الآن
        </button>
      </div>
    </>
  );
};

export default StickyEnrollBar;