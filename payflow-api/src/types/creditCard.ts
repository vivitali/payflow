export interface CreditCardRow {
  id: string;
  user_id: string;
  account_id: string | null;
  card_name: string | null;
  issuer: string | null;
  current_balance: string | null;
  available_credit: string | null;
  credit_limit: string | null;
  minimum_payment: string | null;
  statement_balance: string | null;
  next_due_date: string | null;
  due_day_of_month: number | null;
  last_payment_date: string | null;
  last_payment_amount: string | null;
  last_statement_date: string | null;
  apr_purchase: string | null;
  apr_cash_advance: string | null;
  apr_balance_transfer: string | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export type Urgency = 'overdue' | 'urgent' | 'soon' | 'upcoming';

export interface CreditCardResponse {
  id: string;
  cardName: string | null;
  issuer: string | null;
  dueDay: number | null;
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
  createdAt: Date;
  updatedAt: Date;
}
