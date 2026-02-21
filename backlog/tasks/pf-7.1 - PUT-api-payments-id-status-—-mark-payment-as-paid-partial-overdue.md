---
id: PF-7.1
title: 'PUT /api/payments/:id/status — mark payment as paid/partial/overdue'
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
labels:
  - backend
  - payments
milestone: m-1
dependencies: []
parent_task_id: PF-7
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement endpoint to update payment status (pending → paid, partial, or overdue). Accept amount_paid and payment_method fields. Record timestamp. Invalidate calendar cache for affected month.
<!-- SECTION:DESCRIPTION:END -->
