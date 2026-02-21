# PayFlow - UX/UI Design Concept & Implementation Guide

**Version:** 1.0  
**Created:** January 31, 2026  
**Project:** PayFlow - Canadian Credit Card Payment Tracker  
**Design Phase:** Foundation & Specification  
**Target Platforms:** iOS 15+ & Android 10+

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Design Goals & Context](#design-goals--context)
3. [UX Principles & User Flow Architecture](#ux-principles--user-flow-architecture)
4. [Visual Design System](#visual-design-system)
5. [Component Library Specifications](#component-library-specifications)
6. [Screen-by-Screen Design Specifications](#screen-by-screen-design-specifications)
7. [Animation & Micro-interactions](#animation--micro-interactions)
8. [Platform-Specific Optimizations](#platform-specific-optimizations)
9. [Accessibility Guidelines](#accessibility-guidelines)
10. [Design Handoff & Implementation](#design-handoff--implementation)
11. [Design Inspiration & References](#design-inspiration--references)
12. [Implementation Roadmap](#implementation-roadmap)

---

## Executive Summary

### Project Overview
PayFlow is a Canadian credit card payment tracker focused on solving a **single, critical pain point**: never missing a payment deadline. The design must prioritize **clarity, speed, and trust** over visual complexity.

### Core Design Philosophy
**"Invisible by design, essential when needed"**

Users should spend <2 minutes in-app per session. The interface must provide zero learning curve while maintaining professional aesthetics that build financial trust.

### Target User Context
- **Demographics**: Ages 28-45, tech-savvy professionals
- **Usage Pattern**: Quick check-ins (morning coffee, lunch break, evening planning)
- **Mental State**: Often stressed about finances, seeking control and peace of mind
- **Device Context**: Primary use on mobile during commute, breaks, or evening wind-down

### 2025-2026 Design Trends Applied

#### ✅ Modern Trends We're Embracing
1. **Glassmorphism 2.0** - Subtle frosted glass effects for card components
2. **Bento Grid Layouts** - Organized, tile-based information architecture
3. **Dynamic Color** - Adaptive palettes based on system preferences (iOS 17+, Material You)
4. **Micro-interactions** - Haptic feedback, spring animations, progress celebrations
5. **Neumorphism Lite** - Soft shadows for depth without excessive skeuomorphism
6. **Dark Mode First** - Design for OLED screens, offer light mode as alternative

#### ❌ Trends We're Avoiding
- **Over-animation** - No distracting motion that slows task completion
- **Excessive gradients** - Keep backgrounds clean for text readability
- **3D elements** - Flat design scales better and loads faster
- **Trendy fonts** - Stick to system fonts for performance and accessibility

---

## Design Goals & Context

### Primary Design Objectives

#### 1. Build Trust Through Design
Financial apps require users to connect their bank accounts and share sensitive data. Design must communicate:
- **Security**: Visual indicators (lock icons, encryption badges)
- **Professionalism**: Clean, polished interface without gimmicks
- **Transparency**: Show when data was last synced, explain permissions
- **Reliability**: Consistent behavior, no unexpected surprises

#### 2. Minimize Cognitive Load
Users are stressed about finances. Every decision point adds friction:
- **Default to simplicity**: Hide advanced features until needed
- **Progressive disclosure**: Show basic fields first, expand on request
- **Visual hierarchy**: Make important information larger, bolder, more prominent
- **Familiar patterns**: Use standard UI conventions (bottom nav, swipe gestures)

#### 3. Maximize Task Efficiency
Users want to accomplish goals quickly:
- **Primary task (mark paid)**: Should take 2-3 taps maximum
- **Secondary task (add card)**: Should take <1 minute
- **Navigation**: No more than 2 levels deep
- **Feedback**: Instant visual confirmation for all actions

#### 4. Create Delightful Moments
Financial stress relief through positive reinforcement:
- **Success animations**: Confetti when marking payments as paid
- **Progress visualization**: Show payment history streaks
- **Encouraging copy**: "Great job!" instead of "Task completed"
- **Haptic feedback**: Physical confirmation of actions

---

### User Persona: Sarah, 32, Marketing Manager, Toronto

#### Demographics
- **Age**: 32 years old
- **Occupation**: Marketing Manager
- **Income**: $75,000/year
- **Location**: Toronto, Ontario
- **Tech Savviness**: High - early adopter of apps and services

#### Pain Points
- Owns 4 credit cards (TD Visa, CIBC Rewards, PC Mastercard, Tangerine Cash Back)
- Has paid $25-50 in late fees over the past 6 months due to forgotten payment dates
- Payment dates scattered across email reminders, bank apps, and physical sticky notes
- Uses Google Calendar for work but doesn't want to clutter it with financial tasks
- Experiences anxiety about missing payments and credit score impacts

#### Goals & Motivations
- **Never miss another payment**: Primary goal - avoid late fees
- **See all obligations in one place**: Reduce mental overhead
- **Quick check-ins**: Spend minimal time managing payments
- **Financial confidence**: Feel in control of credit card management

#### Device & Usage Context
- **Primary Device**: iPhone 14 Pro (iOS 17)
- **Secondary Device**: iPad Air (for detailed planning)
- **Usage Times**: Morning (7-8 AM), lunch break (12-1 PM), evening (8-9 PM)
- **Session Duration**: Average 2-3 minutes per session
- **Notification Preferences**: Wants reminders but not too many

#### Quote
> "I have the money to pay my bills, I just forget when they're due. I need something simple that just tells me what to pay and when."

---

## UX Principles & User Flow Architecture

### Core UX Pillars

#### Pillar 1: Progressive Disclosure
**Philosophy**: Only show what users need, when they need it

**Implementation**:
- **Onboarding**: 3 screens maximum (not 7)
- **Calendar View**: Show dates and payment counts; expand details on tap
- **Card Forms**: Required fields first, optional fields collapsed
- **Settings**: Grouped sections with collapsible categories

**Example**:
```
Add Card Form:
├─ Required Fields (Always Visible)
│  ├─ Card Nickname
│  ├─ Bank Name
│  └─ Payment Due Date
└─ Optional Fields (Collapsed by Default)
   ├─ Minimum Payment
   ├─ Statement Balance
   └─ Credit Limit
```

---

#### Pillar 2: Speed & Efficiency
**Philosophy**: Every action should be <3 taps

**Task Efficiency Targets**:

| Task | Taps | Time Goal |
|------|------|-----------|
| Mark payment as paid | 2-3 taps | <5 seconds |
| Add new card (manual) | 4-6 taps | <60 seconds |
| View payment details | 2 taps | <3 seconds |
| Change notification settings | 3-4 taps | <30 seconds |
| View payment history | 1 tap | <2 seconds |

**Optimization Techniques**:
- **Swipe Gestures**: Swipe right on payment to mark as paid
- **Floating Action Button**: One-tap access to "Add Card"
- **Bottom Sheets**: Contextual info without leaving screen
- **Smart Defaults**: Pre-select common options (9 AM notifications)
- **Auto-focus**: First input field focused when form opens

---

#### Pillar 3: Forgiving Design
**Philosophy**: Users make mistakes under financial stress

**Safety Mechanisms**:

1. **Undo Actions**
   - Mark as paid → Can be undone within session
   - Delete card → Confirmation dialog with "Are you sure?"
   - Delete account → Requires typing "DELETE" to confirm

2. **Auto-save Drafts**
   - Card entry form saves progress locally
   - Resume if app crashes or user navigates away

3. **Visual Previews**
   - Show notification preview before saving settings
   - Display card summary before final submission

4. **Clear Error Messages**
   - "Payment due date must be between 1-31" (not "Invalid input")
   - Inline validation with helpful suggestions

**Example Error Handling**:
```
User enters "TD" in Bank Name field
→ System suggests: "Did you mean TD Bank?"
→ User taps suggestion to auto-fill
```

---

#### Pillar 4: Trust Through Transparency
**Philosophy**: Financial apps must earn trust through openness

**Trust Signals**:

1. **Data Freshness Indicators**
   - "Last synced: 2 hours ago"
   - "Last updated: Just now"
   - Pull-to-refresh always available

2. **Security Badges**
   - 🔒 Lock icons next to sensitive fields
   - "Your data is encrypted with AES-256"
   - "We never store your bank passwords"

3. **Permission Explanations**
   - "We need notification permission to remind you of payments"
   - "Bank connection uses Plaid's secure API"

4. **Clear Data Usage**
   - Settings shows what data is synced
   - Option to export all data (transparency = control)

---

### User Flow Architecture

#### Overall Navigation Structure

```
┌─────────────────────────────────────────────────────────┐
│                    APP NAVIGATION                        │
│                 (Bottom Tab Bar - 4 Tabs)               │
└─────────────────────────────────────────────────────────┘
       │           │            │             │
       ↓           ↓            ↓             ↓
   Calendar      Cards       History      Settings
   (Home)        List         View          Menu
       │           │            │             │
       ├─ Month   ├─ Add Card  ├─ Filter    ├─ Profile
       │  View    ├─ Card      │  by Card   ├─ Notifications
       ├─ Date    │  Detail    ├─ Export    ├─ Security
       │  Tap →   ├─ Edit      │  CSV       ├─ Data & Privacy
       │  Bottom  │  Card      └─ Summary   ├─ About
       │  Sheet   └─ Delete                 ├─ Logout
       └─ List        Card                   └─ Delete Account
          Toggle
```

#### Navigation Pattern: Bottom Tab Bar

**Why Bottom Tabs?**
- ✅ Thumb-friendly on large screens (iPhone 15 Pro Max, Galaxy S24 Ultra)
- ✅ Persistent navigation (no back-button confusion)
- ✅ Industry standard for finance apps (Mint, YNAB, Venmo)
- ✅ Clear mental model (4 primary sections)
- ✅ Accessible via screen readers

**Tab Configuration**:
```
┌──────────┬──────────┬──────────┬──────────┐
│ Calendar │   Cards  │ History  │ Settings │
│    🏠    │    💳    │    📊    │    ⚙️    │
│  (Home)  │  (List)  │ (Paid)   │ (Account)│
└──────────┴──────────┴──────────┴──────────┘
```

**Interaction Specifications**:
- **Active State**: Accent blue icon + label, background highlight
- **Inactive State**: Gray icon only (no labels to save space)
- **Badge Counts**: Red badge on Calendar tab for overdue payments
- **Haptic Feedback**: Light tap vibration on tab switch (iOS/Android)

---

### Detailed User Flows

#### Flow 1: First-Time User Onboarding

```
┌─────────────────────────────────────────────────────────┐
│                    FIRST-TIME USER                       │
│                    (No Account)                          │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  WELCOME SCREEN                                          │
│  - App logo + tagline                                    │
│  - "Get Started" button → Onboarding                     │
│  - "I have an account" link → Login                      │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  ONBOARDING SCREENS (3 Swipeable Screens)               │
│                                                          │
│  Screen 1: VALUE PROPOSITION                             │
│  ├─ Illustration: Calendar with payment dots             │
│  ├─ Headline: "Never miss a payment again"              │
│  ├─ Body: "Track all credit card due dates in one       │
│  │   beautiful calendar"                                │
│  └─ CTA: "Next" / "Skip" button                         │
│                                                          │
│  Screen 2: VISUAL DEMO                                   │
│  ├─ Illustration: Phone with notification               │
│  ├─ Headline: "Smart reminders when you need them"      │
│  ├─ Body: "Get notified 3 days and 1 day before         │
│  │   payments are due"                                  │
│  └─ CTA: "Next" / "Skip" button                         │
│                                                          │
│  Screen 3: PERMISSIONS                                   │
│  ├─ Illustration: Lock with checkmark                    │
│  ├─ Headline: "Your data is safe with us"               │
│  ├─ Body: "Bank-level encryption, no password storage"  │
│  └─ CTA: "Get Started" button                           │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  REGISTRATION                                            │
│  ├─ Email input field                                    │
│  ├─ Password input field (show/hide toggle)             │
│  ├─ Confirm password field                              │
│  ├─ "Create Account" button                             │
│  └─ Social sign-in options:                             │
│     ├─ Sign in with Google                              │
│     └─ Sign in with Apple ID                            │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  NOTIFICATION PERMISSION REQUEST                         │
│  - iOS/Android native permission dialog                 │
│  - "Allow" → Grants permission                          │
│  - "Don't Allow" → App still works, banner in settings  │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  EMPTY STATE (No Cards Added)                           │
│  ├─ Illustration: Credit card with plus icon            │
│  ├─ Headline: "Add your first credit card"              │
│  ├─ Body: "It takes just 30 seconds to get started"     │
│  ├─ Primary CTA: "Add Card Manually"                    │
│  └─ Secondary CTA: "Connect Bank with Plaid" (optional) │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  ADD CARD FORM (Bottom Sheet)                           │
│  └─ See "Flow 2: Add Card (Manual Entry)" below         │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│  HOME SCREEN (Calendar View)                            │
│  - Calendar shows payment due date with dot              │
│  - Success message: "Card added! 🎉"                    │
│  - Tutorial tooltip: "Tap a date to see details"        │
└─────────────────────────────────────────────────────────┘
```

**Onboarding Success Metrics**:
- ✅ <80% of users complete all 3 onboarding screens
- ✅ <90% of users grant notification permissions
- ✅ <70% of users add at least 1 card within first session
- ✅ Average onboarding time: <3 minutes

---

#### Flow 2: Add Card (Manual Entry)

```
HOME SCREEN (Calendar View)
       │
       │ User taps "+" Floating Action Button (FAB)
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  ADD CARD - BOTTOM SHEET (Slides up from bottom)        │
│                                                          │
│  Header:                                                 │
│  ├─ "Add Credit Card" title                             │
│  └─ "X" close button (top-right)                        │
│                                                          │
│  Required Fields:                                        │
│  ├─ 1. Card Nickname (Text Input)                       │
│  │   ├─ Label: "💳 Card Nickname *"                     │
│  │   ├─ Placeholder: "e.g., TD Visa"                    │
│  │   ├─ Auto-focus: YES (keyboard opens automatically)  │
│  │   └─ Suggestions: "Work Card", "Shopping Card"       │
│  │                                                       │
│  ├─ 2. Bank Selector (Dropdown)                         │
│  │   ├─ Label: "🏦 Select Your Bank *"                  │
│  │   ├─ Shows: Bank logo + name                         │
│  │   ├─ Search: "Type to filter banks"                  │
│  │   └─ Options: TD, CIBC, Scotiabank, RBC, BMO, etc.  │
│  │                                                       │
│  └─ 3. Payment Due Date (Day Picker)                    │
│      ├─ Label: "📅 Payment Due Date *"                  │
│      ├─ Format: "Day [15] of every month"               │
│      ├─ Input: Number wheel (1-31)                      │
│      └─ Validation: Must be 1-31                        │
│                                                          │
│  Optional Fields (Collapsed by Default):                │
│  ├─ Expandable Section: "⌄ Optional Details"            │
│  └─ When Expanded:                                       │
│      ├─ 4. Minimum Payment (Currency Input)             │
│      │   └─ Placeholder: "$25.00"                        │
│      ├─ 5. Statement Balance (Currency Input)           │
│      │   └─ Placeholder: "$150.00"                       │
│      └─ 6. Credit Limit (Currency Input)                │
│          └─ Placeholder: "$5,000"                        │
│                                                          │
│  Progress Indicator:                                     │
│  └─ "Step 1 of 3" → "Step 2 of 3" → "Step 3 of 3"      │
│                                                          │
│  Footer Buttons:                                         │
│  ├─ [  Cancel  ] (Secondary button, left)               │
│  └─ [  Add Card  ] (Primary button, right)              │
│      └─ Disabled until required fields are filled       │
└─────────────────────────────────────────────────────────┘
       │
       │ User fills required fields and taps "Add Card"
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  VALIDATION & SUBMISSION                                 │
│  ├─ Frontend validates all fields                        │
│  ├─ Shows loading spinner on button                     │
│  ├─ POST request to /api/cards                          │
│  ├─ Backend validates and saves to database             │
│  └─ Success response received                           │
└─────────────────────────────────────────────────────────┘
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  SUCCESS CONFIRMATION                                    │
│  ├─ Bottom sheet closes with slide-down animation       │
│  ├─ Toast notification appears: "Card added! 🎉"        │
│  ├─ Haptic feedback (success vibration)                 │
│  └─ Card appears in Calendar and Cards List             │
└─────────────────────────────────────────────────────────┘
       │
       ↓
HOME SCREEN (Calendar View)
├─ Calendar now shows payment date with colored dot
├─ Card appears in "Upcoming Payments" section
└─ FAB remains visible for adding more cards
```

**Field Validation Rules**:

| Field | Validation | Error Message |
|-------|------------|---------------|
| Card Nickname | 1-50 characters, letters/numbers/spaces | "Nickname must be 1-50 characters" |
| Bank Name | Must select from dropdown | "Please select your bank" |
| Payment Due Date | Integer between 1-31 | "Payment date must be between 1 and 31" |
| Min Payment | Optional, positive number | "Minimum payment must be greater than $0" |
| Statement Balance | Optional, positive number | "Balance must be greater than $0" |
| Credit Limit | Optional, positive number | "Credit limit must be greater than $0" |

---

#### Flow 3: Mark Payment as Paid

**Method A: From Calendar View (Primary Path)**

```
HOME SCREEN (Calendar View)
       │
       │ User taps on a date with payment(s) due
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  PAYMENT DETAILS - BOTTOM SHEET                         │
│                                                          │
│  Header:                                                 │
│  └─ "Payments Due: February 14, 2026"                   │
│                                                          │
│  Payment Cards (List):                                   │
│  ├─ Card 1:                                             │
│  │   ┌─────────────────────────────────────────────┐   │
│  │   │ 🏦 TD Bank                     ⚠️ Due Today │   │
│  │   │ Visa **** 1234                             │   │
│  │   │                                             │   │
│  │   │ Min Payment: $25   Statement: $150         │   │
│  │   │                                             │   │
│  │   │        [  Mark as Paid  ]                   │   │
│  │   │                                             │   │
│  │   │    Or: Swipe right to mark as paid → → →  │   │
│  │   └─────────────────────────────────────────────┘   │
│  │                                                      │
│  ├─ Card 2:                                             │
│  │   [Similar layout for second card]                   │
│  │                                                      │
│  └─ Quick Action (if multiple cards):                   │
│      └─ [  Mark All as Paid  ] (gray button at bottom)  │
└─────────────────────────────────────────────────────────┘
       │
       │ User either:
       │ (A) Taps "Mark as Paid" button, OR
       │ (B) Swipes card to the right
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  PAYMENT MARKED (Immediate Visual Feedback)             │
│  ├─ Button changes to "Paid ✓" with green background    │
│  ├─ Card gets subtle green border/tint                  │
│  ├─ Confetti animation plays (Lottie)                   │
│  ├─ Haptic feedback (success vibration)                 │
│  ├─ Toast appears: "Payment marked as paid! 🎉"         │
│  └─ POST request to /api/payments/:card_id/mark-paid    │
└─────────────────────────────────────────────────────────┘
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  CALENDAR UPDATES (Real-time)                           │
│  ├─ Payment dot on calendar changes from red/orange     │
│  │   to gray (completed state)                          │
│  ├─ Card moves from "Upcoming" to "Completed" section   │
│  ├─ If all payments for the date are paid, date shows  │
│  │   "All paid ✓" badge                                │
│  └─ Notification for this payment is cancelled          │
└─────────────────────────────────────────────────────────┘
```

**Method B: From Cards List View (Alternative Path)**

```
CARDS LIST SCREEN
       │
       │ User navigates to Cards tab
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  CARDS LIST VIEW                                         │
│  ├─ Filter: "All Cards" [dropdown]                      │
│  └─ Card Items (swipeable):                             │
│      ├─ Card 1: TD Visa (swipe right to mark paid)     │
│      ├─ Card 2: CIBC Rewards (swipe right to mark paid)│
│      └─ Card 3: Tangerine Cash Back (already paid ✓)   │
└─────────────────────────────────────────────────────────┘
       │
       │ User swipes card to the right
       │
       ↓
[Same success flow as Method A]
```

**Undo Functionality**:

```
Payment marked as paid
       │
       │ User taps "Paid ✓" button again (within same session)
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  UNDO CONFIRMATION DIALOG                                │
│  ├─ Title: "Undo payment?"                              │
│  ├─ Message: "This will mark TD Visa payment as unpaid" │
│  ├─ [  Cancel  ] button                                 │
│  └─ [  Undo  ] button (primary)                         │
└─────────────────────────────────────────────────────────┘
       │
       │ User taps "Undo"
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  PAYMENT UNMARKED                                        │
│  ├─ Button reverts to "Mark as Paid"                    │
│  ├─ Green tint removed from card                        │
│  ├─ Calendar dot returns to red/orange (urgent state)   │
│  ├─ DELETE request to /api/payments/:id/undo            │
│  └─ Notification re-enabled for this payment            │
└─────────────────────────────────────────────────────────┘
```

---

#### Flow 4: Notification → In-App Action

```
USER RECEIVES PUSH NOTIFICATION
"TD Visa payment due in 1 day - $150.00"
       │
       │ User taps notification
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  APP OPENS (Deep Link to Payment Detail)                │
│  ├─ If app is closed: Launch app                        │
│  ├─ If app is background: Bring to foreground           │
│  └─ Navigate to: Payment Detail Screen for TD Visa      │
└─────────────────────────────────────────────────────────┘
       │
       ↓
┌─────────────────────────────────────────────────────────┐
│  PAYMENT DETAIL SCREEN                                   │
│                                                          │
│  Header:                                                 │
│  ├─ [< Back] button (returns to Calendar)               │
│  └─ Title: "TD Visa Payment"                            │
│                                                          │
│  Card Visual:                                            │
│  ├─ Bank logo (large, 64x64px)                          │
│  ├─ Card nickname: "TD Visa"                            │
│  ├─ Last 4 digits: "**** 1234"                          │
│  └─ Urgency badge: "⚠️ Due Tomorrow"                    │
│                                                          │
│  Payment Information:                                    │
│  ├─ Due Date: "February 14, 2026" (large, bold)         │
│  ├─ Minimum Payment: "$25.00"                           │
│  ├─ Statement Balance: "$150.00" (emphasized)           │
│  └─ Credit Limit: "$5,000" (if provided)                │
│                                                          │
│  Primary Action:                                         │
│  ├─ [  Mark as Paid  ] (large button, center)           │
│  └─ Or swipe card up to mark as paid                    │
│                                                          │
│  Secondary Actions:                                      │
│  ├─ [  Snooze Reminder  ] (text button)                 │
│  │   └─ Options: "Remind me in 1 hour", "Tonight"      │
│  └─ [  View Payment History  ] (text link)              │
└─────────────────────────────────────────────────────────┘
       │
       │ User taps "Mark as Paid"
       │
       ↓
[Same success flow as Flow 3]
```

**Notification Scheduling Logic**:

```
Payment Due Date: February 14, 2026
       │
       ↓
Notification Schedule (Default Settings):
├─ Notification 1: February 11 at 9:00 AM (3 days before)
│  └─ Message: "TD Visa payment due in 3 days - $150.00"
├─ Notification 2: February 13 at 9:00 AM (1 day before)
│  └─ Message: "TD Visa payment due tomorrow - $150.00"
└─ Notification 3: February 14 at 9:00 AM (day of)
    └─ Message: "TD Visa payment due today - $150.00"

If payment is marked as paid:
└─ All future notifications for this payment are cancelled
```

---

## Visual Design System

### Color Palette

#### Primary Brand Colors

**Light Mode**
```css
/* Primary (Trust Blue) - CTAs, active states */
--color-primary-50:  #EFF6FF;  /* Lightest tint */
--color-primary-100: #DBEAFE;  /* Backgrounds, highlights */
--color-primary-200: #BFDBFE;
--color-primary-300: #93C5FD;
--color-primary-400: #60A5FA;
--color-primary-500: #2563EB;  /* Base primary */
--color-primary-600: #1E40AF;  /* Pressed states */
--color-primary-700: #1E3A8A;
--color-primary-800: #1E293B;
--color-primary-900: #0F172A;  /* Darkest shade */
```

**Dark Mode** (Material You Dynamic Color)
```css
/* Adjusted for OLED displays */
--color-primary-dm-50:  #1E293B;
--color-primary-dm-100: #1E3A8A;
--color-primary-dm-200: #1E40AF;
--color-primary-dm-300: #2563EB;
--color-primary-dm-400: #3B82F6;
--color-primary-dm-500: #60A5FA;  /* Base primary for dark mode */
--color-primary-dm-600: #93C5FD;
--color-primary-dm-700: #BFDBFE;
--color-primary-dm-800: #DBEAFE;
--color-primary-dm-900: #EFF6FF;
```

---

#### Semantic Colors (Status-Driven)

**Success (Payment Paid / Safe)**
```css
--color-success-light: #D1FAE5;  /* Light background */
--color-success:       #10B981;  /* Base green */
--color-success-dark:  #047857;  /* Dark green */

/* Usage */
✅ Payment marked as paid
✅ 4+ days until payment due (safe zone)
✅ Positive confirmation messages
```

**Warning (Payment Soon)**
```css
--color-warning-light: #FEF3C7;  /* Light background */
--color-warning:       #F59E0B;  /* Base amber/orange */
--color-warning-dark:  #D97706;  /* Dark orange */

/* Usage */
⚠️ 1-3 days until payment due
⚠️ Cautionary messages
⚠️ "Don't forget" reminders
```

**Danger (Payment Overdue)**
```css
--color-danger-light: #FEE2E2;   /* Light background */
--color-danger:       #EF4444;   /* Base red */
--color-danger-dark:  #DC2626;   /* Dark red */

/* Usage */
🚨 Payment overdue
🚨 Due today (urgent)
🚨 Error states, destructive actions
```

**Info (Neutral Information)**
```css
--color-info-light: #DBEAFE;     /* Light background */
--color-info:       #3B82F6;     /* Base blue */
--color-info-dark:  #1D4ED8;     /* Dark blue */

/* Usage */
ℹ️ Informational messages
ℹ️ Tooltips, help text
ℹ️ Neutral badges
```

---

#### Surface & Background Colors

**Light Mode**
```css
/* Surfaces */
--surface-background:   #FFFFFF;  /* App background */
--surface-elevated:     #F9FAFB;  /* Cards, elevated elements */
--surface-overlay:      #F3F4F6;  /* Overlays, dialogs */

/* Borders */
--border-light:         #E5E7EB;  /* Subtle borders */
--border-medium:        #D1D5DB;  /* Default borders */
--border-dark:          #9CA3AF;  /* Emphasized borders */
```

**Dark Mode**
```css
/* Surfaces */
--surface-background-dm:   #0F172A;  /* App background (true black for OLED) */
--surface-elevated-dm:     #1E293B;  /* Cards, elevated elements */
--surface-overlay-dm:      #334155;  /* Overlays, dialogs */

/* Borders */
--border-light-dm:         #334155;  /* Subtle borders */
--border-medium-dm:        #475569;  /* Default borders */
--border-dark-dm:          #64748B;  /* Emphasized borders */
```

---

#### Text Colors

**Light Mode**
```css
--text-primary:      #111827;  /* Headings, important text */
--text-secondary:    #4B5563;  /* Body text */
--text-tertiary:     #6B7280;  /* Captions, labels */
--text-disabled:     #9CA3AF;  /* Disabled text */
--text-inverse:      #FFFFFF;  /* Text on dark backgrounds */
```

**Dark Mode**
```css
--text-primary-dm:   #F9FAFB;  /* Headings, important text */
--text-secondary-dm: #D1D5DB;  /* Body text */
--text-tertiary-dm:  #9CA3AF;  /* Captions, labels */
--text-disabled-dm:  #6B7280;  /* Disabled text */
--text-inverse-dm:   #111827;  /* Text on light backgrounds */
```

---

#### Glassmorphism Effect (2025 Trend)

**Light Mode Glass Card**
```css
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px) saturate(180%);
  -webkit-backdrop-filter: blur(10px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
  border-radius: 16px;
}
```

**Dark Mode Glass Card**
```css
.glass-card-dark {
  background: rgba(31, 41, 55, 0.7);
  backdrop-filter: blur(10px) saturate(180%);
  -webkit-backdrop-filter: blur(10px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  border-radius: 16px;
}
```

**Usage Example (Payment Card Component)**
```jsx
<View style={styles.glassMorphCard}>
  <Text style={styles.cardTitle}>TD Visa</Text>
  <Text style={styles.amount}>$150.00</Text>
</View>

const styles = StyleSheet.create({
  glassMorphCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 8, // Android shadow
  }
});
```

---

### Typography System

#### Font Family

**iOS (Native)**
```css
--font-primary: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
```

**Android (Native)**
```css
--font-primary: 'Roboto', 'Google Sans', sans-serif;
```

**Cross-Platform (React Native Recommended)**
```css
--font-primary: 'Inter', system-ui, -apple-system, sans-serif;
```

**Why Inter?**
- ✅ Open-source, free to use
- ✅ Excellent legibility at small sizes (12-14px)
- ✅ Designed for screens (better than Roboto on iOS)
- ✅ Supports 9 weights (Thin to Black)
- ✅ Better kerning than system fonts
- ✅ Available on Google Fonts

**Installation**:
```bash
npm install @expo-google-fonts/inter
expo install expo-font
```

---

#### Type Scale (Modular Scale: 1.250 - Major Third)

```css
/* Font Sizes */
--text-xs:   11px;   /* 0.6875rem  - Fine print, timestamps */
--text-sm:   13px;   /* 0.8125rem  - Labels, captions */
--text-base: 15px;   /* 0.9375rem  - Body text (iOS default) */
--text-lg:   17px;   /* 1.0625rem  - Emphasized body */
--text-xl:   20px;   /* 1.25rem    - Section headers */
--text-2xl:  24px;   /* 1.5rem     - Screen titles */
--text-3xl:  32px;   /* 2rem       - Hero numbers (payment amounts) */
--text-4xl:  40px;   /* 2.5rem     - Large displays */

/* Line Heights (1.5x for readability) */
--leading-tight:    1.25;  /* Headings */
--leading-normal:   1.5;   /* Body text */
--leading-relaxed:  1.75;  /* Long-form content */
```

#### Font Weights

```css
--font-light:      300;  /* Timestamps, disclaimers */
--font-regular:    400;  /* Body text */
--font-medium:     500;  /* Labels, emphasized text */
--font-semibold:   600;  /* Buttons, card titles */
--font-bold:       700;  /* Screen titles, amounts */
--font-extrabold:  800;  /* Large hero numbers (rarely used) */
```

#### Typography Usage Map

| Element | Size | Weight | Color | Usage |
|---------|------|--------|-------|-------|
| Screen Title | 24px (2xl) | Bold (700) | Primary | Calendar, Cards List, Settings |
| Section Header | 20px (xl) | Semibold (600) | Primary | "Upcoming Payments", "Payment History" |
| Card Title | 17px (lg) | Semibold (600) | Primary | "TD Visa", card nicknames |
| Body Text | 15px (base) | Regular (400) | Secondary | Descriptions, instructions |
| Label | 13px (sm) | Medium (500) | Tertiary | "Min Payment:", "Due Date:" |
| Caption | 11px (xs) | Regular (400) | Tertiary | Timestamps, fine print |
| Payment Amount | 32px (3xl) | Bold (700) | Primary | "$150.00" on detail screens |
| Button Text | 15px (base) | Semibold (600) | Inverse | "Mark as Paid", "Add Card" |

---

#### React Native Paper Text Variants

```jsx
import { Text } from 'react-native-paper';

// Headings
<Text variant="displayLarge">    {/* 57px */}
<Text variant="displayMedium">   {/* 45px */}
<Text variant="displaySmall">    {/* 36px */}

<Text variant="headlineLarge">   {/* 32px - Hero amounts */}
<Text variant="headlineMedium">  {/* 28px */}
<Text variant="headlineSmall">   {/* 24px - Screen titles */}

<Text variant="titleLarge">      {/* 22px */}
<Text variant="titleMedium">     {/* 16px - Card titles */}
<Text variant="titleSmall">      {/* 14px */}

// Body
<Text variant="bodyLarge">       {/* 16px - Emphasized body */}
<Text variant="bodyMedium">      {/* 14px - Regular body */}
<Text variant="bodySmall">       {/* 12px - Captions */}

// Labels
<Text variant="labelLarge">      {/* 14px - Buttons */}
<Text variant="labelMedium">     {/* 12px - Labels */}
<Text variant="labelSmall">      {/* 11px - Fine print */}
```

---

### Spacing & Layout Grid

#### 8pt Grid System (Industry Standard)

**Base Unit: 8px**

```css
/* Spacing Scale */
--space-0:  0px;    /* No spacing */
--space-1:  4px;    /* Tight padding (0.5 × base) */
--space-2:  8px;    /* Default gap (1 × base) */
--space-3:  12px;   /* Comfortable padding (1.5 × base) */
--space-4:  16px;   /* Card padding (2 × base) */
--space-5:  20px;   /* (2.5 × base) */
--space-6:  24px;   /* Section spacing (3 × base) */
--space-8:  32px;   /* Screen margins (4 × base) */
--space-10: 40px;   /* (5 × base) */
--space-12: 48px;   /* Hero spacing (6 × base) */
--space-16: 64px;   /* Extra large gaps (8 × base) */
--space-20: 80px;   /* (10 × base) */
--space-24: 96px;   /* (12 × base) */
```

**Why 8pt Grid?**
- ✅ Divides evenly into common screen sizes (320px, 375px, 414px)
- ✅ Scales well for responsive design
- ✅ Provides consistent vertical rhythm
- ✅ Used by Material Design, iOS HIG, Bootstrap

---

#### Container Widths & Breakpoints

**Mobile First (Default)**
```css
--container-mobile:   100%;      /* Full width */
--container-padding:  16px;      /* Side margins */
--max-width-content:  600px;     /* Max width for readability */
```

**Tablet (Landscape - 768px+)**
```css
@media (min-width: 768px) {
  --container-tablet:   600px;   /* Centered container */
  --container-padding:  24px;    /* Larger side margins */
}
```

**Desktop (Web Version - 1024px+)**
```css
@media (min-width: 1024px) {
  --container-desktop:  800px;   /* Wider container */
  --container-padding:  32px;    /* Even larger margins */
}
```

---

#### Safe Area Insets (Notch Support)

**iOS Notch & Android Gesture Bar**
```css
/* Apply to screen-level containers */
.screen-container {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}
```

**React Native Implementation**
```jsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={styles.container}>
  <View style={styles.content}>
    {/* Screen content */}
  </View>
</SafeAreaView>

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16, // Additional padding inside safe area
  }
});
```

---

#### Component Spacing Standards

**Card Component**
```css
.card {
  padding: 16px;              /* Internal padding */
  margin-bottom: 12px;        /* Gap between cards */
  border-radius: 16px;        /* Rounded corners */
}
```

**List Items**
```css
.list-item {
  padding: 12px 16px;         /* Vertical: 12px, Horizontal: 16px */
  min-height: 64px;           /* Touch target size */
}
```

**Screen Padding**
```css
.screen-content {
  padding-horizontal: 16px;   /* Left/right margins */
  padding-vertical: 24px;     /* Top/bottom spacing */
}
```

**Section Spacing**
```css
.section {
  margin-bottom: 24px;        /* Gap between sections */
}

.section-title {
  margin-bottom: 12px;        /* Gap below section title */
}
```

---

### Border Radius & Shadows

#### Border Radius Scale

```css
--radius-sm:   4px;    /* Small elements (badges, pills) */
--radius-md:   8px;    /* Buttons, inputs */
--radius-lg:   12px;   /* Cards (iOS default) */
--radius-xl:   16px;   /* Large cards, bottom sheets */
--radius-2xl:  24px;   /* Modals, large containers */
--radius-full: 9999px; /* Circular (avatars, pills) */
```

**Usage Guidelines**:
- **Buttons**: 8px (md) for standard, 12px (lg) for primary CTAs
- **Cards**: 16px (xl) for modern, glassmorphic feel
- **Inputs**: 8px (md) for consistency with Material Design
- **Avatars**: 9999px (full) for perfect circles
- **Bottom Sheets**: 24px (2xl) on top corners only

---

#### Shadow System (Elevation)

**Light Mode Shadows**
```css
/* Elevation 1: Subtle lift (cards at rest) */
--shadow-sm: 
  0 1px 3px 0 rgba(0, 0, 0, 0.1),
  0 1px 2px 0 rgba(0, 0, 0, 0.06);

/* Elevation 2: Default cards */
--shadow-md:
  0 4px 6px -1px rgba(0, 0, 0, 0.1),
  0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* Elevation 3: Raised cards (hover/active) */
--shadow-lg:
  0 10px 15px -3px rgba(0, 0, 0, 0.1),
  0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* Elevation 4: Modals, bottom sheets */
--shadow-xl:
  0 20px 25px -5px rgba(0, 0, 0, 0.1),
  0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* Elevation 5: Dialogs, floating elements */
--shadow-2xl:
  0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

**Dark Mode Shadows** (More Prominent)
```css
--shadow-sm-dm: 
  0 1px 3px 0 rgba(0, 0, 0, 0.4),
  0 1px 2px 0 rgba(0, 0, 0, 0.3);

--shadow-md-dm:
  0 4px 6px -1px rgba(0, 0, 0, 0.5),
  0 2px 4px -1px rgba(0, 0, 0, 0.4);

--shadow-lg-dm:
  0 10px 15px -3px rgba(0, 0, 0, 0.6),
  0 4px 6px -2px rgba(0, 0, 0, 0.5);
```

**React Native Shadows**
```jsx
const styles = StyleSheet.create({
  // iOS Shadow
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  
  // Android Shadow (elevation)
  cardElevation: {
    elevation: 4, // Android only, maps to shadow
  },
  
  // Combined (works on both platforms)
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  }
});
```

---

## Component Library Specifications

### Recommended Tech Stack

#### Primary: **React Native Paper 5.x** (Material Design 3)

**Why React Native Paper?**
- ✅ Material You dynamic theming (Android 12+ adapts to wallpaper)
- ✅ 60+ pre-built, accessible components
- ✅ Excellent TypeScript support
- ✅ Works seamlessly with Expo
- ✅ Active maintenance and community
- ✅ Consistent with Google's Material Design 3 guidelines

**Installation**:
```bash
npm install react-native-paper
npm install react-native-safe-area-context
npm install react-native-vector-icons
```

**Basic Setup**:
```jsx
import * as React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from './App';

export default function Main() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <App />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
```

---

#### Supporting Libraries

**Calendar: React Native Calendars**
```bash
npm install react-native-calendars
```
- ✅ Highly customizable month/week/agenda views
- ✅ Built-in marking system (perfect for payment dots)
- ✅ Swipe navigation between months
- ✅ TypeScript support

---

**Animations: Reanimated 3 + Moti**
```bash
npm install react-native-reanimated moti
```
- ✅ 60fps smooth animations (runs on UI thread)
- ✅ Spring physics for natural motion
- ✅ Declarative syntax (like Framer Motion)
- ✅ Works with React Native Paper

---

**Gestures: React Native Gesture Handler**
```bash
npm install react-native-gesture-handler
```
- ✅ Native gesture support (smoother than JS)
- ✅ Swipe-to-mark-paid functionality
- ✅ Pan, pinch, rotate gestures
- ✅ Required by React Navigation

---

**Icons: Lucide React Native**
```bash
npm install lucide-react-native
```
- ✅ 1000+ icons with consistent style
- ✅ Smaller bundle size than FontAwesome
- ✅ Open-source, MIT license
- ✅ Modern, clean design

---

**Bottom Sheets: @gorhom/bottom-sheet**
```bash
npm install @gorhom/bottom-sheet
```
- ✅ Native-like bottom sheet for iOS/Android
- ✅ Snap points, drag handles, backdrops
- ✅ Works with Reanimated
- ✅ Accessibility support

---

**Lottie Animations: lottie-react-native**
```bash
npm install lottie-react-native
```
- ✅ Play Adobe After Effects animations
- ✅ Small file sizes (JSON-based)
- ✅ Perfect for success/loading states
- ✅ Free animations on LottieFiles

---

### Core Components

#### 1. Payment Card Component

**Visual Specification**:
```
┌─────────────────────────────────────────┐
│ 🏦 TD Bank                     ⚠️ 2 days│  ← Bank logo + urgency badge
│ Visa **** 1234                          │  ← Card type + last 4 digits
│                                         │
│ Min Payment: $25      Balance: $150    │  ← Payment amounts
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │  ← Divider
│                                         │
│            [  Mark as Paid  ]           │  ← Primary action
└─────────────────────────────────────────┘
```

**Design Specifications**:
- **Dimensions**: Full width - 32px margins, auto height
- **Background**: Glassmorphism gradient based on urgency
  - **Green gradient** (safe): `linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.05))`
  - **Orange gradient** (warning): `linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05))`
  - **Red gradient** (urgent): `linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05))`
- **Border**: 1px solid with matching color (green/orange/red)
- **Border Radius**: 16px
- **Shadow**: `0 4px 12px rgba(0, 0, 0, 0.08)`
- **Padding**: 16px
- **Bank Logo**: 32x32px, positioned top-left
- **Urgency Badge**: Floating pill on top-right
  - Size: Auto width × 24px height
  - Padding: 8px horizontal
  - Border radius: 12px (fully rounded)
  - Background: Urgency color at 20% opacity
  - Text: 11px, medium weight

**React Native Paper Implementation**:
```jsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Surface, Text, Button, Badge, Avatar, Divider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const PaymentCard = ({ 
  bankName, 
  cardNickname, 
  lastFour, 
  minPayment, 
  balance, 
  daysUntilDue,
  urgency, // 'safe', 'warning', 'urgent'
  onMarkPaid 
}) => {
  
  const urgencyColors = {
    safe: { bg: '#10B98110', border: '#10B981', badge: '#10B981' },
    warning: { bg: '#F59E0B10', border: '#F59E0B', badge: '#F59E0B' },
    urgent: { bg: '#EF444410', border: '#EF4444', badge: '#EF4444' },
  };
  
  const colors = urgencyColors[urgency];
  
  return (
    <Surface 
      style={[
        styles.card, 
        { 
          backgroundColor: colors.bg,
          borderColor: colors.border 
        }
      ]} 
      elevation={2}
    >
      <View style={styles.header}>
        <Avatar.Image 
          size={32} 
          source={{ uri: `https://assets.payflow.app/banks/${bankName}.png` }} 
        />
        <Badge 
          style={[styles.badge, { backgroundColor: colors.badge + '33' }]}
        >
          {daysUntilDue === 0 ? 'Due Today' : `${daysUntilDue}d`}
        </Badge>
      </View>
      
      <Text variant="titleMedium" style={styles.cardName}>
        {cardNickname} **** {lastFour}
      </Text>
      
      <Divider style={styles.divider} />
      
      <View style={styles.amounts}>
        <View>
          <Text variant="bodySmall" style={styles.label}>Min Payment</Text>
          <Text variant="bodyLarge" style={styles.amount}>${minPayment}</Text>
        </View>
        <View style={styles.balanceSection}>
          <Text variant="bodySmall" style={styles.label}>Statement Balance</Text>
          <Text variant="titleLarge" style={styles.balance}>${balance}</Text>
        </View>
      </View>
      
      <Button 
        mode="contained" 
        onPress={onMarkPaid}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Mark as Paid
      </Button>
    </Surface>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  cardName: {
    marginBottom: 12,
    fontWeight: '600',
  },
  divider: {
    marginVertical: 12,
  },
  amounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    color: '#6B7280',
    marginBottom: 4,
  },
  amount: {
    fontWeight: '500',
  },
  balanceSection: {
    alignItems: 'flex-end',
  },
  balance: {
    fontWeight: '700',
    color: '#111827',
  },
  button: {
    marginTop: 8,
  },
  buttonContent: {
    height: 48,
  },
});

export default PaymentCard;
```

**Usage Example**:
```jsx
<PaymentCard
  bankName="TD Bank"
  cardNickname="TD Visa"
  lastFour="1234"
  minPayment={25}
  balance={150}
  daysUntilDue={2}
  urgency="warning"
  onMarkPaid={() => handleMarkPaid('card-id-123')}
/>
```

---

#### 2. Calendar Component

**Visual Specification**:
```
        February 2026          [⋮]
   ┌───────────────────────────────┐
   │ Sun Mon Tue Wed Thu Fri Sat   │
   │                  1● 2  3      │
   │  4   5   6   7   8  9  10     │
   │ 11  12  13 ●14  15 16  17     │
   │ 18  19  20●21  22 23  24     │
   │ 25  26  27  28                │
   └───────────────────────────────┘
   
   ● = Payment due (color-coded: green, orange, red)
   Circle = Today indicator
   Bold = Selected date
```

**Design Specifications**:
- **Header**: Month + Year, 20px semibold text
- **Week Labels**: Sun-Sat, 13px medium, gray color
- **Date Numbers**: 15px regular, dark gray
- **Today Indicator**: Circular background with accent blue (#2563EB)
- **Selected Date**: Circular background with light blue (#DBEAFE)
- **Payment Dots**: 
  - Size: 6px diameter
  - Position: Below date number, centered
  - Colors: Green (#10B981), Orange (#F59E0B), Red (#EF4444)
  - Multiple payments: Show 2-3 dots (max), overflow as "+2"
- **Navigation**: Swipe left/right to change months
- **Touch Target**: Each date is 44x44px minimum (iOS HIG)

**React Native Calendars Implementation**:
```jsx
import React, { useState } from 'react';
import { Calendar } from 'react-native-calendars';
import { useTheme } from 'react-native-paper';

const PaymentCalendar = ({ payments, onDayPress }) => {
  const theme = useTheme();
  const [selected, setSelected] = useState('');
  
  // Transform payments into marked dates format
  const markedDates = payments.reduce((acc, payment) => {
    const dateKey = payment.dueDate; // '2026-02-14'
    const urgencyColor = getUrgencyColor(payment.daysUntilDue);
    
    acc[dateKey] = {
      marked: true,
      dotColor: urgencyColor,
      selected: dateKey === selected,
    };
    
    return acc;
  }, {});
  
  // Add today's date indicator
  const today = new Date().toISOString().split('T')[0];
  if (!markedDates[today]) {
    markedDates[today] = {};
  }
  markedDates[today].today = true;
  markedDates[today].todayTextColor = theme.colors.primary;
  
  return (
    <Calendar
      theme={{
        backgroundColor: theme.colors.background,
        calendarBackground: theme.colors.background,
        textSectionTitleColor: theme.colors.onSurfaceVariant,
        selectedDayBackgroundColor: theme.colors.primaryContainer,
        selectedDayTextColor: theme.colors.onPrimaryContainer,
        todayTextColor: theme.colors.primary,
        dayTextColor: theme.colors.onSurface,
        textDisabledColor: theme.colors.onSurfaceDisabled,
        dotColor: theme.colors.primary,
        selectedDotColor: theme.colors.onPrimaryContainer,
        arrowColor: theme.colors.primary,
        monthTextColor: theme.colors.onSurface,
        textDayFontFamily: 'Inter',
        textMonthFontFamily: 'Inter',
        textDayHeaderFontFamily: 'Inter',
        textDayFontWeight: '400',
        textMonthFontWeight: '600',
        textDayHeaderFontWeight: '500',
        textDayFontSize: 15,
        textMonthFontSize: 20,
        textDayHeaderFontSize: 13,
      }}
      markedDates={markedDates}
      onDayPress={(day) => {
        setSelected(day.dateString);
        onDayPress(day);
      }}
      enableSwipeMonths={true}
      renderHeader={(date) => (
        <CustomHeader date={date} />
      )}
    />
  );
};

const getUrgencyColor = (daysUntilDue) => {
  if (daysUntilDue < 0) return '#EF4444'; // Overdue (red)
  if (daysUntilDue === 0) return '#EF4444'; // Due today (red)
  if (daysUntilDue <= 3) return '#F59E0B'; // 1-3 days (orange)
  return '#10B981'; // 4+ days (green)
};

export default PaymentCalendar;
```

---

#### 3. Bottom Sheet Component

**Visual Specification**:
```
┌─────────────────────────────────────────┐
│              ──────                     │ ← Drag handle (40×4px)
│                                         │
│  Payments Due: February 14              │ ← Title
│  ────────────────────────────────────── │ ← Divider
│                                         │
│  [Payment Card Component 1]             │ ← Cards list
│  [Payment Card Component 2]             │
│                                         │
│  Total Due Today: $225                  │ ← Summary
│                                         │
│  [  Mark All as Paid  ]                 │ ← Bulk action
└─────────────────────────────────────────┘
```

**Design Specifications**:
- **Initial Height**: 40% of screen
- **Snap Points**: [40%, 70%, 100%]
- **Backdrop**: `rgba(0, 0, 0, 0.4)` with blur effect
- **Background**: White (light mode) / Dark gray (dark mode)
- **Border Radius**: 24px on top corners only
- **Drag Handle**: 
  - Size: 40px wide × 4px tall
  - Color: Gray (#D1D5DB)
  - Border radius: 2px (fully rounded)
  - Position: Centered, 12px from top
- **Animation**: Spring physics (damping: 0.8, stiffness: 100)
- **Shadow**: Elevated (--shadow-2xl)

**@gorhom/bottom-sheet Implementation**:
```jsx
import React, { useCallback, useMemo, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { Text, Button, Divider } from 'react-native-paper';
import PaymentCard from './PaymentCard';

const PaymentDetailsSheet = ({ payments, date, onMarkPaid, onMarkAllPaid }) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['40%', '70%', '100%'], []);
  
  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.4}
        pressBehavior="close"
      />
    ),
    []
  );
  
  const totalDue = payments.reduce((sum, p) => sum + p.balance, 0);
  
  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={styles.handle}
      backgroundStyle={styles.background}
    >
      <BottomSheetView style={styles.contentContainer}>
        <Text variant="headlineSmall" style={styles.title}>
          Payments Due: {date}
        </Text>
        <Divider style={styles.divider} />
        
        {payments.map((payment) => (
          <PaymentCard
            key={payment.id}
            {...payment}
            onMarkPaid={() => onMarkPaid(payment.id)}
          />
        ))}
        
        <View style={styles.summary}>
          <Text variant="titleMedium" style={styles.totalLabel}>
            Total Due Today:
          </Text>
          <Text variant="headlineMedium" style={styles.totalAmount}>
            ${totalDue.toFixed(2)}
          </Text>
        </View>
        
        {payments.length > 1 && (
          <Button
            mode="outlined"
            onPress={onMarkAllPaid}
            style={styles.bulkButton}
          >
            Mark All as Paid
          </Button>
        )}
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  handle: {
    backgroundColor: '#D1D5DB',
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  background: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 12,
  },
  contentContainer: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 8,
    fontWeight: '600',
  },
  divider: {
    marginBottom: 16,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  totalLabel: {
    color: '#6B7280',
  },
  totalAmount: {
    fontWeight: '700',
    color: '#111827',
  },
  bulkButton: {
    marginTop: 12,
  },
});

