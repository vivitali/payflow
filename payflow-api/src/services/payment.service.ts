import { query } from '../config/database';
import { cacheGet, cacheSet, cacheDel, cacheDelPattern, CACHE_KEYS, CACHE_TTL } from '../config/redis';
import { AppError } from '../middleware/errorHandler';
import { Urgency } from '../types/creditCard';
import {
  PaymentRow,
  PaymentResponse,
  CalendarResponse,
  UpcomingResponse,
  HistoryResponse,
  UpdateStatusInput,
} from '../types/payment';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toNum(val: string | null): number | null {
  return val === null ? null : parseFloat(val);
}

function getUrgency(dueDateStr: string): { daysUntilDue: number; urgency: Urgency } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDateStr + 'T00:00:00');
  const diff = Math.ceil((due.getTime() - today.getTime()) / 86_400_000);

  let urgency: Urgency;
  if (diff < 0) urgency = 'overdue';
  else if (diff <= 3) urgency = 'urgent';
  else if (diff <= 7) urgency = 'soon';
  else urgency = 'upcoming';

  return { daysUntilDue: diff, urgency };
}

function formatPayment(row: PaymentRow): PaymentResponse {
  const { daysUntilDue, urgency } = getUrgency(row.due_date);
  return {
    id: row.id,
    creditCardId: row.credit_card_id,
    cardName: row.card_name,
    issuer: row.issuer,
    dueDate: row.due_date,
    amountDue: parseFloat(row.amount_due),
    minimumPayment: toNum(row.minimum_payment),
    statementBalance: toNum(row.statement_balance),
    amountPaid: parseFloat(row.amount_paid),
    status: row.status,
    paidAt: row.paid_at,
    paymentMethod: row.payment_method,
    notes: row.notes,
    daysUntilDue,
    urgency,
  };
}

function parseMonthRange(month: string): { start: string; end: string } {
  const [year, mon] = month.split('-').map(Number);
  const start = new Date(year, mon - 1, 1);
  const end = new Date(year, mon, 0); // last day of month
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  };
}

function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

const PAYMENT_JOIN = `
  SELECT
    p.id, p.user_id, p.credit_card_id, p.due_date,
    p.amount_due, p.minimum_payment, p.statement_balance,
    p.amount_paid, p.status, p.paid_at, p.payment_method, p.notes,
    p.created_at, p.updated_at,
    cc.card_name, cc.issuer, cc.credit_limit, cc.available_credit
  FROM payments p
  JOIN credit_cards cc ON cc.id = p.credit_card_id
`;

// ─── Upsert next payment (called by creditCard.service on create/update) ─────

export async function upsertNextPayment(
  userId: string,
  cardId: string,
  dueDate: string,
  amountDue: number,
  minimumPayment: number | null,
  statementBalance: number | null,
): Promise<void> {
  await query(
    `INSERT INTO payments
       (user_id, credit_card_id, due_date, amount_due, minimum_payment, statement_balance, status)
     VALUES ($1, $2, $3, $4, $5, $6, 'pending')
     ON CONFLICT (credit_card_id, due_date) DO UPDATE SET
       amount_due        = EXCLUDED.amount_due,
       minimum_payment   = EXCLUDED.minimum_payment,
       statement_balance = EXCLUDED.statement_balance,
       updated_at        = NOW()
     WHERE payments.status = 'pending'`,
    [userId, cardId, dueDate, amountDue, minimumPayment, statementBalance],
  );

  // Invalidate calendar caches — all months for this user
  await cacheDelPattern(`user:${userId}:payments:calendar:*`);
  await cacheDel(CACHE_KEYS.paymentsUpcoming(userId));
}

// ─── GET /api/payments/calendar ───────────────────────────────────────────────

