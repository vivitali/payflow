---
id: PF-9.4
title: Global error handling middleware and rate limiting
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - security
  - infrastructure
milestone: m-2
dependencies: []
parent_task_id: PF-9
priority: medium
ordinal: 48000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement Express global error handler (structured JSON error responses). Add rate limiting: 100 requests/15 min globally, 5 login attempts/15 min on auth endpoints. Use express-rate-limit with Redis store.
<!-- SECTION:DESCRIPTION:END -->
