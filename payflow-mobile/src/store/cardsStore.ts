import { create } from 'zustand';
import { CreditCard } from '../types';
import { cardService } from '../services/cardService';

interface CardsState {
  cards: CreditCard[];
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  addCard: (card: CreditCard) => void;
  removeCard: (id: string) => void;
  clear: () => void;
}

export const useCardsStore = create<CardsState>((set) => ({
  cards: [],
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null });
    try {
      const cards = await cardService.list();
      set({ cards, loading: false });
    } catch {
      set({ error: 'Failed to load cards', loading: false });
    }
  },

  addCard: (card) => set((s) => ({ cards: [...s.cards, card] })),

  removeCard: (id) => set((s) => ({ cards: s.cards.filter((c) => c.id !== id) })),

  clear: () => set({ cards: [], error: null }),
}));
