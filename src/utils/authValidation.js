export function validatePassword(password) {
  if (!password || password.length < 8) {
    return "يجب أن تكون كلمة المرور 8 أحرف على الأقل.";
  }
  const hasLetter = /[a-zA-Z\u0600-\u06FF]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  if (!hasLetter || !hasNumber) {
    return "يجب أن تحتوي كلمة المرور على حرف ورقم على الأقل.";
  }
  return null;
}

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? null : "يرجى إدخال بريد إلكتروني صحيح.";
}

export function mapApiError(err) {
  const detail = (err?.response?.data?.detail || err?.message || "").toLowerCase();
  if (detail.includes("not found") || detail.includes("does not exist") || detail.includes("no user")) {
    return "هذا الحساب غير موجود. يرجى التسجيل أولاً.";
  }
  if (detail.includes("incorrect") || detail.includes("wrong password") || detail.includes("invalid credentials") || detail.includes("invalid password") || detail.includes("unauthorized")) {
    return "كلمة المرور غير صحيحة.";
  }
  if (detail.includes("already") || detail.includes("registered") || detail.includes("exists")) {
    return "هذا الحساب مسجل مسبقاً. يرجى تسجيل الدخول.";
  }
  return err?.response?.data?.detail || err?.message || "حدث خطأ. يرجى المحاولة مرة أخرى.";
}