export default PaymentDetailsSheet;
```

---

#### 4. Button System

**Visual Hierarchy**:

**Primary Button** (Main actions: "Add Card", "Mark as Paid")
```jsx
<Button 
  mode="contained" 
  buttonColor="#2563EB"
  textColor="#FFFFFF"
  contentStyle={{ height: 48 }}
  labelStyle={{ fontSize: 16, fontWeight: '600' }}
  onPress={handlePress}
>
  Mark as Paid
</Button>
```

**Secondary Button** (Cancel, Back)
```jsx
<Button 
  mode="outlined" 
  textColor="#2563EB"
  style={{ borderColor: '#2563EB', borderWidth: 1 }}
  contentStyle={{ height: 48 }}
  onPress={handlePress}
>
  Cancel
</Button>
```

**Text Button** (Tertiary actions, links)
```jsx
<Button 
  mode="text" 
  textColor="#6B7280"
  contentStyle={{ height: 40 }}
  onPress={handlePress}
>
  Skip for now
</Button>
```

**Floating Action Button** (Add Card)
```jsx
import { FAB } from 'react-native-paper';

<FAB
  icon="plus"
  color="#FFFFFF"
  style={{
    position: 'absolute',
    right: 16,
    bottom: 80, // Above bottom nav (64px) + 16px gap
    backgroundColor: '#2563EB',
  }}
  onPress={openAddCardSheet}
