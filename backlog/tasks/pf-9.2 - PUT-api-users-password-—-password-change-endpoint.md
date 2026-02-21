---
id: PF-9.2
title: PUT /api/users/password — password change endpoint
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - account
  - auth
milestone: m-2
dependencies: []
parent_task_id: PF-9
priority: medium
ordinal: 46000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement password change endpoint requiring current_password verification before accepting new_password. Hash new password with bcrypt (salt=12). Invalidate all existing refresh tokens on success.
<!-- SECTION:DESCRIPTION:END -->
