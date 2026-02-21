---
id: PF-2.5
title: Email verification flow — token generation + SendGrid integration
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 05:07'
labels:
  - backend
  - auth
  - email
milestone: m-0
dependencies: []
references:
  - elaboration/03-API-INTEGRATION-GUIDE.md
parent_task_id: PF-2
priority: high
ordinal: 19000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Generate a time-limited email verification token on registration, send verification email via SendGrid, implement GET /api/auth/verify?token= endpoint to activate account.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Verification token (UUID) generated on register and stored in Redis (TTL 24h)
- [ ] #2 GET /api/auth/verify?token= validates token, sets email_verified=TRUE, deletes token from Redis
- [ ] #3 Invalid or expired token returns 400
- [ ] #4 With SENDGRID_API_KEY set: sends HTML email with branded verify button
- [ ] #5 Without SENDGRID_API_KEY: logs verification URL to console (dev mode)
- [ ] #6 migration 008 adds email_verified BOOLEAN DEFAULT FALSE column to users table
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 Token is single-use — second verification attempt with same token returns 400
<!-- DOD:END -->