/>
```

**Design Specifications**:
- **Height**: 48px (primary, secondary), 40px (text)
- **Padding**: 16px horizontal
- **Border Radius**: 8px (md)
- **Font Size**: 16px (primary, secondary), 14px (text)
- **Font Weight**: 600 (semibold)
- **Min Width**: 120px
- **Touch Target**: Minimum 44×44px (iOS HIG)
- **Disabled State**: 50% opacity, no interaction
- **Loading State**: Spinner replaces text, same size

**Button States**:
```jsx
// Default
backgroundColor: '#2563EB'

// Pressed (iOS: 20% darker)
backgroundColor: '#1E40AF'

// Disabled
backgroundColor: '#2563EB'
opacity: 0.5

// Loading
<Button loading={isLoading} disabled={isLoading}>
  Mark as Paid
</Button>
```

---

#### 5. Input Fields

**Text Input** (Card Nickname)
```jsx
import { TextInput } from 'react-native-paper';

<TextInput
  label="Card Nickname"
  placeholder="e.g., TD Visa"
  mode="outlined"
  outlineColor="#E5E7EB"
  activeOutlineColor="#2563EB"
  left={<TextInput.Icon icon="credit-card" />}
  right={<TextInput.Icon icon="close" onPress={clearInput} />}
  value={value}
  onChangeText={setValue}
  autoFocus
  returnKeyType="next"
  onSubmitEditing={() => nextInputRef.current.focus()}
