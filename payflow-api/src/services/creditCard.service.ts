import { query } from '../config/database';
import { cacheGet, cacheSet, cacheDel, cacheDelPattern, CACHE_KEYS, CACHE_TTL } from '../config/redis';
import { AppError } from '../middleware/errorHandler';
import { CreditCardRow, CreditCardResponse, Urgency } from '../types/creditCard';
import { upsertNextPayment } from './payment.service';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function computeNextDueDate(dueDay: number): string {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();

  const due = d < dueDay ? new Date(y, m, dueDay) : new Date(y, m + 1, dueDay);
  return due.toISOString().split('T')[0];
}

function getUrgency(nextDueDateStr: string | null): {
  daysUntilDue: number | null;
  urgency: Urgency | null;
} {
  if (!nextDueDateStr) return { daysUntilDue: null, urgency: null };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(nextDueDateStr + 'T00:00:00');
  const diff = Math.ceil((due.getTime() - today.getTime()) / 86_400_000);

  let urgency: Urgency;
  if (diff < 0) urgency = 'overdue';
  else if (diff <= 3) urgency = 'urgent';
  else if (diff <= 7) urgency = 'soon';
  else urgency = 'upcoming';

  return { daysUntilDue: diff, urgency };
}

function toNumber(val: string | null): number | null {
  return val === null ? null : parseFloat(val);
}

