import { useState } from "react";

import BackHome from "../components/Register/BackHome";
import UserTypeSelection from "../components/Register/UserTypeSelection";

import StudentForm from "../components/Register/StudentForm";
import TeacherForm from "../components/Register/TeacherForm";
import ParentForm from "../components/Register/ParentForm";

import AuthIllustration from "../components/Register/AuthIllustration";
import styles from "../assets/css/regestir.module.css"
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const [userType, setUserType] = useState(null);

  return (
    <>
    <BackHome />
    <br/>
<br/>
<br/>
    <div className={`${styles["auth-container"]} ${styles["register-container"]}`}>
      <div className={`${styles["auth-card"]} ${styles["register-card"]}`}>
        <div className={styles["auth-header"]}>
          <div className={styles["logo-section"]}></div>
          <h2>ابدأ رحلتك التعليمية الآن!</h2>
          <p>اختر نوع الحساب الذي يناسبك</p>
        </div>

        {!userType && (
          <UserTypeSelection setUserType={setUserType} />
        )}

        {userType === "student" && (
          <StudentForm onBack={() => setUserType(null)} />
        )}

        {userType === "teacher" && (
          <TeacherForm onBack={() => setUserType(null)} />
        )}

        {userType === "parent" && (
          <ParentForm onBack={() => setUserType(null)} />
        )}
 <p className={styles["switch-form"]} id="switchToLogin">
            لديك حساب بالفعل؟
            <Link to="/login">سجّل دخولك هنا</Link>
        </p>
      </div>

      <AuthIllustration />
    </div>
 </> );
}