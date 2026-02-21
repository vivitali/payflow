---
id: PF-2.5
title: Email verification flow — token generation + SendGrid integration
status: To Do
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - auth
  - email
milestone: m-0
dependencies: []
references:
  - elaboration/03-API-INTEGRATION-GUIDE.md
parent_task_id: PF-2
priority: high
ordinal: 19000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Generate a time-limited email verification token on registration, send verification email via SendGrid, implement GET /api/auth/verify?token= endpoint to activate account.
<!-- SECTION:DESCRIPTION:END -->
