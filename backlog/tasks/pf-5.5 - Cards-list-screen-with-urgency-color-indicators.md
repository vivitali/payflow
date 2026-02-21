---
id: PF-5.5
title: Cards list screen with urgency color indicators
status: Done
assignee: []
created_date: '2026-02-21 04:06'
updated_date: '2026-02-21 18:58'
labels:
  - frontend
  - cards
milestone: m-0
dependencies: []
references:
  - elaboration/04-FEATURE-SPECIFICATIONS.md
  - elaboration/06-UX-UI-DESIGN-CONCEPT.md
parent_task_id: PF-5
priority: high
ordinal: 31000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the Cards list screen showing all user cards with urgency color coding: red (≤3 days), orange (≤7 days), green (paid/safe). Each card shows nickname, bank, due date countdown, and minimum payment amount.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
CardsScreen FlatList with urgency color bars (red = overdue/urgent, orange = soon, green = upcoming), badge label (Due today/tomorrow/in Nd/Overdue), card name, issuer, minimum payment, and due date. FAB opens AddCardScreen modal. Delete with confirmation dialog.
<!-- SECTION:FINAL_SUMMARY:END -->