function formatCard(row: CreditCardRow): CreditCardResponse {
  const { daysUntilDue, urgency } = getUrgency(row.next_due_date);
  return {
    id: row.id,
    cardName: row.card_name,
    issuer: row.issuer,
    dueDay: row.due_day_of_month,
    nextDueDate: row.next_due_date,
    currentBalance: toNumber(row.current_balance),
    availableCredit: toNumber(row.available_credit),
    creditLimit: toNumber(row.credit_limit),
    minimumPayment: toNumber(row.minimum_payment),
    statementBalance: toNumber(row.statement_balance),
    lastPaymentDate: row.last_payment_date,
    lastPaymentAmount: toNumber(row.last_payment_amount),
    lastStatementDate: row.last_statement_date,
    aprPurchase: toNumber(row.apr_purchase),
    aprCashAdvance: toNumber(row.apr_cash_advance),
    aprBalanceTransfer: toNumber(row.apr_balance_transfer),
    daysUntilDue,
    urgency,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function invalidateCardCaches(userId: string, cardId?: string): Promise<void> {
  await cacheDel(CACHE_KEYS.userCards(userId));
  await cacheDelPattern(`user:${userId}:payments:calendar:*`);
  await cacheDel(CACHE_KEYS.paymentsUpcoming(userId));
  if (cardId) await cacheDel(CACHE_KEYS.cardDetails(cardId));
}

const CARD_COLUMNS = `
  id, user_id, account_id, card_name, issuer,
  current_balance, available_credit, credit_limit,
  minimum_payment, statement_balance, next_due_date, due_day_of_month,
  last_payment_date, last_payment_amount, last_statement_date,
  apr_purchase, apr_cash_advance, apr_balance_transfer,
  is_active, created_at, updated_at
`;

// ─── Create ───────────────────────────────────────────────────────────────────

export interface CreateCardInput {
  cardName: string;
  issuer: string;
  dueDay: number;
  currentBalance: number;
  creditLimit: number;
  minimumPayment?: number;
  statementBalance?: number;
  aprPurchase?: number;
  aprCashAdvance?: number;
  aprBalanceTransfer?: number;
}

export async function createCard(
  userId: string,
  input: CreateCardInput,
): Promise<CreditCardResponse> {
  const nextDueDate = computeNextDueDate(input.dueDay);
  const availableCredit =
    input.creditLimit != null && input.currentBalance != null
      ? input.creditLimit - input.currentBalance
      : null;

  const result = await query<CreditCardRow>(
    `INSERT INTO credit_cards (
      user_id, card_name, issuer, due_day_of_month, next_due_date,
      current_balance, available_credit, credit_limit,
      minimum_payment, statement_balance,
      apr_purchase, apr_cash_advance, apr_balance_transfer
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
    RETURNING ${CARD_COLUMNS}`,
    [
      userId,
      input.cardName,
      input.issuer,
      input.dueDay,
      nextDueDate,
      input.currentBalance,
      availableCredit,
      input.creditLimit,
      input.minimumPayment ?? null,
      input.statementBalance ?? null,
      input.aprPurchase ?? null,
      input.aprCashAdvance ?? null,
      input.aprBalanceTransfer ?? null,
    ],
  );

  const card = result.rows[0];

  // Seed the first pending payment for this card's next due date
  await upsertNextPayment(
    userId,
    card.id,
    nextDueDate,
    input.currentBalance,
    input.minimumPayment ?? null,
    input.statementBalance ?? null,
  );

  await invalidateCardCaches(userId);
  return formatCard(card);
}

// ─── List ─────────────────────────────────────────────────────────────────────

export async function listCards(userId: string): Promise<CreditCardResponse[]> {
  const cacheKey = CACHE_KEYS.userCards(userId);
  const cached = await cacheGet<CreditCardResponse[]>(cacheKey);
  if (cached) return cached;

  const result = await query<CreditCardRow>(
    `SELECT ${CARD_COLUMNS} FROM credit_cards
     WHERE user_id = $1 AND is_active = TRUE
     ORDER BY next_due_date ASC NULLS LAST`,
    [userId],
  );

  const cards = result.rows.map(formatCard);
  await cacheSet(cacheKey, cards, CACHE_TTL.userCards);
  return cards;
}

// ─── Get by ID ────────────────────────────────────────────────────────────────

export async function getCard(userId: string, cardId: string): Promise<CreditCardResponse> {
  const cacheKey = CACHE_KEYS.cardDetails(cardId);
  const cached = await cacheGet<CreditCardResponse>(cacheKey);
  if (cached) {
    // Verify ownership even on cache hit
    if (cached.id !== cardId) throw new AppError(404, 'Credit card not found');
    return cached;
  }

  const result = await query<CreditCardRow>(
    `SELECT ${CARD_COLUMNS} FROM credit_cards
     WHERE id = $1 AND user_id = $2 AND is_active = TRUE`,
    [cardId, userId],
  );

  if (result.rows.length === 0) throw new AppError(404, 'Credit card not found');

  const card = formatCard(result.rows[0]);
  await cacheSet(cacheKey, card, CACHE_TTL.cardDetails);
  return card;
}

// ─── Update ───────────────────────────────────────────────────────────────────

export interface UpdateCardInput {
  cardName?: string;
  issuer?: string;
  dueDay?: number;
  currentBalance?: number;
  creditLimit?: number;
  minimumPayment?: number;
  statementBalance?: number;
  aprPurchase?: number;
  aprCashAdvance?: number;
  aprBalanceTransfer?: number;
}

export async function updateCard(
  userId: string,
  cardId: string,
  input: UpdateCardInput,
): Promise<CreditCardResponse> {
  // Verify ownership
  const existing = await query<{ id: string }>(
    'SELECT id FROM credit_cards WHERE id = $1 AND user_id = $2 AND is_active = TRUE',
    [cardId, userId],
  );
  if (existing.rows.length === 0) throw new AppError(404, 'Credit card not found');

  const fields: string[] = [];
  const values: unknown[] = [];
  let idx = 1;

  const addField = (col: string, val: unknown) => {
    fields.push(`${col} = $${idx++}`);
    values.push(val);
  };

  if (input.cardName !== undefined) addField('card_name', input.cardName);
  if (input.issuer !== undefined) addField('issuer', input.issuer);
  if (input.minimumPayment !== undefined) addField('minimum_payment', input.minimumPayment);
  if (input.statementBalance !== undefined) addField('statement_balance', input.statementBalance);
  if (input.aprPurchase !== undefined) addField('apr_purchase', input.aprPurchase);
  if (input.aprCashAdvance !== undefined) addField('apr_cash_advance', input.aprCashAdvance);
  if (input.aprBalanceTransfer !== undefined)
    addField('apr_balance_transfer', input.aprBalanceTransfer);

  if (input.dueDay !== undefined) {
    addField('due_day_of_month', input.dueDay);
    addField('next_due_date', computeNextDueDate(input.dueDay));
  }

  if (input.currentBalance !== undefined || input.creditLimit !== undefined) {
    // Need both values to recompute available_credit
    const balResult = await query<{ current_balance: string; credit_limit: string }>(
      'SELECT current_balance, credit_limit FROM credit_cards WHERE id = $1',
      [cardId],
    );
    const bal = balResult.rows[0];
    const newBalance = input.currentBalance ?? parseFloat(bal.current_balance ?? '0');
    const newLimit = input.creditLimit ?? parseFloat(bal.credit_limit ?? '0');

    if (input.currentBalance !== undefined) addField('current_balance', input.currentBalance);
    if (input.creditLimit !== undefined) addField('credit_limit', input.creditLimit);
    addField('available_credit', newLimit - newBalance);
  }

  if (fields.length === 0) {
    return getCard(userId, cardId);
  }

  fields.push(`updated_at = NOW()`);
  values.push(cardId, userId);

  const result = await query<CreditCardRow>(
    `UPDATE credit_cards SET ${fields.join(', ')}
     WHERE id = $${idx} AND user_id = $${idx + 1}
     RETURNING ${CARD_COLUMNS}`,
    values,
  );

  await invalidateCardCaches(userId, cardId);
  return formatCard(result.rows[0]);
}

// ─── Delete (soft) ────────────────────────────────────────────────────────────

export async function deleteCard(userId: string, cardId: string): Promise<void> {
  const result = await query<{ id: string }>(
    'SELECT id FROM credit_cards WHERE id = $1 AND user_id = $2 AND is_active = TRUE',
    [cardId, userId],
  );
  if (result.rows.length === 0) throw new AppError(404, 'Credit card not found');

  await query(
    `UPDATE credit_cards SET is_active = FALSE, updated_at = NOW() WHERE id = $1`,
    [cardId],
  );

  // Deactivate pending payments associated with this card
  await query(
    `UPDATE payments SET status = 'cancelled', updated_at = NOW()
     WHERE credit_card_id = $1 AND status = 'pending'`,
    [cardId],
  );

  await invalidateCardCaches(userId, cardId);
}
