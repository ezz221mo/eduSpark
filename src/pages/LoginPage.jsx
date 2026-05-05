import BackHomeLink from "../components/LoginPage/BackHomeLink";
import AuthCard from "../components/LoginPage/AuthCard";
import FeaturesPanel from "../components/LoginPage/FeaturesPanel";
import styles from "../assets/css/sign.module.css";

export default function LoginPage() {
  return (<>
    <BackHomeLink />
    <br />
<br />
<br />
    <div className={styles["auth-header"]}>
      <div className={styles["auth-container"]}>
        <AuthCard />
        <FeaturesPanel />
      </div>

    </div>
    </>
  );
}