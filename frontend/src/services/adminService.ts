import { api } from './api';

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },
  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },
  updateUserStatus: async (userId: string, status: string) => {
    const response = await api.patch(`/admin/users/${userId}/status`, { status });
    return response.data;
  },
  getMesses: async () => {
    const response = await api.get('/admin/messes');
    return response.data;
  },
  approveMess: async (messId: string, status: 'approved' | 'rejected') => {
    const response = await api.patch(`/admin/messes/${messId}/approve`, { status });
    return response.data;
  }
};
