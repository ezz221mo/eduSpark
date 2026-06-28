---
name: ZED Route Architecture
description: Route grouping, layout nesting, and the settings route pattern for ZED
---

## Rules

- Three layout groups in `src/Routes/AppRoutes.jsx`: MainLayout (public), AdminLayout (ADMIN only), TeacherLayout (TEACHER|ADMIN).
- `/settings` lives inside TeacherLayout (accessible to both TEACHER and ADMIN) — avoids duplicate-path issue where React Router matches the first-listed path group only.
- Settings uses `useOutletContext()` to get the sidebar toggle function — it must be inside a layout outlet. Guard with `const ctx = useOutletContext() || {}` so it degrades gracefully if rendered standalone.
- AdminSidebar links `/settings` to the TeacherLayout version (admins get teacher sidebar on settings page — acceptable tradeoff).
- `/about` (public, MainLayout) and `/AboutUs` (AdminLayout, admin-only) both render `<AboutUs />` — separate paths by role.
- `/dashboard` → `RedirectByRole` component that sends each role to its home: student→/StudentHome, parent→/ParentDashboard, teacher→/TeacherDashboard, admin→/AdminDashboard.

**Why:** React Router 6 picks the first matching path across all route groups; having the same path in AdminLayout AND TeacherLayout means teachers always get redirected by AdminLayout's ProtectedRoute before TeacherLayout is tried.

**How to apply:** When a page needs to be accessible from multiple layouts, either (a) put it in the lowest-privilege layout that covers all roles, or (b) use different paths per layout, or (c) make it a standalone route with graceful outlet-context fallback.
