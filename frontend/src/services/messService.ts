import { api } from './api';

export const messService = {
  getAllMesses: async () => {
    const response = await api.get('/messes');
    return response.data;
  },
  getMessById: async (id: string) => {
    const response = await api.get(`/messes/${id}`);
    return response.data;
  }
};
