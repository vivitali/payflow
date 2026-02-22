---
id: PF-13
title: SSO Authentication (Google + Apple)
status: Done
assignee: []
created_date: '2026-02-22 14:33'
updated_date: '2026-02-22 14:37'
labels:
  - epic
  - auth
  - backend
  - frontend
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Replace email/password auth (PF-2) entirely with Google and Apple Sign-In. JWT/refresh token mechanics are unchanged — only how users initially authenticate changes. All protected routes, card/payment services, and the `authenticate` middleware are unaffected.

## Architecture
- Google: Mobile sends `idToken` → backend verifies with `google-auth-library` against `GOOGLE_CLIENT_ID`
- Apple: Mobile sends `identityToken` → backend verifies with `apple-signin-auth` against Apple's JWKS. Email only on first sign-in; `apple_id` column is essential for re-logins.

## New API Surface
| Method | Path | Notes |
|--------|------|-------|
| POST | /api/auth/google | Verify Google token, upsert user, return JWT pair |
| POST | /api/auth/apple | Verify Apple token, upsert user, return JWT pair |
| POST | /api/auth/refresh | Unchanged |
| POST | /api/auth/logout | Unchanged |
| ~~POST~~ | ~~register~~ | Removed |
| ~~POST~~ | ~~login~~ | Removed |
| ~~GET~~ | ~~verify~~ | Removed |
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Complete SSO migration implemented. Backend: migration 011, new google-auth-library + apple-signin-auth packages, rewrote auth.service.ts/controller/routes, updated types and env config. Frontend: rewrote LoginScreen, deleted Register/EmailVerify screens, updated navigation, authService, package.json, app.json. Build and lint pass clean.
<!-- SECTION:FINAL_SUMMARY:END -->
