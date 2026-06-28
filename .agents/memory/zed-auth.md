---
name: ZED Auth System
description: Auth context, roles, and install quirks for the ZED educational platform
---

## Rules

- AuthContext is at `src/context/AuthContext.jsx` — stores `userData` + `access_token` in localStorage, supports 5 roles: guest, student, parent, teacher, admin.
- Demo login bypasses the real API (fallback when API is unavailable). Real API base: `https://zed.techcrafter.dev/api/v1`.
- All `npm install` commands require `--legacy-peer-deps` due to eslint-plugin-react-hooks peer conflict.
- `src/config/roles.js` exports ROLES, ROLE_LABELS, ROLE_PERMISSIONS, and hasPermission().

**Why:** The project has a live backend but demo mode is required for local/offline development and testing all role flows.

**How to apply:** Always use `--legacy-peer-deps` when adding packages. Use `useAuth()` hook for role checks in components; never read localStorage directly.
