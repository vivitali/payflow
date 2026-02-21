---
id: PF-2.1
title: POST /api/auth/register — email/password registration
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
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement registration endpoint: validate email format, hash password with bcrypt (salt=12), create user record, return 201 with user data. Reject duplicate emails with 409.
<!-- SECTION:DESCRIPTION:END -->
