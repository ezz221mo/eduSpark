import { useState } from "react";
import { forgotPassword } from "../services/authService";

export function useForgotPassword() {
  const [step, setStep] = useState("email");

  const sendEmail = async (email) => {
    try {
      await forgotPassword(email);

      setStep("verify"); // بعد نجاح الإرسال
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.detail || "فشل إرسال البريد");
    }
  };

  const verifyCode = (code) => {
    console.log("OTP:", code);
    // لاحقاً تربطه بالـ verify endpoint
  };

  const reset = () => {
    setStep("email");
  };

  return {
    step,
    sendEmail,
    verifyCode,
    reset
  };
}