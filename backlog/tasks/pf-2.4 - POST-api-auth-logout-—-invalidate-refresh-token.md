---
id: PF-2.4
title: POST /api/auth/logout — invalidate refresh token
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
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement logout endpoint: accept refresh token, delete it from DB/Redis, return 204. Ensure subsequent refresh attempts with the same token are rejected.
<!-- SECTION:DESCRIPTION:END -->
