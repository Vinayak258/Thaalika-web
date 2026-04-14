import { api } from './api';

export const ownerService = {
  getDashboardStats: async () => {
    const response = await api.get('/owner/dashboard');
    return response.data;
  },
  updateMessDetails: async (data: any) => {
    const response = await api.put('/owner/mess', data);
    return response.data;
  },
  getMenu: async () => {
    const response = await api.get('/owner/menu');
    return response.data;
  },
  addMenuItem: async (item: any) => {
    const response = await api.post('/owner/menu', item);
    return response.data;
  },
  updateOrderStatus: async (orderId: string, status: string) => {
    const response = await api.patch(`/owner/orders/${orderId}`, { status });
    return response.data;
  },
  getOrders: async () => {
    const response = await api.get('/owner/orders');
    return response.data;
  }
};
