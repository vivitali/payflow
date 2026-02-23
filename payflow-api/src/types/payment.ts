import { Urgency } from './creditCard';

export interface PaymentRow {
  id: string;
  user_id: string;
  credit_card_id: string;
  due_date: string;
  amount_due: string;
  minimum_payment: string | null;
  statement_balance: string | null;
  amount_paid: string;
  status: string;
  paid_at: Date | null;
  payment_method: string | null;
  notes: string | null;
  created_at: Date;
  updated_at: Date;
  // Joined from credit_cards
  card_name: string | null;
  issuer: string | null;
  credit_limit: string | null;
  available_credit: string | null;
}

export interface PaymentResponse {
  id: string;
  creditCardId: string;
  cardName: string | null;
  issuer: string | null;
  dueDate: string;
  amountDue: number;
  minimumPayment: number | null;
  statementBalance: number | null;
  amountPaid: number;
  status: string;
  paidAt: Date | null;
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
  payments: PaymentResponse[];
}

export interface UpcomingResponse {
  payments: PaymentResponse[];
}

export interface HistoryResponse {
  payments: PaymentResponse[];
}

export type PaymentStatus = 'pending' | 'paid' | 'partial' | 'overdue' | 'cancelled';

export interface UpdateStatusInput {
  status: PaymentStatus;
  amountPaid?: number;
  paymentMethod?: string;
  notes?: string;
}
