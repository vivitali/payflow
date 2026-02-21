---
id: PF-7.1
title: 'PUT /api/payments/:id/status — mark payment as paid/partial/overdue'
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
ordinal: 37000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement endpoint to update payment status (pending → paid, partial, or overdue). Accept amount_paid and payment_method fields. Record timestamp. Invalidate calendar cache for affected month.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added `updatePaymentStatus` to payment.service.ts. Verifies ownership, rejects cancelled payments, sets paid_at/amount_paid for paid/partial transitions, seeds next billing cycle via `seedNextCyclePayment`, and invalidates the affected month's calendar cache + upcoming cache. Route: PUT /api/payments/:id/status.
<!-- SECTION:FINAL_SUMMARY:END -->
