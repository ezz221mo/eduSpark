import Navbar from "../components/ParentDashboard/Navbar";
import Footer from "../components/ParentDashboard/Footer";

import WelcomeCard from "../components/ParentDashboard/WelcomeCard";
import LearningChart from "../components/ParentDashboard/LearningChart";
import Assignments from "../components/ParentDashboard/Assignments";
import PremiumBadge from "../components/ParentDashboard/PremiumBadge";
import TeacherFeedback from "../components/ParentDashboard/TeacherFeedback";
import QuickStats from "../components/ParentDashboard/QuickStats";
import styles from "../assets/css/ParentDashboard.module.css"

const ParentDashboard = () => {
  return (
    <>
      {/* <Navbar /> */}

      <main className={styles["main-content"]}>
        <div className={styles["content-wrapper"]}>

          {/* LEFT */}
          <div className={styles["left-column"]}>
            <WelcomeCard />
            <LearningChart />
            <Assignments />
          </div>

          {/* RIGHT */}
          <div className={styles["right-column"]}>
            <PremiumBadge />
            <TeacherFeedback />
            <QuickStats />
          </div>

        </div>
      </main>

      {/* <Footer /> */}
    </>
  );
};

export default ParentDashboard;