export async function getCalendar(
  userId: string,
  month: string,
): Promise<CalendarResponse> {
  const cacheKey = CACHE_KEYS.paymentsCalendar(userId, month);
  const cached = await cacheGet<CalendarResponse>(cacheKey);
  if (cached) return cached;

  const { start, end } = parseMonthRange(month);

  const result = await query<PaymentRow>(
    `${PAYMENT_JOIN}
     WHERE p.user_id = $1
       AND p.due_date >= $2
       AND p.due_date <= $3
       AND p.status != 'cancelled'
     ORDER BY p.due_date ASC`,
    [userId, start, end],
  );

  const payments = result.rows.map(formatPayment);

  const summary = {
    totalDue: payments.reduce((sum, p) => sum + p.amountDue, 0),
    totalMinimumDue: payments.reduce((sum, p) => sum + (p.minimumPayment ?? p.amountDue), 0),
    paymentCount: payments.length,
    paidCount: payments.filter((p) => p.status === 'paid').length,
    overdueCount: payments.filter((p) => p.status === 'overdue' || (p.daysUntilDue ?? 0) < 0).length,
  };

  const response: CalendarResponse = { month, summary, payments };
  await cacheSet(cacheKey, response, CACHE_TTL.paymentsCalendar);
  return response;
}

// ─── GET /api/payments/upcoming ───────────────────────────────────────────────

export async function getUpcoming(
  userId: string,
  days: number,
): Promise<UpcomingResponse> {
  const cacheKey = CACHE_KEYS.paymentsUpcoming(userId);
  // Only use cache when days == 60 (the default) to avoid caching arbitrary ranges
  const useCache = days === 60;
  if (useCache) {
    const cached = await cacheGet<UpcomingResponse>(cacheKey);
    if (cached) return cached;
  }

  // Include overdue payments from the past 30 days so users see what's unpaid
  const result = await query<PaymentRow>(
    `${PAYMENT_JOIN}
     WHERE p.user_id = $1
       AND p.due_date >= CURRENT_DATE - INTERVAL '30 days'
       AND p.due_date <= CURRENT_DATE + ($2 || ' days')::INTERVAL
       AND p.status IN ('pending', 'partial', 'overdue')
     ORDER BY p.due_date ASC`,
    [userId, days],
  );

  const response: UpcomingResponse = { payments: result.rows.map(formatPayment) };

  if (useCache) {
    await cacheSet(cacheKey, response, CACHE_TTL.paymentsUpcoming);
  }
  return response;
}

// ─── PUT /api/payments/:id/status ─────────────────────────────────────────────

async function seedNextCyclePayment(
  userId: string,
  cardId: string,
  currentDueDate: string,
  amountDue: number,
  minimumPayment: number | null,
  statementBalance: number | null,
): Promise<void> {
  // Compute next cycle due date by advancing one month, preserving due day
  const [year, month, day] = currentDueDate.split('-').map(Number);
  const nextDate = new Date(year, month, day); // month is already 1-based, so month === next month index
  const nextDueDate = nextDate.toISOString().split('T')[0];
  await upsertNextPayment(userId, cardId, nextDueDate, amountDue, minimumPayment, statementBalance);
}

export async function updatePaymentStatus(
  userId: string,
  paymentId: string,
  input: UpdateStatusInput,
): Promise<PaymentResponse> {
  // Verify ownership
  const existing = await query<{
    id: string;
    credit_card_id: string;
    due_date: string;
    amount_due: string;
    minimum_payment: string | null;
    statement_balance: string | null;
    status: string;
  }>(
    `SELECT p.id, p.credit_card_id, p.due_date, p.amount_due, p.minimum_payment,
            p.statement_balance, p.status
     FROM payments p
     WHERE p.id = $1 AND p.user_id = $2`,
    [paymentId, userId],
  );

  if (existing.rows.length === 0) throw new AppError(404, 'Payment not found');

  const current = existing.rows[0];
  if (current.status === 'cancelled') {
    throw new AppError(400, 'Cannot update a cancelled payment');
  }

  const isPaidTransition = input.status === 'paid' || input.status === 'partial';
  const paidAt = isPaidTransition ? 'NOW()' : 'NULL';
  const amountPaid = isPaidTransition ? (input.amountPaid ?? parseFloat(current.amount_due)) : 0;

  const result = await query<PaymentRow>(
    `UPDATE payments SET
       status         = $1,
       amount_paid    = $2,
       paid_at        = ${paidAt},
       payment_method = $3,
       notes          = COALESCE($4, notes),
       updated_at     = NOW()
     WHERE id = $5 AND user_id = $6
     RETURNING
       id, user_id, credit_card_id, due_date, amount_due, minimum_payment, statement_balance,
       amount_paid, status, paid_at, payment_method, notes, created_at, updated_at,
       NULL::text AS card_name, NULL::text AS issuer,
       NULL::text AS credit_limit, NULL::text AS available_credit`,
    [input.status, amountPaid, input.paymentMethod ?? null, input.notes ?? null, paymentId, userId],
  );

  const updated = result.rows[0];

  // Seed next billing cycle when marking as paid or partial
  if (isPaidTransition) {
    await seedNextCyclePayment(
      userId,
      current.credit_card_id,
      current.due_date,
      parseFloat(current.amount_due),
      current.minimum_payment !== null ? parseFloat(current.minimum_payment) : null,
      current.statement_balance !== null ? parseFloat(current.statement_balance) : null,
    );
  }

  // Invalidate caches for the affected month + upcoming
  const affectedMonth = current.due_date.slice(0, 7);
  await cacheDelPattern(`user:${userId}:payments:calendar:${affectedMonth}`);
  await cacheDel(CACHE_KEYS.paymentsUpcoming(userId));

  // Re-fetch with card join for full response
  const full = await query<PaymentRow>(
    `${PAYMENT_JOIN} WHERE p.id = $1`,
    [updated.id],
  );
  return formatPayment(full.rows[0]);
}

