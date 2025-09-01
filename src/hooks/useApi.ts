import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>(
  apiCall: () => Promise<{ data?: T }>,
  dependencies: any[] = []
): UseApiState<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const response = await apiCall();
        
        if (isMounted) {
          setState({
            data: response.data || null,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            data: null,
            loading: false,
            error: error instanceof Error ? error.message : 'An error occurred',
          });
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return state;
}

export function useProperties(filters?: Record<string, any>) {
  return useApi(
    () => apiService.getProperties(filters),
    [JSON.stringify(filters)]
  );
}

export function useProperty(id: string) {
  return useApi(
    () => apiService.getProperty(id),
    [id]
  );
}

export function useSimilarProperties(id: string) {
  return useApi(
    () => apiService.getSimilarProperties(id),
    [id]
  );
}

export function useFavorites() {
  return useApi(
    () => apiService.getFavorites(),
    []
  );
}

export function useUserDashboard() {
  return useApi(
    () => apiService.getUserDashboard(),
    []
  );
}