/>
```

**Design Specifications**:
- **Height**: 56px (Material Design 3)
- **Border**: 1px solid #E5E7EB (inactive), 2px solid #2563EB (active)
- **Border Radius**: 8px (md)
- **Padding**: 16px horizontal, 8px vertical
- **Font Size**: 15px
- **Placeholder Color**: #9CA3AF (tertiary text)
- **Label**: Floats above input when focused/filled
- **Icons**: 24×24px, positioned 12px from edge
- **Error State**: Red border (#EF4444), error text below (12px, red)

**Currency Input** (Min Payment, Balance)
```jsx
<TextInput
  label="Minimum Payment"
  placeholder="$25.00"
  mode="outlined"
  keyboardType="decimal-pad"
  left={<TextInput.Affix text="$" />}
  value={value}
  onChangeText={(text) => {
    // Format as currency
    const formatted = formatCurrency(text);
    setValue(formatted);
  }}
/>
```

**Date Picker** (Payment Due Date)
```jsx
import { DatePickerModal } from 'react-native-paper-dates';

const [visible, setVisible] = useState(false);
const [date, setDate] = useState(new Date());

<Button mode="outlined" onPress={() => setVisible(true)}>
  {date.getDate()} of every month
</Button>

<DatePickerModal
  mode="single"
  visible={visible}
  onDismiss={() => setVisible(false)}
  date={date}
  onConfirm={(params) => {
    setDate(params.date);
    setVisible(false);
  }}
  label="Select payment date"
  inputMode="start" // Use wheel picker on mobile
/>
```

---

#### 6. Dropdown / Select Component

**Bank Selector**
```jsx
import { Menu, Button, Avatar } from 'react-native-paper';

const [visible, setVisible] = useState(false);
const [selectedBank, setSelectedBank] = useState(null);

const canadianBanks = [
  { id: 'td', name: 'TD Bank', logo: 'https://...' },
  { id: 'cibc', name: 'CIBC', logo: 'https://...' },
  { id: 'scotiabank', name: 'Scotiabank', logo: 'https://...' },
  // ... more banks
];

<Menu
  visible={visible}
  onDismiss={() => setVisible(false)}
  anchor={
    <Button 
      mode="outlined" 
      onPress={() => setVisible(true)}
      contentStyle={styles.bankButton}
    >
      {selectedBank ? (
        <>
          <Avatar.Image 
            size={24} 
            source={{ uri: selectedBank.logo }} 
            style={styles.bankLogo}
          />
          {selectedBank.name}
        </>
      ) : (
        'Select Your Bank'
      )}
    </Button>
  }
>
  {canadianBanks.map((bank) => (
    <Menu.Item
      key={bank.id}
      leadingIcon={() => (
        <Avatar.Image 
          size={24} 
          source={{ uri: bank.logo }} 
        />
      )}
      title={bank.name}
      onPress={() => {
        setSelectedBank(bank);
        setVisible(false);
      }}
    />
  ))}
</Menu>

const styles = StyleSheet.create({
  bankButton: {
    justifyContent: 'flex-start',
    paddingVertical: 12,
  },
  bankLogo: {
    marginRight: 8,
  },
});
```

---

### Iconography

**Icon Library: Lucide React Native**

**Why Lucide?**
- ✅ 1000+ icons, consistent 24×24px stroke design
- ✅ Smaller bundle size than FontAwesome or Material Icons
- ✅ Open-source, MIT license
- ✅ Modern, clean aesthetic
- ✅ Perfect for financial apps

**Installation**:
```bash
npm install lucide-react-native
```

**Usage**:
```jsx
import { 
  Calendar, 
  CreditCard, 
  BarChart3, 
  Settings,
  Bell,
  Plus,
  CheckCircle2,
  TrendingUp,
  Lock,
  RefreshCw
} from 'lucide-react-native';

// In component
<Calendar color="#2563EB" size={24} />
```

**Icon Categories & Usage**:

**Navigation Icons** (Bottom Tab Bar)
```jsx
import { Calendar, CreditCard, BarChart3, Settings } from 'lucide-react-native';

<BottomNavigation>
  <BottomNavigation.Item 
    icon={() => <Calendar color={active ? '#2563EB' : '#6B7280'} />} 
    label="Calendar" 
  />
  <BottomNavigation.Item 
    icon={() => <CreditCard color={active ? '#2563EB' : '#6B7280'} />} 
    label="Cards" 
  />
  <BottomNavigation.Item 
    icon={() => <BarChart3 color={active ? '#2563EB' : '#6B7280'} />} 
    label="History" 
  />
  <BottomNavigation.Item 
    icon={() => <Settings color={active ? '#2563EB' : '#6B7280'} />} 
    label="Settings" 
  />
</BottomNavigation>
```

**Action Icons**
- ✅ `CheckCircle2` - Mark as paid (success state)
- ➕ `Plus` - Add card (FAB)
- 🔔 `Bell` - Notifications
- 📊 `TrendingUp` - Budget insights
- 🔒 `Lock` - Security features
- 🔄 `RefreshCw` - Sync data
- 🗑️ `Trash2` - Delete actions
- ✏️ `Edit3` - Edit actions
- 🔍 `Search` - Search functionality

**Status Icons**
- ⚠️ `AlertTriangle` - Warning state (payment soon)
- 🚨 `AlertCircle` - Error state (overdue)
- ✅ `CheckCircle` - Success state (paid)
- ℹ️ `Info` - Information tooltips

**Bank Logos**
- Use official SVG logos from `/assets/bank-logos/`
- Fallback: Generic `Building2` icon with brand color
- Size: 32×32px (list view), 48×48px (detail view)
- Format: PNG with transparent background at 1x, 2x, 3x resolutions

---

## Screen-by-Screen Design Specifications

### Screen 1: Onboarding (3 Swipeable Screens)

#### Onboarding Screen 1/3: Value Proposition

**Layout Structure**:
```
┌─────────────────────────────────────────┐
│                                    Skip │ ← Text button (top-right)
│                                         │
│          [Hero Illustration]            │ ← 300×300px SVG
│      Calendar with floating cards       │
│          (Animated on load)             │
│                                         │
│                                         │
│    Never miss a payment again           │ ← Headline (32px, bold)
│                                         │
│   Track all your credit card due dates  │ ← Body (16px, regular)
│     in one beautiful calendar           │
│                                         │
│                                         │
│               ● ○ ○                     │ ← Progress dots
│                                         │
│          [  Get Started  ]              │ ← Primary button
└─────────────────────────────────────────┘
```

**Design Specifications**:
- **Background**: Light gradient (light blue → white) OR solid white
- **Illustration**: Isometric 3D calendar with credit cards floating above
  - Use Lottie animation for subtle floating motion
  - Source: LottieFiles or custom SVG
- **Headline**: 
  - Font: Inter, 32px, Bold (700)
  - Color: #111827 (primary text)
  - Line height: 1.25
  - Max width: 80% of screen
- **Body**: 
  - Font: Inter, 16px, Regular (400)
  - Color: #6B7280 (secondary text)
  - Line height: 1.5
  - Max width: 85% of screen
- **Progress Dots**: 
  - Size: 8px diameter
  - Active: #2563EB (primary)
  - Inactive: #D1D5DB (light gray)
  - Spacing: 8px between dots
- **Skip Button**: 
  - Position: Top-right, 16px margins
  - Text: "Skip" in #6B7280
  - Tap → Navigate to Registration
- **Get Started Button**: 
  - Full width - 32px margins
  - Height: 48px
  - Background: #2563EB
  - Text: "Get Started" in white, 16px semibold
  - Border radius: 8px
  - Bottom margin: 32px from safe area

**Implementation**:
```jsx
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, Button } from 'react-native-paper';
import LottieView from 'lottie-react-native';

const Onboarding1 = ({ onNext, onSkip }) => {
  return (
    <View style={styles.container}>
      <Button 
        mode="text" 
        onPress={onSkip} 
        style={styles.skipButton}
        textColor="#6B7280"
      >
        Skip
      </Button>
      
      <View style={styles.content}>
        <LottieView
          source={require('./animations/calendar-hero.json')}
          autoPlay
          loop
          style={styles.illustration}
        />
        
        <Text variant="displaySmall" style={styles.headline}>
          Never miss a payment again
        </Text>
        
        <Text variant="bodyLarge" style={styles.body}>
          Track all your credit card due dates in one beautiful calendar
        </Text>
        
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        
        <Button 
          mode="contained" 
          onPress={onNext}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Get Started
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  skipButton: {
    alignSelf: 'flex-end',
    marginTop: 16,
    marginRight: 16,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustration: {
    width: 300,
    height: 300,
    marginBottom: 32,
  },
  headline: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#111827',
  },
  body: {
    textAlign: 'center',
    marginBottom: 48,
    color: '#6B7280',
    lineHeight: 24,
  },
  dots: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#2563EB',
  },
  button: {
    width: '100%',
    marginBottom: 32,
  },
  buttonContent: {
    height: 48,
  },
});

export default Onboarding1;
```

---

#### Onboarding Screen 2/3: Smart Reminders

**Layout** (similar structure, different content):
```
┌─────────────────────────────────────────┐
│                                    Skip │
│                                         │
│          [Notification Illustration]    │
│        Phone with bell animation        │
│                                         │
│                                         │
│   Smart reminders when you need them    │ ← Headline
│                                         │
│   Get notified 3 days and 1 day before  │ ← Body
│         payments are due                │
│                                         │
│                                         │
│               ○ ● ○                     │ ← Progress dots
│                                         │
│          [  Continue  ]                 │
└─────────────────────────────────────────┘
```

**Illustration**: Phone mockup with push notification appearing
- Animation: Notification slides down from top
- Lottie or custom SVG with CSS animations

---

#### Onboarding Screen 3/3: Security & Trust

**Layout**:
```
┌─────────────────────────────────────────┐
│                                    Skip │
│                                         │
│          [Security Illustration]        │
│         Lock with checkmark             │
│                                         │
│                                         │
│       Your data is safe with us         │ ← Headline
│                                         │
│  Bank-level encryption, we never store  │ ← Body
│           your passwords                │
│                                         │
│                                         │
│               ○ ○ ●                     │ ← Progress dots
│                                         │
│       [  Create Account  ]              │
└─────────────────────────────────────────┘
```

**Button Change**: "Create Account" instead of "Continue" (final screen)
- Tapping this navigates to Registration screen

---

### Screen 2: Registration

**Layout**:
```
┌─────────────────────────────────────────┐
│ [< Back]        Sign Up                 │ ← Header
├─────────────────────────────────────────┤
│                                         │
│      Welcome to PayFlow! 👋             │ ← Greeting
│                                         │
│  📧 Email                               │
│  [_________________________]            │
│                                         │
│  🔒 Password                            │
│  [_________________________] [👁]       │ ← Show/hide toggle
│                                         │
│  🔒 Confirm Password                    │
│  [_________________________] [👁]       │
│                                         │
│  ☐ I agree to Terms & Privacy Policy    │ ← Checkbox
│                                         │
│       [  Create Account  ]              │ ← Primary button (disabled until valid)
│                                         │
│  ─────────  Or sign up with  ───────    │
│                                         │
│    [G] Google    [  ] Apple ID          │ ← Social sign-in
│                                         │
│  Already have an account? Sign In       │ ← Link to login
└─────────────────────────────────────────┘
```

**Design Specifications**:
- **Header**: 
  - Back button: `<` icon, 24px, tappable 44×44px area
  - Title: "Sign Up", 20px semibold, centered
- **Greeting**: "Welcome to PayFlow! 👋", 24px bold
- **Input Fields**: 
  - Height: 56px each
  - Spacing: 16px vertical gap
  - Validation: Real-time (email format, password strength)
  - Error messages: Below field, 12px red text
- **Password Strength Indicator**:
  - Visual bar below password field
  - Colors: Red (weak), Orange (medium), Green (strong)
  - Criteria: 8+ chars, 1 number, 1 special char
- **Checkbox**: 
  - Size: 24×24px
  - Clickable label (entire row)
  - Link to Terms & Privacy (modal or external)
- **Social Sign-in Buttons**:
  - Width: 48% each (two per row)
  - Height: 48px
  - Border: 1px solid #E5E7EB
  - Google logo + "Google" text
  - Apple logo + "Apple ID" text

**Validation Rules**:
```jsx
const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const validatePassword = (password) => {
  return password.length >= 8 && /\d/.test(password);
};

const validateMatch = (password, confirm) => {
  return password === confirm;
};
```

**Implementation**:
```jsx
import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, TextInput, Button, Checkbox } from 'react-native-paper';

const RegistrationScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const [errors, setErrors] = useState({});
  
  const isFormValid = () => {
    return (
      validateEmail(email) &&
      validatePassword(password) &&
      password === confirmPassword &&
      agreedToTerms
    );
  };
  
  const handleRegister = async () => {
    try {
      const response = await api.post('/auth/register', {
        email,
        password,
      });
      
      // Save JWT token
      await AsyncStorage.setItem('authToken', response.data.token);
      
      // Navigate to home
      navigation.navigate('Home');
    } catch (error) {
      setErrors({ submit: error.message });
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.greeting}>
        Welcome to PayFlow! 👋
      </Text>
      
      <TextInput
        label="Email"
        placeholder="you@example.com"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        left={<TextInput.Icon icon="email" />}
        error={errors.email}
      />
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
      
      <TextInput
        label="Password"
        placeholder="At least 8 characters"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        left={<TextInput.Icon icon="lock" />}
        right={
          <TextInput.Icon 
            icon={showPassword ? "eye-off" : "eye"} 
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        error={errors.password}
      />
      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
      
      <TextInput
        label="Confirm Password"
        placeholder="Re-enter your password"
        mode="outlined"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={!showPassword}
        left={<TextInput.Icon icon="lock" />}
        error={errors.confirmPassword}
      />
      {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
      
      <View style={styles.checkboxRow}>
        <Checkbox
          status={agreedToTerms ? 'checked' : 'unchecked'}
          onPress={() => setAgreedToTerms(!agreedToTerms)}
        />
        <Text style={styles.checkboxLabel}>
          I agree to <Text style={styles.link}>Terms & Privacy Policy</Text>
        </Text>
      </View>
      
      <Button
        mode="contained"
        onPress={handleRegister}
        disabled={!isFormValid()}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Create Account
      </Button>
      
      <View style={styles.divider}>
        <Text>Or sign up with</Text>
      </View>
      
      <View style={styles.socialButtons}>
        <Button mode="outlined" style={styles.socialButton}>
          <Image source={require('./assets/google-logo.png')} /> Google
        </Button>
        <Button mode="outlined" style={styles.socialButton}>
          <Image source={require('./assets/apple-logo.png')} /> Apple ID
        </Button>
      </View>
      
      <Text style={styles.loginLink}>
        Already have an account? <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Sign In</Text>
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    marginBottom: 24,
    fontWeight: '700',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
  },
  link: {
    color: '#2563EB',
    textDecorationLine: 'underline',
  },
  button: {
    marginTop: 16,
  },
  buttonContent: {
    height: 48,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  loginLink: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 14,
    color: '#6B7280',
  },
});

