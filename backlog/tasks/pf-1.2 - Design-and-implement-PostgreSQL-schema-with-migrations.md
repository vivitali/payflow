---
id: PF-1.2
title: Design and implement PostgreSQL schema with migrations
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 04:47'
labels:
  - backend
  - database
milestone: m-0
dependencies: []
references:
  - elaboration/02-TECHNICAL-ARCHITECTURE.md
parent_task_id: PF-1
priority: high
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Create database migrations for all tables: users, accounts, credit_cards, payments, transactions, notifications, and user_preferences. Include indexes and foreign key constraints per the technical architecture spec.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 migrations/001_create_users.sql — users table + idx_users_email + idx_users_is_active
- [ ] #2 migrations/002_create_accounts.sql — accounts table + idx_accounts_user_id + idx_accounts_plaid_item_id
- [ ] #3 migrations/003_create_credit_cards.sql — credit_cards table
- [ ] #4 migrations/004_create_payments.sql — payments table + 4 indexes including composite (user_id, due_date)
- [ ] #5 migrations/005_create_transactions.sql — transactions table + 3 indexes
- [ ] #6 migrations/006_create_notifications.sql — notifications table + 2 indexes
- [ ] #7 migrations/007_create_user_preferences.sql — user_preferences table
- [ ] #8 scripts/migrate.ts auto-creates schema_migrations table and is idempotent
- [ ] #9 npm run migrate applies all 7 migrations in filename order
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All 7 tables exist in database after running migrations
- [ ] #2 All indexes exist and match elaboration/02-TECHNICAL-ARCHITECTURE.md exactly
- [ ] #3 Re-running migrate skips already-applied migrations without errors
<!-- DOD:END -->
