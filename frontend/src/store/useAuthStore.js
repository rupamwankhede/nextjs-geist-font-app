import { create } from 'zustand';
import api from '../utils/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  loading: false,
  error: null,

  async loadUser() {
    try {
      set({ loading: true, error: null });
      const { data } = await api.get('/auth/me');
      set({ user: data.user, loading: false });
    } catch (_err) {
      set({ user: null, loading: false });
    }
  },

  async signin(email, password) {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/signin', { email, password });
      set({ user: data.user, loading: false });
      return true;
    } catch (err) {
      set({ error: err?.response?.data?.message || 'Signin failed', loading: false });
      return false;
    }
  },

  async signup(name, email, password) {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/signup', { name, email, password });
      set({ user: data.user, loading: false });
      return true;
    } catch (err) {
      set({ error: err?.response?.data?.message || 'Signup failed', loading: false });
      return false;
    }
  },

  async signout() {
    try {
      await api.post('/auth/signout');
    } finally {
      set({ user: null });
    }
  },
}));

export default useAuthStore;

