import { api } from './api';
import { CalendarResponse, HistoryResponse, Payment } from '../types';

export const paymentService = {
  async getCalendar(month: string): Promise<CalendarResponse> {
    const { data } = await api.get('/api/payments/calendar', { params: { month } });
    return data;
  },

  async getUpcoming(days = 60): Promise<{ payments: Payment[] }> {
    const { data } = await api.get('/api/payments/upcoming', { params: { days } });
    return data;
  },

  async getHistory(params?: { card_id?: string; from?: string; to?: string }): Promise<HistoryResponse> {
    const { data } = await api.get('/api/payments/history', { params });
    return data;
  },

  async updateStatus(
    id: string,
    input: { status: 'paid' | 'partial' | 'overdue'; amountPaid?: number; paymentMethod?: string },
  ): Promise<Payment> {
    const { data } = await api.put(`/api/payments/${id}/status`, input);
    return data;
  },

  async undo(id: string): Promise<Payment> {
    const { data } = await api.put(`/api/payments/${id}/undo`);
    return data;
  },
};
