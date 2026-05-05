import ChangePasswordCard from "../components/change-password/ChangePasswordCard";
import NavBar from "../components/change-password/NavBar";
import styles from "../assets/css/change-password.module.css"

export default function ChangePassword() {
  return (<>
  <NavBar />
  <div className={styles["page-wrapper"]}>
      <ChangePasswordCard />
    </div>
  </>
    
  );
}