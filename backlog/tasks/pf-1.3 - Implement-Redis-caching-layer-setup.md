---
id: PF-1.3
title: Implement Redis caching layer setup
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 04:47'
labels:
  - backend
  - infrastructure
  - redis
milestone: m-0
dependencies: []
references:
  - elaboration/02-TECHNICAL-ARCHITECTURE.md
parent_task_id: PF-1
priority: high
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Configure Redis connection, define cache key strategy (e.g. user:{id}:cards, user:{id}:calendar:{month}), implement cache helpers with TTL policies per the architecture spec.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 src/config/redis.ts creates ioredis client with reconnect strategy
- [ ] #2 cacheGet<T>, cacheSet, cacheDel, cacheDelPattern helpers exported
- [ ] #3 CACHE_KEYS constants exported: userAccounts, paymentsCalendar, paymentsUpcoming, cardDetails, plaidItem
- [ ] #4 CACHE_TTL constants match architecture doc (3600/3600/1800/3600/21600)
- [ ] #5 Redis connection verified at server startup via checkConnection()
- [ ] #6 Redis errors logged but do not crash the server
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 npm run dev logs 'Connected to Redis' on startup
- [ ] #2 Cache helpers handle null (cache miss) gracefully
<!-- DOD:END -->
