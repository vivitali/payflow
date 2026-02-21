# PayFlow - Feature Specifications

## 📋 Feature Overview

This document provides detailed specifications for each feature in the PayFlow app.

---

## 🔐 Feature 1: User Authentication & Onboarding

### 1.1 User Registration

**User Story:**
> As a new user, I want to create an account so that I can start tracking my bill payments.

**Acceptance Criteria:**
- User can register with email and password
- Password must be at least 8 characters with 1 uppercase, 1 number
- Email verification sent upon registration
- User profile created with default preferences
- User redirected to onboarding flow after successful registration

**UI Screens:**
1. **Welcome Screen**
   - App logo and tagline
   - "Get Started" button → Registration
   - "Already have an account?" → Login

2. **Registration Form**
   - Email input (with validation)
   - Password input (with strength indicator)
   - Confirm password input
   - Terms & Privacy checkbox
   - "Create Account" button
   - Social sign-in options (Google, Apple) - Phase 2

3. **Email Verification**
   - Confirmation message
   - "Resend Email" option
   - "Continue" button (enabled after verification)

**API Endpoints:**
```
POST /api/auth/register
POST /api/auth/verify-email
POST /api/auth/resend-verification
```

**Database Fields:**
```sql
users table:
- email (unique, validated)
- password_hash (bcrypt)
- email_verified (boolean, default false)
- verification_token (UUID)
- created_at, updated_at
```

---

### 1.2 User Login

**User Story:**
> As a returning user, I want to log in securely so that I can access my payment calendar.

**Acceptance Criteria:**
- User can log in with email and password
- Biometric login available after first successful login (Face ID/Touch ID)
- "Remember Me" option for 30-day sessions
- Invalid credentials show clear error messages
- Account locked after 5 failed attempts (unlock via email)

**UI Screens:**
1. **Login Screen**
   - Email input
   - Password input (with show/hide toggle)
   - "Remember Me" checkbox
   - "Forgot Password?" link
   - "Log In" button
   - Biometric login icon (if enabled)

**API Endpoints:**
```
POST /api/auth/login
POST /api/auth/refresh-token
POST /api/auth/logout
```

**Security Features:**
- JWT tokens (15-minute access, 7-day refresh)
- Rate limiting (5 attempts per 15 minutes)
- Secure storage of tokens (Keychain/Keystore)

---

### 1.3 Onboarding Flow

**User Story:**
> As a new user, I want a guided setup so that I can quickly start using the app.

**Onboarding Steps:**

**Step 1: Welcome & Value Proposition**
- Carousel with 3 slides explaining key benefits
- "Never miss a payment again"
- "See all your bills in one place"
- "Track minimum vs. full payments"

**Step 2: Notification Permissions**
- Request push notification permission
- Explain why notifications are important
- Option to enable/skip (can change later)

**Step 3: Connect First Account**
- "Let's connect your first credit card"
- Bank selection interface (Plaid Link)
- Option to skip and add manually later

**Step 4: Setup Complete**
- Success message
- "View Payment Calendar" button
- Takes user to main calendar view

**API Endpoints:**
```
PATCH /api/users/onboarding-complete
```

---

## 💳 Feature 2: Account Connection

### 2.1 Connect Bank Account via Plaid

**User Story:**
> As a user, I want to connect my bank account so that my payment information is automatically synced.

**Acceptance Criteria:**
- User can initiate connection from "Add Account" screen
- Plaid Link opens with Canadian banks
- User authenticates with their bank
- Account appears in "Accounts" list within 10 seconds
- Initial payment data loads automatically
- Connection status clearly displayed

**UI Flow:**

1. **Accounts List Screen**
   - List of connected accounts (cards)
   - Each card shows: Bank logo, Account name, Last 4 digits, Last synced time
   - "+" Add Account button (FAB - Floating Action Button)

2. **Add Account Screen**
   - "Connect via Bank" button → Opens Plaid Link
   - "Add Manually" button → Manual entry form
   - "Supported Banks" list

3. **Plaid Link Modal**
   - Native Plaid interface
   - Institution search
   - Credential entry
   - Multi-factor authentication (if required)
   - Account selection

4. **Connection Success**
   - Success animation
   - "Syncing your accounts..." loading state
   - Automatic redirect to Accounts List

**API Endpoints:**
```
POST /api/accounts/link-token      # Create Plaid Link token
POST /api/accounts/exchange-token  # Exchange public token
GET  /api/accounts                 # List all accounts
DELETE /api/accounts/:id           # Disconnect account
```

**Data Synced:**
- Account name and institution
- Account type (credit card, checking, savings)
- Current balance and available credit
- Credit limit (for credit cards)
- Last 4 digits of account number
- Payment due dates and amounts

