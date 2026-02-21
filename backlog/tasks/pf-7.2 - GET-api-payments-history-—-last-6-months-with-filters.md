---
id: PF-7.2
title: GET /api/payments/history — last 6 months with filters
status: Done
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 05:24'
labels:
  - backend
  - payments
milestone: m-1
dependencies: []
parent_task_id: PF-7
priority: high
ordinal: 38000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement payment history endpoint returning payments from the last 6 months. Support query params to filter by card_id and date range. Return payment status, amount paid, and method for each entry.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added `getHistory` to payment.service.ts. Defaults to last 6 months, supports `from`, `to` (YYYY-MM-DD), and `card_id` query params. Excludes cancelled payments, returns results sorted by due_date DESC. Route: GET /api/payments/history.
<!-- SECTION:FINAL_SUMMARY:END -->
