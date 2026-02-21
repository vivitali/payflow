---
id: PF-5.4
title: Add Card form screen (required + optional fields)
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
  - elaboration/06-UX-UI-DESIGN-CONCEPT.md
parent_task_id: PF-5
priority: high
ordinal: 30000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the Add Card form screen with required fields (nickname, bank, due_date) and optional fields (minimum_payment, current_balance, credit_limit, interest_rate). Include input validation and connect to POST /api/credit-cards.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
AddCardScreen (modal sheet) has required fields (cardName, issuer from Canadian bank picker, dueDay 1–28, currentBalance, creditLimit) and collapsible optional section (minimumPayment, statementBalance). Submits to POST /api/credit-cards, adds returned card to cardsStore.
<!-- SECTION:FINAL_SUMMARY:END -->
