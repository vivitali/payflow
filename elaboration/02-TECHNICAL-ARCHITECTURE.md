# PayFlow - Technical Architecture

## 🏗️ System Architecture Overview

PayFlow follows a modern **client-server architecture** with third-party API integration for bank connectivity.

```
┌─────────────────────────────────────────────────────┐
│                   Mobile Apps                       │
│            (iOS & Android - React Native)           │
└─────────────┬───────────────────────┬───────────────┘
              │                       │
              ▼                       ▼
┌─────────────────────┐   ┌──────────────────────────┐
│   PayFlow API       │   │   Authentication         │
│   (Node.js/Express) │   │   Service (Auth0/JWT)    │
└─────────┬───────────┘   └──────────────────────────┘
          │
          ▼
┌──────────────────────────────────────────────────────┐
│              Data Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │ PostgreSQL   │  │    Redis     │  │   S3       │ │
│  │   (Primary)  │  │   (Cache)    │  │ (Documents)│ │
│  └──────────────┘  └──────────────┘  └────────────┘ │
└──────────────────────────────────────────────────────┘
          │
          ▼
┌──────────────────────────────────────────────────────┐
│         Third-Party Integrations                     │
│  ┌──────────────┐  ┌──────────────┐                 │
│  │   Plaid/     │  │  Notification│                 │
│  │   Flinks API │  │  Services    │                 │
│  └──────────────┘  └──────────────┘                 │
└──────────────────────────────────────────────────────┘
```

## 📱 Frontend Architecture (Mobile App)

### Technology Choice: **React Native**

**Why React Native:**
- Single codebase for iOS and Android (cost-effective)
- Fast development cycle
- Native performance for UI components
- Large community and libraries
- Easier to find developers

### App Structure

```
payflow-mobile/
├── src/
│   ├── screens/           # Screen components
│   │   ├── Auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── SignupScreen.tsx
│   │   │   └── OnboardingScreen.tsx
│   │   ├── Calendar/
│   │   │   ├── CalendarView.tsx
│   │   │   ├── DayView.tsx
│   │   │   └── PaymentDetailScreen.tsx
│   │   ├── Accounts/
│   │   │   ├── AccountsListScreen.tsx
│   │   │   ├── AddAccountScreen.tsx
│   │   │   └── AccountDetailScreen.tsx
│   │   ├── Budget/
│   │   │   └── BudgetPlannerScreen.tsx
│   │   └── Settings/
│   │       └── SettingsScreen.tsx
│   ├── components/        # Reusable components
│   │   ├── Calendar/
│   │   │   ├── CalendarDay.tsx
│   │   │   ├── PaymentCard.tsx
│   │   │   └── MonthSelector.tsx
│   │   ├── Common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   └── Forms/
│   │       └── PaymentForm.tsx
│   ├── navigation/        # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── services/          # API calls
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── accounts.ts
│   │   └── payments.ts
│   ├── store/             # State management (Redux/Zustand)
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── accountsSlice.ts
│   │   │   └── paymentsSlice.ts
│   │   └── store.ts
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   │   ├── dateHelpers.ts
│   │   ├── paymentCalculations.ts
│   │   └── formatters.ts
│   ├── constants/         # App constants
│   └── types/             # TypeScript types
└── App.tsx
```

### Key Libraries
- **Navigation:** React Navigation
- **State Management:** Redux Toolkit or Zustand
- **HTTP Client:** Axios
- **Date Handling:** date-fns or Day.js
- **Forms:** React Hook Form
- **UI Components:** React Native Paper or NativeBase
- **Notifications:** React Native Firebase
- **Secure Storage:** react-native-keychain

## 🔧 Backend Architecture (API Server)

### Technology Stack: **Node.js + Express + TypeScript**

### API Structure

```
payflow-api/
├── src/
│   ├── controllers/       # Route handlers
│   │   ├── auth.controller.ts
│   │   ├── accounts.controller.ts
│   │   ├── payments.controller.ts
│   │   └── users.controller.ts
│   ├── services/          # Business logic
│   │   ├── plaid.service.ts
│   │   ├── flinks.service.ts
│   │   ├── payments.service.ts
│   │   └── notifications.service.ts
│   ├── models/            # Database models
│   │   ├── User.model.ts
│   │   ├── Account.model.ts
│   │   ├── Payment.model.ts
│   │   └── Notification.model.ts
│   ├── middleware/        # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   ├── routes/            # API routes
│   │   ├── auth.routes.ts
│   │   ├── accounts.routes.ts
│   │   └── payments.routes.ts
│   ├── utils/             # Utilities
│   │   ├── logger.ts
│   │   ├── encryption.ts
│   │   └── validators.ts
│   ├── config/            # Configuration
│   │   ├── database.ts
│   │   ├── plaid.ts
│   │   └── environment.ts
│   └── types/             # TypeScript types
└── server.ts
```