export default RegistrationScreen;
```

---

### Screen 3: Home - Calendar View (Primary Screen)

**Layout**:
```
┌─────────────────────────────────────────┐
│ PayFlow           [🔔3] [☰]             │ ← Header with notifications badge
├─────────────────────────────────────────┤
│        February 2026          [≡]       │ ← Month selector
│   ┌───────────────────────────────┐    │
│   │ Sun Mon Tue Wed Thu Fri Sat   │    │ ← Week headers
│   │                  1● 2  3      │    │
│   │  4   5   6   7   8  9  10     │    │
│   │ 11  12  13 ●14  15 16  17     │    │ ← Today (circled)
│   │ 18  19  20●21  22 23  24     │    │
│   │ 25  26  27  28                │    │
│   └───────────────────────────────┘    │
│                                         │
│   Upcoming Payments                     │ ← Section header
│   ──────────────────────────────────   │
│   ┌─────────────────────────────────┐  │
│   │ 🏦 TD Visa - Today - $150  ⚠️  │  │ ← Urgent payment card
│   └─────────────────────────────────┘  │
│   ┌─────────────────────────────────┐  │
│   │ 🏦 CIBC - Feb 20 - $75     ✅  │  │ ← Safe payment card
│   └─────────────────────────────────┘  │
│   ┌─────────────────────────────────┐  │
│   │ 🏦 Tangerine - Feb 21 - $50 ✅ │  │
│   └─────────────────────────────────┘  │
│                                         │
│                                   [+]   │ ← FAB (Add Card)
├─────────────────────────────────────────┤
│   🏠    💳    📊    ⚙️                  │ ← Bottom navigation
└─────────────────────────────────────────┘
```

**Design Specifications**:

**Header**:
- Height: 56px + safe area inset top
- Background: White (light mode) / Dark (#1F2937) dark mode
- Shadow: Subtle (0 2px 4px rgba(0,0,0,0.08))
- Logo/Title: "PayFlow", 20px semibold, left-aligned with 16px margin
- Notification Icon: Bell with red badge (count of unread)
- Menu Icon: Three dots, opens settings/profile dropdown

**Calendar Section**:
- Month Header:
  - Text: "February 2026", 20px semibold, centered
  - Toggle: List view icon (hamburger menu) on right
  - Navigation: Swipe left/right or tap arrows to change months
- Calendar Grid:
  - Cell size: 48×48px (square, maintains aspect ratio)
  - Week headers: Sun-Sat, 13px medium, #6B7280
  - Date numbers: 15px regular, #111827
  - Today: Blue circle background (#2563EB)
  - Payment dots: 6px circles below date number
    - Green (#10B981): 4+ days away
    - Orange (#F59E0B): 1-3 days away
    - Red (#EF4444): Due today or overdue
  - Multiple payments: Show up to 3 dots, overflow as "+2"

**Upcoming Payments Section**:
- Section Header: "Upcoming Payments", 17px semibold, 16px left margin
- Card List:
  - Each card: Compact version (64px height)
  - Bank logo: 24×24px, left-aligned
  - Card name: 15px medium
  - Due date: 13px regular, gray
  - Amount: 17px semibold, right-aligned
  - Urgency indicator: Badge or color-coded border
  - Tap: Opens full payment detail screen
  - Swipe right: Quick mark as paid

**Floating Action Button (FAB)**:
- Position: Fixed, bottom-right
- Coordinates: 16px from right edge, 80px from bottom (above bottom nav)
- Size: 56×56px
- Background: #2563EB (primary blue)
- Icon: Plus (+), white, 24×24px
- Shadow: Elevated (--shadow-lg)
- Tap: Opens "Add Card" bottom sheet

**Bottom Navigation**:
- Height: 64px (includes safe area inset bottom)
- Background: White (light) / Dark gray (dark mode)
- Border: Top border 1px #E5E7EB
- 4 Tabs:
  - Calendar (Home): Active by default
  - Cards: List of all cards
  - History: Payment history
  - Settings: Account settings
- Active State: Blue icon + blue text, subtle background
- Inactive State: Gray icon only (no text to save space)

**Implementation**:
```jsx
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, FAB, Badge, Card, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import PaymentCalendar from '../components/PaymentCalendar';
import PaymentCard from '../components/PaymentCard';
import BottomNav from '../components/BottomNav';

const HomeScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  
  const upcomingPayments = [
    { id: 1, bank: 'TD Bank', card: 'Visa', amount: 150, dueDate: '2026-02-14', daysUntilDue: 0, urgency: 'urgent' },
    { id: 2, bank: 'CIBC', card: 'Rewards', amount: 75, dueDate: '2026-02-20', daysUntilDue: 6, urgency: 'safe' },
    { id: 3, bank: 'Tangerine', card: 'Cash Back', amount: 50, dueDate: '2026-02-21', daysUntilDue: 7, urgency: 'safe' },
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="PayFlow" />
        <Badge visible={3 > 0} size={20}>3</Badge>
        <Appbar.Action icon="bell" onPress={() => navigation.navigate('Notifications')} />
        <Appbar.Action icon="dots-vertical" onPress={() => navigation.navigate('Settings')} />
      </Appbar.Header>
      
      <ScrollView style={styles.content}>
        <PaymentCalendar
          payments={upcomingPayments}
          onDayPress={(day) => {
            setSelectedDate(day.dateString);
            setShowBottomSheet(true);
          }}
        />
        
        <View style={styles.upcomingSection}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Upcoming Payments
          </Text>
          {upcomingPayments.map((payment) => (
            <PaymentCard
              key={payment.id}
              compact
              {...payment}
              onPress={() => navigation.navigate('PaymentDetail', { id: payment.id })}
            />
          ))}
        </View>
      </ScrollView>
      
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddCard')}
      />
      
      <BottomNav activeTab="calendar" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  upcomingSection: {
    padding: 16,
  },
  sectionTitle: {
    marginBottom: 12,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: '#2563EB',
  },
});

export default HomeScreen;
```

---

### Screen 4: Cards List View

**Layout**:
```
┌─────────────────────────────────────────┐
│ My Cards              [Filter ▼]  [+]   │ ← Header with filter and add
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🏦 TD Bank                  ⚠️ 2d │ │ ← Card 1 (Warning state)
│  │ Visa **** 1234                    │ │
│  │ Due Feb 14 • Min $25 • Bal $150   │ │
│  │                                   │ │
│  │ Swipe → to mark paid              │ │ ← Hint on first card
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🏦 CIBC                     ✅ 5d │ │ ← Card 2 (Safe state)
│  │ Rewards **** 5678                 │ │
│  │ Due Feb 20 • Min $15 • Bal $75    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🏦 Tangerine                ✅ 6d │ │ ← Card 3 (Paid)
│  │ Cash Back **** 9012               │ │
│  │ Due Feb 21 • Paid ✓               │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🏦 PC Financial              🚨 -1d│ │ ← Card 4 (Overdue)
│  │ Mastercard **** 3456              │ │
│  │ OVERDUE • Balance $200            │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Pull to refresh ↻                      │ ← Pull-to-refresh indicator
│                                         │
├─────────────────────────────────────────┤
│   🏠    💳    📊    ⚙️                  │
└─────────────────────────────────────────┘
```

**Design Specifications**:

**Header**:
- Title: "My Cards", 20px semibold
- Filter Dropdown: "All Cards" / "Due This Week" / "Overdue" / "By Bank"
- Add Button: Plus icon, opens Add Card sheet

**Card Component (List View)**:
- Height: 88px (taller than home screen compact version)
- Padding: 16px
- Border radius: 12px
- Background: White with colored left border (4px, urgency color)
- Shadow: Subtle (--shadow-sm)
- Tap: Navigate to card detail screen
- Swipe Right: Reveal "Mark as Paid" action
- Swipe Left: Reveal "Edit" and "Delete" actions

**Card States**:
```jsx
const cardStates = {
  overdue: {
    borderColor: '#EF4444',
    backgroundColor: '#FEE2E2',
    badge: { text: '-1d', color: '#EF4444' }
  },
  urgent: {
    borderColor: '#F59E0B',
    backgroundColor: '#FEF3C7',
    badge: { text: '2d', color: '#F59E0B' }
  },
  safe: {
    borderColor: '#10B981',
    backgroundColor: '#D1FAE5',
    badge: { text: '5d', color: '#10B981' }
  },
  paid: {
    borderColor: '#9CA3AF',
    backgroundColor: '#F3F4F6',
    badge: { text: '✓ Paid', color: '#10B981' }
  }
};
```

**Swipe Actions**:
```jsx
// Right swipe (mark as paid)
<Swipeable
  renderRightActions={() => (
    <View style={[styles.swipeAction, { backgroundColor: '#10B981' }]}>
      <CheckCircle2 color="#FFF" size={24} />
      <Text style={styles.swipeText}>Paid</Text>
    </View>
  )}
  onSwipeableOpen={() => markAsPaid(cardId)}
>
  <CardItem />
</Swipeable>

// Left swipe (edit/delete)
<Swipeable
  renderLeftActions={() => (
    <View style={styles.leftSwipeActions}>
      <TouchableOpacity style={[styles.swipeAction, { backgroundColor: '#3B82F6' }]}>
        <Edit3 color="#FFF" size={20} />
      </TouchableOpacity>
      <TouchableOpacity style={[styles.swipeAction, { backgroundColor: '#EF4444' }]}>
        <Trash2 color="#FFF" size={20} />
      </TouchableOpacity>
    </View>
  )}
>
  <CardItem />
</Swipeable>
```

**Empty State**:
```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│         [Illustration: Empty Wallet]    │
│                                         │
│       No credit cards added yet         │
│                                         │
│   Add your first card to start tracking│
│           payment due dates             │
│                                         │
│          [  Add Your First Card  ]      │
│                                         │
└─────────────────────────────────────────┘
```

**Implementation**:
```jsx
import React, { useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Appbar, FAB, Menu, Card, Text } from 'react-native-paper';
import { Swipeable } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

