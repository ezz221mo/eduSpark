// components/CourseHero.jsx
import React from "react";
import { 
  FaBook, FaClock, FaPlayCircle, FaSignal, FaLanguage, FaSyncAlt, FaPlay, FaBolt, FaFire, FaInfinity, FaMobileAlt, FaCertificate, FaRobot, FaUsers, FaShieldAlt 
} from "react-icons/fa";
import styles from "../../assets/css/course-detail.module.css"

export default function CourseHero({ course }) {
  return (
    <section className={styles["course-hero"]}>
      <div className={styles["course-hero-content"]}>
        <div className={styles["course-hero-info"]}>
          <span className={styles["course-category-badge"]}>
            <FaBook />
            <span>{course?.category || "غير محدد"}</span>
          </span>

          <h1>{course?.title || "جارٍ تحميل الكورس..."}</h1>
          <p className={styles["course-hero-desc"]}>{course?.description || "جارٍ تحميل الوصف..."}</p>

          <div className={styles["hero-stars"]}>
            <span className={styles["rating-num"]}>{course?.rating || "—"}</span>
            <span className={styles["stars"]}>★★★★★</span>
            <span className={styles["rating-count"]}>({course?.ratingCount || "—"}) · {course?.students || "—"} طالب</span>
          </div>

          <div className={styles["course-meta-row"]}>
            <div className={styles["meta-item"]}><FaClock /><span>{course?.hours || "—"} ساعة</span></div>
            <div className={styles["meta-item"]}><FaPlayCircle /><span>{course?.lectures || "—"} محاضرة</span></div>
            <div className={styles["meta-item"]}><FaSignal /><span>{course?.level || "—"}</span></div>
            <div className={styles["meta-item"]}><FaLanguage /><span>{course?.language || "—"}</span></div>
            <div className={styles["meta-item"]}><FaSyncAlt /><span>{course?.lastUpdate || "—"}</span></div>
          </div>

          <div className={styles["instructor-mini"]}>
            <img src={course?.instructorImg || "https://randomuser.me/api/portraits/men/41.jpg"} alt="المدرب" />
            <div>
              <div className={styles["instructor-mini-text"]}>المدرب</div>
              <div className={styles["instructor-mini-name"]}>{course?.instructorName || "جارٍ التحميل..."}</div>
            </div>
          </div>
        </div>

        <div className={styles["enroll-card"]}>
          <div className={styles["enroll-preview"]}>
            <img src={course?.previewImg || "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80"} alt="معاينة الكورس" />
            <div className={styles["preview-overlay"]}>
              <div className={styles["play-btn-big"]}><FaPlay /></div>
            </div>
          </div>

          <div className={styles["enroll-body"]}>
            <div className={styles["price-row"]}>
              <span className={styles["price-new"]}>{course?.priceNew || "—"}</span>
              <span className={styles["price-old"]}>{course?.priceOld || "—"}</span>
              <span className={styles["price-discount"]}>{course?.priceDiscount || "—"}</span>
            </div>

            <p style={{ fontSize: 13, color: "#e53e3e", fontWeight: 600, marginBottom: 16 }}>
              <FaFire /> العرض ينتهي خلال يومين!
            </p>

            <button className={styles["enroll-btn-main"]} onClick={course?.onEnroll}>
              <FaBolt /> سجّل الآن
            </button>

            <button className={styles["wishlist-btn"]} onClick={course?.onWishlist}>
              <FaHeart /> أضف للمفضلة
            </button>

            <div className={styles["enroll-features"]}>
              <h4>ما ستحصل عليه:</h4>
              <div className={styles["feature-item"]}><FaInfinity /> وصول مدى الحياة</div>
              <div className={styles["feature-item"]}><FaMobileAlt /> متاح على الجوال والكمبيوتر</div>
              <div className={styles["feature-item"]}><FaCertificate /> شهادة عند الإتمام</div>
              <div className={styles["feature-item"]}><FaRobot /> دعم سباركي AI مباشر</div>
              <div className={styles["feature-item"]}><FaCode /> مشاريع تطبيقية قابلة للتحميل</div>
              <div className={styles["feature-item"]}><FaUsers /> مجتمع خاص بالطلاب</div>
            </div>

            <div className={styles["guarantee"]}>
              <FaShieldAlt style={{ color: "var(--primary-green)" }} /> ضمان استرداد المال خلال 30 يوم
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}