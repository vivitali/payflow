export type Urgency = 'overdue' | 'urgent' | 'soon' | 'upcoming';

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  email: string;
}

// ─── Credit Cards ─────────────────────────────────────────────────────────────

export interface CreditCard {
  id: string;
  cardName: string;
  issuer: string;
  dueDay: number;
  nextDueDate: string | null;
  currentBalance: number | null;
  availableCredit: number | null;
  creditLimit: number | null;
  minimumPayment: number | null;
  statementBalance: number | null;
  lastPaymentDate: string | null;
  lastPaymentAmount: number | null;
  lastStatementDate: string | null;
  aprPurchase: number | null;
  aprCashAdvance: number | null;
  aprBalanceTransfer: number | null;
  daysUntilDue: number | null;
  urgency: Urgency | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCardInput {
  cardName: string;
  issuer: string;
  dueDay: number;
  currentBalance: number;
  creditLimit: number;
  minimumPayment?: number;
  statementBalance?: number;
}

// ─── Payments ─────────────────────────────────────────────────────────────────

export interface Payment {
  id: string;
  creditCardId: string;
  cardName: string | null;
  issuer: string | null;
  dueDate: string;
  amountDue: number;
  minimumPayment: number | null;
  statementBalance: number | null;
  amountPaid: number;
  status: 'pending' | 'paid' | 'partial' | 'overdue' | 'cancelled';
  paidAt: string | null;
  paymentMethod: string | null;
  notes: string | null;
  daysUntilDue: number | null;
  urgency: Urgency | null;
}

export interface CalendarSummary {
  totalDue: number;
  totalMinimumDue: number;
  paymentCount: number;
  paidCount: number;
  overdueCount: number;
}

export interface CalendarResponse {
  month: string;
  summary: CalendarSummary;
  payments: Payment[];
}

export interface HistoryResponse {
  payments: Payment[];
}
