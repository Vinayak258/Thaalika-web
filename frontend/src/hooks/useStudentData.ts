import { useState, useCallback } from 'react';
import { studentService } from '../services/studentService';

export const useStudentData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = useCallback(async () => {
    setLoading(true);
    try {
      const data = await studentService.getDashboardStats();
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecommendedMesses = useCallback(async () => {
    setLoading(true);
    try {
      const data = await studentService.getRecommendedMesses();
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
    fetchDashboardStats,
    fetchRecommendedMesses
  };
};
