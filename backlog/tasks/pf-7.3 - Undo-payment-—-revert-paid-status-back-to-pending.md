---
id: PF-7.3
title: Undo payment — revert paid status back to pending
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - payments
milestone: m-1
dependencies: []
parent_task_id: PF-7
priority: medium
ordinal: 39000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement undo capability: DELETE or PUT endpoint to revert a payment from paid/partial back to pending status within an allowed time window. Clear amount_paid and payment_method fields. Invalidate cache.
<!-- SECTION:DESCRIPTION:END -->
