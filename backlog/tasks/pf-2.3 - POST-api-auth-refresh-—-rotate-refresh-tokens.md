---
id: PF-2.3
title: POST /api/auth/refresh — rotate refresh tokens
status: To Do
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 04:09'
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
