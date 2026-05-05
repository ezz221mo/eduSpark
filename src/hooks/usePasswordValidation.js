import { useState } from "react";

export const usePasswordValidation = (form) => {
  const [errors, setErrors] = useState({});

  const getStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
      { label: "ضعيفة", class: "weak" },
      { label: "مقبولة", class: "fair" },
      { label: "جيدة", class: "good" },
      { label: "قوية", class: "strong" }
    ];

    return {
      score,
      ...levels[score - 1] || { label: "-", class: "" }
    };
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.current) newErrors.current = "أدخل كلمة المرور الحالية";
    if (form.newPass.length < 8) newErrors.newPass = "كلمة المرور قصيرة";
    if (form.newPass !== form.confirm)
      newErrors.confirm = "كلمتا المرور غير متطابقتين";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return {
    errors,
    strength: getStrength(form.newPass),
    validateForm
  };
};