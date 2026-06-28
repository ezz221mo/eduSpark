import { ADMIN_EMAIL } from "../services/mockUserStore";

export function validatePassword(password) {
  if (!password || password.length < 8) {
    return "يجب أن تكون كلمة المرور 8 أحرف على الأقل.";
  }
  const isArabicOnly = /^[\u0600-\u06FF\s\d]+$/.test(password);
  if (isArabicOnly) {
    return "لا يمكن أن تحتوي كلمة المرور على أحرف عربية فقط.";
  }
  const hasEnglishLetter = /[a-zA-Z]/.test(password);
  if (!hasEnglishLetter) {
    return "يجب أن تحتوي كلمة المرور على حرف إنجليزي واحد على الأقل.";
  }
  const hasNumber = /[0-9]/.test(password);
  if (!hasNumber) {
    return "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل.";
  }
  return null;
}

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? null : "يرجى إدخال بريد إلكتروني صحيح.";
}

export function validateAdminEmail(email) {
  if (email.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase()) {
    return "هذا البريد الإلكتروني محجوز للمسؤول.";
  }
  return null;
}

export function validateAge(birthdate) {
  if (!birthdate) return "يرجى إدخال تاريخ الميلاد.";
  const birth = new Date(birthdate);
  if (isNaN(birth.getTime())) return "يرجى إدخال تاريخ ميلاد صحيح.";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  if (age < 8)   return "يجب أن يكون عمرك 8 سنوات على الأقل للتسجيل.";
  if (age > 100) return "يرجى إدخال تاريخ ميلاد صحيح.";
  return null;
}

export function mapApiError(err) {
  const detail = (err?.response?.data?.detail || err?.message || "").toLowerCase();
  if (detail.includes("reserved") || detail.includes("admin email")) {
    return "هذا البريد الإلكتروني محجوز للمسؤول.";
  }
  if (detail.includes("not found") || detail.includes("does not exist") || detail.includes("no user")) {
    return "هذا الحساب غير موجود. يرجى التسجيل أولاً.";
  }
  if (detail.includes("incorrect") || detail.includes("wrong password") || detail.includes("invalid credentials") || detail.includes("invalid password")) {
    return "كلمة المرور غير صحيحة.";
  }
  if (detail.includes("already") || detail.includes("registered") || detail.includes("exists")) {
    return "هذا البريد الإلكتروني مسجل مسبقاً. يرجى تسجيل الدخول.";
  }
  return err?.response?.data?.detail || err?.message || "حدث خطأ. يرجى المحاولة مرة أخرى.";
}