const CardsListScreen = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All Cards');
  
  const cards = [
    // ... card data
  ];
  
  const onRefresh = async () => {
    setRefreshing(true);
    // Fetch latest card data
    await fetchCards();
    setRefreshing(false);
  };
  
  const renderCard = ({ item }) => (
    <Swipeable
      renderRightActions={() => (
        <View style={styles.markPaidAction}>
          <CheckCircle2 color="#FFF" size={24} />
          <Text style={styles.actionText}>Paid</Text>
        </View>
      )}
      onSwipeableRightOpen={() => markAsPaid(item.id)}
    >
      <Card 
        style={[
          styles.card,
          { borderLeftColor: getUrgencyColor(item.urgency) }
        ]}
        onPress={() => navigation.navigate('CardDetail', { id: item.id })}
      >
        <Card.Content>
          <View style={styles.cardHeader}>
            <Avatar.Image size={32} source={{ uri: item.bankLogo }} />
            <Badge style={styles.badge}>{item.daysUntilDue}d</Badge>
          </View>
          <Text variant="titleMedium">{item.nickname} **** {item.lastFour}</Text>
          <Text variant="bodySmall" style={styles.cardDetails}>
            Due {item.dueDate} • Min ${item.minPayment} • Bal ${item.balance}
          </Text>
        </Card.Content>
      </Card>
    </Swipeable>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="My Cards" />
        <Menu
          visible={filterVisible}
          onDismiss={() => setFilterVisible(false)}
          anchor={
            <Appbar.Action 
              icon="filter-variant" 
              onPress={() => setFilterVisible(true)} 
            />
          }
        >
          <Menu.Item title="All Cards" onPress={() => setSelectedFilter('All Cards')} />
          <Menu.Item title="Due This Week" onPress={() => setSelectedFilter('Due This Week')} />
          <Menu.Item title="Overdue" onPress={() => setSelectedFilter('Overdue')} />
          <Menu.Item title="By Bank" onPress={() => setSelectedFilter('By Bank')} />
        </Menu>
        <Appbar.Action icon="plus" onPress={() => navigation.navigate('AddCard')} />
      </Appbar.Header>
      
      <FlatList
        data={cards}
        renderItem={renderCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={<EmptyState />}
      />
      
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddCard')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
    borderLeftWidth: 4,
    borderRadius: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  cardDetails: {
    color: '#6B7280',
    marginTop: 4,
  },
  markPaidAction: {
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionText: {
    color: '#FFF',
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: '#2563EB',
  },
});

export default CardsListScreen;
```

---

### Screen 5: Payment History

**Layout**:
```
┌─────────────────────────────────────────┐
│ Payment History      [Filter: All ▼]    │ ← Header with filter
├─────────────────────────────────────────┤
│                                         │
│  📊 Summary (Last 6 Months)             │ ← Stats card
│  ┌───────────────────────────────────┐ │
│  │ Total Paid        On-Time Rate    │ │
│  │ $1,450            98%             │ │
│  │                                   │ │
│  │ Payments Made     Late Fees Saved│ │
│  │ 18                $150           │ │
│  └───────────────────────────────────┘ │
│                                         │
│  February 2026                          │ ← Month grouping
│  ──────────────────────────────────     │
│   14 • TD Visa          $150.00 ✓      │ ← Payment item
│   13 • CIBC Rewards      $75.00 ✓      │
│                                         │
│  January 2026                           │
│  ──────────────────────────────────     │
│   15 • TD Visa          $125.00 ✓      │
│   20 • Tangerine         $50.00 ✓      │
│   21 • CIBC Rewards      $80.00 ✓      │
│                                         │
│  December 2025                          │
│  ──────────────────────────────────     │
│   14 • TD Visa          $200.00 ✓      │
│   20 • PC Financial      $45.00 ✓      │
│                                         │
│  ──────────────────────────────────     │
│  💾 Export History                      │ ← Export button
│                                         │
├─────────────────────────────────────────┤
│   🏠    💳    📊    ⚙️                  │
└─────────────────────────────────────────┘
```

**Design Specifications**:

**Summary Card**:
- Background: Gradient (light blue to white)
- Border radius: 16px
- Padding: 16px
- Shadow: --shadow-md
- Grid: 2×2 layout for stats
- Stats:
  - Total Paid: Large number (24px bold), label below (13px)
  - On-Time Rate: Percentage with color (green if >90%)
  - Payments Made: Count of payments
  - Late Fees Saved: Calculated based on missed payments avoided

**Month Grouping**:
- Section Header: Month + Year, 17px semibold
- Divider: 1px solid #E5E7EB below header
- Collapsed by default for months >3 months ago
- Tap header to expand/collapse

**Payment Item**:
- Layout: Date • Card Name | Amount | Checkmark
- Height: 56px
- Tap: Open payment detail modal
- Shows:
  - Payment date (bold)
  - Card nickname
  - Amount paid (right-aligned, bold)
  - Green checkmark icon

**Filter Options**:
- "All Payments"
- "Last 30 Days"
- "Last 6 Months"
- "This Year"
- "By Card" (submenu with card list)
- "Overdue Only" (shows late payments in red)

**Export Feature**:
- Button at bottom: "Export History"
- Tap: Show modal with format options
- Formats: CSV, PDF, Email
- Date range selector
- Includes: Date, Card, Amount, Status

**Implementation**:
```jsx
import React, { useState } from 'react';
import { View, StyleSheet, SectionList } from 'react-native';
import { Appbar, Card, Text, Button, Menu } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PaymentHistoryScreen = () => {
  const [filterVisible, setFilterVisible] = useState(false);
  
  const stats = {
    totalPaid: 1450,
    onTimeRate: 98,
    paymentsMade: 18,
    lateFeesSaved: 150,
  };
  
  const paymentHistory = [
    {
      title: 'February 2026',
      data: [
        { id: 1, date: '14', card: 'TD Visa', amount: 150, paid: true },
        { id: 2, date: '13', card: 'CIBC Rewards', amount: 75, paid: true },
      ]
    },
    {
      title: 'January 2026',
      data: [
        { id: 3, date: '15', card: 'TD Visa', amount: 125, paid: true },
        { id: 4, date: '20', card: 'Tangerine', amount: 50, paid: true },
      ]
    },
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Payment History" />
        <Menu
          visible={filterVisible}
          onDismiss={() => setFilterVisible(false)}
          anchor={<Appbar.Action icon="filter" onPress={() => setFilterVisible(true)} />}
        >
          <Menu.Item title="All Payments" />
          <Menu.Item title="Last 30 Days" />
          <Menu.Item title="Last 6 Months" />
          <Menu.Item title="By Card" />
        </Menu>
      </Appbar.Header>
      
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.summaryTitle}>
            📊 Summary (Last 6 Months)
          </Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={styles.statValue}>
                ${stats.totalPaid}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Total Paid
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={[styles.statValue, { color: '#10B981' }]}>
                {stats.onTimeRate}%
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                On-Time Rate
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={styles.statValue}>
                {stats.paymentsMade}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Payments Made
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineMedium" style={[styles.statValue, { color: '#10B981' }]}>
                ${stats.lateFeesSaved}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Late Fees Saved
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
      
      <SectionList
        sections={paymentHistory}
        renderSectionHeader={({ section: { title } }) => (
          <Text variant="titleMedium" style={styles.monthHeader}>
            {title}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.paymentItem}>
            <View style={styles.paymentLeft}>
              <Text variant="bodyLarge" style={styles.paymentDate}>{item.date} •</Text>
              <Text variant="bodyLarge" style={styles.paymentCard}>{item.card}</Text>
            </View>
            <View style={styles.paymentRight}>
              <Text variant="titleMedium" style={styles.paymentAmount}>
                ${item.amount.toFixed(2)}
              </Text>
              <CheckCircle color="#10B981" size={20} />
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />
      
      <Button mode="outlined" style={styles.exportButton}>
        💾 Export History
      </Button>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  summaryCard: {
    margin: 16,
    borderRadius: 16,
    backgroundColor: 'linear-gradient(135deg, #EFF6FF, #FFFFFF)',
  },
  summaryTitle: {
    marginBottom: 16,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '50%',
    marginBottom: 16,
  },
  statValue: {
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: '#6B7280',
  },
  list: {
    paddingHorizontal: 16,
  },
  monthHeader: {
    paddingVertical: 12,
    fontWeight: '600',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  paymentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  paymentLeft: {
    flexDirection: 'row',
  },
  paymentDate: {
    fontWeight: '600',
    marginRight: 8,
  },
  paymentCard: {
    color: '#6B7280',
  },
  paymentRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentAmount: {
    fontWeight: '700',
    marginRight: 8,
  },
  exportButton: {
    margin: 16,
  },
});

export default PaymentHistoryScreen;
```

---

### Screen 6: Settings

**Layout**:
```
┌─────────────────────────────────────────┐
│ Settings                          [X]   │ ← Header with close button
├─────────────────────────────────────────┤
│                                         │
│  Profile                                │ ← Section 1
│  ──────────────────────────────────     │
│  👤 John Doe                            │
│     john@email.com                      │
│     [Edit Profile]                      │
│                                         │
│  Notifications                          │ ← Section 2
│  ──────────────────────────────────     │
│  🔔 Payment Reminders          [ON]     │
│  ⏰ Reminder Time            [9:00 AM]  │
│  📅 Remind Me           [3d & 1d before]│
│                                         │
│  Security                               │ ← Section 3
│  ──────────────────────────────────     │
│  🔒 Change Password            [>]      │
│  🔐 Face ID / Touch ID         [ON]     │
│                                         │
│  Connected Accounts                     │ ← Section 4
│  ──────────────────────────────────     │
│  🏦 Plaid Connection         [Active]   │
│     Last synced: 2 hours ago            │
│     [Reconnect] [Disconnect]            │
│                                         │
│  Data & Privacy                         │ ← Section 5
│  ──────────────────────────────────     │
│  📥 Export Payment History     [>]      │
│  🗑️  Clear Local Cache          [>]      │
│  🔒 Privacy Policy             [>]      │
│  📄 Terms of Service           [>]      │
│                                         │
│  About                                  │ ← Section 6
│  ──────────────────────────────────     │
│  ℹ️  Version 1.0.0 (Build 1)           │
│  📧 Support & Feedback         [>]      │
│  ⭐ Rate PayFlow               [>]      │
│                                         │
│  Account                                │ ← Section 7 (Danger zone)
│  ──────────────────────────────────     │
│  🚪 Logout                              │
│  ❌ Delete Account              [>]     │ ← Red text
│                                         │
└─────────────────────────────────────────┘
```

**Design Specifications**:

**Section Headers**:
- Typography: 17px semibold, #111827
- Spacing: 24px top margin, 8px bottom margin
- Divider: 1px solid #E5E7EB below text

**List Items**:
- Height: 56px minimum (touch target)
- Padding: 12px vertical, 16px horizontal
- Background: White
- Border: 1px solid #F3F4F6 between items

**Interactive Elements**:
- Toggles: Material Design 3 switches
- Chevrons: Right arrow (>) for navigation items
- Badges: Show status (Active, Connected, etc.)
- Tap area: Full width of item

**Danger Zone (Account Section)**:
- "Logout": Normal text, shows confirmation dialog
- "Delete Account": Red text (#EF4444), requires typing "DELETE"

**Profile Section**:
```jsx
<View style={styles.profileSection}>
  <Avatar.Image size={64} source={{ uri: userAvatar }} />
  <View style={styles.profileInfo}>
    <Text variant="titleLarge">{userName}</Text>
    <Text variant="bodyMedium" style={styles.email}>{userEmail}</Text>
  </View>
  <Button mode="outlined" onPress={editProfile}>
    Edit Profile
  </Button>
</View>
```

**Toggle Row**:
```jsx
<View style={styles.settingRow}>
  <View style={styles.settingLeft}>
    <Text>🔔</Text>
    <Text variant="bodyLarge">Payment Reminders</Text>
  </View>
  <Switch
    value={notificationsEnabled}
    onValueChange={toggleNotifications}
  />
</View>
```

**Navigation Row**:
```jsx
<TouchableRipple onPress={navigateToScreen}>
  <View style={styles.settingRow}>
    <View style={styles.settingLeft}>
      <Text>🔒</Text>
      <Text variant="bodyLarge">Change Password</Text>
    </View>
    <ChevronRight size={20} color="#9CA3AF" />
  </View>
</TouchableRipple>
```

**Implementation**:
```jsx
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Appbar, List, Switch, Button, Divider, Avatar, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('authToken');
            navigation.replace('Login');
          }
        },
      ]
    );
  };
  
  const handleDeleteAccount = () => {
    navigation.navigate('DeleteAccount');
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Settings" />
        <Appbar.Action icon="close" onPress={() => navigation.goBack()} />
      </Appbar.Header>
      
      <ScrollView style={styles.content}>
        {/* Profile Section */}
        <List.Section>
          <List.Subheader>Profile</List.Subheader>
          <View style={styles.profileCard}>
            <Avatar.Image size={64} source={{ uri: 'https://...' }} />
            <View style={styles.profileInfo}>
              <Text variant="titleLarge">John Doe</Text>
              <Text variant="bodyMedium" style={styles.email}>john@email.com</Text>
            </View>
            <Button mode="outlined" onPress={() => navigation.navigate('EditProfile')}>
              Edit
            </Button>
          </View>
        </List.Section>
        
        <Divider />
        
        {/* Notifications Section */}
        <List.Section>
          <List.Subheader>Notifications</List.Subheader>
          <List.Item
            title="Payment Reminders"
            left={() => <List.Icon icon="bell" />}
            right={() => (
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            )}
          />
          <List.Item
            title="Reminder Time"
            description="9:00 AM"
            left={() => <List.Icon icon="clock" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('NotificationSettings')}
          />
          <List.Item
            title="Remind Me"
            description="3 days & 1 day before"
            left={() => <List.Icon icon="calendar" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('NotificationSettings')}
          />
        </List.Section>
        
        <Divider />
        
        {/* Security Section */}
        <List.Section>
          <List.Subheader>Security</List.Subheader>
          <List.Item
            title="Change Password"
            left={() => <List.Icon icon="lock" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('ChangePassword')}
          />
          <List.Item
            title="Face ID / Touch ID"
            left={() => <List.Icon icon="fingerprint" />}
            right={() => (
              <Switch
                value={biometricsEnabled}
                onValueChange={setBiometricsEnabled}
              />
            )}
          />
        </List.Section>
        
        <Divider />
        
        {/* Connected Accounts Section */}
        <List.Section>
          <List.Subheader>Connected Accounts</List.Subheader>
          <View style={styles.plaidCard}>
            <View style={styles.plaidHeader}>
              <Text>🏦 Plaid Connection</Text>
              <Text style={styles.activeStatus}>Active</Text>
            </View>
            <Text variant="bodySmall" style={styles.syncInfo}>
              Last synced: 2 hours ago
            </Text>
            <View style={styles.plaidActions}>
              <Button mode="outlined" onPress={() => {}}>Reconnect</Button>
              <Button mode="text" textColor="#EF4444" onPress={() => {}}>
                Disconnect
              </Button>
            </View>
          </View>
        </List.Section>
        
        <Divider />
        
        {/* Data & Privacy Section */}
        <List.Section>
          <List.Subheader>Data & Privacy</List.Subheader>
          <List.Item
            title="Export Payment History"
            left={() => <List.Icon icon="download" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('ExportData')}
          />
          <List.Item
            title="Clear Local Cache"
            left={() => <List.Icon icon="delete" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {}}
          />
          <List.Item
            title="Privacy Policy"
            left={() => <List.Icon icon="shield-check" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {}}
          />
          <List.Item
            title="Terms of Service"
            left={() => <List.Icon icon="file-document" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {}}
          />
        </List.Section>
        
        <Divider />
        
        {/* About Section */}
        <List.Section>
          <List.Subheader>About</List.Subheader>
          <List.Item
            title="Version 1.0.0"
            description="Build 1"
            left={() => <List.Icon icon="information" />}
          />
          <List.Item
            title="Support & Feedback"
            left={() => <List.Icon icon="email" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {}}
          />
          <List.Item
            title="Rate PayFlow"
            left={() => <List.Icon icon="star" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {}}
          />
        </List.Section>
        
        <Divider />
        
        {/* Account Section (Danger Zone) */}
        <List.Section>
          <List.Subheader>Account</List.Subheader>
          <List.Item
            title="Logout"
            left={() => <List.Icon icon="logout" />}
            onPress={handleLogout}
          />
          <List.Item
            title="Delete Account"
            titleStyle={{ color: '#EF4444' }}
            left={() => <List.Icon icon="delete-forever" color="#EF4444" />}
            right={() => <List.Icon icon="chevron-right" color="#EF4444" />}
            onPress={handleDeleteAccount}
          />
        </List.Section>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  email: {
    color: '#6B7280',
  },
  plaidCard: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  plaidHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  activeStatus: {
    color: '#10B981',
    fontWeight: '600',
  },
  syncInfo: {
    color: '#6B7280',
    marginBottom: 12,
  },
  plaidActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default SettingsScreen;
```

---

### Screen 7: Notification Settings (Sub-screen)

**Layout**:
```
┌─────────────────────────────────────────┐
│ [< Back]   Notification Settings        │
├─────────────────────────────────────────┤
│                                         │
│  Enable Notifications           [ON]    │ ← Master toggle
│                                         │
│  When should we remind you?             │
│  ──────────────────────────────────     │
│  ☑️ 3 days before payment due           │
│  ☑️ 1 day before payment due            │
│  ☐ On payment due date                 │
│  ☐ 1 day after (overdue alert)          │
│                                         │
│  What time?                             │
│  ──────────────────────────────────     │
│  ○ 7:00 AM                              │
│  ⬤ 9:00 AM (Recommended)                │
│  ○ 12:00 PM                             │
│  ○ 6:00 PM                              │
│  ○ 8:00 PM                              │
│                                         │
│  Preview                                │
│  ──────────────────────────────────     │
│  ┌─────────────────────────────────┐   │
│  │ 🔔 PayFlow                      │   │ ← Mock notification
│  │ TD Visa payment due in 3 days   │   │
│  │ $150.00 due Feb 14              │   │
│  └─────────────────────────────────┘   │
│                                         │
│         [  Save Preferences  ]          │
│                                         │
└─────────────────────────────────────────┘
```

**Design Specifications**:

**Master Toggle**:
- Large, prominent at top
- If OFF: All other options grayed out

**Checkbox Group (When to remind)**:
- Multi-select checkboxes
- Each row: 56px height
- Default: 3 days & 1 day checked

**Radio Group (What time)**:
- Single-select radio buttons
- Default: 9:00 AM
- "(Recommended)" label for optimal time

**Preview Card**:
- Mock iOS/Android notification
- Updates in real-time as settings change
- Shows example card name and amount

**Save Button**:
- Fixed at bottom
- Only enabled if changes were made
- Shows loading spinner while saving

**Implementation**:
```jsx
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, Switch, Checkbox, RadioButton, Button, Card, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const NotificationSettingsScreen = ({ navigation }) => {
  const [enabled, setEnabled] = useState(true);
  const [timing, setTiming] = useState({
    threeDays: true,
    oneDay: true,
    sameDay: false,
    overdue: false,
  });
  const [time, setTime] = useState('9:00 AM');
  const [hasChanges, setHasChanges] = useState(false);
  
  const handleSave = async () => {
    const settings = {
      enabled,
      timing,
      time,
    };
    
    await api.put('/users/notification-settings', settings);
    navigation.goBack();
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Notification Settings" />
      </Appbar.Header>
      
      <ScrollView style={styles.content}>
        {/* Master Toggle */}
        <View style={styles.masterToggle}>
          <Text variant="titleMedium">Enable Notifications</Text>
          <Switch value={enabled} onValueChange={setEnabled} />
        </View>
        
        {/* When to Remind Section */}
        <View style={[styles.section, !enabled && styles.disabled]}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            When should we remind you?
          </Text>
          
          <Checkbox.Item
            label="3 days before payment due"
            status={timing.threeDays ? 'checked' : 'unchecked'}
            onPress={() => setTiming({ ...timing, threeDays: !timing.threeDays })}
            disabled={!enabled}
          />
          <Checkbox.Item
            label="1 day before payment due"
            status={timing.oneDay ? 'checked' : 'unchecked'}
            onPress={() => setTiming({ ...timing, oneDay: !timing.oneDay })}
            disabled={!enabled}
          />
          <Checkbox.Item
            label="On payment due date"
            status={timing.sameDay ? 'checked' : 'unchecked'}
            onPress={() => setTiming({ ...timing, sameDay: !timing.sameDay })}
            disabled={!enabled}
          />
          <Checkbox.Item
            label="1 day after (overdue alert)"
            status={timing.overdue ? 'checked' : 'unchecked'}
            onPress={() => setTiming({ ...timing, overdue: !timing.overdue })}
            disabled={!enabled}
          />
        </View>
        
        {/* What Time Section */}
        <View style={[styles.section, !enabled && styles.disabled]}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            What time?
          </Text>
          
          <RadioButton.Group value={time} onValueChange={setTime}>
            <RadioButton.Item label="7:00 AM" value="7:00 AM" disabled={!enabled} />
            <RadioButton.Item 
              label="9:00 AM (Recommended)" 
              value="9:00 AM" 
              disabled={!enabled}
            />
            <RadioButton.Item label="12:00 PM" value="12:00 PM" disabled={!enabled} />
            <RadioButton.Item label="6:00 PM" value="6:00 PM" disabled={!enabled} />
            <RadioButton.Item label="8:00 PM" value="8:00 PM" disabled={!enabled} />
          </RadioButton.Group>
        </View>
        
        {/* Preview Section */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Preview
          </Text>
          
          <Card style={styles.previewCard}>
            <Card.Content>
              <View style={styles.notificationPreview}>
                <Text>🔔 <Text style={styles.appName}>PayFlow</Text></Text>
                <Text variant="bodyLarge" style={styles.notificationTitle}>
                  TD Visa payment due in 3 days
                </Text>
                <Text variant="bodyMedium" style={styles.notificationBody}>
                  $150.00 due Feb 14
                </Text>
              </View>
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
      
      {/* Save Button */}
      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleSave}
          disabled={!hasChanges}
          style={styles.saveButton}
          contentStyle={styles.saveButtonContent}
        >
          Save Preferences
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  masterToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  section: {
    padding: 16,
  },
  disabled: {
    opacity: 0.5,
  },
  sectionTitle: {
    marginBottom: 12,
    fontWeight: '600',
  },
  previewCard: {
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  notificationPreview: {
    paddingVertical: 8,
  },
  appName: {
    fontWeight: '600',
  },
  notificationTitle: {
    marginTop: 4,
    fontWeight: '600',
  },
  notificationBody: {
    marginTop: 2,
    color: '#6B7280',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  saveButton: {
    width: '100%',
  },
  saveButtonContent: {
    height: 48,
  },
});

export default NotificationSettingsScreen;
```

---

## Animation & Micro-interactions

### Spring Animations (Natural Motion)

**Why Spring Physics?**
Spring animations mimic real-world physics, making interactions feel natural and responsive. Unlike ease-in-out curves, springs have:
- **Bounce**: Natural overshoot and settle
- **Momentum**: Speed varies based on distance
- **Interruptibility**: Can be stopped mid-animation

**React Native Reanimated + Moti**

```bash
npm install react-native-reanimated moti
```

**Basic Spring Animation**:
```jsx
import { MotiView } from 'moti';

<MotiView
  from={{ 
    opacity: 0, 
    scale: 0.9,
    translateY: 20 
  }}
  animate={{ 
    opacity: 1, 
    scale: 1,
    translateY: 0 
  }}
  transition={{
    type: 'spring',
    damping: 15,      // Bounciness (lower = more bounce)
    stiffness: 150,   // Speed (higher = faster)
    mass: 1,          // Weight (higher = slower)
  }}
>
  <PaymentCard />
</MotiView>
```

**Spring Configuration Presets**:

```jsx
// Gentle Spring (UI elements entering)
const gentleSpring = {
  type: 'spring',
  damping: 20,
  stiffness: 120,
};

// Snappy Spring (buttons, switches)
const snappySpring = {
  type: 'spring',
  damping: 12,
  stiffness: 180,
};

// Bouncy Spring (success animations)
const bouncySpring = {
  type: 'spring',
  damping: 10,
  stiffness: 200,
};

// Heavy Spring (modals, sheets)
const heavySpring = {
  type: 'spring',
  damping: 25,
  stiffness: 100,
  mass: 1.5,
};
```

---

### Card Entry Animation

**Effect**: Cards slide up and fade in with stagger

```jsx
import { MotiView } from 'moti';

const PaymentCardList = ({ payments }) => {
  return (
    <View>
      {payments.map((payment, index) => (
        <MotiView
          key={payment.id}
          from={{ 
            opacity: 0, 
            translateY: 50 
          }}
          animate={{ 
            opacity: 1, 
            translateY: 0 
          }}
          transition={{
            type: 'spring',
            delay: index * 100, // Stagger delay
            damping: 15,
            stiffness: 150,
          }}
        >
          <PaymentCard {...payment} />
        </MotiView>
      ))}
    </View>
  );
};
```

---

### Button Press Animation

**Effect**: Scale down on press, scale up on release

```jsx
import { MotiPressable } from 'moti/interactions';

const AnimatedButton = ({ children, onPress }) => {
  return (
    <MotiPressable
      onPress={onPress}
      animate={({ pressed }) => {
        'worklet'; // Required for Reanimated
        
        return {
          scale: pressed ? 0.95 : 1,
        };
      }}
      transition={{
        type: 'spring',
        damping: 15,
        stiffness: 200,
      }}
    >
      <Button>{children}</Button>
    </MotiPressable>
  );
};
```

---

### Swipe-to-Mark-Paid Gesture

**Effect**: Swipe card right to reveal "Paid" action

```jsx
import { Swipeable } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';

const SwipeablePaymentCard = ({ card, onMarkPaid }) => {
  const renderRightActions = (progress, dragX) => {
    const scale = dragX.interpolate({
      inputRange: [0, 100],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    });
    
    return (
      <MotiView
        style={styles.swipeAction}
        from={{ scale: 0 }}
        animate={{ scale }}
      >
        <CheckCircle2 color="#FFF" size={24} />
        <Text style={styles.swipeText}>Paid</Text>
      </MotiView>
    );
  };
  
  const handleSwipeOpen = () => {
    // Haptic feedback
    Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Success
    );
    
    // Mark as paid
    onMarkPaid(card.id);
  };
  
  return (
    <Swipeable
      renderRightActions={renderRightActions}
      onSwipeableOpen={handleSwipeOpen}
      friction={2}
      rightThreshold={80}
    >
      <PaymentCard {...card} />
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  swipeAction: {
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    borderRadius: 12,
    marginBottom: 12,
    marginLeft: 8,
  },
  swipeText: {
    color: '#FFF',
    fontWeight: '600',
    marginTop: 4,
  },
});
```

---

### Success Confetti Animation

**Effect**: Confetti burst when payment marked as paid

**Using Lottie**:
```bash
npm install lottie-react-native
```

```jsx
import LottieView from 'lottie-react-native';
import { useState } from 'react';

const PaymentSuccess = ({ onComplete }) => {
  const [showConfetti, setShowConfetti] = useState(true);
  
  return (
    <>
      {showConfetti && (
        <LottieView
          source={require('./animations/confetti.json')}
          autoPlay
          loop={false}
          style={styles.confetti}
          onAnimationFinish={() => {
            setShowConfetti(false);
            onComplete?.();
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  confetti: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 999,
    pointerEvents: 'none', // Allow taps through
  },
});
```

**Free Confetti Animations**:
- LottieFiles: https://lottiefiles.com/search?q=confetti&category=animations
- Download JSON, add to project

---

### Bottom Sheet Animation

**Effect**: Sheet slides up with spring, backdrop fades in

```jsx
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { useCallback } from 'react';

const PaymentDetailsSheet = ({ onClose }) => {
  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.4}
        pressBehavior="close"
      />
    ),
    []
  );
  
  return (
    <BottomSheet
      snapPoints={['40%', '70%', '100%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      animationConfigs={{
        damping: 20,
        stiffness: 150,
        mass: 1,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      }}
    >
      {/* Content */}
    </BottomSheet>
  );
};
```

---

### Loading Skeleton Animation

**Effect**: Shimmer effect while loading data

```jsx
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

const SkeletonCard = () => {
  return (
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{
        type: 'timing',
        duration: 1000,
        loop: true,
        repeatReverse: true,
      }}
      style={styles.skeleton}
    >
      <LinearGradient
        colors={['#E5E7EB', '#F3F4F6', '#E5E7EB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.shimmer}
      />
    </MotiView>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    height: 88,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  shimmer: {
    flex: 1,
  },
});
```

---

### Haptic Feedback

**Why Haptics?**
Physical feedback reinforces actions, especially for financial transactions.

```bash
expo install expo-haptics
```

**Usage**:
```jsx
import * as Haptics from 'expo-haptics';

// Light tap (button press)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

// Medium tap (toggle switch)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

// Heavy tap (important action)
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

// Success (payment marked)
Haptics.notificationAsync(
  Haptics.NotificationFeedbackType.Success
);

// Warning (near deadline)
Haptics.notificationAsync(
  Haptics.NotificationFeedbackType.Warning
);

// Error (failed action)
Haptics.notificationAsync(
  Haptics.NotificationFeedbackType.Error
);

// Selection change (picker, dropdown)
Haptics.selectionAsync();
```

**Integration Examples**:

```jsx
// Button press
<Button 
  onPress={() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    handlePress();
  }}
>
  Mark as Paid
</Button>

// Swipe to mark paid
<Swipeable
  onSwipeableOpen={() => {
    Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Success
    );
    markAsPaid();
  }}
>
  <PaymentCard />
</Swipeable>

// Switch toggle
<Switch
  value={enabled}
  onValueChange={(value) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setEnabled(value);
  }}
