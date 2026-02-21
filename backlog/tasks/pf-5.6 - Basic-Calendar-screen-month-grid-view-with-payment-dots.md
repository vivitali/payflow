---
id: PF-5.6
title: Basic Calendar screen (month grid view with payment dots)
status: Done
assignee: []
created_date: '2026-02-21 04:06'
updated_date: '2026-02-21 18:58'
labels:
  - frontend
  - calendar
milestone: m-0
dependencies: []
references:
  - elaboration/06-UX-UI-DESIGN-CONCEPT.md
parent_task_id: PF-5
priority: high
ordinal: 32000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the Calendar screen with a month grid view. Fetch data from GET /api/payments/calendar and render colored dots on days with due payments. Support month swiping. Tap on date to show payment summary (placeholder for Week 2 bottom sheet).
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
CalendarScreen uses react-native-calendars Calendar with multi-dot marking (dots colored by urgency). Month navigation triggers API refetch. Monthly summary bar shows total due, paid count, overdue count. Tapping a date filters the payment list below the calendar.
<!-- SECTION:FINAL_SUMMARY:END -->
