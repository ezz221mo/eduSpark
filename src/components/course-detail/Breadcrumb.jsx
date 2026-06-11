// components/Breadcrumb.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

export default function Breadcrumb({ category = "غير محدد", title = "غير محدد" }) {
  return (
    <div className={styles["breadcrumb"]}>
      <Link to="/">الرئيسية</Link>
      <FaChevronLeft />
      <Link to="/Courses">الكورسات</Link>
      <FaChevronLeft />
      <span id="breadcrumbCategory">{category}</span>
      <FaChevronLeft />
      <span id="breadcrumbTitle">{title}</span>
    </div>
  );
}