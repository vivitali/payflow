# PayFlow - API Integration Guide

## 🔌 Third-Party API Integrations

This document details how PayFlow integrates with external APIs for bank connectivity and notifications.

## 📊 Integration Overview

| Service | Purpose | Priority | Cost Model |
|---------|---------|----------|------------|
| **Plaid** | Bank account & credit card data | Primary | Per connection + monthly subscription |
| **Flinks** | Backup/Canadian-specific banks | Secondary | Per connection |
| **Firebase** | Push notifications | Primary | Free tier sufficient |
| **Twilio** | SMS notifications (optional) | Optional | Pay-as-you-go |
| **SendGrid** | Email notifications | Primary | Free tier sufficient |

## 🏦 Plaid Integration (Primary)

### Why Plaid?
- Excellent coverage of Canadian banks (TD, CIBC, Scotiabank, BMO, RBC)
- Robust Liabilities API for credit card payment data
- Strong documentation and developer support
- Trusted by major fintech companies

### Setup Process

#### 1. Create Plaid Account
```bash
# Sign up at https://dashboard.plaid.com/signup
# Get credentials from dashboard
PLAID_CLIENT_ID=your_client_id
PLAID_SECRET=your_secret_key
PLAID_ENV=sandbox  # Use 'development' or 'production' later
```

#### 2. Install Plaid SDK

**Backend (Node.js):**
```bash
npm install plaid
```

```typescript
import { Configuration, PlaidApi, PlaidEnvironments } from 'plaid';

const configuration = new Configuration({
  basePath: PlaidEnvironments[process.env.PLAID_ENV],
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
});

export const plaidClient = new PlaidApi(configuration);
```

**Mobile App (React Native):**
```bash
npm install react-native-plaid-link-sdk
```

### Core Integration Flows

#### Flow 1: Link Account (User Connects Bank)

**Step 1: Create Link Token (Backend)**
```typescript
// POST /api/accounts/link-token
export async function createLinkToken(userId: string) {
  try {
    const response = await plaidClient.linkTokenCreate({
      user: { client_user_id: userId },
      client_name: 'PayFlow',
      products: ['liabilities', 'transactions'],
      country_codes: ['CA'],
      language: 'en',
      redirect_uri: 'payflow://oauth-redirect', // For OAuth banks
    });

    return {
      linkToken: response.data.link_token,
      expiration: response.data.expiration,
    };
  } catch (error) {
    console.error('Error creating link token:', error);
    throw new Error('Failed to create link token');
  }
}
```

**Step 2: Open Plaid Link (Mobile App)**
```typescript
import { usePlaidLink } from 'react-native-plaid-link-sdk';

function ConnectAccountScreen() {
  const { open, ready } = usePlaidLink({
    tokenConfig: {
      token: linkToken, // From backend
    },
    onSuccess: async (success) => {
      // Exchange public token for access token
      await exchangePublicToken(success.publicToken);
    },
    onExit: (exit) => {
      console.log('User exited:', exit);
    },
  });

  return (
    <Button 
      onPress={() => open()} 
      disabled={!ready}
      title="Connect Bank Account"
    />
  );
}
```

**Step 3: Exchange Public Token for Access Token (Backend)**
```typescript
// POST /api/accounts/exchange-token
export async function exchangePublicToken(publicToken: string, userId: string) {
  try {
    // Exchange token
    const exchangeResponse = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    const accessToken = exchangeResponse.data.access_token;
    const itemId = exchangeResponse.data.item_id;

    // Store access token securely (encrypted)
    await storeAccessToken(userId, itemId, accessToken);

    // Fetch initial account data
    await fetchAccountData(accessToken, userId);

    return { success: true, itemId };
  } catch (error) {
    console.error('Error exchanging token:', error);
    throw error;
  }
}
```

#### Flow 2: Fetch Credit Card Payment Data

