---
id: PF-2.3
title: POST /api/auth/refresh — rotate refresh tokens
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
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement token refresh endpoint: validate incoming refresh token, invalidate old token, issue new access token + refresh token pair (rotation strategy).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/auth/refresh requires { refreshToken } UUID in body
- [ ] #2 Invalid or expired refresh token returns 401
- [ ] #3 Old refresh token deleted from Redis before new one is issued (rotation)
- [ ] #4 New access token + new refresh token returned
- [ ] #5 Disabled user returns 401 and clears the stale token
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Reusing an old refresh token after rotation returns 401
<!-- DOD:END -->
