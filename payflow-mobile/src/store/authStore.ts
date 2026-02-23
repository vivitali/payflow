import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../services/api';
import { AuthTokens } from '../types';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (tokens: AuthTokens) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (tokens) => {
    await AsyncStorage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken);
    await AsyncStorage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken);
    set({ accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, isAuthenticated: true });
  },

  logout: async () => {
    await AsyncStorage.multiRemove([STORAGE_KEYS.accessToken, STORAGE_KEYS.refreshToken]);
    set({ accessToken: null, refreshToken: null, isAuthenticated: false });
  },

  hydrate: async () => {
    const accessToken = await AsyncStorage.getItem(STORAGE_KEYS.accessToken);
    const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.refreshToken);
    set({
      accessToken,
      refreshToken,
      isAuthenticated: !!accessToken,
      isLoading: false,
    });
  },
}));
