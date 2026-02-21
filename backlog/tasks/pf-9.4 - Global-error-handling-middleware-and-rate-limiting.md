---
id: PF-9.4
title: Global error handling middleware and rate limiting
status: To Do
assignee: []
created_date: '2026-02-21 04:07'
updated_date: '2026-02-21 04:48'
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

**Note:** Global error handler middleware (AppError class + errorHandler) was partially implemented in PF-1.1 (src/middleware/errorHandler.ts). This task adds rate limiting and wires in the Redis-backed store. Consider pulling rate limiting forward to PF-2 milestone since auth endpoints need it before going to beta.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Global error handler returns structured JSON: { status, message } with correct HTTP status codes
- [ ] #2 Production mode omits stack traces from responses
- [ ] #3 express-rate-limit applied globally: 100 req/15 min per IP
- [ ] #4 Stricter limiter on POST /api/auth/login and /api/auth/register: 5 req/15 min
- [ ] #5 Rate limit state stored in Redis (not in-memory) so it works across multiple API instances
- [ ] #6 429 responses include Retry-After header
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Exceeding rate limit returns 429 with correct headers
- [ ] #2 Error handler tested with 400, 401, 404, 500 error types
- [ ] #3 Existing errorHandler.ts extended, not replaced
<!-- DOD:END -->
