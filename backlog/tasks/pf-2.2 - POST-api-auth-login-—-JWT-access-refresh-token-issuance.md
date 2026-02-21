---
id: PF-2.2
title: POST /api/auth/login — JWT access + refresh token issuance
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 05:07'
labels:
  - backend
  - auth
milestone: m-0
dependencies: []
parent_task_id: PF-2
priority: high
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement login endpoint: verify credentials, issue JWT access token (15 min expiry) and refresh token (7 days), store refresh token in DB, return both tokens.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/auth/login validates email + password present
- [ ] #2 Wrong credentials return 401 with same message for email-not-found and wrong-password (no user enumeration)
- [ ] #3 Disabled account returns 401
- [ ] #4 last_login timestamp updated on successful login
- [ ] #5 JWT access token issued (sub=userId, email, signed with JWT_SECRET, expires JWT_EXPIRES_IN)
- [ ] #6 Refresh token is UUID stored in Redis as auth:refresh:{token} → userId with TTL
- [ ] #7 Returns 200 with { accessToken, refreshToken, user }
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Constant-time bcrypt.compare called even when user not found to prevent timing attacks
<!-- DOD:END -->
