import { useState, useCallback } from 'react';
import { ownerService } from '../services/ownerService';

export const useOwnerData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = useCallback(async () => {
    setLoading(true);
    try {
      const data = await ownerService.getDashboardStats();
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
