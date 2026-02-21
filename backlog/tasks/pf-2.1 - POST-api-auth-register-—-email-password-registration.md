---
id: PF-2.1
title: POST /api/auth/register — email/password registration
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 05:07'
labels:
  - backend
  - auth
milestone: m-0
dependencies: []
parent_task_id: PF-2
priority: high
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement registration endpoint: validate email format, hash password with bcrypt (salt=12), create user record, return 201 with user data. Reject duplicate emails with 409.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 POST /api/auth/register validates email format and minimum 8-char password
- [ ] #2 Duplicate email returns 409 with descriptive message
- [ ] #3 Password hashed with bcrypt at salt rounds=12
- [ ] #4 User row created in users table
- [ ] #5 Email verification token generated and stored in Redis (TTL 24h)
- [ ] #6 Verification email sent via SendGrid; link logged to console when SENDGRID_API_KEY not set
- [ ] #7 Returns 201 with { user: { id, email, firstName, lastName, emailVerified, createdAt } }
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 No raw password stored anywhere
- [ ] #2 Response never includes password_hash
<!-- DOD:END -->
