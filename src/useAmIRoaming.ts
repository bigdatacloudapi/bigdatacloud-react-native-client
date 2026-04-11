import { useState, useEffect, useCallback } from 'react';
import { fetchAmIRoaming } from './api';
import type { UseAmIRoamingState } from './types';

/**
 * React Native hook for roaming detection.
 *
 * Compares the IP-detected country with the SIM's registered country.
 * No location permission required.
 *
 * @example
 * ```tsx
 * const { data, loading } = useAmIRoaming();
 *
 * if (data?.isRoaming) {
 *   return <Text>Roaming in {data.roamingCountryName}</Text>;
 * }
 * ```
 */
export function useAmIRoaming(): UseAmIRoamingState {
  const [data, setData] = useState<UseAmIRoamingState['data']>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const detect = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchAmIRoaming());
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { detect(); }, [detect]);

  return { data, loading, error, refresh: detect };
}
