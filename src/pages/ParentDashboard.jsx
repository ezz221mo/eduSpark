import WelcomeCard from "../components/ParentDashboard/WelcomeCard";
import LearningChart from "../components/ParentDashboard/LearningChart";
import Assignments from "../components/ParentDashboard/Assignments";
import PremiumBadge from "../components/ParentDashboard/PremiumBadge";
import TeacherFeedback from "../components/ParentDashboard/TeacherFeedback";
import QuickStats from "../components/ParentDashboard/QuickStats";
import AddChildSection from "../components/ParentDashboard/AddChildSection";
import ProfileCard from "../components/common/ProfileCard";
import styles from "../assets/css/ParentDashboard.module.css";

const ParentDashboard = () => {
  return (
    <main className={styles["main-content"]}>
      <div className={styles["content-wrapper"]}>

        <div className={styles["left-column"]}>
          <ProfileCard />
          <WelcomeCard />
          <AddChildSection />
          <LearningChart />
          <Assignments />
        </div>

        <div className={styles["right-column"]}>
          <PremiumBadge />
          <TeacherFeedback />
          <QuickStats />
        </div>

      </div>
    </main>
  );
};

export default ParentDashboard;