**Get Liabilities (Credit Card Details)**
```typescript
// services/plaid.service.ts
export async function fetchLiabilities(accessToken: string) {
  try {
    const response = await plaidClient.liabilitiesGet({
      access_token: accessToken,
    });

    const creditCards = response.data.liabilities.credit;

    // Transform Plaid data to our format
    const cards = creditCards.map((card) => ({
      accountId: card.account_id,
      currentBalance: card.balances.current,
      availableCredit: card.balances.available,
      creditLimit: card.balances.limit,
      minimumPayment: card.aprs[0]?.minimum_payment_amount || 0,
      nextDueDate: card.aprs[0]?.next_payment_due_date,
      lastPaymentAmount: card.last_payment_amount,
      lastPaymentDate: card.last_payment_date,
      lastStatementBalance: card.last_statement_balance,
      lastStatementDate: card.last_statement_issue_date,
      aprPurchase: card.aprs.find(apr => apr.apr_type === 'purchase_apr')?.apr_percentage,
      aprCashAdvance: card.aprs.find(apr => apr.apr_type === 'cash_apr')?.apr_percentage,
    }));

    return cards;
  } catch (error) {
    console.error('Error fetching liabilities:', error);
    throw error;
  }
}
```

**Store Credit Card Data**
```typescript
export async function syncCreditCardData(userId: string, accessToken: string) {
  const liabilities = await fetchLiabilities(accessToken);

  for (const card of liabilities) {
    // Upsert credit card in database
    await db.query(`
      INSERT INTO credit_cards (
        account_id, user_id, current_balance, credit_limit,
        minimum_payment, statement_balance, next_due_date,
        last_payment_date, last_payment_amount, last_statement_date,
        apr_purchase, apr_cash_advance, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
      ON CONFLICT (account_id) 
      DO UPDATE SET
        current_balance = EXCLUDED.current_balance,
        minimum_payment = EXCLUDED.minimum_payment,
        statement_balance = EXCLUDED.statement_balance,
        next_due_date = EXCLUDED.next_due_date,
        updated_at = NOW()
    `, [
      card.accountId,
      userId,
      card.currentBalance,
      card.creditLimit,
      card.minimumPayment,
      card.lastStatementBalance,
      card.nextDueDate,
      card.lastPaymentDate,
      card.lastPaymentAmount,
      card.lastStatementDate,
      card.aprPurchase,
      card.aprCashAdvance,
    ]);

    // Create payment entry if due date exists
    if (card.nextDueDate) {
      await createPaymentEntry(userId, card);
    }
  }
}
```

#### Flow 3: Fetch Transactions (For Payment Verification)

```typescript
export async function fetchTransactions(
  accessToken: string,
  startDate: string, // YYYY-MM-DD
  endDate: string
) {
  try {
    const response = await plaidClient.transactionsGet({
      access_token: accessToken,
      start_date: startDate,
      end_date: endDate,
      options: {
        count: 250,
        offset: 0,
      },
    });

    const transactions = response.data.transactions;

    // Filter for credit card payments
    const payments = transactions.filter(t => 
      t.amount < 0 && // Negative = money coming in (payment)
      t.transaction_type === 'special'
    );

    return payments;
  } catch (error) {
    console.error('Error fetching transactions:', error);
    throw error;
  }
}
```

#### Flow 4: Automatic Data Refresh (Daily Sync)

```typescript
// Cron job runs daily at 6 AM
export async function dailyAccountSync() {
  // Get all active accounts
  const accounts = await db.query(`
    SELECT id, user_id, plaid_access_token 
    FROM accounts 
    WHERE is_active = true
  `);

  for (const account of accounts.rows) {
    try {
      // Refresh liabilities data
      await syncCreditCardData(account.user_id, account.plaid_access_token);
      
      // Update last_synced_at
      await db.query(`
        UPDATE accounts 
        SET last_synced_at = NOW() 
        WHERE id = $1
      `, [account.id]);

      console.log(`Synced account ${account.id}`);
    } catch (error) {
      console.error(`Failed to sync account ${account.id}:`, error);
      // Log error but continue with other accounts
    }
  }
}
```

#### Flow 5: Handle Webhooks

```typescript
// POST /api/webhooks/plaid
export async function handlePlaidWebhook(req: Request, res: Response) {
  const { webhook_type, webhook_code, item_id } = req.body;

  switch (webhook_type) {
    case 'LIABILITIES':
      if (webhook_code === 'DEFAULT_UPDATE') {
        // Liabilities data updated, trigger refresh
        const account = await getAccountByItemId(item_id);
        if (account) {
          await syncCreditCardData(account.user_id, account.plaid_access_token);
        }
      }
      break;

    case 'ITEM':
      if (webhook_code === 'ERROR') {
        // Item error - may need user to re-authenticate
        await notifyUserOfAccountError(item_id);
      }
      break;

    case 'TRANSACTIONS':
      if (webhook_code === 'DEFAULT_UPDATE') {
        // New transactions available
        const account = await getAccountByItemId(item_id);
        if (account) {
          await fetchRecentTransactions(account);
        }
      }
      break;
  }

  res.status(200).json({ received: true });
}
```

### Plaid Products Used

| Product | Purpose | Cost |
|---------|---------|------|
| **Liabilities** | Credit card payment details | One-time fee (~$0.30-$1.00) |
| **Transactions** | Payment verification | Subscription (~$0.30/month per account) |
| **Auth** | Account verification | One-time fee (~$0.30) |

### Plaid Error Handling

```typescript
export function handlePlaidError(error: any) {
  if (error.error_code) {
    switch (error.error_code) {
      case 'ITEM_LOGIN_REQUIRED':
        // User needs to re-authenticate
        return {
          message: 'Please re-connect your account',
          action: 'REAUTH_REQUIRED',
        };

      case 'PRODUCTS_NOT_READY':
        // Data not ready yet, retry later
        return {
          message: 'Account data is being processed',
          action: 'RETRY_LATER',
        };

      case 'INSTITUTION_DOWN':
        // Bank's system is down
        return {
          message: 'Your bank is temporarily unavailable',
          action: 'TRY_AGAIN_LATER',
        };

      default:
        console.error('Plaid error:', error);
        return {
          message: 'Unable to connect to your bank',
          action: 'CONTACT_SUPPORT',
        };
    }
  }

  throw error;
}
```

## 🍁 Flinks Integration (Backup/Canadian Banks)

### When to Use Flinks
- When Plaid doesn't support a specific Canadian bank
- As a backup if Plaid connection fails
- For PC Financial and other Canadian-specific institutions

### Setup Process

```typescript
import axios from 'axios';

const flinksClient = axios.create({
  baseURL: 'https://api.flinks.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function flinksAuthorize() {
  const response = await flinksClient.post('/Authorize', {
    institution: 'FlinksCapital',
    username: process.env.FLINKS_CUSTOMER_ID,
    password: process.env.FLINKS_API_KEY,
  });

  return response.data.RequestId;
}
```

### Get Account Data

```typescript
export async function getFlinksAccounts(loginId: string) {
  const requestId = await flinksAuthorize();

  const response = await flinksClient.post('/GetAccountsSummary', {
    RequestId: requestId,
    LoginId: loginId,
  });

  return response.data.Accounts;
}
```

## 🔔 Firebase Cloud Messaging (Push Notifications)

### Setup

**1. Create Firebase Project**
```bash
# Install Firebase Admin SDK
npm install firebase-admin
```

**2. Initialize Firebase**
```typescript
import admin from 'firebase-admin';

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  }),
});

export const messaging = admin.messaging();
```

**3. Send Push Notification**
```typescript
export async function sendPaymentReminder(
  deviceToken: string,
  payment: Payment
) {
  const message = {
    notification: {
      title: 'Payment Due Soon',
      body: `${payment.cardName} payment of $${payment.minimumPayment} due on ${payment.dueDate}`,
    },
    data: {
      paymentId: payment.id,
      type: 'payment_reminder',
    },
    token: deviceToken,
  };

  try {
    const response = await messaging.send(message);
    console.log('Notification sent:', response);
    return response;
  } catch (error) {
    console.error('Error sending notification:', error);
    throw error;
  }
}
```

**4. Handle Notification on Mobile**
```typescript
import messaging from '@react-native-firebase/messaging';

// Request permission
async function requestNotificationPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    const token = await messaging().getToken();
    // Send token to backend
    await sendDeviceTokenToBackend(token);
  }
}

// Handle foreground notifications
messaging().onMessage(async remoteMessage => {
  Alert.alert('Payment Reminder', remoteMessage.notification.body);
});

// Handle background/quit state notifications
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Background notification:', remoteMessage);
});
```

## 📧 SendGrid (Email Notifications)

### Setup

```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendPaymentReminderEmail(
  userEmail: string,
  payment: Payment
) {
  const msg = {
    to: userEmail,
    from: 'notifications@payflow.app',
    subject: `Payment Reminder: ${payment.cardName}`,
    text: `Your ${payment.cardName} payment of $${payment.minimumPayment} is due on ${payment.dueDate}.`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Payment Reminder</h2>
        <p>Your <strong>${payment.cardName}</strong> payment is due soon.</p>
        <ul>
          <li>Due Date: <strong>${payment.dueDate}</strong></li>
          <li>Minimum Payment: <strong>$${payment.minimumPayment}</strong></li>
          <li>Statement Balance: <strong>$${payment.statementBalance}</strong></li>
        </ul>
        <p>Don't forget to make your payment on time to avoid late fees!</p>
      </div>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log('Email sent to:', userEmail);
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
}
```

## 🔄 Data Sync Strategy

### When to Sync Data

| Event | Sync Trigger | Data Updated |
|-------|-------------|--------------|
| User connects account | Immediate | Accounts, Credit Cards, Initial Payments |
| Daily cron job (6 AM) | Scheduled | All accounts liabilities |
| User manual refresh | On-demand | Specific account |
| Plaid webhook received | Real-time | Account that changed |
| Before showing calendar | Cache check | If cache expired |

### Sync Implementation

```typescript
export async function syncUserAccounts(userId: string) {
  // Get all user's connected accounts
  const accounts = await getUserAccounts(userId);

  for (const account of accounts) {
    try {
      // Check if Plaid or Flinks
      if (account.plaid_access_token) {
        await syncCreditCardData(userId, account.plaid_access_token);
      } else if (account.flinks_login_id) {
        await syncFlinksData(userId, account.flinks_login_id);
      }

      // Invalidate cache
      await redis.del(`user:${userId}:payments:calendar`);
    } catch (error) {
      console.error(`Failed to sync account ${account.id}:`, error);
      // Continue with other accounts
    }
  }

  return { success: true, synced: accounts.length };
}
```

## 🔐 Security Best Practices

### 1. Never Store Sensitive Data
```typescript
// ❌ WRONG - Don't store bank passwords
const account = {
  username: user.bankUsername,
  password: user.bankPassword, // NEVER DO THIS
};

// ✅ CORRECT - Only store access tokens
const account = {
  plaid_access_token: encryptToken(accessToken),
  plaid_item_id: itemId,
};
```

### 2. Encrypt Access Tokens
```typescript
import crypto from 'crypto';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY; // 32 bytes
const IV_LENGTH = 16;

export function encryptToken(token: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(token);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

export function decryptToken(encryptedToken: string): string {
  const parts = encryptedToken.split(':');
  const iv = Buffer.from(parts.shift()!, 'hex');
  const encryptedText = Buffer.from(parts.join(':'), 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}
```

### 3. Rate Limiting
```typescript
import rateLimit from 'express-rate-limit';

const plaidLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Max 100 requests per 15 min
  message: 'Too many requests to bank API, please try again later',
});

app.use('/api/accounts', plaidLimiter);
```

## 📊 Cost Estimation & Provider Comparison

### Bank Connectivity: Plaid vs. Flinks

This is the single largest cost driver. Choosing correctly for Canadian banks matters significantly.

| Factor | Plaid | Flinks |
|--------|-------|--------|
| **Canadian bank coverage** | TD, CIBC, Scotiabank, BMO, RBC, Tangerine | Same + PC Financial, Desjardins, ATB, smaller credit unions |
| **Liabilities API (credit card data)** | Yes — dedicated product | Yes — via account data |
| **Pricing model** | Per item (one-time) + per product (monthly) | Per request / monthly subscription — contact for quote |
| **Developer experience** | Excellent docs, sandbox, SDKs | Good docs, Canadian-focused support |
| **Reliability** | Very high | High |
| **Plaid Production access** | Application required | Application required |
| **Best for** | Broad coverage, best-in-class credit card data | Canadian-specific banks Plaid misses |

**Recommendation:** Use Plaid as primary (better Liabilities API = better credit card data). Add Flinks only as fallback for institutions Plaid doesn't cover (PC Financial, Desjardins). This avoids paying two monthly subscriptions for the same users.

---

### Plaid Cost Breakdown by Scale

Plaid pricing is not fully public — figures below are industry estimates based on published ranges. Always negotiate a startup deal directly with your Plaid rep.

| Users | Connected Items | One-Time Fees | Monthly (Transactions) | Annual Total |
|-------|----------------|--------------|----------------------|-------------|
| 100 | ~250 | ~$150 | ~$75 | ~$1,050 |
| 500 | ~1,250 | ~$750 | ~$375 | ~$5,250 |
| 1,000 | ~2,500 | ~$1,500 | ~$750 | ~$10,500 |
| 5,000 | ~12,500 | ~$7,500 | ~$3,750 | ~$52,500 |

> **Tip:** Plaid offers a **free development tier** (up to 100 Items in development mode). Use this until launch to avoid paying during MVP.
>
> **Tip:** Only enable **Liabilities** and **Auth** products — skip **Transactions** if your app only needs payment due dates, not full spending history. This cuts monthly cost by ~60%.

#### Products needed for PayFlow (minimum viable)

| Plaid Product | Purpose | Required? |
|--------------|---------|-----------|
| **Liabilities** | Credit card due dates, balances, minimum payments | Yes |
| **Auth** | Verify account ownership | Yes |
| **Transactions** | Full transaction history | No — skip for MVP |
| **Identity** | User name/address | No |

Disabling Transactions reduces per-account monthly cost significantly.

---

### Flinks Cost (Supplementary)

Flinks does not publish pricing publicly. Typical structure:

- **Setup fee:** ~$500-2,000 one-time
- **Per-connection fee:** negotiated per volume
- **Monthly subscription:** based on active users

Contact Flinks for a startup quote. Budget ~$200-500/month for a secondary provider at 500 users.

---

### Notification Services

| Service | Free Tier | Paid Tier | Verdict |
|---------|-----------|-----------|---------|
| **Firebase FCM** (push) | Unlimited | $0 | Free forever — no action needed |
| **SendGrid** (email) | 100/day (3k/mo) | $19.95/mo for 50k | Free tier covers MVP easily |
| **Resend** (email — alternative) | 3,000/mo | $20/mo for 50k | Better developer API than SendGrid |
| **Twilio** (SMS — optional) | $0 (pay-as-you-go) | ~$0.0079/SMS | Skip for MVP; add only if users request |

**Recommendation:** Firebase FCM + SendGrid free tier for MVP. Consider Resend as a modern SendGrid alternative with a cleaner API.

---

### Total Third-Party API Costs by Stage

#### MVP Stage (0–100 users, Plaid development mode)
```
Plaid (development mode):  $0
Firebase FCM:              $0
SendGrid (free tier):      $0
Flinks:                    $0 (not needed at MVP)
─────────────────────────────
Monthly total:             $0
```

#### Early Launch (100–500 users)
```
Plaid (Auth + Liabilities only):   ~$75-375/mo
Firebase FCM:                      $0
SendGrid (free or $20/mo):         $0-20
─────────────────────────────────────────
Monthly total:                     ~$75-395
Per user/month:                    ~$0.79-0.79
```

#### Growth (500–1,000 users)
```
Plaid:                 ~$375-750/mo
Flinks (if needed):    ~$200-500/mo
Firebase FCM:          $0
SendGrid:              $0-20/mo
─────────────────────────────────
Monthly total:         ~$575-1,270
Annual:                ~$6,900-15,240
Per user/year:         ~$7-15
```

---

### Revenue vs. API Cost Check

At **$4.99 CAD/month** premium pricing with **10% conversion** (industry average for fintech):

| Users | Premium Users | Monthly Revenue | Plaid Cost | Net (after Plaid only) |
|-------|--------------|----------------|-----------|----------------------|
| 100 | 10 | $50 | ~$0 (dev mode) | $50 |
| 500 | 50 | $250 | ~$200 | $50 |
| 1,000 | 100 | $500 | ~$400 | $100 |
| 5,000 | 500 | $2,500 | ~$1,800 | $700 |
| 10,000 | 1,000 | $5,000 | ~$3,500 | $1,500 |

**Key insight:** Plaid costs consume a large share of revenue at low user counts. Two levers to improve this:
1. **Disable Transactions product** — only use Liabilities + Auth
2. **Negotiate volume pricing with Plaid** — significant discounts available above 1,000 connections

---

*Last Updated: February 20, 2026*
*Version: 1.1*