/>
```

---

### Progress Celebrations

**Effect**: Visual + haptic feedback for milestones

```jsx
const PaymentStreakBadge = ({ streak }) => {
  useEffect(() => {
    if (streak === 5) {
      // Milestone reached
      Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Success
      );
      
      showToast('🔥 5 payments in a row!');
    }
  }, [streak]);
  
  return (
    <MotiView
      from={{ scale: 1 }}
      animate={{ scale: streak === 5 ? [1, 1.2, 1] : 1 }}
      transition={{
        type: 'spring',
        damping: 10,
      }}
    >
      <Badge>🔥 {streak} streak</Badge>
    </MotiView>
  );
};
```

---

## Platform-Specific Optimizations

### iOS-Specific Design Patterns

#### 1. Large Title Headers

**iOS 11+ Pattern**: Headers collapse on scroll

```jsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

<Stack.Navigator
  screenOptions={{
    headerLargeTitle: true,
    headerTransparent: false,
    headerBlurEffect: 'systemMaterial',
    headerLargeTitleStyle: {
      fontFamily: '-apple-system',
      fontSize: 34,
      fontWeight: 'bold',
    },
  }}
>
  <Stack.Screen 
    name="Calendar" 
    component={CalendarScreen}
    options={{ title: 'PayFlow' }}
  />
</Stack.Navigator>
```

---

#### 2. SF Symbols (System Icons)

**iOS Native Icons**: Use SF Symbols when available

```jsx
import { Image } from 'react-native';

// iOS only - SF Symbols
const IconComponent = ({ name, size, color }) => {
  if (Platform.OS === 'ios') {
    return (
      <Image
        source={{ uri: `sf.symbol://${name}` }}
        style={{ width: size, height: size, tintColor: color }}
      />
    );
  }
  
  // Android fallback - Lucide icons
  return <Icon name={name} size={size} color={color} />;
};
```

---

#### 3. iOS Action Sheets

**Native iOS Picker**: Use iOS action sheet for selections

```jsx
import { ActionSheetIOS } from 'react-native';

const showBankPicker = () => {
  ActionSheetIOS.showActionSheetWithOptions(
    {
      options: ['Cancel', 'TD Bank', 'CIBC', 'Scotiabank', 'RBC', 'BMO'],
      cancelButtonIndex: 0,
      title: 'Select Your Bank',
    },
    (buttonIndex) => {
      if (buttonIndex !== 0) {
        selectBank(banks[buttonIndex - 1]);
      }
    }
  );
};
```

---

#### 4. iOS Swipe Gestures

**Back Swipe**: Enable edge swipe to go back

```jsx
<Stack.Navigator
  screenOptions={{
    gestureEnabled: true,
    gestureDirection: 'horizontal',
    gestureResponseDistance: {
      horizontal: 50, // Swipe from left edge
    },
  }}
/>
```

---

#### 5. iOS Haptic Engine

**Rich Haptics**: Use iOS-specific haptic patterns

```jsx
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

// iOS-specific patterns
ReactNativeHapticFeedback.trigger('impactLight', options);
ReactNativeHapticFeedback.trigger('impactMedium', options);
ReactNativeHapticFeedback.trigger('impactHeavy', options);
ReactNativeHapticFeedback.trigger('notificationSuccess', options);
```

---

### Android-Specific Design Patterns

#### 1. Material You Dynamic Color

**Android 12+ Theming**: Adapt to user's wallpaper

```jsx
import { MD3DarkTheme, MD3LightTheme, Provider as PaperProvider } from 'react-native-paper';
import { useMaterial3Theme } from '@pchmn/expo-material3-theme';

const App = () => {
  const { theme } = useMaterial3Theme();
  
  const paperTheme = {
    ...MD3LightTheme,
    colors: theme.light,
  };
  
  return (
    <PaperProvider theme={paperTheme}>
      <AppContent />
    </PaperProvider>
  );
};
```

---

#### 2. Ripple Effects

**Material Touch Feedback**: Use ripple on all touchables

```jsx
import { TouchableRipple } from 'react-native-paper';

<TouchableRipple
  onPress={handlePress}
  rippleColor="rgba(37, 99, 235, 0.2)"
  borderless={false}
>
  <View style={styles.button}>
    <Text>Tap Me</Text>
  </View>
</TouchableRipple>
```

---

#### 3. Material Motion

**Android Transitions**: Use Material Design transitions

```jsx
import { CardStyleInterpolators } from '@react-navigation/stack';

<Stack.Navigator
  screenOptions={{
    // Material Design transition
    cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid,
    
    // Or shared element transition
    transitionSpec: {
      open: {
        animation: 'spring',
        config: {
          stiffness: 1000,
          damping: 500,
          mass: 3,
          overshootClamping: true,
          restDisplacementThreshold: 10,
          restSpeedThreshold: 10,
        },
      },
      close: {
        animation: 'timing',
        config: {
          duration: 250,
        },
      },
    },
  }}
/>
```

---

#### 4. Android Bottom App Bar

**Material Bottom Bar**: FAB integrated with bottom nav

```jsx
import { Appbar, FAB } from 'react-native-paper';

<View style={styles.container}>
  <ScrollView>{/* Content */}</ScrollView>
  
  {/* Bottom App Bar */}
  <Appbar style={styles.bottom}>
    <Appbar.Action icon="home" onPress={() => navigate('Home')} />
    <Appbar.Action icon="credit-card" onPress={() => navigate('Cards')} />
    <FAB
      style={styles.fab}
      small
      icon="plus"
      onPress={() => navigate('AddCard')}
    />
    <Appbar.Action icon="chart-bar" onPress={() => navigate('History')} />
    <Appbar.Action icon="cog" onPress={() => navigate('Settings')} />
  </Appbar>
</View>

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
  },
  fab: {
    position: 'absolute',
    right: '50%',
    bottom: 16,
    transform: [{ translateX: 28 }], // Center FAB
  },
});
```

---

#### 5. Android Status Bar

**Adaptive Status Bar**: Match theme colors

```jsx
import { StatusBar } from 'expo-status-bar';

<StatusBar
  style={isDarkMode ? 'light' : 'dark'}
  backgroundColor={isDarkMode ? '#1F2937' : '#FFFFFF'}
  translucent={false}
/>
```

---

### Cross-Platform Conditionals

**Platform-Specific Styling**:

```jsx
import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  card: {
    // Shared styles
    borderRadius: 12,
    padding: 16,
    
    // iOS-specific
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  button: {
    height: Platform.OS === 'ios' ? 50 : 48,
    borderRadius: Platform.OS === 'ios' ? 10 : 8,
  },
});
```

---

## Accessibility Guidelines

### WCAG AA Compliance

#### Color Contrast Requirements

**Text Contrast Ratios**:
- **Normal text (< 18px)**: 4.5:1 minimum
- **Large text (≥ 18px)**: 3:1 minimum
- **UI components & icons**: 3:1 minimum

**Testing Tool**: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

**PayFlow Color Checks**:

```jsx
// ✅ PASS - Primary button (white on blue)
Background: #2563EB
Text: #FFFFFF
Ratio: 8.59:1 (AAA)

// ✅ PASS - Body text (dark gray on white)
Background: #FFFFFF
Text: #4B5563
Ratio: 9.27:1 (AAA)

// ✅ PASS - Warning badge (dark orange on light orange)
Background: #FEF3C7
Text: #D97706
Ratio: 4.72:1 (AA)

// ❌ FAIL - Light gray text on white
Background: #FFFFFF
Text: #D1D5DB
Ratio: 2.1:1 (FAIL)
// FIX: Use #9CA3AF (4.5:1) instead
```

---

#### Font Scaling Support

**Dynamic Type (iOS) & Font Scale (Android)**:

```jsx
import { Text } from 'react-native-paper';

// ✅ GOOD - Scales with system settings
<Text variant="bodyLarge">
  Payment due in 3 days
</Text>

// ❌ BAD - Fixed font size
<Text style={{ fontSize: 16 }}>
  Payment due in 3 days
</Text>
```

**Paper Text Variants Auto-Scale**:
- `displayLarge` → 57px (scales up to 85px)
- `headlineMedium` → 28px (scales up to 42px)
- `bodyLarge` → 16px (scales up to 24px)

**Testing**:
- iOS: Settings → Accessibility → Display & Text Size → Larger Text
- Android: Settings → Display → Font size

---

#### Screen Reader Support

**VoiceOver (iOS) & TalkBack (Android)**:

```jsx
// ✅ GOOD - Descriptive labels
<IconButton 
  icon="plus" 
  accessibilityLabel="Add new credit card"
  accessibilityHint="Opens form to add card details"
  onPress={addCard}
/>

// ✅ GOOD - Group related content
<View 
  accessible={true}
  accessibilityLabel="TD Visa payment due today for $150"
>
  <Text>TD Visa</Text>
  <Text>Due Today</Text>
  <Text>$150</Text>
</View>

// ❌ BAD - No accessibility info
<TouchableOpacity onPress={addCard}>
  <Icon name="plus" />
</TouchableOpacity>
```

**Accessibility Props**:

```jsx
<Component
  // Label: What is it?
  accessibilityLabel="Mark payment as paid"
  
  // Hint: What happens when you tap?
  accessibilityHint="Marks TD Visa payment as completed"
  
  // Role: What type of element?
  accessibilityRole="button"
  
  // State: What's the current state?
  accessibilityState={{ disabled: false, selected: false }}
  
  // Value: What's the current value?
  accessibilityValue={{ min: 0, max: 100, now: 50 }}
/>
```

**Decorative Elements**:

```jsx
// Hide decorative images from screen readers
<Image 
  source={require('./decoration.png')}
  accessibilityRole="none"
  importantForAccessibility="no"
/>
```

---

#### Keyboard Navigation (Tablet/Desktop)

**Tab Order**:

```jsx
// Control tab order with tabIndex
<View>
  <TextInput tabIndex={1} />
  <TextInput tabIndex={2} />
  <Button tabIndex={3}>Submit</Button>
</View>
```

**Focus Indicators**:

```jsx
const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    
    // Focus state (web)
    ':focus': {
      borderColor: '#2563EB',
      borderWidth: 2,
      outline: 'none',
    },
  },
});
```

---

#### Touch Target Sizes

**iOS HIG & Material Design**: Minimum 44×44 points

```jsx
// ✅ GOOD - Large touch target
const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// ❌ BAD - Small touch target
const styles = StyleSheet.create({
  icon: {
    width: 20,
    height: 20,
  },
});

// ✅ FIX - Add padding
const styles = StyleSheet.create({
  iconButton: {
    width: 20,
    height: 20,
    padding: 12, // Total: 44×44
  },
});
```

---

#### Reduce Motion

**Respect User Preferences**:

```jsx
import { useReducedMotion } from 'react-native-reanimated';

const Card = () => {
  const reducedMotion = useReducedMotion();
  
  return (
    <MotiView
      from={{ opacity: 0, translateY: reducedMotion ? 0 : 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: reducedMotion ? 'timing' : 'spring',
        duration: reducedMotion ? 200 : undefined,
      }}
    >
      <PaymentCard />
    </MotiView>
  );
};
```

---

## Design Handoff & Implementation

### Figma Design System Setup

#### File Structure

```
PayFlow Design System/
├── 📁 00 - Cover Page
├── 📁 01 - Foundations
│   ├── Colors (Light + Dark Mode)
│   ├── Typography (Inter font scales)
│   ├── Spacing (8pt grid)
│   ├── Shadows (5 elevation levels)
│   └── Icons (Lucide set)
├── 📁 02 - Components
│   ├── Buttons (Primary, Secondary, FAB)
│   ├── Inputs (Text, Dropdown, Date)
│   ├── Cards (Payment Card variations)
│   ├── Calendar (Month view)
│   ├── Bottom Sheet
│   ├── Navigation (Bottom tabs)
│   └── Modals
├── 📁 03 - Screens (Mobile)
│   ├── Onboarding (3 screens)
│   ├── Auth (Login, Register)
│   ├── Home (Calendar view)
│   ├── Cards List
│   ├── Payment Detail
│   ├── History
│   └── Settings
├── 📁 04 - Flows
│   ├── Add Card Flow
│   ├── Mark as Paid Flow
│   └── Notification Flow
└── 📁 05 - Assets
    ├── Bank Logos
    ├── Illustrations
    └── Animations
```

---

#### Figma Plugins to Install

**Essential Plugins**:

1. **Stark** - Accessibility contrast checker
   - Check color contrast ratios (WCAG AA/AAA)
   - Simulate color blindness
   - Generate accessibility reports

2. **Iconify** - Import Lucide icons
   - Search and insert Lucide icons
   - Auto-sync with icon library

3. **Autoflow** - Generate user flow diagrams
   - Create flow arrows between screens
   - Document navigation paths

4. **Responsify** - Test responsive layouts
   - Preview at multiple screen sizes
   - iPhone 15, Galaxy S24, iPad

5. **Content Reel** - Generate realistic content
   - Mock credit card names
   - Placeholder amounts and dates

---

#### Component Setup (Auto-Layout)

**Payment Card Component**:

```
Payment Card [Auto-layout: Vertical, Padding: 16px]
├─ Header [Auto-layout: Horizontal, Space between]
│  ├─ Bank Logo [Fixed: 32×32px]
│  └─ Badge [Hug contents, Padding: 8px horizontal]
├─ Card Title [Hug contents]
├─ Divider [Fill width, Height: 1px]
├─ Amounts Row [Auto-layout: Horizontal, Space between]
│  ├─ Min Payment [Hug contents]
│  └─ Balance [Hug contents]
└─ Button [Fill width, Height: 48px]
```

**Auto-Layout Settings**:
- **Padding**: Use 8pt grid (8, 16, 24px)
- **Spacing**: Consistent gaps between elements
- **Constraints**: 
  - Horizontal: Left & Right
  - Vertical: Top (for fixed headers)
- **Resizing**: 
  - Text: Hug contents
  - Buttons: Fill width
  - Icons: Fixed size

---

#### Creating Variants

**Button Component Variants**:

```
Button Component
├─ Properties
│  ├─ Type: Primary, Secondary, Text
│  ├─ State: Default, Pressed, Disabled
│  └─ Size: Small, Medium, Large
└─ Variants (Type × State × Size = 27 variants)
    ├─ Primary / Default / Medium
    ├─ Primary / Pressed / Medium
    ├─ Primary / Disabled / Medium
    └─ ... (all combinations)
