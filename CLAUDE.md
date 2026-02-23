
<!-- BACKLOG.MD MCP GUIDELINES START -->

<CRITICAL_INSTRUCTION>

## BACKLOG WORKFLOW INSTRUCTIONS

This project uses Backlog.md MCP for all task and project management activities.

**CRITICAL GUIDANCE**

- If your client supports MCP resources, read `backlog://workflow/overview` to understand when and how to use Backlog for this project.
- If your client only supports tools or the above request fails, call `backlog.get_workflow_overview()` tool to load the tool-oriented overview (it lists the matching guide tools).

- **First time working here?** Read the overview resource IMMEDIATELY to learn the workflow
- **Already familiar?** You should have the overview cached ("## Backlog.md Overview (MCP)")
- **When to read it**: BEFORE creating tasks, or when you're unsure whether to track work

These guides cover:
- Decision framework for when to create tasks
- Search-first workflow to avoid duplicates
- Links to detailed guides for task creation, execution, and finalization
- MCP tools reference

You MUST read the overview resource to understand the complete workflow. The information is NOT summarized here.

</CRITICAL_INSTRUCTION>

<!-- BACKLOG.MD MCP GUIDELINES END -->

## Project: PayFlow API

### Stack
- **Runtime:** Node.js 20, TypeScript (strict, ES2022, commonjs)
- **Framework:** Express 4 + helmet, cors, compression, express-async-errors
- **Database:** PostgreSQL 16 — `pg` Pool (max 20), parameterised queries only
- **Cache:** Redis 7 — `ioredis`, helpers in `src/config/redis.ts`
- **Auth:** Custom JWT (15 min access) + UUID refresh tokens in Redis (7 days, rotated on use)
- **Email:** SendGrid (`@sendgrid/mail`) — falls back to console log when `SENDGRID_API_KEY` unset
- **Validation:** `zod` for env vars and all request bodies
- **Logging:** Winston

### Key conventions
- All routes live in `src/routes/`, controllers in `src/controllers/`, business logic in `src/services/`
- Every protected route uses the `authenticate` middleware from `src/middleware/authenticate.ts`
- `AppError(statusCode, message)` from `src/middleware/errorHandler.ts` for all HTTP errors
- DB results use snake_case row types; responses use camelCase
- Redis cache invalidated on every write; cache keys defined in `CACHE_KEYS` / `CACHE_TTL` in `src/config/redis.ts`
- `npm run build` (tsc) and `npm run lint` (eslint) must pass before marking any task Done

### Migrations
Run with `npm run migrate` (idempotent). Files in `payflow-api/migrations/`, numbered 001–NNN.

| # | Table / change |
|---|---------------|
| 001 | users |
| 002 | accounts |
| 003 | credit_cards |
| 004 | payments |
| 005 | transactions |
| 006 | notifications |
| 007 | user_preferences |
| 008 | users — add email_verified |
| 009 | credit_cards — add is_active, due_day_of_month |

### Completed tasks (m-0)
- **PF-1** Backend infrastructure (Express, pg, ioredis, Winston, docker-compose)
- **PF-2** Auth API — register, login, refresh, logout, email verify (JWT + Redis refresh tokens)
- **PF-3** Credit Card CRUD — create, list (with urgency), get, update, soft-delete (cascades payments)
- **PF-4** Calendar API — monthly calendar + 60-day upcoming, payment seeded on card create

### Migrations
| # | Change |
|---|--------|
| 001 | users |
| 002 | accounts |
| 003 | credit_cards |
| 004 | payments |
| 005 | transactions |
| 006 | notifications |
| 007 | user_preferences |
| 008 | users — email_verified |
| 009 | credit_cards — is_active, due_day_of_month |
| 010 | payments — UNIQUE(credit_card_id, due_date) |

### Cache key shape
| Key | Scope | TTL |
|-----|-------|-----|
| `user:{id}:cards` | list | 3600s |
| `user:{id}:payments:calendar:{YYYY-MM}` | per month | 3600s |
| `user:{id}:payments:upcoming` | next 60d | 1800s |
| `creditcard:{id}:details` | single card | 3600s |
| `auth:refresh:{uuid}` | session | 604800s |
| `auth:verify:{uuid}` | email flow | 86400s |

### API surface so far
| Method | Path | Auth | Notes |
|--------|------|------|-------|
| GET | /health | — | |
| POST | /api/auth/register | — | bcrypt(12), sends verify email |
| POST | /api/auth/login | — | returns accessToken + refreshToken |
| POST | /api/auth/refresh | — | rotates token pair |
| POST | /api/auth/logout | — | deletes refresh token |
| GET | /api/auth/verify | — | ?token= query param |
| POST | /api/credit-cards | JWT | create card + seeds payment record |
| GET | /api/credit-cards | JWT | list with urgency, cached |
| GET | /api/credit-cards/:id | JWT | detail, cached |
| PUT | /api/credit-cards/:id | JWT | partial update, invalidates cache |
| DELETE | /api/credit-cards/:id | JWT | soft delete, cancels pending payments |
| GET | /api/payments/calendar | JWT | ?month=YYYY-MM, cached per month |
| GET | /api/payments/upcoming | JWT | ?days=60, cached |

### Local dev
```bash
cd payflow-api
cp .env.example .env   # fill in values
docker-compose up -d   # postgres + redis
npm run migrate
npm run dev            # http://localhost:3000
```
