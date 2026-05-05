import { useForgotPassword } from "../hooks/useForgotPassword";
import ForgotForm from "../components/forget/ForgotForm";
import VerifyCode from "../components/forget/VerifyCode";
import BackHome from "../components/forget/BackHome";
import styles from "../assets/css/forget.module.css";

const ForgotPassword = () => {
  const { step, sendEmail, verifyCode, reset } = useForgotPassword();

  return (<>
      <BackHome />

      <div className={styles["auth-card"]}>
         <div id="formState">
          <div className={styles["icon-circle"]}>
        {step === "email" && <ForgotForm onSubmit={sendEmail} />}
        </div>
        </div>
        {step === "verify" && (
          <VerifyCode onVerify={verifyCode} onResend={reset} />
        )}
      </div>
      </>
  );
};

export default ForgotPassword;