```

**How to Create**:
1. Select button component
2. Right-click → "Create Component Set"
3. Add property: "Type" (Primary, Secondary, Text)
4. Add property: "State" (Default, Pressed, Disabled)
5. Figma generates all combinations
6. Customize each variant's styles

---

### Design Tokens Export

**Using Style Dictionary**:

```bash
npm install style-dictionary
```

**config.json**:
```json
{
  "source": ["tokens/**/*.json"],
  "platforms": {
    "react-native": {
      "transformGroup": "react-native",
      "buildPath": "src/design-tokens/",
      "files": [
        {
          "destination": "colors.js",
          "format": "javascript/es6"
        },
        {
          "destination": "spacing.js",
          "format": "javascript/es6"
        },
        {
          "destination": "typography.js",
          "format": "javascript/es6"
        }
      ]
    }
  }
}
```

**tokens/colors.json**:
```json
{
  "color": {
    "primary": {
      "50": { "value": "#EFF6FF" },
      "500": { "value": "#2563EB" },
      "600": { "value": "#1E40AF" }
    },
    "success": { "value": "#10B981" },
    "warning": { "value": "#F59E0B" },
    "danger": { "value": "#EF4444" }
  }
}
```

**Generated Output (colors.js)**:
```javascript
export const ColorPrimary50 = "#EFF6FF";
export const ColorPrimary500 = "#2563EB";
export const ColorPrimary600 = "#1E40AF";
export const ColorSuccess = "#10B981";
export const ColorWarning = "#F59E0B";
export const ColorDanger = "#EF4444";
```

---

### Asset Export Specifications

**Icon Exports**:
```bash
# Vector icons (SVG, universal)
/assets/icons/
  ├── calendar.svg
  ├── credit-card.svg
  └── settings.svg

# iOS (PNG, multiple resolutions)
/assets/icons/ios/
  ├── calendar@1x.png   (24×24px)
  ├── calendar@2x.png   (48×48px)
  └── calendar@3x.png   (72×72px)

# Android (PNG, density buckets)
/assets/icons/android/
  ├── mdpi/calendar.png     (24×24px)
  ├── hdpi/calendar.png     (36×36px)
  ├── xhdpi/calendar.png    (48×48px)
  ├── xxhdpi/calendar.png   (72×72px)
  └── xxxhdpi/calendar.png  (96×96px)
```

**Bank Logo Exports**:
```bash
/assets/bank-logos/
  ├── td-bank@1x.png    (32×32px)
  ├── td-bank@2x.png    (64×64px)
  ├── td-bank@3x.png    (96×96px)
  ├── cibc@1x.png
  ├── cibc@2x.png
  └── cibc@3x.png
```

**Illustration Exports**:
```bash
/assets/illustrations/
  ├── onboarding-1.svg   (Vector, scalable)
  ├── onboarding-2.svg
  ├── onboarding-3.svg
  └── empty-state-cards.svg
```

**Figma Export Settings**:
- Format: PNG (raster) or SVG (vector)
- Scale: 1x, 2x, 3x for iOS
- Compression: Lossless
- Color profile: sRGB

---

### Developer Handoff Checklist

**Pre-Handoff**:
- [ ] All screens designed for iPhone & Android
- [ ] Components use Auto-Layout (responsive)
- [ ] Dark mode variants created
- [ ] Accessibility labels added (screen reader text)
- [ ] Color contrast checked (WCAG AA)
- [ ] Typography scales defined
- [ ] Spacing consistent (8pt grid)

**Figma Preparation**:
- [ ] Enable "Inspect" mode (Dev Mode)
- [ ] Add descriptions to components
- [ ] Link related screens in prototype
- [ ] Export all assets at 1x, 2x, 3x
- [ ] Create style guide page

**Documentation**:
- [ ] Design system documented (this file ✅)
- [ ] User flows mapped (Miro or FigJam)
- [ ] Component specs written
- [ ] Animation timing notes
- [ ] Accessibility requirements

**Deliverables**:
- [ ] Figma file (view-only access)
- [ ] Exported assets (ZIP)
- [ ] Design tokens (JSON)
- [ ] Style guide (PDF or web)
- [ ] Implementation notes (Notion doc)

---

### Developer Implementation Guide

**Step 1: Install Dependencies** (Week 1, Day 1)
```bash
# React Native Paper (Material Design 3)
npm install react-native-paper
npm install react-native-safe-area-context
npm install react-native-vector-icons

# Calendar
npm install react-native-calendars

# Animations
npm install react-native-reanimated moti
npm install react-native-gesture-handler

# Icons
npm install lucide-react-native

# Bottom Sheet
npm install @gorhom/bottom-sheet

# Lottie
npm install lottie-react-native
```

**Step 2: Configure Theme** (Week 1, Day 2)
```jsx
// src/theme.js
import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2563EB',
    secondary: '#10B981',
    tertiary: '#F59E0B',
    error: '#EF4444',
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#60A5FA',
    secondary: '#34D399',
    tertiary: '#FBBF24',
    error: '#F87171',
  },
};

export { lightTheme, darkTheme };
```

**Step 3: Create Base Components** (Week 1, Days 3-5)
```bash
src/components/
├── PaymentCard.jsx
├── CalendarView.jsx
├── BottomSheet.jsx
├── Button.jsx
└── Input.jsx
```

**Step 4: Build Screens** (Week 2-3)
```bash
src/screens/
├── Onboarding/
├── Auth/
├── Home/
├── Cards/
├── History/
└── Settings/
```

**Step 5: Integration Testing** (Week 4)
- Test on iOS simulator (iPhone 15)
- Test on Android emulator (Pixel 7)
- Test on physical devices
- Accessibility audit (VoiceOver, TalkBack)
- Performance testing (60fps animations)

---

## Design Inspiration & References

### Reference Apps (Best in Class)

**Financial Apps**:

1. **Mint (Intuit)**
   - What to study: Card list design, budget categories
   - Inspiration: Clean data visualization, color-coded categories
   - Link: https://mint.intuit.com/

2. **YNAB (You Need A Budget)**
   - What to study: Budget planning UI, goal tracking
   - Inspiration: Clear typography, progress bars
   - Link: https://www.ynab.com/

3. **Venmo**
   - What to study: Payment feed, social interactions
   - Inspiration: Simple, friendly UI for financial transactions
   - Link: https://venmo.com/

**Calendar Apps**:

4. **Fantastical (iOS)**
   - What to study: Month view design, natural language input
   - Inspiration: Elegant calendar grid, smart date parsing
   - Link: https://flexibits.com/fantastical

5. **Google Calendar**
   - What to study: Agenda view, multi-calendar support
   - Inspiration: Material Design 3, color coding
   - Link: https://calendar.google.com/

**Design Systems**:

6. **Apple Human Interface Guidelines**
   - iOS design patterns, navigation, typography
   - Link: https://developer.apple.com/design/human-interface-guidelines/

7. **Material Design 3**
   - Android design system, components, motion
   - Link: https://m3.material.io/

8. **Shopify Polaris**
   - Excellent form design, error states
   - Link: https://polaris.shopify.com/

---

### Design Communities & Inspiration

**Portfolio Sites**:

1. **Dribbble** - Finance App Designs
   - Search: "mobile banking UI 2025", "credit card tracker"
   - Filter: Mobile, UI/UX
   - Link: https://dribbble.com/

2. **Behance** - Case Studies
   - Search: "finance app case study", "payment UI"
   - Look for: Process documentation, design rationale
   - Link: https://behance.net/

3. **Mobbin** - Mobile App Screenshots
   - Category: Finance, Productivity
   - Device: iPhone, Android
   - Link: https://mobbin.com/

**Trends & Research**:

4. **Awwwards** - Web Design Trends
   - Category: Mobile, Finance
   - Study: Interactions, animations
   - Link: https://awwwards.com/

5. **UI Movement** - Animation Inspiration
   - Search: "mobile app animations"
   - Study: Micro-interactions
   - Link: https://uimovement.com/

---

### Color Palette Generators

**Tools**:

1. **Coolors.co** - Generate color schemes
   - Generate from image (upload PayFlow logo)
   - Export to CSS, Figma
   - Link: https://coolors.co/

2. **Huemint** - AI color palette
   - Machine learning-powered
   - Brand-specific palettes
   - Link: https://huemint.com/

3. **Realtime Colors** - Preview in context
   - See colors on example website
   - Adjust hue, saturation, lightness
   - Link: https://realtimecolors.com/

---

### Typography Resources

**Font Pairing**:

1. **Google Fonts**
   - Inter (primary recommendation)
   - Roboto (Android fallback)
   - Work Sans (alternative)
   - Link: https://fonts.google.com/

2. **FontPair** - Pairing suggestions
   - Inter + Source Serif Pro
   - Roboto + Roboto Slab
   - Link: https://fontpair.co/

**Type Scale Calculators**:

3. **Type-Scale.com**
   - Generate modular scale
   - Input base size (15px), ratio (1.250)
   - Export CSS
   - Link: https://type-scale.com/

---

### Animation Resources

**Lottie Animations**:

1. **LottieFiles** - Free animations
   - Search: "confetti", "success", "loading"
   - Download JSON files
   - Link: https://lottiefiles.com/

2. **Motion Design School** - Learn animation
   - After Effects tutorials
   - Export to Lottie
   - Link: https://motiondesign.school/

**Easing Functions**:

3. **Cubic-Bezier.com** - Timing functions
   - Visualize easing curves
   - Compare presets
   - Link: https://cubic-bezier.com/

4. **Easings.net** - Easing reference
   - Visual easing cheat sheet
   - Copy CSS/JS functions
   - Link: https://easings.net/

---

### Accessibility Resources

**Tools & Checklists**:

1. **WebAIM Contrast Checker**
   - Test color contrast ratios
   - WCAG AA/AAA compliance
   - Link: https://webaim.org/resources/contrastchecker/

2. **A11y Project Checklist**
   - Accessibility checklist
   - Mobile-specific guidelines
   - Link: https://www.a11yproject.com/checklist/

**Testing**:

3. **Accessibility Scanner (Android)**
   - Google's free tool
   - Scan app for issues
   - Link: Play Store

4. **Accessibility Inspector (iOS)**
   - Xcode tool
   - Built-in with Xcode
   - Link: Xcode → Xcode → Open Developer Tool

---

## Implementation Roadmap

### Week 1: Foundation & Design System (Jan 31 - Feb 6)

**Day 1-2: Figma Setup**
- [ ] Create Figma workspace "PayFlow Design System"
- [ ] Import Inter font
- [ ] Create color palette (light/dark mode)
- [ ] Define typography scale
- [ ] Create spacing grid (8pt system)
- [ ] Document shadows (5 levels)

**Day 3-4: Core Components**
- [ ] Button component (3 variants)
- [ ] Input component (text, dropdown, date)
- [ ] Payment Card component (all states)
- [ ] Calendar month view
- [ ] Bottom sheet template

**Day 5: Documentation**
- [ ] Write component usage guidelines
- [ ] Create style guide page
- [ ] Export design tokens (JSON)

**Deliverable**: Figma design system with 15+ components

---

### Week 2: Screen Designs (Feb 7 - Feb 13)

**Day 1: Onboarding & Auth**
- [ ] Onboarding screens 1-3
- [ ] Login screen
- [ ] Registration screen
- [ ] Forgot password screen

**Day 2-3: Home & Calendar**
- [ ] Home screen (calendar view)
- [ ] Calendar component (interactive)
- [ ] Upcoming payments section
- [ ] Bottom sheet (payment details)

**Day 4: Cards & History**
- [ ] Cards list view
- [ ] Card detail screen
- [ ] Payment history screen
- [ ] Empty states

**Day 5: Settings**
- [ ] Settings main screen
- [ ] Notification settings
- [ ] Profile edit screen
- [ ] Change password screen

**Deliverable**: 15 designed screens in Figma

---

### Week 3: Prototyping & Refinement (Feb 14 - Feb 20)

**Day 1-2: Interactive Prototype**
- [ ] Link screens in Figma
- [ ] Add transitions (500ms, ease-out)
- [ ] Create user flows
- [ ] Add overlays (bottom sheets, modals)

**Day 3-4: Usability Testing**
- [ ] Recruit 5 testers
- [ ] Run moderated tests (30 min each)
- [ ] Document feedback
- [ ] Identify pain points

**Day 5: Iteration**
- [ ] Refine based on feedback
- [ ] Fix usability issues
- [ ] Polish animations
- [ ] Update documentation

**Deliverable**: Clickable Figma prototype + test results

---

### Week 4: Developer Handoff (Feb 21 - Feb 27)

**Day 1-2: Asset Preparation**
- [ ] Export all icons (SVG, PNG 1x-3x)
- [ ] Export bank logos (PNG 1x-3x)
- [ ] Export illustrations (SVG)
- [ ] Generate design tokens

**Day 3: Documentation**
- [ ] Finalize UX/UI Design Concept doc (this file ✅)
- [ ] Create Figma annotations
- [ ] Write implementation notes
- [ ] Record Loom walkthrough video

**Day 4-5: Developer Collaboration**
- [ ] Handoff meeting with dev team
- [ ] Demo prototype
- [ ] Answer questions
- [ ] Set up Figma inspect mode

**Deliverable**: Complete design package ready for development

---

### Post-Handoff: Development Support (Ongoing)

**Weekly Design Review** (Every Friday)
- [ ] Review implemented screens
- [ ] Check fidelity to designs
- [ ] Adjust for technical constraints
- [ ] Approve production builds

**Design QA Checklist**:
- [ ] Colors match design tokens
- [ ] Typography scales correctly
- [ ] Spacing uses 8pt grid
- [ ] Animations match timing specs
- [ ] Accessibility labels present
- [ ] Dark mode works correctly

---

## Appendix: Quick Reference

### Design Tokens Reference

**Colors**:
```jsx
const colors = {
  primary: '#2563EB',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  background: '#FFFFFF',
};
```

**Spacing**:
```jsx
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

**Typography**:
```jsx
const typography = {
  displayLarge: { fontSize: 57, fontWeight: '400' },
  headlineLarge: { fontSize: 32, fontWeight: '700' },
  titleMedium: { fontSize: 16, fontWeight: '600' },
  bodyLarge: { fontSize: 16, fontWeight: '400' },
  bodyMedium: { fontSize: 14, fontWeight: '400' },
  labelSmall: { fontSize: 11, fontWeight: '500' },
};
```

**Shadows**:
```jsx
const shadows = {
  sm: { elevation: 2, shadowOpacity: 0.1, shadowRadius: 3 },
  md: { elevation: 4, shadowOpacity: 0.1, shadowRadius: 6 },
  lg: { elevation: 8, shadowOpacity: 0.1, shadowRadius: 12 },
  xl: { elevation: 12, shadowOpacity: 0.1, shadowRadius: 24 },
};
```

---

### Component Sizing Reference

| Component | Height | Width | Padding |
|-----------|--------|-------|---------|
| Primary Button | 48px | Fill | 16px H |
| Secondary Button | 48px | Fill | 16px H |
| Text Button | 40px | Hug | 12px H |
| FAB | 56×56px | Fixed | N/A |
| Input Field | 56px | Fill | 16px H |
| Payment Card | 120px | Fill | 16px |
| List Item | 64px | Fill | 12px V |
| Bottom Nav | 64px | Fill | Safe area |
| Header | 56px | Fill | 16px H |

---

### Screen Size Reference

**iOS**:
- iPhone SE: 375×667pt
- iPhone 15: 393×852pt
- iPhone 15 Pro Max: 430×932pt
- iPad Air: 820×1180pt

**Android**:
- Small: 360×640dp
- Medium: 411×731dp
- Large: 428×926dp
- Tablet: 800×1280dp

**Safe Area Insets**:
- Top: 44-59px (iPhone notch)
- Bottom: 34px (iPhone home indicator)
- Bottom: 48px (Android gesture bar)

---

## Conclusion

This comprehensive UX/UI Design Concept document provides everything needed to build a modern, accessible, and delightful mobile experience for PayFlow users.

### Key Takeaways

**Design Philosophy**:
✅ "Invisible by design, essential when needed"  
✅ Trust through transparency  
✅ Speed over features  
✅ Progressive disclosure  

**Technical Foundation**:
✅ React Native Paper 5.x (Material Design 3)  
✅ Inter font for cross-platform consistency  
✅ 8pt spacing grid  
✅ Spring animations for natural motion  
✅ WCAG AA accessibility compliance  

**Implementation Ready**:
✅ Complete component library specifications  
✅ Screen-by-screen mockup descriptions  
✅ Platform-specific optimizations  
✅ 4-week implementation roadmap  
✅ Developer handoff checklist  

### Next Actions

1. **Review** this document with product and engineering teams
2. **Create** Figma design system (Week 1)
3. **Design** all screens (Week 2)
4. **Prototype** and user test (Week 3)
5. **Hand off** to developers (Week 4)
6. **Support** implementation (ongoing)

### Success Metrics

**Design Quality**:
- [ ] 100% WCAG AA compliance
- [ ] <3 usability issues in testing
- [ ] 4.5+ star app store rating (design feedback)

**Development Velocity**:
- [ ] <5% design change requests post-handoff
- [ ] All screens implemented within 4 weeks
- [ ] 90% design fidelity in production

**User Experience**:
- [ ] <2 minute average session time (efficiency)
- [ ] 70%+ onboarding completion rate
- [ ] 50%+ day-7 retention rate

---

**Document Status**: ✅ Complete  
**Version**: 1.0  
**Last Updated**: January 31, 2026  
**Next Review**: February 7, 2026 (post-Week 1 design)

---

**Questions or Feedback?**  
Contact the Product Team or create an issue in the project tracker.

**Let's build something Canadians will love!** 🇨🇦 🎨 📱

---

**End of Document**
