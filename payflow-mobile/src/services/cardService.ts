import { api } from './api';
import { CreditCard, CreateCardInput } from '../types';

export const cardService = {
  async list(): Promise<CreditCard[]> {
    const { data } = await api.get('/api/credit-cards');
    return data;
  },

  async get(id: string): Promise<CreditCard> {
    const { data } = await api.get(`/api/credit-cards/${id}`);
    return data;
  },

  async create(input: CreateCardInput): Promise<CreditCard> {
    const { data } = await api.post('/api/credit-cards', input);
    return data;
  },

  async update(id: string, input: Partial<CreateCardInput>): Promise<CreditCard> {
    const { data } = await api.put(`/api/credit-cards/${id}`, input);
    return data;
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/api/credit-cards/${id}`);
  },
};
