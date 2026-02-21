# PayFlow MVP Breakdown & Implementation Guide

**Version:** 1.0  
**Created:** January 31, 2026  
**Project:** PayFlow - Canadian Credit Card Payment Tracker  
**Timeline:** 4 Weeks to MVP Launch  
**Target:** Beta Testing Ready by End of Q1 2026

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [MVP Scope Definition](#mvp-scope-definition)
3. [User Stories & Acceptance Criteria](#user-stories--acceptance-criteria)
4. [Technical Task Breakdown](#technical-task-breakdown)
5. [4-Week Sprint Plan](#4-week-sprint-plan)
6. [Success Metrics & Validation](#success-metrics--validation)
7. [Risk Mitigation](#risk-mitigation)
8. [Post-MVP Roadmap](#post-mvp-roadmap)

---

## Executive Summary

### Primary User Persona
**Sarah, 32, Marketing Manager, Toronto**
- Owns 3-4 credit cards (TD Visa, CIBC Rewards, PC Mastercard, Tangerine Cash Back)
- Earns $75k/year, manages household finances
- Has paid $25-50 in late fees in the past 6 months due to forgotten payment dates
- Uses Google Calendar and budgeting apps but wants credit card-specific solution
- Tech-savvy, expects mobile-first experiences
- Pain: "I have payment dates scattered across email, bank apps, and sticky notes"

### Core Problem Statement
Canadian credit card holders forget payment due dates across multiple cards, resulting in:
- $25-$35 late fees per missed payment
- Negative credit score impacts
- Mental stress and financial anxiety
- No centralized view of all upcoming obligations

### Key Value Proposition
**"Never miss a credit card payment again"**
- See all payment due dates in one calendar
- Smart reminders 3 days and 1 day before due dates
- Track minimum payment vs. full statement balance
- Simple, beautiful mobile experience
- Free to use, no ads

### MVP Philosophy: Manual First, API Later
**Week 1-3:** Build core value with manual entry (zero API costs, faster development)  
**Week 4:** Add Plaid integration using free tier (200 API calls = 40-50 beta users)  
**Rationale:** Validate core value proposition before investing in complex API integration

---

## MVP Scope Definition

### ✅ IN SCOPE - MVP Features (Must Have)

#### 1. User Authentication & Onboarding
- Email/password registration
- Secure login with JWT tokens
- Simple 3-step onboarding tutorial
- Profile setup (name, email, timezone)

#### 2. Manual Credit Card Entry
- Add unlimited credit cards manually
- Required fields: Card nickname, bank name, payment due date (day of month)
- Optional fields: Minimum payment, statement balance, credit limit
- Edit and delete cards
- Card list view with visual indicators

#### 3. Payment Calendar View
- Monthly calendar showing all payment due dates
- Day-of-week navigation
- Visual indicators for payment urgency (3+ days away = green, 1-2 days = orange, overdue = red)
- Tap date to see payment details
- Simple list view toggle for users who prefer linear layout

#### 4. Smart Push Notifications
- Firebase Cloud Messaging integration
- Automated reminders: 3 days before, 1 day before, day of payment
- User controls: Enable/disable notifications, customize timing
- Badge notifications on app icon

#### 5. Payment Tracking
- Mark payment as "Paid" with single tap
- Payment history view (last 6 months)
- Undo marking if mistake made
- Visual confirmation when marked paid

#### 6. Basic Settings
- Update profile information
- Change password
- Notification preferences
- Logout
- Delete account (with confirmation)

#### 7. Plaid Integration (Optional Enhancement - Week 4)
- Connect to Canadian banks via Plaid Link
- Auto-import credit card payment data
- Automatic refresh of payment dates
- Graceful fallback to manual entry if connection fails

---

### ❌ OUT OF SCOPE - Deferred Features (Phase 2+)

#### Deferred to v1.1 (Q2 2026 - Post Beta)
- Multiple user accounts/household sharing
- Export payment history to CSV
- Dark mode
- French language support
- Desktop/web version
- Apple Watch complications
- Widget for home screen

#### Deferred to v2.0 (Q3-Q4 2026)
- Budget planner module
- Spending insights and analytics
- Bill payment integration (pay directly in app)
- Credit score monitoring
- Merchant category tracking
- AI-powered spending recommendations
- Premium subscription tier

#### Deferred to v3.0 (2027+)
- Bank account balance tracking
- Investment account monitoring
- Loan and mortgage tracking
- Multi-currency support
- Desktop browser extension
- Siri/Google Assistant integration

---

## User Stories & Acceptance Criteria

### MODULE 1: User Authentication & Onboarding

#### Story 1.1: User Registration
**As a** new user  
**I want to** create an account with my email and password  
**So that** I can securely access my payment calendar across devices

**Acceptance Criteria:**
1. User can enter email, password, and confirm password on registration screen
2. Password must be minimum 8 characters with at least 1 number
3. System validates email format before allowing submission
4. System checks if email already exists and shows error if duplicate
5. User receives success message and is logged in automatically after registration
6. User data is stored securely in PostgreSQL with bcrypt password hashing
7. JWT token is generated and stored for session management

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 1.2: User Login
**As a** returning user  
**I want to** log in with my email and password  
**So that** I can access my saved credit cards and payment calendar

**Acceptance Criteria:**
1. User can enter email and password on login screen
2. System validates credentials against database
3. User sees appropriate error message for incorrect credentials
4. User sees "Forgot Password?" link (shows "Coming Soon" message for MVP)
5. Successful login redirects to calendar view
6. JWT token is refreshed and session maintained for 30 days
7. User remains logged in across app restarts until logout

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 1.3: Onboarding Tutorial
**As a** new user  
**I want to** see a quick tutorial on first launch  
**So that** I understand how to use the app

**Acceptance Criteria:**
1. Tutorial shows 3 screens maximum (swipeable)
2. Screen 1: "Add Your Cards" - shows how to add credit card manually
3. Screen 2: "Never Miss a Payment" - explains calendar and notifications
4. Screen 3: "Stay On Track" - shows how to mark payments as paid
5. User can skip tutorial with "Skip" button
6. User can complete tutorial with "Get Started" button
7. Tutorial only shows once per account (stored in user preferences)

**Priority:** P1 (Important - Week 2)

---

### MODULE 2: Manual Credit Card Management

#### Story 2.1: Add Credit Card Manually
**As a** user  
**I want to** manually add my credit card information  
**So that** I can track its payment due date

**Acceptance Criteria:**
1. User taps "+" button to open "Add Card" form
2. Form requires: Card nickname (e.g., "TD Visa"), Bank name dropdown, Payment due date (day of month 1-31)
3. Form optional fields: Minimum payment ($), Statement balance ($), Credit limit ($)
4. System validates due date is between 1-31
5. System validates amounts are positive numbers if entered
6. User can save card with "Add Card" button
7. Card appears immediately in card list and calendar
8. User sees success confirmation toast message
9. Card data is stored in PostgreSQL with user_id association

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 2.2: View All Credit Cards
**As a** user  
**I want to** see a list of all my credit cards  
**So that** I can quickly review what I'm tracking

**Acceptance Criteria:**
1. User can access "My Cards" screen from bottom navigation
2. Cards displayed as list items with card nickname, bank name, and next due date
3. Visual indicators show payment urgency (green = 3+ days away, orange = 1-2 days, red = overdue)
4. User can tap card to view full details
5. Empty state shows "No cards added" with prompt to add first card
6. List supports scrolling if more than 5 cards

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 2.3: Edit Credit Card
**As a** user  
**I want to** edit my credit card details  
**So that** I can update payment amounts or correct mistakes

**Acceptance Criteria:**
1. User taps card in list view to open detail screen
2. User taps "Edit" button to open edit form
3. All fields pre-populated with current values
4. User can modify any field except bank name (show as read-only)
5. User saves changes with "Save" button
6. Changes reflect immediately in card list and calendar
7. User can cancel editing with "Cancel" button (no changes saved)

**Priority:** P1 (Important - Week 2)

---

#### Story 2.4: Delete Credit Card
**As a** user  
**I want to** delete a credit card I no longer use  
**So that** my card list stays current

**Acceptance Criteria:**
1. User taps "Delete" button on card detail screen
2. System shows confirmation dialog: "Are you sure you want to delete [Card Name]? This will remove all payment history."
3. User confirms deletion or cancels
4. Card removed from database immediately on confirmation
5. All associated payment history deleted (cascade delete)
6. User redirected to card list view
7. Calendar updates to remove deleted card's payment dates

**Priority:** P1 (Important - Week 2)

---

### MODULE 3: Payment Calendar

#### Story 3.1: Monthly Calendar View
**As a** user  
**I want to** see a monthly calendar with all my payment due dates  
**So that** I have a visual overview of upcoming payments

**Acceptance Criteria:**
1. Calendar shows current month by default
2. Each date shows number of payments due that day (e.g., "2 payments")
3. Dates with payments have colored dots matching urgency (green/orange/red)
4. User can swipe left/right to navigate previous/next months
5. "Today" is highlighted with special indicator
6. Month and year displayed at top (e.g., "February 2026")
7. User can tap "Today" button to jump back to current month

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 3.2: View Payment Details from Calendar
**As a** user  
**I want to** tap a calendar date to see which payments are due  
**So that** I know what needs to be paid

**Acceptance Criteria:**
1. User taps any date on calendar
2. Bottom sheet slides up showing all payments due that date
3. Each payment shows: Card nickname, bank name, minimum payment, statement balance
4. User can tap "Mark as Paid" button for each payment
5. User can swipe down or tap "X" to close bottom sheet
6. If no payments on selected date, show "No payments due" message

**Priority:** P0 (Critical Path - Week 1)

---

#### Story 3.3: List View Toggle
**As a** user  
**I want to** switch between calendar and list view  
**So that** I can see payments in my preferred format

**Acceptance Criteria:**
1. User taps toggle icon to switch between "Calendar" and "List" view
2. List view shows chronological list of upcoming payments (next 60 days)
3. Each list item shows: Due date, card nickname, bank, amounts, urgency color
4. List view maintains scroll position when switching back from calendar
5. User preference saved and persists across sessions
6. Both views show same data, just different layouts

**Priority:** P2 (Nice to Have - Week 3)

---

### MODULE 4: Smart Notifications

#### Story 4.1: Enable Push Notifications
**As a** user  
**I want to** enable push notifications on first launch  
**So that** I receive payment reminders

**Acceptance Criteria:**
1. System requests notification permissions on first app launch (after onboarding)
2. User sees iOS/Android native permission dialog
3. If user grants permission, Firebase Cloud Messaging token is generated and stored
4. If user denies, app still functions but shows banner in settings: "Notifications disabled"
5. User can enable notifications later from Settings screen
6. Firebase token stored in user profile in database

**Priority:** P0 (Critical Path - Week 2)

---

#### Story 4.2: Receive Payment Reminders
**As a** user  
**I want to** receive automatic reminders before my payments are due  
**So that** I never forget to pay

**Acceptance Criteria:**
1. System sends push notification 3 days before payment due date at 9:00 AM local time
2. System sends push notification 1 day before payment due date at 9:00 AM local time
3. Notification message format: "[Bank] [Card] payment due in X days - $[Amount]"
4. Tapping notification opens app to payment detail screen
5. Notifications only sent if payment not yet marked as paid
6. Notifications scheduled using Firebase Cloud Functions (cron job)
7. User sees badge count on app icon for unread notifications

**Priority:** P0 (Critical Path - Week 2)

---

#### Story 4.3: Customize Notification Settings
**As a** user  
**I want to** customize when I receive notifications  
**So that** I can control reminder timing

**Acceptance Criteria:**
1. Settings screen shows "Notification Preferences" section
2. User can toggle notifications on/off entirely
3. User can select reminder timing: "3 days & 1 day before" (default), "1 day before only", "Day of payment only"
4. User can select reminder time: 9:00 AM (default), 12:00 PM, 6:00 PM, 8:00 PM
5. Changes save immediately and apply to future notifications
6. Existing scheduled notifications re-scheduled based on new preferences

**Priority:** P1 (Important - Week 3)

---

### MODULE 5: Payment Tracking

#### Story 5.1: Mark Payment as Paid
**As a** user  
**I want to** mark a payment as paid after I complete it  
**So that** I can track which payments are done

**Acceptance Criteria:**
1. User taps "Mark as Paid" button on payment detail screen
2. Button changes to "Paid ✓" with green background
3. Payment moves to "Completed" section in list view
4. Paid payment no longer triggers notifications
5. Payment record updated in database with paid_date timestamp
6. User sees subtle success animation (checkmark bounce)
7. Calendar date changes from urgent color to gray/completed state

**Priority:** P0 (Critical Path - Week 2)

---

#### Story 5.2: Undo Marking as Paid
**As a** user  
**I want to** undo marking a payment as paid if I made a mistake  
**So that** I can correct errors

**Acceptance Criteria:**
1. User taps "Paid ✓" button on payment already marked paid
2. System shows "Undo" confirmation: "Mark as unpaid?"
3. User confirms or cancels
4. Payment reverts to unpaid status
5. Payment reappears in upcoming payments list
6. Notifications re-enabled for this payment
7. Database record updated to remove paid_date

**Priority:** P2 (Nice to Have - Week 3)

---

#### Story 5.3: View Payment History
**As a** user  
**I want to** see my past payment history  
**So that** I can track my payment consistency

**Acceptance Criteria:**
1. User taps "History" tab in bottom navigation
2. Screen shows list of all payments marked as paid (last 6 months)
3. Each entry shows: Card nickname, bank, amount paid, date paid
4. List sorted by date paid (most recent first)
5. User can filter by card using dropdown
6. Empty state shows "No payment history yet" if no payments marked as paid
7. User can tap entry to see full payment details

**Priority:** P1 (Important - Week 3)

---

### MODULE 6: Settings & Account Management

#### Story 6.1: Update Profile
**As a** user  
**I want to** update my profile information  
**So that** my account stays current

**Acceptance Criteria:**
1. Settings screen shows "Profile" section with name and email
2. User can tap to edit name
3. Email shown as read-only (cannot change for MVP)
4. User saves changes with "Save" button
5. Changes persist in database and reflect across app
6. User sees success message after saving

**Priority:** P2 (Nice to Have - Week 3)

---

#### Story 6.2: Change Password
**As a** user  
**I want to** change my password  
**So that** I can maintain account security

**Acceptance Criteria:**
1. User taps "Change Password" in Settings
2. Form requires: Current password, new password, confirm new password
3. System validates current password is correct
4. System validates new password meets requirements (8+ chars, 1 number)
5. System validates new password matches confirmation
6. Password updated in database with bcrypt hashing
7. User sees success message and remains logged in

**Priority:** P2 (Nice to Have - Week 3)

---

#### Story 6.3: Logout
**As a** user  
**I want to** log out of my account  
**So that** I can secure my account on shared devices

**Acceptance Criteria:**
1. User taps "Logout" button in Settings
2. System shows confirmation: "Are you sure you want to logout?"
3. User confirms or cancels
4. JWT token cleared from device storage
5. User redirected to login screen
6. Back button does not return to logged-in state

**Priority:** P1 (Important - Week 2)

---

#### Story 6.4: Delete Account
**As a** user  
**I want to** permanently delete my account  
**So that** I can remove my data if I no longer use the app

**Acceptance Criteria:**
1. User taps "Delete Account" in Settings
2. System shows warning: "This will permanently delete all your data including cards and payment history. This cannot be undone."
3. User must type "DELETE" to confirm
4. User account, cards, and payment history deleted from database (cascade delete)
5. User logged out and redirected to welcome screen
6. Deleted email cannot be used to register new account for 30 days (soft delete)

**Priority:** P2 (Nice to Have - Week 3)

---

### MODULE 7: Plaid Integration (Optional - Week 4)

#### Story 7.1: Connect Bank Account via Plaid
**As a** user  
**I want to** connect my bank account automatically  
**So that** I don't have to enter credit card details manually

**Acceptance Criteria:**
1. User taps "Connect Bank" button on Add Card screen
2. Plaid Link modal opens with list of Canadian banks
3. User selects their bank and enters online banking credentials
4. Plaid authenticates and fetches account list
5. User sees list of credit cards from their bank
6. User selects which cards to import
7. Cards imported with payment due dates, balances, and limits
8. Cards appear in card list with "Auto-synced" badge
9. Failed connection shows error message and falls back to manual entry

**Priority:** P3 (Enhancement - Week 4 if time permits)

---

#### Story 7.2: Auto-Refresh Connected Accounts
**As a** user with connected bank accounts  
**I want to** have my payment data refreshed automatically  
**So that** I always see current balances and due dates

**Acceptance Criteria:**
1. System calls Plaid API once daily at 6:00 AM to refresh connected accounts
2. Updated payment amounts and due dates sync to database
3. User sees "Last updated: [timestamp]" on auto-synced cards
4. If Plaid connection fails, user sees notification to reconnect
5. Manual refresh option available (pull-to-refresh on card list)
6. Refresh limited to once per hour to avoid API rate limits

**Priority:** P3 (Enhancement - Week 4 if time permits)

---

## Technical Task Breakdown

### WEEK 1: Foundation & Core Setup

#### Backend Tasks (Node.js + PostgreSQL)

**Task 1.1: Project Setup & Repository**
- Initialize Git repository with .gitignore
- Setup Node.js project with TypeScript
- Install dependencies: Express, PostgreSQL (pg), bcrypt, jsonwebtoken, dotenv, cors
- Create environment variables template (.env.example)
- Setup ESLint and Prettier for code quality
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev
- **Deliverable:** Running Node.js server on localhost:3000

---

**Task 1.2: Database Schema & Migrations**
- Create PostgreSQL database "payflow_db"
- Write migration script for users table (id, email, password_hash, name, created_at, updated_at)
- Write migration script for credit_cards table (id, user_id, nickname, bank_name, due_day, min_payment, statement_balance, credit_limit, created_at)
- Write migration script for payments table (id, card_id, due_date, amount_paid, paid_at, created_at)
- Setup foreign key constraints and indexes
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Database schema created, migrations documented

---

**Task 1.3: User Authentication API**
- Create POST /api/auth/register endpoint
- Implement password hashing with bcrypt
- Create POST /api/auth/login endpoint
- Implement JWT token generation (access token + refresh token)
- Create middleware for JWT validation
- Write unit tests for authentication functions
- **Estimated Time:** 4 hours
- **Owner:** Backend Dev
- **Deliverable:** Working auth endpoints, Postman collection for testing

---

**Task 1.4: Credit Card CRUD API**
- Create POST /api/cards endpoint (add card)
- Create GET /api/cards endpoint (list user's cards)
- Create GET /api/cards/:id endpoint (get card details)
- Create PUT /api/cards/:id endpoint (update card)
- Create DELETE /api/cards/:id endpoint (delete card)
- Add validation middleware for card data
- Write unit tests for all endpoints
- **Estimated Time:** 4 hours
- **Owner:** Backend Dev
- **Deliverable:** CRUD endpoints working, documented in Postman

---

**Task 1.5: Calendar Data API**
- Create GET /api/calendar?month=2&year=2026 endpoint
- Implement logic to aggregate all cards' due dates for specified month
- Return data structure: {date: "2026-02-15", payments: [{card_id, nickname, bank, amounts}]}
- Add caching with Redis for frequently accessed months
- Write unit tests
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Calendar API returning mock data

---

#### Frontend Tasks (React Native)

**Task 1.6: React Native Project Setup**
- Initialize React Native project with Expo or React Native CLI
- Install dependencies: react-navigation, axios, react-native-calendars, AsyncStorage
- Setup folder structure: /screens, /components, /services, /utils, /assets
- Configure navigation stack (Login, Register, Home, CardList, Calendar, Settings)
- Setup environment variables for API URL
- **Estimated Time:** 2 hours
- **Owner:** Frontend Dev
- **Deliverable:** Running app with navigation skeleton

---

**Task 1.7: Authentication Screens**
- Create Login screen UI (email input, password input, submit button)
- Create Register screen UI (email, password, confirm password, submit)
- Implement form validation (email format, password length)
- Connect to backend auth API endpoints
- Implement JWT token storage with AsyncStorage
- Add loading states and error handling
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can register and login

---

**Task 1.8: Add Card Screen**
- Create Add Card form UI (nickname, bank dropdown, due date picker)
- Implement date picker component for due day selection
- Add optional fields: min payment, statement balance, credit limit
- Connect to POST /api/cards endpoint
- Add form validation and error messages
- Implement success toast notification
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can add cards manually

---

**Task 1.9: Card List Screen**
- Create card list view with FlatList component
- Design card item component (shows nickname, bank, next due date)
- Implement color-coded urgency indicators (green/orange/red)
- Add pull-to-refresh functionality
- Connect to GET /api/cards endpoint
- Handle empty state ("No cards added")
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can view their cards

---

**Task 1.10: Calendar Screen - Basic**
- Install and configure react-native-calendars library
- Create calendar view showing current month
- Connect to GET /api/calendar endpoint
- Mark dates with payments using colored dots
- Implement swipe navigation for previous/next month
- Add "Today" button to return to current month
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Calendar displays payment dates

---

#### Testing & QA (Week 1)

**Task 1.11: Backend API Testing**
- Write integration tests for auth endpoints
- Write integration tests for card CRUD endpoints
- Test error handling and validation
- Test JWT authentication flow
- **Estimated Time:** 2 hours
- **Owner:** QA / Backend Dev
- **Deliverable:** Test coverage report >70%

---

**Task 1.12: Mobile App Testing**
- Test registration and login flows on iOS simulator
- Test registration and login flows on Android emulator
- Test card creation and list view
- Test calendar navigation
- Document bugs in issue tracker
- **Estimated Time:** 2 hours
- **Owner:** QA / Frontend Dev
- **Deliverable:** Bug report, critical issues fixed

---

### WEEK 2: Notifications & Payment Tracking

#### Backend Tasks

**Task 2.1: Firebase Setup & Integration**
- Create Firebase project in console
- Enable Firebase Cloud Messaging (FCM)
- Install Firebase Admin SDK in Node.js backend
- Create POST /api/notifications/register endpoint to save FCM tokens
- Store FCM tokens in users table (fcm_token column)
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev
- **Deliverable:** Backend can store FCM tokens

---

**Task 2.2: Notification Scheduling Service**
- Create notification scheduler service using node-cron
- Implement daily cron job (runs at 6:00 AM) to check upcoming payments
- Query database for payments due in 3 days, 1 day, and today
- Filter out already-paid payments
- Generate notification payload with card and amount details
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Scheduler identifies payments needing reminders

---

**Task 2.3: Send Push Notifications**
- Implement FCM notification sending using Firebase Admin SDK
- Create notification templates: "3 days before", "1 day before", "day of"
- Batch notifications to avoid rate limits
- Log notification delivery status
- Handle failed deliveries (invalid tokens)
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Backend sends test notifications successfully

---

**Task 2.4: Payment Tracking API**
- Create POST /api/payments/:card_id/mark-paid endpoint
- Implement logic to create payment record with paid_at timestamp
- Create DELETE /api/payments/:id/undo endpoint (undo paid status)
- Create GET /api/payments/history endpoint (returns paid payments)
- Add filtering by date range and card
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Payment tracking endpoints working

---

**Task 2.5: Notification Preferences API**
- Add notification_settings column to users table (JSON type)
- Create PUT /api/users/notification-settings endpoint
- Support settings: enabled (bool), timing (array), reminder_time (string)
- Update scheduler to respect user preferences
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev
- **Deliverable:** Users can customize notification settings

---

#### Frontend Tasks

**Task 2.6: Firebase Integration - Mobile**
- Install Firebase packages for React Native
- Initialize Firebase in app entry point
- Request notification permissions on iOS/Android
- Implement FCM token generation and storage
- Send token to backend via POST /api/notifications/register
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** App can receive push notifications

---

**Task 2.7: Notification Handling**
- Implement foreground notification handler (show in-app toast)
- Implement background notification handler
- Implement notification tap handler (deep link to payment detail)
- Add badge count display on app icon
- Test notifications on both iOS and Android
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Notifications work end-to-end

---

**Task 2.8: Payment Detail Screen**
- Create payment detail screen showing card info and amounts
- Add "Mark as Paid" button (primary action)
- Implement button state change to "Paid ✓" after marking
- Connect to POST /api/payments/:card_id/mark-paid
- Add success animation (checkmark bounce)
- Implement undo functionality with confirmation dialog
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can mark payments as paid

---

**Task 2.9: Calendar Payment Bottom Sheet**
- Create bottom sheet component that slides up from bottom
- Trigger bottom sheet when user taps calendar date
- Display all payments due on selected date
- Each payment shows card details and "Mark as Paid" button
- Implement swipe-down to dismiss
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Calendar dates are interactive

---

**Task 2.10: Notification Settings Screen**
- Create Settings > Notification Preferences screen
- Add toggle switch for enable/disable notifications
- Add reminder timing selector (checkboxes for 3-day, 1-day, same-day)
- Add reminder time picker (9 AM, 12 PM, 6 PM, 8 PM)
- Connect to PUT /api/users/notification-settings
- Show current settings loaded from backend
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can customize notifications

---

#### Testing & QA (Week 2)

**Task 2.11: Notification Testing**
- Test push notifications on iOS physical device
- Test push notifications on Android physical device
- Test foreground, background, and killed app states
- Test notification deep linking
- Verify notification scheduling accuracy
- **Estimated Time:** 2 hours
- **Owner:** QA
- **Deliverable:** Notifications verified working

---

**Task 2.12: Payment Tracking Testing**
- Test marking payment as paid and unpaid
- Test payment history view with multiple cards
- Test filtering and sorting
- Verify calendar updates after marking paid
- **Estimated Time:** 1 hour
- **Owner:** QA
- **Deliverable:** Payment tracking QA report

---

### WEEK 3: Polish, Settings & Edge Cases

#### Backend Tasks

**Task 3.1: User Profile API**
- Create GET /api/users/profile endpoint
- Create PUT /api/users/profile endpoint (update name only)
- Create PUT /api/users/change-password endpoint
- Implement password validation for change-password
- Create DELETE /api/users/account endpoint (soft delete)
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Profile management endpoints

---

**Task 3.2: Error Handling & Logging**
- Implement global error handler middleware
- Add Winston logger for server logs
- Log all API requests (excluding sensitive data)
- Log errors with stack traces
- Setup log rotation (daily logs, keep 7 days)
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev
- **Deliverable:** Centralized logging system

---

**Task 3.3: API Rate Limiting**
- Install express-rate-limit package
- Implement rate limiting: 100 requests per 15 minutes per IP
- Add stricter limits for auth endpoints: 5 login attempts per 15 minutes
- Return 429 status with retry-after header
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev
- **Deliverable:** API protected from abuse

---

**Task 3.4: Database Backups**
- Setup automated PostgreSQL backups (daily at 2 AM)
- Store backups on AWS S3 or similar
- Implement backup retention policy (keep 7 days)
- Test restore procedure
- **Estimated Time:** 2 hours
- **Owner:** Backend Dev / DevOps
- **Deliverable:** Automated backup system

---

#### Frontend Tasks

**Task 3.5: Settings Screen**
- Create Settings screen with sections: Profile, Notifications, Account
- Add "Edit Profile" navigation to profile edit screen
- Add "Change Password" navigation to password change screen
- Add "Logout" button with confirmation
- Add "Delete Account" button with confirmation and type-to-confirm
- Style with grouped list design pattern
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Complete settings screen

---

**Task 3.6: Profile & Password Screens**
- Create Edit Profile screen (name field)
- Create Change Password screen (current, new, confirm fields)
- Connect to respective API endpoints
- Add validation and error handling
- Implement success messages
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can manage profile

---

**Task 3.7: Onboarding Tutorial**
- Create 3-screen swipeable tutorial
- Design screens with illustrations and text
- Add "Skip" button on each screen
- Add "Get Started" button on final screen
- Store tutorial completion status in AsyncStorage
- Show only on first launch
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** New users see tutorial

---

**Task 3.8: Payment History Screen**
- Create Payment History screen accessible from tab navigation
- Display list of paid payments (FlatList)
- Show card name, amount, date paid
- Add filter dropdown to filter by card
- Implement pull-to-refresh
- Handle empty state ("No payment history")
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can view payment history

---

**Task 3.9: List View Toggle**
- Add toggle button to Calendar screen header (Calendar icon / List icon)
- Create List View component showing upcoming payments chronologically
- Each list item shows date, card, amounts, urgency color
- Implement same "Mark as Paid" action from list
- Store view preference in AsyncStorage
- **Estimated Time:** 3 hours
- **Owner:** Frontend Dev
- **Deliverable:** Calendar has list view option

---

**Task 3.10: Edit Card Screen**
- Create Edit Card screen (reuse Add Card form component)
- Pre-populate fields with current card data
- Make bank name read-only
- Connect to PUT /api/cards/:id endpoint
- Add delete button at bottom (triggers delete confirmation)
- **Estimated Time:** 2 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can edit and delete cards

---

**Task 3.11: UI Polish & Animations**
- Add smooth transitions between screens
- Implement loading spinners for all API calls
- Add skeleton loaders for list views
- Implement success/error toast notifications
- Add haptic feedback on button taps (iOS/Android)
- Polish color scheme and spacing
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** App feels polished and responsive

---

#### Testing & QA (Week 3)

**Task 3.12: End-to-End User Flow Testing**
- Test complete user journey: Register → Add card → View calendar → Receive notification → Mark as paid
- Test all settings modifications
- Test edge cases: deleting last card, account deletion
- Test on both iOS and Android
- **Estimated Time:** 3 hours
- **Owner:** QA
- **Deliverable:** E2E test report

---

**Task 3.13: Accessibility Testing**
- Test with screen readers (iOS VoiceOver, Android TalkBack)
- Verify text contrast ratios meet WCAG standards
- Test with large text sizes
- Verify all interactive elements have labels
- **Estimated Time:** 2 hours
- **Owner:** QA
- **Deliverable:** Accessibility audit report

---

**Task 3.14: Performance Testing**
- Test app with 20+ credit cards
- Measure calendar rendering performance
- Check API response times under load
- Monitor memory usage during extended use
- Identify and fix performance bottlenecks
- **Estimated Time:** 2 hours
- **Owner:** QA / Dev
- **Deliverable:** Performance optimization list

---

### WEEK 4: Plaid Integration (Optional) & Beta Prep

#### Plaid Integration Tasks (If Time Permits)

**Task 4.1: Plaid Account Setup**
- Create Plaid developer account (free tier)
- Generate Plaid API keys (sandbox and development)
- Review Plaid documentation for Canadian banks
- Test Plaid Link with personal bank account
- **Estimated Time:** 1 hour
- **Owner:** Backend Dev
- **Deliverable:** Plaid credentials ready

---

**Task 4.2: Plaid Backend Integration**
- Install plaid-node library
- Create POST /api/plaid/link-token endpoint (generates link token)
- Create POST /api/plaid/exchange-token endpoint (exchanges public token for access token)
- Store encrypted access tokens in database (new column: plaid_access_token)
- Create GET /api/plaid/accounts/:access_token endpoint (fetch credit card accounts)
- **Estimated Time:** 4 hours
- **Owner:** Backend Dev
- **Deliverable:** Plaid endpoints working

---

**Task 4.3: Plaid Auto-Sync Service**
- Create daily cron job to refresh Plaid-connected accounts
- Fetch updated balances and due dates from Plaid
- Update credit_cards table with new data
- Handle Plaid errors (connection expired, re-authentication needed)
- Log sync status for each account
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Auto-sync implemented

---

**Task 4.4: Plaid Frontend Integration**
- Install react-native-plaid-link-sdk
- Create "Connect Bank" button on Add Card screen
- Implement Plaid Link flow (opens bank selection modal)
- Handle success callback (send public token to backend)
- Display imported cards with "Auto-synced" badge
- Handle Plaid errors gracefully
- **Estimated Time:** 4 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can connect banks via Plaid

---

**Task 4.5: Manual Refresh Option**
- Add "Refresh" button on Card List screen
- Trigger Plaid sync for all connected accounts
- Show loading indicator during sync
- Display "Last synced: [timestamp]" on auto-synced cards
- Show error message if sync fails
- **Estimated Time:** 2 hours
- **Owner:** Frontend Dev
- **Deliverable:** Users can manually refresh

---

#### Beta Preparation Tasks

**Task 4.6: App Store Preparation**
- Create App Store Connect account (iOS)
- Create Google Play Console account (Android)
- Prepare app icons (1024x1024 for iOS, various sizes for Android)
- Write app description and keywords
- Capture screenshots (5+ per platform)
- Create privacy policy page
- **Estimated Time:** 3 hours
- **Owner:** Product Manager / Designer
- **Deliverable:** App store listings ready for submission

---

**Task 4.7: Beta Build & TestFlight Setup**
- Create iOS production build
- Upload to TestFlight for beta testing
- Create Android production build
- Upload to Google Play Internal Testing track
- Invite 10-20 internal testers
- **Estimated Time:** 2 hours
- **Owner:** Frontend Dev / DevOps
- **Deliverable:** Beta builds available for testing

---

**Task 4.8: Production Environment Setup**
- Setup production PostgreSQL database on AWS RDS
- Setup production Redis on AWS ElastiCache
- Deploy Node.js backend to AWS ECS or Heroku
- Configure environment variables for production
- Setup SSL certificates (HTTPS)
- Configure Firebase for production
- **Estimated Time:** 4 hours
- **Owner:** Backend Dev / DevOps
- **Deliverable:** Production environment live

---

**Task 4.9: Monitoring & Analytics**
- Setup error tracking with Sentry
- Implement analytics with Google Analytics or Mixpanel
- Track key events: user registration, card added, payment marked, notification sent
- Setup uptime monitoring for backend API
- Create dashboard for monitoring
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev
- **Deliverable:** Monitoring tools configured

---

**Task 4.10: Beta User Documentation**
- Write user guide for beta testers
- Create FAQ document
- Setup feedback collection form (Google Forms or Typeform)
- Prepare beta tester invitation email
- Create bug reporting template
- **Estimated Time:** 2 hours
- **Owner:** Product Manager
- **Deliverable:** Beta documentation package

---

**Task 4.11: Security Audit**
- Review all API endpoints for authentication requirements
- Test for SQL injection vulnerabilities
- Test for XSS vulnerabilities
- Verify password storage (bcrypt hashing)
- Verify JWT token expiration and refresh
- Check HTTPS enforcement
- **Estimated Time:** 3 hours
- **Owner:** Backend Dev / Security
- **Deliverable:** Security audit report

---

**Task 4.12: Final QA & Bug Bash**
- Full regression testing on iOS and Android
- Test all user flows end-to-end
- Test edge cases and error scenarios
- Test with poor network conditions
- Fix all critical and high-priority bugs
- **Estimated Time:** 4 hours
- **Owner:** QA + All Team
- **Deliverable:** Bug-free beta build

---

## 4-Week Sprint Plan

### Week 1: Foundation (Days 1-5)
**Goal:** Users can register, login, add cards manually, and view calendar

**Monday-Tuesday (Backend Focus):**
- Setup project and database
- Build authentication API
- Build credit card CRUD API
- Build calendar API

**Wednesday-Friday (Frontend Focus):**
- Setup React Native project
- Build authentication screens
- Build add card screen
- Build card list screen
- Build basic calendar screen

**Deliverables:**
- ✅ Backend API running with 8+ endpoints
- ✅ Mobile app with navigation
- ✅ Users can register, login, and add cards
- ✅ Calendar displays payment dates

**Team Standup Check-in:** Friday 4 PM - Demo progress

---

### Week 2: Notifications & Tracking (Days 6-10)
**Goal:** Users receive payment reminders and can mark payments as paid

**Monday-Tuesday (Backend Focus):**
- Integrate Firebase Cloud Messaging
- Build notification scheduler
- Build payment tracking API
- Build notification preferences API

**Wednesday-Friday (Frontend Focus):**
- Integrate Firebase on mobile
- Build notification handling
- Build payment detail screen
- Build calendar bottom sheet
- Build notification settings screen

**Deliverables:**
- ✅ Push notifications working end-to-end
- ✅ Users can mark payments as paid
- ✅ Payment history tracking
- ✅ Customizable notification settings

**Team Standup Check-in:** Friday 4 PM - Demo notifications

---

### Week 3: Polish & Settings (Days 11-15)
**Goal:** Complete app with settings, history, and polished UX

**Monday-Tuesday (Backend Focus):**
- Build user profile APIs
- Implement error handling and logging
- Add rate limiting
- Setup database backups

**Wednesday-Friday (Frontend Focus):**
- Build settings screens (profile, password, logout, delete)
- Build onboarding tutorial
- Build payment history screen
- Add list view toggle
- Polish UI with animations

**Deliverables:**
- ✅ Complete settings functionality
- ✅ Onboarding tutorial for new users
- ✅ Payment history view
- ✅ Polished UI/UX
- ✅ Accessibility improvements

**Team Standup Check-in:** Friday 4 PM - Full app demo

---

### Week 4: Plaid & Beta Prep (Days 16-20)
**Goal:** Optional Plaid integration, prepare for beta launch

**Monday-Tuesday (Plaid Integration - If Time):**
- Setup Plaid account
- Build Plaid backend integration
- Build Plaid frontend integration
- Test bank connections

**Wednesday-Friday (Beta Preparation):**
- Prepare app store listings
- Create beta builds (TestFlight + Google Play)
- Setup production environment
- Configure monitoring and analytics
- Security audit
- Final QA and bug fixes

**Deliverables:**
- ✅ Plaid integration working (optional)
- ✅ Beta builds on TestFlight and Google Play
- ✅ Production environment deployed
- ✅ Monitoring configured
- ✅ Ready for beta user invites

**Team Standup Check-in:** Friday 4 PM - Launch readiness review

---

## Success Metrics & Validation

### Key Performance Indicators (KPIs)

#### 1. Activation Metrics
**Goal:** Measure how quickly users get value from the app

- **Time to First Card Added:** Target <2 minutes from signup
- **Onboarding Completion Rate:** Target >80% complete tutorial
- **Cards Added per User:** Target average 2.5 cards in first week
- **Measurement:** Track via analytics events

#### 2. Engagement Metrics
**Goal:** Measure ongoing app usage

- **Daily Active Users (DAU):** Target 40% of registered users
- **Weekly Active Users (WAU):** Target 70% of registered users
- **Session Frequency:** Target 3+ sessions per week
- **Time in App:** Target 2-3 minutes per session (quick utility)
- **Measurement:** Google Analytics or Mixpanel

#### 3. Feature Adoption Metrics
**Goal:** Measure which features users value

- **Notification Opt-in Rate:** Target >85% enable notifications
- **Mark as Paid Rate:** Target >60% of payments marked as paid
- **Plaid Connection Rate (if implemented):** Target 30% connect banks
- **Settings Customization Rate:** Target 40% modify notification settings
- **Measurement:** Track via backend events

#### 4. Retention Metrics
**Goal:** Measure if users stick with the app

- **Day 1 Retention:** Target >70% return next day
- **Day 7 Retention:** Target >50% return within week
- **Day 30 Retention:** Target >40% still active after month
- **Measurement:** Cohort analysis in analytics platform

#### 5. Quality Metrics
**Goal:** Measure app stability and user satisfaction

- **Crash-Free Rate:** Target >99.5% (iOS and Android)
- **API Error Rate:** Target <0.5% of requests fail
- **Average API Response Time:** Target <200ms
- **App Store Rating:** Target 4.5+ stars
- **Measurement:** Sentry, API logs, app store reviews

---

### User Validation Plan

#### Phase 1: Internal Alpha (Week 4 - 10 users)
**Participants:** Team members + close friends/family

**Objectives:**
- Validate core user flow works end-to-end
- Identify critical bugs before external beta
- Test on variety of devices (iPhone 12+, Android 10+)

**Process:**
1. Send TestFlight/Google Play invites
2. Provide test script with 10 key scenarios
3. Collect feedback via Google Form
4. Weekly feedback review call

**Success Criteria:**
- All 10 users complete onboarding
- Average 2+ cards added per user
- No critical bugs reported
- >4/5 rating on ease of use

---

#### Phase 2: External Beta (Q2 2026 - 50-100 users)
**Participants:** Recruited via social media, Reddit, Product Hunt

**Objectives:**
- Validate product-market fit
- Gather feature requests for v1.1
- Test at scale (multiple users, varying use cases)
- Build early adopter community

**Process:**
1. Create landing page for beta signup
2. Screen applicants (must have 2+ credit cards)
3. Send invites in batches of 10 (monitor feedback)
4. Provide in-app feedback button
5. Weekly survey to all beta users

**Success Criteria:**
- >60% of users add 2+ cards
- >50% enable notifications
- >40% mark at least 1 payment as paid
- >4.0 app store rating
- <5 critical bugs reported

---

#### Phase 3: Usability Testing (Q2 2026 - 5 users)
**Participants:** Recruited locally or via UserTesting.com

**Objectives:**
- Observe users completing tasks
- Identify UX friction points
- Validate information architecture

**Test Script:**
1. **Task 1:** Create an account and complete onboarding (observe: time, confusion points)
2. **Task 2:** Add your first credit card manually (observe: field understanding, errors)
3. **Task 3:** Find where your next payment is due (observe: navigation, calendar usage)
4. **Task 4:** Enable payment reminders (observe: settings discoverability)
5. **Task 5:** Mark a payment as paid (observe: action intuitiveness)

**Success Criteria:**
- 4/5 users complete all tasks without help
- Average task completion time <3 minutes
- 0 critical UX issues identified
- >4/5 rating on "ease of use"

---

#### Feedback Collection Methods

**In-App Feedback:**
- Shake-to-report feature (screenshot + description)
- Feedback button in Settings screen
- Post-action surveys (after marking payment, show "Was this helpful?")

**External Feedback:**
- Weekly email surveys to active users
- Beta Slack/Discord channel for discussions
- Monthly video calls with power users

**Analytics:**
- Track screen views and time spent
- Track button taps and user flows
- Monitor drop-off points in funnels
- A/B test notification copy and timing

---

## Risk Mitigation

### Technical Risks

#### Risk 1: Plaid Integration Complexity
**Impact:** High - Could delay MVP if it takes longer than expected  
**Likelihood:** Medium - Plaid is well-documented but has learning curve

**Mitigation:**
- Make Plaid optional for Week 4 (nice-to-have, not critical)
- Build manual entry as primary flow (weeks 1-3)
- Allocate full week 4 to Plaid if time permits
- Have fallback plan: launch MVP without Plaid, add in v1.1

---

#### Risk 2: Push Notification Delivery Issues
**Impact:** High - Core value prop depends on reliable notifications  
**Likelihood:** Medium - Firebase is reliable but device-specific issues occur

**Mitigation:**
- Test notifications early (week 2)
- Test on multiple devices and OS versions
- Implement retry logic for failed deliveries
- Add in-app reminder view as backup (list of upcoming payments)
- Monitor notification delivery rates in production

---

#### Risk 3: Database Performance at Scale
**Impact:** Medium - Slow API responses hurt user experience  
**Likelihood:** Low - MVP has limited users, but could be issue later

**Mitigation:**
- Add database indexes on frequently queried columns (user_id, due_date)
- Implement Redis caching for calendar queries
- Load test API with 100+ concurrent users
- Monitor query performance with logging
- Plan for database scaling if user base grows

---

#### Risk 4: Security Vulnerabilities
**Impact:** High - Data breach would destroy user trust  
**Likelihood:** Low - Following best practices, but always a risk

**Mitigation:**
- Conduct security audit in week 4
- Use HTTPS for all API communication
- Store passwords with bcrypt (industry standard)
- Encrypt Plaid tokens at rest
- Implement rate limiting to prevent brute force attacks
- Regular dependency updates for security patches

---

### Product Risks

#### Risk 5: Low User Engagement
**Impact:** High - App only valuable if users engage regularly  
**Likelihood:** Medium - Utility apps can have low engagement

**Mitigation:**
- Focus on notification quality (right time, right message)
- Make marking payments super fast (1 tap)
- Add payment streak tracking to encourage consistency
- Send weekly summary emails ("You paid 3/4 bills on time this month!")
- Iterate based on retention metrics

---

#### Risk 6: Manual Entry Friction
**Impact:** Medium - Users may abandon if too much effort  
**Likelihood:** Medium - Manual data entry is tedious

**Mitigation:**
- Keep required fields minimal (3 fields only)
- Pre-populate bank names in dropdown (no typing)
- Allow skipping optional fields
- Show progress indicators ("1 of 3 cards added")
- Add Plaid in week 4 to reduce friction
- Highlight time saved vs late fees in onboarding

---

#### Risk 7: Notification Fatigue
**Impact:** Medium - Users may disable notifications if annoying  
**Likelihood:** Medium - Balance between helpful and spammy

**Mitigation:**
- Default to 2 reminders only (3-day, 1-day)
- Allow full customization in settings
- Never send after payment marked as paid
- Use clear, concise notification copy
- A/B test notification timing and copy
- Monitor opt-out rates

---

### Business Risks

#### Risk 8: API Costs Exceed Budget
**Impact:** Medium - Plaid costs scale with users  
**Likelihood:** Low - Free tier covers beta, costs predictable

**Mitigation:**
- Use Plaid free tier for beta (200 calls)
- Monitor API usage dashboard weekly
- Set budget alerts in Plaid console
- Have pricing model ready before scaling (freemium vs subscription)
- Consider alternative APIs if Plaid too expensive at scale

---

#### Risk 9: App Store Rejection
**Impact:** High - Delays public launch  
**Likelihood:** Low - Following app store guidelines

**Mitigation:**
- Review Apple App Store guidelines before submission
- Review Google Play policies before submission
- Have privacy policy and terms of service ready
- Test on latest iOS and Android versions
- Submit early for review (allow 7-14 days)
- Have contingency plan if rejected (fix and resubmit)

---

#### Risk 10: Competitor Launches Similar Product
**Impact:** Medium - Could split market share  
**Likelihood:** Medium - Credit card tracking is obvious need

**Mitigation:**
- Move fast (4-week MVP vs 6-month development)
- Focus on Canadian market specifically
- Build community with beta users
- Differentiate on UX simplicity
- Plan feature roadmap (budget planner) for defensibility

---

## Post-MVP Roadmap

### Version 1.1 - Beta Feedback (Q2 2026)
**Timeline:** 4 weeks after MVP launch

**Planned Features:**
- Dark mode
- Export payment history to CSV
- Multiple user profiles/household sharing
- Improved onboarding (based on beta feedback)
- Bug fixes and performance improvements
- French language support

**Goals:**
- Increase retention from 40% to 50% (day 30)
- Reduce onboarding drop-off from 20% to 10%
- Increase average cards per user from 2.5 to 3.0

---

### Version 2.0 - Budget Planner (Q3-Q4 2026)
**Timeline:** 8-12 weeks after v1.1

**Planned Features:**
- Budget creation by category (groceries, gas, dining, etc.)
- Budget vs actual spending tracking
- Spending insights and trends
- Overspending alerts
- Budget templates (50/30/20 rule, zero-based budgeting)

**Goals:**
- Increase DAU from 40% to 55%
- Increase session time from 2 min to 5 min
- Enable premium tier for budget features ($4.99/month)

---

### Version 3.0 - Financial Hub (2027)
**Timeline:** 6 months after v2.0

**Planned Features:**
- Bank account balance tracking
- Investment account monitoring
- Loan and mortgage tracking
- Net worth dashboard
- Bill payment integration (pay directly in app)
- Credit score monitoring

**Goals:**
- Become "single source of truth" for financial life
- 100k+ active users
- $50k+ monthly recurring revenue
- Expand to US market

---

## Appendix

### Team Roles & Responsibilities

**Backend Developer:**
- Owns all API development
- Database design and migrations
- Server deployment and DevOps
- Security implementation

**Frontend Developer:**
- Owns all React Native development
- UI/UX implementation
- Mobile app deployment (App Store, Google Play)
- Client-side performance optimization

**Product Manager:**
- Owns product roadmap and prioritization
- User research and feedback collection
- App store listing and marketing materials
- Success metrics tracking

**QA/Tester:**
- Test planning and execution
- Bug reporting and tracking
- User acceptance testing
- Performance and accessibility testing

**Designer (Part-time/Contractor):**
- UI mockups and prototypes
- Brand identity (logo, colors, typography)
- App store screenshots and graphics
- Onboarding tutorial illustrations

---

### Tech Stack Summary

**Mobile App:**
- React Native 0.73+
- React Navigation 6.x
- Axios (API client)
- AsyncStorage (local data)
- react-native-calendars
- Firebase SDK (push notifications)
- Plaid React Native SDK (optional)

**Backend:**
- Node.js 20+
- Express 4.x
- TypeScript
- PostgreSQL 15+
- Redis 7+
- Firebase Admin SDK
- Plaid Node SDK (optional)
- bcrypt (password hashing)
- jsonwebtoken (JWT auth)
- node-cron (scheduled tasks)
- Winston (logging)

**Infrastructure:**
- AWS RDS (PostgreSQL)
- AWS ElastiCache (Redis)
- AWS ECS (backend hosting)
- AWS S3 (backups, assets)
- Firebase Cloud Messaging
- Sentry (error tracking)
- Google Analytics or Mixpanel

---

### Environment Variables Template

```bash
# Backend .env
NODE_ENV=development
PORT=3000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/payflow_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=30d

# Firebase
FIREBASE_PROJECT_ID=payflow-app
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@payflow-app.iam.gserviceaccount.com

# Plaid (optional)
PLAID_CLIENT_ID=your-plaid-client-id
PLAID_SECRET=your-plaid-secret
PLAID_ENV=sandbox

# SendGrid (future)
SENDGRID_API_KEY=your-sendgrid-key

# Sentry
SENTRY_DSN=your-sentry-dsn
```

---

### Useful Resources

**Documentation:**
- [Plaid Quickstart](https://plaid.com/docs/quickstart/)
- [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [PostgreSQL Best Practices](https://www.postgresql.org/docs/)

**Design:**
- [Material Design 3](https://m3.material.io/)
- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Figma Community - Finance App Templates](https://www.figma.com/community)

**Testing:**
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Jest](https://jestjs.io/)
- [Supertest](https://github.com/visionmedia/supertest) (API testing)

---

## Document Change Log

**v1.0 - January 31, 2026**
- Initial MVP breakdown created
- 7 modules defined with 28 user stories
- 60+ technical tasks identified
- 4-week sprint plan detailed
- Success metrics and validation plan added
- Risk mitigation strategies documented

---

**Next Review Date:** February 7, 2026 (after Week 1 completion)

---

**Questions or Feedback?**
Contact Product Manager or create issue in project tracker.

**Let's build PayFlow! 🚀💳🇨🇦**
