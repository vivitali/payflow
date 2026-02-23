-- Enforce one payment record per card per due date
-- Enables safe upserts when cards are created/updated
ALTER TABLE payments
  ADD CONSTRAINT uq_payments_card_due UNIQUE (credit_card_id, due_date);
