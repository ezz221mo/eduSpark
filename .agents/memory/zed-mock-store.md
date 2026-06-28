---
name: ZED Mock User Store
description: How the mock user registry works, including admin account and parent-child linking
---

## Mock User Store (`src/services/mockUserStore.js`)

**Storage:** `localStorage` key `zed_mock_users` — array of user objects.

**Admin account (hardcoded, never stored in array):**
- Email: `ezz78356@gmail.com`
- Password: `Ezzabc123321`
- Role: `admin`, Name: `المسؤول`

**Why:** Admin must always exist even if localStorage is cleared; storing it in the array risks deletion.

**How to apply:** `findUserByEmail` checks admin email first before scanning the array.

## signupUser signature
```js
signupUser(email, password, role, extraData = {})
// extraData: { name, birthdate, specialization, ... }
```
The extra data is stored alongside the user and returned in the mock response so AuthContext can store it in localStorage via `login()`.

## Validation rules (authValidation.js)
- Password: min 8 chars, must have an English letter, must have a digit, cannot be Arabic-only
- Age: 8–100 years (validateAge), uses birthdate string "YYYY-MM-DD"
- Admin email blocked on all registration forms via `validateAdminEmail()`

## Parent–child linking
- `addChildToParent(parentEmail, childEmail)` writes to the user array AND patches `localStorage.userData` directly so the current session picks up the change immediately.
- Parent's `user.children` is an array of lowercase email strings.
- `AddChildSection.jsx` calls `findStudentByEmail()` first (role must be "student"), then lets parent confirm before linking.
