---
id: PF-5.2
title: 'Configure state management, Axios API client, and AsyncStorage'
status: Done
assignee: []
created_date: '2026-02-21 04:06'
updated_date: '2026-02-21 18:58'
labels:
  - frontend
  - setup
milestone: m-0
dependencies: []
parent_task_id: PF-5
priority: high
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Set up Redux Toolkit or Zustand store with auth and cards slices, configure Axios instance with base URL, JWT interceptor for token refresh, and AsyncStorage helpers for persisting tokens and preferences.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Zustand stores: authStore (login/logout/hydrate with AsyncStorage persistence) and cardsStore (fetch/add/remove). Axios instance in src/services/api.ts with request interceptor (attach Bearer token) and response interceptor (401 → refresh token rotation, queued retry). paymentService, cardService, authService wrap all API calls.
<!-- SECTION:FINAL_SUMMARY:END -->
