import React, { useEffect, useState } from 'react';
import Navbar from '../components/course-detail/Navbar';
import MobileDrawer from '../components/course-detail/MobileDrawer';
import StickyEnrollBar from '../components/course-detail/StickyEnrollBar';
import Breadcrumb from '../components/course-detail/Breadcrumb';
import CourseHero from '../components/course-detail/CourseHero';
import TabsSection from '../components/course-detail/Tabs';
import Sidebar from '../components/course-detail/Sidebar';
import Footer from '../components/course-detail/Footer';
import styles from "../assets/css/course-detail.module.css";

function CourseDetail() {
  const [course, setCourse] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('selectedCourse');
      if (raw) setCourse(JSON.parse(raw));
    } catch (e) {
      console.error(e);
    }
  }, []);

  // فتح الدروار
  function openDrawer() {
    setIsDrawerOpen(true);
    document.body.classList.add("drawer-open");
  }

  // إغلاق الدروار
  function closeDrawer() {
    setIsDrawerOpen(false);
    document.body.classList.remove("drawer-open");
  }

  if (!course) {
    return (
      <div className="no-course">
        <h1>الكورس غير موجود</h1>
        <p>من فضلك ارجع للكورسات واختر كورساً.</p>
      </div>
    );
  }

  const content = COURSE_CONTENT[course.id];

  return (
    <>
      <Navbar onMenuClick={openDrawer} />

      {/* ✅ إصلاح onClick */}
      <div
        className={`${styles["mobile-nav-overlay"]} ${isDrawerOpen ? "active" : ""}`}
        onClick={closeDrawer}
      ></div>

      {/* تمرير الحالة للدروار */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />

      <StickyEnrollBar course={course} />
      <Breadcrumb category={course.category} title={course.title} />

      <main className={styles["course-hero"]}>
        <CourseHero course={course} />

        <div className={styles["main-content"]}>
          <div className={styles["content-left"]}>
            <TabsSection course={course} content={content} />
          </div>

          <Sidebar course={course} />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default CourseDetail;