### Core API Endpoints

#### Authentication
```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # User login
POST   /api/auth/refresh           # Refresh JWT token
POST   /api/auth/logout            # Logout user
POST   /api/auth/reset-password    # Password reset
```

#### Accounts
```
GET    /api/accounts                # Get all user accounts
POST   /api/accounts/connect        # Initialize Plaid Link
POST   /api/accounts/token          # Exchange Plaid public token
GET    /api/accounts/:id            # Get specific account
DELETE /api/accounts/:id            # Disconnect account
POST   /api/accounts/:id/refresh    # Force refresh account data
```

#### Payments
```
GET    /api/payments                 # Get all payments
GET    /api/payments/calendar        # Get calendar view
GET    /api/payments/:id             # Get payment details
PATCH  /api/payments/:id/status      # Update payment status
GET    /api/payments/upcoming        # Get upcoming payments
GET    /api/payments/history         # Get payment history
```

#### Credit Cards
```
GET    /api/credit-cards              # Get all credit cards
GET    /api/credit-cards/:id          # Get credit card details
GET    /api/credit-cards/:id/balance  # Get current balance
```

#### Notifications
```
GET    /api/notifications              # Get user notifications
POST   /api/notifications/settings     # Update notification preferences
POST   /api/notifications/test         # Send test notification
```

#### Users
```
GET    /api/users/profile              # Get user profile
PATCH  /api/users/profile              # Update user profile
GET    /api/users/preferences          # Get user preferences
PATCH  /api/users/preferences          # Update preferences
```

## 💾 Database Schema (PostgreSQL)

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone_number VARCHAR(20),
    timezone VARCHAR(50) DEFAULT 'America/Toronto',
    currency VARCHAR(3) DEFAULT 'CAD',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    is_premium BOOLEAN DEFAULT FALSE,
    premium_expires_at TIMESTAMP
);
```

### Accounts Table
```sql
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    plaid_item_id VARCHAR(255) UNIQUE,
    plaid_access_token TEXT,
    account_id VARCHAR(255),
    institution_name VARCHAR(255),
    account_name VARCHAR(255),
    account_type VARCHAR(50), -- 'checking', 'savings', 'credit_card'
    account_subtype VARCHAR(50),
    mask VARCHAR(10), -- Last 4 digits
    current_balance DECIMAL(12, 2),
    available_balance DECIMAL(12, 2),
    credit_limit DECIMAL(12, 2),
    currency VARCHAR(3) DEFAULT 'CAD',
    is_active BOOLEAN DEFAULT TRUE,
    last_synced_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Credit Cards Table
