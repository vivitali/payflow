---
id: PF-2.2
title: POST /api/auth/login — JWT access + refresh token issuance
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
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement login endpoint: verify credentials, issue JWT access token (15 min expiry) and refresh token (7 days), store refresh token in DB, return both tokens.
<!-- SECTION:DESCRIPTION:END -->
