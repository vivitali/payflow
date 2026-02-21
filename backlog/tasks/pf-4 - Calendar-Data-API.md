---
id: PF-4
title: Calendar Data API
status: Done
assignee: []
created_date: '2026-02-21 04:04'
updated_date: '2026-02-21 05:16'
labels:
  - backend
  - calendar
milestone: m-0
dependencies: []
references:
  - payflow-api/src/services/payment.service.ts
  - payflow-api/src/routes/payment.routes.ts
  - payflow-api/migrations/010_add_payment_unique_constraint.sql
priority: high
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement payment calendar and upcoming payments endpoints that aggregate data for the frontend calendar view.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 GET /api/payments/calendar?month=YYYY-MM returns payments for that month with summary totals; defaults to current month
- [ ] #2 Calendar response includes month, summary (totalDue, totalMinimumDue, paymentCount, paidCount, overdueCount), and flat payments array with daysUntilDue + urgency
- [ ] #3 GET /api/payments/upcoming?days=N returns pending/partial/overdue payments in next N days (default 60), including overdue from past 30 days
- [ ] #4 Both endpoints require Bearer JWT and return only the authenticated user's payments
- [ ] #5 Both endpoints Redis-cached; cache invalidated when cards are created/updated/deleted
- [ ] #6 paymentsCalendar cache key is per-month: user:{userId}:payments:calendar:{month}
- [ ] #7 POST /api/credit-cards now seeds a pending payment record for the card's first due date
- [ ] #8 migration 010 adds UNIQUE constraint on (credit_card_id, due_date) enabling safe upserts
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented in session 2026-02-20. New files: migrations/010_add_payment_unique_constraint.sql, src/types/payment.ts, src/services/payment.service.ts, src/controllers/payment.controller.ts, src/routes/payment.routes.ts. Updated: redis.ts (paymentsCalendar key now includes month), creditCard.service.ts (upsertNextPayment called on createCard, pattern invalidation for calendar cache), server.ts (mounted /api/payments). Build and lint pass.
<!-- SECTION:FINAL_SUMMARY:END -->