---

### 2.2 Manual Account Entry

**User Story:**
> As a user with an unsupported bank, I want to manually add my account so that I can still track payments.

**Acceptance Criteria:**
- User can enter account details manually
- Required fields validated before submission
- Manual accounts marked with "Manual" badge
- User can edit manual account details anytime
- Manual accounts require manual payment updates

**UI Screen: Manual Entry Form**

Fields:
1. **Bank/Institution Name** (dropdown + custom entry)
   - Pre-populated list of major banks
   - "Other" option for custom entry

2. **Account Type**
   - Credit Card
   - Utility Bill
   - Subscription
   - Loan
   - Other

3. **Account Name** (e.g., "TD Visa Infinite")

4. **Payment Details**
   - Due Date (monthly recurring)
   - Typical Amount or Minimum Payment
   - Statement Balance (optional)

5. **Reminder Settings**
   - Days before to remind (7, 3, 1)

**API Endpoints:**
```
POST /api/accounts/manual      # Create manual account
PATCH /api/accounts/:id        # Update manual account
```

**Database Fields:**
```sql
accounts table additional fields:
- is_manual (boolean)
- manual_due_date (integer 1-31)
- manual_amount (decimal)
```

---

## 📅 Feature 3: Payment Calendar

### 3.1 Monthly Calendar View

**User Story:**
> As a user, I want to see all my upcoming payments in a calendar so that I can plan my month.

**Acceptance Criteria:**
- Calendar displays current month by default
- Each day shows payment icons/indicators
- Tapping a day shows payment details
- Different colors for payment status (pending, paid, overdue)
- Swipe left/right to change months
- Today's date highlighted
- Total amount due this month displayed at top

**UI Components:**

**Calendar Header:**
```
┌──────────────────────────────────────┐
│  ◀  January 2026  ▶                 │
│  Total Due: $2,450  |  3 Payments    │
└──────────────────────────────────────┘
```

**Calendar Grid:**
```
┌────────────────────────────────────────┐
│ Sun  Mon  Tue  Wed  Thu  Fri  Sat     │
├────────────────────────────────────────┤
│          1    2    3    4    5         │
│                         💳$50          │
│  6    7    8    9    10   11   12      │
│            💳$120                       │
│  13   14   15🎯 16   17   18   19      │
│       💳$350                            │
│  20   21   22   23   24   25   26      │
│       💳$75                             │
│  27   28   29   30   31                │
└────────────────────────────────────────┘

Legend:
💳 = Payment due
🎯 = Today
✅ = Paid
⚠️ = Overdue
```

**Payment Indicators:**
- Green dot = Paid
- Yellow dot = Pending (not yet due)
- Red dot = Overdue
- Amount shown below icon
- Multiple payments on same day stacked

**API Endpoints:**
```
GET /api/payments/calendar?month=2026-01
GET /api/payments/calendar?start=2026-01-01&end=2026-01-31
```

**Response Format:**
```json
{
  "month": "2026-01",
  "totalDue": 2450.00,
  "paymentCount": 3,
  "payments": [
    {
      "id": "uuid",
      "date": "2026-01-05",
      "cardName": "TD Visa",
      "amount": 50.00,
      "minimumPayment": 50.00,
      "statementBalance": 450.00,
      "status": "pending",
      "icon": "💳",
      "color": "#FFA500"
    }
  ]
}
```

---

### 3.2 Payment Detail View

**User Story:**
> As a user, I want to see detailed information about a payment so that I know how much to pay and when.

**UI Screen: Payment Detail Bottom Sheet**

Triggered by: Tapping a payment in calendar

**Content:**
```
┌─────────────────────────────────────┐
│  TD Visa Infinite                   │
│  •••• 1234                          │
├─────────────────────────────────────┤
│  Due Date                           │
│  January 15, 2026 (5 days)         │
├─────────────────────────────────────┤
│  Payment Options                    │
│  ┌──────────────────────────────┐  │
│  │ Minimum Payment              │  │
│  │ $50.00                       │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │ Full Statement Balance       │  │
│  │ $450.00                      │  │
│  │ 💡 Save $8.50 in interest    │  │
│  └──────────────────────────────┘  │
├─────────────────────────────────────┤
│  Current Balance: $475.23           │
│  Available Credit: $4,524.77        │
│  Credit Limit: $5,000.00            │
├─────────────────────────────────────┤
│  Last Payment                       │
│  $125.00 on Dec 20, 2025           │
├─────────────────────────────────────┤
│  [ Mark as Paid ]                   │
│  [ View Transactions ]              │
└─────────────────────────────────────┘
```

**Features:**
- Interest savings calculation (if paying full vs. minimum)
- Quick actions (Mark as Paid, View Transactions)
- Payment history link
- Edit payment button (for manual entries)

