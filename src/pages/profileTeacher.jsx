// pages/TeacherPage.jsx
import { useState } from "react";
import Navbar from "../components/profileTeacher/Navbar";
import MobileMenu from "../components/profileTeacher/MobileMenu";
import TeacherSidebar from "../components/profileTeacher/TeacherProfileSidebar";
import TeacherAbout from "../components/profileTeacher/TeacherAbout";
import TeacherCourses from "../components/profileTeacher/TeacherCourses";
import ReviewsSection from "../components/profileTeacher/ReviewsSection";
import Footer from "../components/profileTeacher/Footer";
import styles from "../assets/css/TeacherPage.module.css"

export default function TeacherPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* <Navbar onMenu={() => setMobileOpen(true)} /> */}
      <div className={styles["mobile-nav-overlay"]} id="mobileOverlay"></div>

      {/* <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} /> */}

      <div className={styles["container"]}>
        <TeacherSidebar />

        <main className={styles["main"]}>
          <TeacherAbout />
          <TeacherCourses />
          <ReviewsSection />
        </main>
      </div>

      {/* <Footer /> */}
    </>
  );
}