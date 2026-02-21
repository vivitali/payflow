---
id: PF-9.3
title: DELETE /api/users — soft delete account
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - account
milestone: m-2
dependencies: []
parent_task_id: PF-9
priority: medium
ordinal: 47000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement account deletion endpoint: mark user as deleted (soft delete), lock email for 30 days to prevent re-registration, revoke all tokens. Return 204. Schedule async cleanup of user data after 30-day hold period.
<!-- SECTION:DESCRIPTION:END -->
