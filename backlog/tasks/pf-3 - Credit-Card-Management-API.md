---
id: PF-3
title: Credit Card Management API
status: Done
assignee: []
created_date: '2026-02-21 04:04'
updated_date: '2026-02-21 05:11'
labels:
  - backend
  - cards
milestone: m-0
dependencies: []
references:
  - payflow-api/src/services/creditCard.service.ts
  - payflow-api/src/routes/creditCard.routes.ts
  - payflow-api/migrations/009_add_card_manual_fields.sql
priority: high
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement CRUD endpoints for managing user credit cards including creation, listing, retrieval, update, and deletion.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/credit-cards — creates card, computes nextDueDate from dueDay, returns 201
- [ ] #2 GET /api/credit-cards — lists active cards sorted by next_due_date, includes daysUntilDue + urgency, Redis cached
- [ ] #3 GET /api/credit-cards/:id — returns single card with urgency, 404 if not owned, Redis cached
- [ ] #4 PUT /api/credit-cards/:id — partial update, recomputes nextDueDate/availableCredit if relevant fields change, invalidates cache
- [ ] #5 DELETE /api/credit-cards/:id — soft delete (is_active=FALSE), cancels pending payments, returns 204
- [ ] #6 All endpoints require Bearer JWT (authenticate middleware)
- [ ] #7 403/404 returned if card belongs to another user
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented in session 2026-02-20. New files: migrations/009_add_card_manual_fields.sql (is_active + due_day_of_month columns + indexes), src/types/creditCard.ts, src/services/creditCard.service.ts, src/controllers/creditCard.controller.ts, src/routes/creditCard.routes.ts. Added userCards cache key to redis.ts. Mounted /api/credit-cards in server.ts. All routes protected by authenticate middleware. Soft delete cascades to pending payments. Redis caching on list and detail endpoints with invalidation on write. Build and lint pass.
<!-- SECTION:FINAL_SUMMARY:END -->
