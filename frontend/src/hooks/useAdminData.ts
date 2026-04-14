import { useState, useCallback } from 'react';
import { adminService } from '../services/adminService';

export const useAdminData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminService.getDashboardStats();
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    fetchDashboardStats
  };
};