**API Endpoints:**
```
GET /api/payments/:id
PATCH /api/payments/:id/status
```

---

### 3.3 List View (Alternative to Calendar)

**User Story:**
> As a user, I want to see my payments in a list format so that I can quickly scan upcoming due dates.

**UI Screen: Payments List**

```
┌─────────────────────────────────────┐
│  Upcoming Payments                  │
├─────────────────────────────────────┤
│  TODAY                              │
│  ┌───────────────────────────────┐ │
│  │ TD Visa          Due Today    │ │
│  │ Minimum: $50     •••• 1234    │ │
│  │ [✓ Mark Paid]                 │ │
│  └───────────────────────────────┘ │
├─────────────────────────────────────┤
│  THIS WEEK                          │
│  ┌───────────────────────────────┐ │
│  │ CIBC Mastercard  Jan 18       │ │
│  │ Minimum: $120    •••• 5678    │ │
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ Scotiabank Visa  Jan 20       │ │
│  │ Minimum: $75     •••• 9012    │ │
│  └───────────────────────────────┘ │
├─────────────────────────────────────┤
│  LATER                              │
│  ┌───────────────────────────────┐ │
│  │ PC Financial     Jan 28       │ │
│  │ Minimum: $35     •••• 3456    │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Sections:**
- Overdue (red)
- Today (orange)
- This Week (yellow)
- Later (gray)

**API Endpoints:**
```
GET /api/payments/upcoming?days=30
```

---

## 🔔 Feature 4: Smart Notifications

### 4.1 Payment Reminders

**User Story:**
> As a user, I want to receive reminders before my payments are due so that I never miss a payment.

**Notification Types:**

**1. Week Before (7 days)**
```
Title: Payment Coming Up
Body: Your TD Visa payment of $50 is due on Jan 15
Action: Tap to view details
```

**2. Three Days Before**
```
Title: Payment Due Soon
Body: Don't forget! TD Visa payment due in 3 days ($50 minimum)
Action: Mark as Paid | View Details
```

**3. Day Before**
```
Title: Payment Due Tomorrow
Body: TD Visa payment of $50 is due tomorrow
Action: Pay Now | Mark as Paid
```

**4. Day Of**
```
Title: Payment Due Today
Body: Your TD Visa payment is due today ($50 minimum)
Action: Pay Now
```

**5. Overdue (1 day after)**
```
Title: Missed Payment
Body: Your TD Visa payment is now overdue. Avoid late fees!
Action: Mark as Paid | View Details
```

**Notification Settings (Customizable):**
```
┌─────────────────────────────────────┐
│  Notification Preferences           │
├─────────────────────────────────────┤
│  Reminder Schedule                  │
│  ☑ 7 days before                    │
│  ☑ 3 days before                    │
│  ☑ 1 day before                     │
│  ☑ On due date                      │
│  ☑ 1 day after (if unpaid)          │
├─────────────────────────────────────┤
│  Notification Time                  │
│  9:00 AM ▼                          │
├─────────────────────────────────────┤
│  Channels                           │
│  ☑ Push Notifications               │
│  ☑ Email                            │
│  ☐ SMS (Premium)                    │
└─────────────────────────────────────┘
```

**API Endpoints:**
```
GET /api/notifications/settings
PATCH /api/notifications/settings
POST /api/notifications/test  # Send test notification
```

**Database Schema:**
```sql
CREATE TABLE scheduled_notifications (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    payment_id UUID REFERENCES payments(id),
    type VARCHAR(50), -- '7_day', '3_day', '1_day', 'due_date', 'overdue'
    scheduled_for TIMESTAMP,
    sent_at TIMESTAMP,
    is_sent BOOLEAN DEFAULT false,
    channel VARCHAR(20) -- 'push', 'email', 'sms'
);
```

**Cron Job Implementation:**
```typescript
// Runs every hour
async function schedulePaymentReminders() {
  // Find payments due within next 7 days
  const upcomingPayments = await getUpcomingPayments(7);

  for (const payment of upcomingPayments) {
    const user = await getUser(payment.user_id);
    const settings = await getUserNotificationSettings(user.id);

    // Schedule notifications based on user preferences
    if (settings.remind_7_days && daysUntilDue === 7) {
      await scheduleNotification(user, payment, '7_day');
    }
    if (settings.remind_3_days && daysUntilDue === 3) {
      await scheduleNotification(user, payment, '3_day');
    }
    // ... etc
  }
}
```

---

## 📊 Feature 5: Payment Tracking & History

### 5.1 Mark Payment as Paid

**User Story:**
> As a user, I want to mark a payment as paid so that I can track which bills I've completed.

**Acceptance Criteria:**
- User can mark payment as "Paid" from calendar or detail view
- Option to enter exact amount paid
- Option to enter payment date
- Paid status updates immediately in UI
- Scheduled notifications cancelled for paid payments
- Payment appears in payment history

**UI Flow:**

**Quick Mark (from calendar):**
- Long press on payment → Quick action menu
- "Mark as Paid" option
- Confirmation toast: "TD Visa payment marked as paid"

**Detailed Mark (from detail view):**
```
┌─────────────────────────────────────┐
│  Mark Payment as Paid               │
├─────────────────────────────────────┤
│  Amount Paid                        │
│  $ [_450.00______]                  │
│  ◉ Minimum ($50)                    │
│  ○ Full Balance ($450)              │
│  ○ Custom Amount                    │
├─────────────────────────────────────┤
│  Payment Date                       │
│  [Jan 15, 2026 ▼]                  │
├─────────────────────────────────────┤
│  Payment Method (optional)          │
│  ○ Online Banking                   │
│  ○ Auto-Pay                         │
│  ○ Phone                            │
│  ○ Other                            │
├─────────────────────────────────────┤
│  [ Cancel ]    [ Mark as Paid ]     │
└─────────────────────────────────────┘
```

**API Endpoints:**
```
PATCH /api/payments/:id/paid
POST /api/payments/:id/mark-paid
```

**Request Body:**
```json
{
  "amountPaid": 450.00,
  "paidAt": "2026-01-15T10:30:00Z",
  "paymentMethod": "online_banking",
  "notes": "Paid via TD app"
}
```

---

### 5.2 Payment History

**User Story:**
> As a user, I want to see my payment history so that I can review past payments.

**UI Screen: Payment History**

```
┌─────────────────────────────────────┐
│  Payment History                    │
│  [All ▼] [2026 ▼] [TD Visa ▼]     │
├─────────────────────────────────────┤
│  January 2026                       │
│  ┌───────────────────────────────┐ │
│  │ ✅ TD Visa                    │ │
│  │ $450.00  •  Jan 15, 2026      │ │
│  │ Full payment (saved $8.50)    │ │
│  └───────────────────────────────┘ │
│                                     │
│  December 2025                      │
│  ┌───────────────────────────────┐ │
│  │ ✅ TD Visa                    │ │
│  │ $125.00  •  Dec 15, 2025      │ │
│  │ Minimum payment               │ │
│  └───────────────────────────────┘ │
│  ┌───────────────────────────────┐ │
│  │ ⚠️ CIBC MC (Late)             │ │
│  │ $50.00  •  Dec 22, 2025       │ │
│  │ Paid 2 days late              │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Filters:**
- All Cards / Specific Card
- Date Range
- Payment Status (All, Paid, Late, Missed)

