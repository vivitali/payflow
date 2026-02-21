---
id: PF-6.2
title: Notification scheduler cron job
status: To Do
assignee: []
created_date: '2026-02-21 04:06'
updated_date: '2026-02-21 04:09'
labels:
  - backend
  - notifications
  - cron
milestone: m-1
dependencies: []
references:
  - elaboration/04-FEATURE-SPECIFICATIONS.md
parent_task_id: PF-6
priority: high
ordinal: 34000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement hourly cron job that checks upcoming payment due dates and sends FCM notifications at the correct intervals: 7 days before, 3 days before, 1 day before, day-of, and 1 day after (overdue). Respect user notification preferences.
<!-- SECTION:DESCRIPTION:END -->
