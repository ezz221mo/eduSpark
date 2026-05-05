import { useState } from "react";
import CardHeader from "./CardHeader";
import ChangePasswordForm from "./ChangePasswordForm";
import SuccessOverlay from "./SuccessOverlay";
import styles from "../../assets/css/change-password.module.css"

export default function ChangePasswordCard() {
  const [success, setSuccess] = useState(false);

  return (
    <div className={styles["change-password-card"]}>
      <CardHeader />

      <div className={styles["card-body"]}>
        {success ? (
          <SuccessOverlay onReset={() => setSuccess(false)} />
        ) : (
          <ChangePasswordForm onSuccess={() => setSuccess(true)} />
        )}
      </div>
    </div>
  );
}