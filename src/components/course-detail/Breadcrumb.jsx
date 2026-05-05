// components/Breadcrumb.jsx
import React from "react";
import { FaChevronLeft } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

export default function Breadcrumb({ category = "غير محدد", title = "غير محدد" }) {
  return (
    <div className={styles["breadcrumb"]}>
      <a href="index.html">الرئيسية</a>
      <FaChevronLeft />
      <a href="courses.html">الكورسات</a>
      <FaChevronLeft />
      <span id="breadcrumbCategory">{category}</span>
      <FaChevronLeft />
      <span id="breadcrumbTitle">{title}</span>
    </div>
  );
}