// ─── GET /api/payments/history ────────────────────────────────────────────────

export async function getHistory(
  userId: string,
  cardId?: string,
  from?: string,
  to?: string,
): Promise<HistoryResponse> {
  const params: unknown[] = [userId];
  let idx = 2;

  const fromDate = from ?? (() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 6);
    return d.toISOString().split('T')[0];
  })();
  const toDate = to ?? new Date().toISOString().split('T')[0];

  params.push(fromDate, toDate);
  const fromIdx = idx++;
  const toIdx = idx++;

  let cardFilter = '';
  if (cardId) {
    cardFilter = ` AND p.credit_card_id = $${idx++}`;
    params.push(cardId);
  }

  const result = await query<PaymentRow>(
    `${PAYMENT_JOIN}
     WHERE p.user_id = $1
       AND p.due_date >= $${fromIdx}
       AND p.due_date <= $${toIdx}
       AND p.status != 'cancelled'${cardFilter}
     ORDER BY p.due_date DESC`,
    params,
  );

  return { payments: result.rows.map(formatPayment) };
}

// ─── PUT /api/payments/:id/undo ───────────────────────────────────────────────

export async function undoPayment(
  userId: string,
  paymentId: string,
): Promise<PaymentResponse> {
  const existing = await query<{
    id: string;
    status: string;
    paid_at: Date | null;
    due_date: string;
  }>(
    `SELECT id, status, paid_at, due_date FROM payments WHERE id = $1 AND user_id = $2`,
    [paymentId, userId],
  );

  if (existing.rows.length === 0) throw new AppError(404, 'Payment not found');

  const current = existing.rows[0];

  if (current.status !== 'paid' && current.status !== 'partial') {
    throw new AppError(400, 'Only paid or partial payments can be undone');
  }

  if (!current.paid_at) {
    throw new AppError(400, 'Payment has no paid_at timestamp');
  }

  const hoursSincePaid =
    (Date.now() - new Date(current.paid_at).getTime()) / 3_600_000;
  if (hoursSincePaid > 24) {
    throw new AppError(400, 'Undo window has expired (24 hours)');
  }

  const result = await query<PaymentRow>(
    `UPDATE payments SET
       status         = 'pending',
       amount_paid    = 0,
       paid_at        = NULL,
       payment_method = NULL,
       updated_at     = NOW()
     WHERE id = $1 AND user_id = $2
     RETURNING
       id, user_id, credit_card_id, due_date, amount_due, minimum_payment, statement_balance,
       amount_paid, status, paid_at, payment_method, notes, created_at, updated_at,
       NULL::text AS card_name, NULL::text AS issuer,
       NULL::text AS credit_limit, NULL::text AS available_credit`,
    [paymentId, userId],
  );

  const affectedMonth = current.due_date.slice(0, 7);
  await cacheDelPattern(`user:${userId}:payments:calendar:${affectedMonth}`);
  await cacheDel(CACHE_KEYS.paymentsUpcoming(userId));

  const full = await query<PaymentRow>(
    `${PAYMENT_JOIN} WHERE p.id = $1`,
    [result.rows[0].id],
  );
  return formatPayment(full.rows[0]);
}

export { currentMonth };