```sql
CREATE TABLE credit_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    card_name VARCHAR(255),
    issuer VARCHAR(100),
    current_balance DECIMAL(12, 2),
    available_credit DECIMAL(12, 2),
    credit_limit DECIMAL(12, 2),
    minimum_payment DECIMAL(12, 2),
    statement_balance DECIMAL(12, 2),
    next_due_date DATE,
    last_payment_date DATE,
    last_payment_amount DECIMAL(12, 2),
    last_statement_date DATE,
    apr_purchase DECIMAL(5, 2),
    apr_cash_advance DECIMAL(5, 2),
    apr_balance_transfer DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Payments Table
```sql
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    credit_card_id UUID REFERENCES credit_cards(id) ON DELETE CASCADE,
    due_date DATE NOT NULL,
    amount_due DECIMAL(12, 2) NOT NULL,
    minimum_payment DECIMAL(12, 2),
    statement_balance DECIMAL(12, 2),
    amount_paid DECIMAL(12, 2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'paid', 'partial', 'overdue'
    paid_at TIMESTAMP,
    payment_method VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
    plaid_transaction_id VARCHAR(255) UNIQUE,
    amount DECIMAL(12, 2) NOT NULL,
    date DATE NOT NULL,
    description TEXT,
    merchant_name VARCHAR(255),
    category VARCHAR(100),
    transaction_type VARCHAR(50),
    is_pending BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Notifications Table
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    payment_id UUID REFERENCES payments(id) ON DELETE CASCADE,
    type VARCHAR(50), -- 'payment_reminder', 'payment_due', 'payment_overdue'
    title VARCHAR(255),
    message TEXT,
    scheduled_for TIMESTAMP,
    sent_at TIMESTAMP,
    is_sent BOOLEAN DEFAULT FALSE,
    channel VARCHAR(20) DEFAULT 'push', -- 'push', 'email', 'sms'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### User Preferences Table
```sql
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    reminder_days_before INTEGER[] DEFAULT ARRAY[7, 3, 1],
    enable_push_notifications BOOLEAN DEFAULT TRUE,
    enable_email_notifications BOOLEAN DEFAULT TRUE,
    enable_sms_notifications BOOLEAN DEFAULT FALSE,
    notification_time TIME DEFAULT '09:00:00',
    calendar_view VARCHAR(20) DEFAULT 'month', -- 'week', 'month'
    theme VARCHAR(20) DEFAULT 'light',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Indexes for Performance
```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_is_active ON users(is_active);

-- Account queries
CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE INDEX idx_accounts_plaid_item_id ON accounts(plaid_item_id);

-- Payment queries
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_due_date ON payments(due_date);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_user_due_date ON payments(user_id, due_date);

-- Transaction queries
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_account_id ON transactions(account_id);

-- Notification queries
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_scheduled ON notifications(scheduled_for, is_sent);
```

## 🔄 Data Flow

### Account Connection Flow
```
1. User initiates "Connect Account" in app
2. Mobile app requests Plaid Link token from backend
3. Backend generates Plaid Link token → Returns to app
4. App opens Plaid Link UI
5. User authenticates with bank
6. Plaid returns public_token to app
7. App sends public_token to backend
8. Backend exchanges for access_token via Plaid API
9. Backend stores access_token securely
10. Backend fetches account data and liabilities
11. Backend stores account and payment data
12. Backend returns success to app
13. App displays connected accounts
```

### Payment Calendar Data Sync
```
1. App opens or user pulls to refresh
2. App requests calendar data from backend
3. Backend checks Redis cache
   - If cache hit: Return cached data
   - If cache miss: Continue to step 4
4. Backend fetches data from PostgreSQL
5. Backend calls Plaid Liabilities API for latest data
6. Backend updates database with new payment info
7. Backend calculates payment status
8. Backend caches results in Redis (TTL: 1 hour)
9. Backend returns formatted calendar data to app
10. App displays payment calendar
```

### Payment Status Update Flow
```
1. User marks payment as "Paid" in app
2. App sends PATCH request to backend
3. Backend validates user authorization
4. Backend updates payment status in database
5. Backend triggers notification cancellation
6. Backend returns updated payment to app
7. App updates UI with new status
```

## 🔐 Security Architecture

### Authentication Flow (JWT)
```
1. User logs in with email/password
2. Backend validates credentials
3. Backend generates JWT access token (15 min expiry)
4. Backend generates refresh token (7 days expiry)
5. Backend returns both tokens
6. App stores tokens in secure storage (Keychain/Keystore)
7. App includes access token in Authorization header for API calls
8. When access token expires, app uses refresh token to get new access token
```

### Data Encryption
- **In Transit:** TLS 1.3 for all API communication
- **At Rest:** AES-256 encryption for sensitive data
- **Plaid Tokens:** Encrypted before storage in database
- **User Passwords:** bcrypt hashing with salt rounds = 12

### Security Best Practices
- Rate limiting on all API endpoints (100 requests/15 min per user)
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- XSS protection
- CORS configuration
- Security headers (Helmet.js)
- Regular dependency updates
- Secrets management (environment variables, AWS Secrets Manager)

## 📊 Caching Strategy (Redis)

### Cache Keys
```
user:{userId}:accounts           # TTL: 1 hour
user:{userId}:payments:calendar  # TTL: 1 hour
user:{userId}:payments:upcoming  # TTL: 30 minutes
creditcard:{cardId}:details      # TTL: 1 hour
plaid:item:{itemId}:data         # TTL: 6 hours
```

### Cache Invalidation
- On account connection: Clear user accounts cache
- On payment update: Clear user payments cache
- On manual refresh: Clear all user-related caches

## 🔔 Notification System

### Push Notifications (Firebase Cloud Messaging)
```
┌─────────────────┐
│  Cron Job       │ (Runs every hour)
│  (Check Due     │
│   Payments)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Query Payments │
│  Due Soon       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Create         │
│  Notification   │
│  Records        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Send via FCM   │
│  to Mobile App  │
└─────────────────┘
```

### Notification Types
1. **Payment Reminder** (7 days before)
2. **Payment Due Soon** (3 days before)
3. **Payment Due Today** (same day)
4. **Payment Overdue** (1 day after)

## 🚀 Deployment Architecture

> **Note:** The architecture below describes the target production setup (Phase 3).
> For MVP and growth-phase hosting options with cost comparisons, see the
> **Technology Alternatives & Cost Comparison** section at the bottom of this document.

### Infrastructure (AWS — Phase 3 Production)

```
┌─────────────────────────────────────────────────┐
│                  CloudFront CDN                 │
│              (Static Assets)                    │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│           Application Load Balancer            │
└──────────────────┬──────────────────────────────┘
                   │
      ┌────────────┴────────────┐
      ▼                         ▼
┌─────────────┐         ┌─────────────┐
│   ECS       │         │   ECS       │
│  Instance   │         │  Instance   │
│  (API 1)    │         │  (API 2)    │
└─────────────┘         └─────────────┘
      │                         │
      └────────────┬────────────┘
                   ▼
┌──────────────────────────────────────────────────┐
│              RDS PostgreSQL                      │
│              (Multi-AZ)                          │
└──────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────┐
│              ElastiCache Redis                   │
└──────────────────────────────────────────────────┘
```

### Environment Variables
```env
# Server
NODE_ENV=production
PORT=3000
API_VERSION=v1

# Database
DB_HOST=payflow-db.xxxxx.rds.amazonaws.com
DB_PORT=5432
DB_NAME=payflow_production
DB_USER=payflow_admin
DB_PASSWORD=[ENCRYPTED]

# Redis
REDIS_HOST=payflow-cache.xxxxx.cache.amazonaws.com
REDIS_PORT=6379

# Plaid
PLAID_CLIENT_ID=[SECRET]
PLAID_SECRET=[SECRET]
PLAID_ENV=production

# Flinks (Backup)
FLINKS_API_KEY=[SECRET]
FLINKS_CUSTOMER_ID=[SECRET]

# JWT
JWT_SECRET=[SECRET]
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Firebase
FIREBASE_PROJECT_ID=[SECRET]
FIREBASE_PRIVATE_KEY=[SECRET]
FIREBASE_CLIENT_EMAIL=[SECRET]

# AWS
AWS_REGION=ca-central-1
AWS_ACCESS_KEY_ID=[SECRET]
AWS_SECRET_ACCESS_KEY=[SECRET]
S3_BUCKET=payflow-documents
```

## 📈 Performance Optimization

### Backend Optimization
- Database connection pooling (max 20 connections)
- Query optimization with proper indexes
- Redis caching for frequently accessed data
- Compression middleware (gzip)
- Response pagination (limit 50 items per page)
- Async/await for non-blocking operations

### Frontend Optimization
- Lazy loading of screens
- Image optimization and caching
- Debounced API calls
- Local state for immediate UI updates
- Optimistic UI updates

## 🧪 Testing Strategy

### Backend Testing
- **Unit Tests:** Jest (80% code coverage target)
- **Integration Tests:** Supertest
- **API Tests:** Postman/Newman
- **Load Tests:** k6 or Artillery

### Frontend Testing
- **Unit Tests:** Jest + React Testing Library
- **Component Tests:** Storybook
- **E2E Tests:** Detox
- **Manual Testing:** TestFlight (iOS), Google Play Internal Testing (Android)

## 📊 Monitoring & Logging

### Application Monitoring
- **APM:** New Relic or Datadog
- **Error Tracking:** Sentry
- **Logging:** Winston + CloudWatch Logs
- **Uptime Monitoring:** Pingdom or UptimeRobot

### Metrics to Track
- API response times (p50, p95, p99)
- Error rates by endpoint
- Database query performance
- Cache hit/miss ratio
- Active user sessions
- Plaid API success rate

## 💡 Technology Alternatives & Cost Comparison

### Authentication: Custom JWT vs. Managed Service

**Current choice:** Custom JWT (implemented in `payflow-api`)

| Option | Cost | Pros | Cons | Verdict |
|--------|------|------|------|---------|
| **Custom JWT** (current) | $0 | Full control, no vendor lock-in | Must build: refresh rotation, password reset, rate limiting, device sessions | Good for scale |
| **Clerk** | Free ≤10k MAU, then ~$25/mo | Auth UI + social logins + device management out of the box | Vendor dependency | **Recommended for MVP** |
| **Auth0** | Free ≤7,500 MAU, then ~$23/mo | Battle-tested, great docs | More complex than Clerk | Alternative |
| **Supabase Auth** | Free tier, $25/mo (Pro) | Bundled with Postgres hosting | Ties you to Supabase infra | Only if using Supabase DB |

**Decision:** Keep custom JWT for MVP since it is already implemented and avoids vendor lock-in. Revisit if auth features (social login, MFA) are added in Phase 2.

---

### Redis: Self-Hosted vs. Serverless

**Current choice:** Self-hosted Redis (docker-compose locally, ElastiCache in production)

| Option | Cost (MVP) | Cost (1k users) | Pros | Cons |
|--------|-----------|-----------------|------|------|
| **ElastiCache cache.t4g.micro** | ~$12/mo | ~$25/mo | AWS-native, low latency | Always-on cost, needs VPC setup |
| **Upstash** | Free ≤10k req/day, then $0.20/100k req | ~$2-8/mo | Serverless, pay-per-use, REST API | Slight latency vs same-region Redis |
| **Railway Redis** | $0 (hobby), $5/mo (pro) | $5/mo | Simple, bundled with app hosting | Less control than ElastiCache |

**Decision:** Use **Upstash** for MVP (near-free at low volume), migrate to ElastiCache when monthly active users exceed 5,000.

---

### Infrastructure Hosting: MVP vs. Production

The original architecture specifies AWS ECS + RDS + ElastiCache which is correct for production scale but costs **$200-500+/month** before a single paying user exists.

#### Phase 1 — MVP (0 → ~500 users) · Target: <$30/month

| Service | Provider | Config | Monthly Cost |
|---------|----------|--------|-------------|
| API server | **Railway** or **Render** | 512MB RAM, shared CPU | $5-10 |
| PostgreSQL | **Railway** or **Render** managed | 1GB storage | $5-10 |
| Redis | **Upstash** | Serverless | $0-3 |
| File storage | **Cloudflare R2** | 10GB, pay-per-use | ~$0-1 |
| SSL / CDN | **Cloudflare** free tier | — | $0 |
| **Total** | | | **~$10-24/month** |

Railway and Render both support Docker deployments and managed Postgres. No VPC configuration needed. Deployments are triggered by git push.

```
MVP Deployment (Railway)
┌─────────────────────────────────────┐
│  Railway Project                    │
│  ┌──────────┐  ┌──────────────────┐ │
│  │ API      │  │ PostgreSQL       │ │
│  │ (Docker) │  │ (managed)        │ │
│  └──────────┘  └──────────────────┘ │
└─────────────────────────────────────┘
       +
┌─────────────────────────────────────┐
│  Upstash (Redis serverless)         │
└─────────────────────────────────────┘
```

#### Phase 2 — Growth (500 → 5,000 users) · Target: $50-150/month

| Service | Provider | Config | Monthly Cost |
|---------|----------|--------|-------------|
| API server | **Fly.io** or **Railway Pro** | 1GB RAM, 2 replicas | $20-40 |
| PostgreSQL | **Neon** or **Railway** | 10GB, auto-scale | $19-30 |
| Redis | **Upstash** or **Fly.io Redis** | — | $5-15 |
| Storage | **Cloudflare R2** | 50GB | $1-3 |
| **Total** | | | **~$45-88/month** |

#### Phase 3 — Production (5,000+ users) · AWS stack

Matches the original architecture document (ECS + RDS Multi-AZ + ElastiCache). Estimated $250-600/month depending on instance sizes.

---

### Monitoring: Paid vs. Free Tier

| Tool | Free Tier | Paid | Recommendation |
|------|-----------|------|---------------|
| **Sentry** (errors) | 5k errors/mo | $26/mo | Use free tier through MVP |
| **UptimeRobot** (uptime) | 50 monitors, 5min intervals | $7/mo | Free tier sufficient |
| **Datadog / New Relic** | 1 host free | $20+/host/mo | Skip until Phase 2 |
| **Railway built-in metrics** | Included | — | Sufficient for Phase 1 |

---

### Recommended Stack by Phase

| Component | Phase 1 (MVP) | Phase 2 (Growth) | Phase 3 (Production) |
|-----------|--------------|-----------------|---------------------|
| **Hosting** | Railway / Render | Fly.io | AWS ECS |
| **Database** | Railway Postgres | Neon / Railway | AWS RDS Multi-AZ |
| **Cache** | Upstash | Upstash / Fly Redis | AWS ElastiCache |
| **Storage** | Cloudflare R2 | Cloudflare R2 | AWS S3 |
| **Auth** | Custom JWT | Custom JWT | Custom JWT |
| **Monthly cost** | **~$15-25** | **~$50-90** | **~$250-600** |

---

*Last Updated: February 20, 2026*
*Version: 1.1*
