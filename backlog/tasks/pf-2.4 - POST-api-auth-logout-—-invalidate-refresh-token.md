---
id: PF-2.4
title: POST /api/auth/logout — invalidate refresh token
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
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement logout endpoint: accept refresh token, delete it from DB/Redis, return 204. Ensure subsequent refresh attempts with the same token are rejected.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/auth/logout requires { refreshToken } in body
- [ ] #2 Refresh token deleted from Redis regardless of whether it exists
- [ ] #3 Returns 204 No Content
- [ ] #4 Subsequent refresh attempts with same token return 401
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Logout is idempotent — calling twice with same token does not error
<!-- DOD:END -->
