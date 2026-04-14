import { api } from './api';

export const studentService = {
  getDashboardStats: async () => {
    const response = await api.get('/student/dashboard');
    return response.data;
  },
  getRecommendedMesses: async () => {
    const response = await api.get('/student/messes');
    return response.data;
  },
  getOrdersHistory: async () => {
    const response = await api.get('/student/orders');
    return response.data;
  },
  getActiveSubscriptions: async () => {
    const response = await api.get('/student/subscription');
    return response.data;
  },
  pauseSubscription: async (subscriptionId: string) => {
    const response = await api.post('/student/subscription/pause', { subscriptionId });
    return response.data;
  }
};
