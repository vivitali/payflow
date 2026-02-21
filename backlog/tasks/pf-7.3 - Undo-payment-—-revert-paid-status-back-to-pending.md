---
id: PF-7.3
title: Undo payment — revert paid status back to pending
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
priority: medium
ordinal: 39000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement undo capability: DELETE or PUT endpoint to revert a payment from paid/partial back to pending status within an allowed time window. Clear amount_paid and payment_method fields. Invalidate cache.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added `undoPayment` to payment.service.ts. Validates that payment is paid/partial, checks paid_at is within 24h window, resets status to pending, clears amount_paid/paid_at/payment_method. Invalidates calendar and upcoming caches. Route: PUT /api/payments/:id/undo.
<!-- SECTION:FINAL_SUMMARY:END -->
