import NavBar from "../components/student/NavBar";
import WelcomeSection from "../components/student/WelcomeSection";
import FeaturedCourse from "../components/student/FeaturedCourse";
import CoursesSection from "../components/student/CoursesSection";
import EventsSection from "../components/student/EventsSection";
import ArticlesSection from "../components/student/ArticlesSection";
import DiscoverSection from "../components/student/DiscoverSection";
import Footer from "../components/student/Footer";
import styles from "../assets/css/student-style.module.css"

import { user, courses, events, articles } from "../data/studentHome";

export default function StudentHomePage() {
  return (
    <>
      {/* <NavBar /> */}

      <div className={styles["container"]}>
        <WelcomeSection user={user} />

        <FeaturedCourse />

        <div className={styles["sections-grid"]}>
          <CoursesSection courses={courses} />
          <EventsSection events={events} />
        </div>

        <ArticlesSection articles={articles} />

        <DiscoverSection />
      </div>

      {/* <Footer /> */}
    </>
  );
}