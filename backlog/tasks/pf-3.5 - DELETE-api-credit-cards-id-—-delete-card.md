---
id: PF-3.5
title: 'DELETE /api/credit-cards/:id — delete card'
status: To Do
assignee: []
created_date: '2026-02-21 04:05'
labels:
  - backend
  - cards
milestone: m-0
dependencies: []
parent_task_id: PF-3
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement soft-delete endpoint for a credit card. Cascade deactivate associated pending payments. Return 204 on success, 404 if not found.
<!-- SECTION:DESCRIPTION:END -->
