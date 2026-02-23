import { api } from './api';
import { AuthTokens } from '../types';

export const authService = {
  async googleSignIn(idToken: string): Promise<AuthTokens> {
    const { data } = await api.post('/api/auth/google', { idToken });
    return data;
  },

  async appleSignIn(identityToken: string): Promise<AuthTokens> {
    const { data } = await api.post('/api/auth/apple', { identityToken });
    return data;
  },

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const { data } = await api.post('/api/auth/refresh', { refreshToken });
    return data;
  },

  async logout(refreshToken: string): Promise<void> {
    await api.post('/api/auth/logout', { refreshToken });
  },
};
