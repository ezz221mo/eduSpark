export const ROLES = {
  GUEST: "guest",
  STUDENT: "student",
  PARENT: "parent",
  TEACHER: "teacher",
  ADMIN: "admin",
};

export const ROLE_LABELS = {
  guest: "زائر",
  student: "طالب",
  parent: "ولي أمر",
  teacher: "معلم",
  admin: "مسؤول",
};

export const ROLE_PERMISSIONS = {
  guest: ["browse_courses", "browse_teachers"],
  student: ["browse_courses", "browse_teachers", "enroll", "purchase", "view_dashboard", "view_profile", "use_ai"],
  parent: ["browse_courses", "browse_teachers", "view_child_progress", "view_reports"],
  teacher: ["browse_courses", "browse_teachers", "create_course", "edit_own_course", "delete_own_course", "manage_lessons", "view_students", "use_ai"],
  admin: ["*"],
};

export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role] || [];
  return perms.includes("*") || perms.includes(permission);
}
