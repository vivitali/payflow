-- Support manual card entry (no Plaid account required)
ALTER TABLE credit_cards
  ADD COLUMN is_active BOOLEAN DEFAULT TRUE,
  ADD COLUMN due_day_of_month INTEGER CHECK (due_day_of_month BETWEEN 1 AND 28);

CREATE INDEX idx_credit_cards_user_id ON credit_cards(user_id);
CREATE INDEX idx_credit_cards_is_active ON credit_cards(is_active);
