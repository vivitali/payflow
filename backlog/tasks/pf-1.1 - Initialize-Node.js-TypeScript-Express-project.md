---
id: PF-1.1
title: Initialize Node.js/TypeScript/Express project
status: Done
assignee: []
created_date: '2026-02-21 04:05'
updated_date: '2026-02-21 04:47'
labels:
  - backend
  - infrastructure
milestone: m-0
dependencies: []
parent_task_id: PF-1
priority: high
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Set up the Node.js backend project with TypeScript, Express, ESLint/Prettier, environment config (.env), Git hooks, and a Dockerfile for containerization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 package.json has all required runtime and dev dependencies
- [ ] #2 tsconfig.json targets ES2022, strict mode, commonjs output to dist/
- [ ] #3 tsconfig.scripts.json covers scripts/ for ESLint
- [ ] #4 .eslintrc.json uses @typescript-eslint/recommended + prettier
- [ ] #5 .prettierrc configured (singleQuote, trailingComma, printWidth 100)
- [ ] #6 .env.example documents all required env vars with placeholders
- [ ] #7 Dockerfile uses multi-stage build, non-root user, exposes port 3000
- [ ] #8 npm run dev, build, start, migrate, lint scripts all defined
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 npm install completes without errors
- [ ] #2 npm run build produces dist/ with no TypeScript errors
- [ ] #3 npm run lint produces no errors
<!-- DOD:END -->