**Payment Stats (Bottom of List):**
```
┌─────────────────────────────────────┐
│  2026 Year-to-Date                  │
│  • Total Paid: $1,235.00            │
│  • On-Time: 95% (19/20)             │
│  • Interest Saved: $42.50           │
└─────────────────────────────────────┘
```

**API Endpoints:**
```
GET /api/payments/history?card_id=:id&year=2026
GET /api/payments/stats?year=2026
```

---

## 💰 Feature 6: Budget Planner (Phase 2)

### 6.1 Budget Creation

**User Story:**
> As a user, I want to create a monthly budget so that I can manage my overall spending.

**Budget Categories:**
- Housing (Rent/Mortgage)
- Utilities
- Transportation
- Groceries
- Dining Out
- Entertainment
- Credit Card Payments
- Subscriptions
- Savings
- Other

**UI Screen: Create Budget**

```
┌─────────────────────────────────────┐
│  Monthly Budget                     │
│  [January 2026 ▼]                  │
├─────────────────────────────────────┤
│  Income                             │
│  $ [_4,500.00__] / month           │
├─────────────────────────────────────┤
│  Expenses                           │
│  Housing             $1,500         │
│  Credit Payments     $  450 🔗      │
│  Utilities           $  200         │
│  Groceries           $  400         │
│  Transportation      $  300         │
│  Dining Out          $  200         │
│  Entertainment       $  150         │
│  Savings             $  500         │
│  Other               $  200         │
│                                     │
│  Total: $3,900                      │
│  Remaining: $600                    │
├─────────────────────────────────────┤
│  [ Save Budget ]                    │
└─────────────────────────────────────┘
```

**Features:**
- Auto-populate credit payments from calendar
- Percentage-based budgets (e.g., 50/30/20 rule)
- Roll over unused budget to next month (optional)
- Budget vs. actual comparison

---

*Continued in next document...*

---

*Last Updated: January 31, 2026*
*Version: 1.0*
