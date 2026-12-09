import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchReverseGeocode } from './api';
import { getLiveLocation, accuracyLevel } from './location';
import type { UseReverseGeocodeState, AccuracyLevel } from './types';

/**
 * React Native hook for reverse geocoding the device's current location.
 *
 * ## Location strategy
 * 1. **Fine GPS** — always requested first via expo-location or RN Geolocation
 * 2. **Coarse** — used automatically when GPS accuracy is reduced
 * 3. **IP-based** — only when the user denies all location access
 *
 * ## Fair Use Policy
 * https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api
 *
 * This hook only passes live, real-time device coordinates to the API.
 * Pre-stored, cached, or externally-sourced coordinates are NOT permitted
 * and will result in a 402 error and IP ban.
 *
 * @param localityLanguage - BCP 47 language code (default: 'en')
 *
 * @example
 * ```tsx
 * const { data, loading, accuracy } = useReverseGeocode();
 *
 * if (loading) return <ActivityIndicator />;
 *
 * // Always show the user what accuracy level is in use
 * const label = accuracy === 'IP_BASED'
 *   ? 'IP-based location — enable location for better accuracy'
 *   : accuracy === 'COARSE' ? 'Approximate location' : 'GPS location';
 *
 * return <Text>{data?.response.city} ({label})</Text>;
 * ```
 */
export function useReverseGeocode(localityLanguage = 'en'): UseReverseGeocodeState {
  const [data, setData] = useState<UseReverseGeocodeState['data']>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [acc, setAcc] = useState<AccuracyLevel | null>(null);
  const mountedRef = useRef(true);

  const detect = useCallback(async () => {
    if (!mountedRef.current) return;
    setLoading(true);
    setError(null);
    try {
      const loc = await getLiveLocation();

      let level: AccuracyLevel;
      let lat: number | null = null;
      let lng: number | null = null;

      if (loc) {
        lat = loc.latitude;
        lng = loc.longitude;
        level = accuracyLevel(loc.accuracy);
      } else {
        // User denied location — IP-based fallback
        level = 'IP_BASED';
      }

      const response = await fetchReverseGeocode(lat, lng, localityLanguage);
      if (!mountedRef.current) return;
      setAcc(level);
      setData({ response, accuracy: level });
    } catch (err) {
      if (!mountedRef.current) return;
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      if (!mountedRef.current) return;
      setLoading(false);
    }
  }, [localityLanguage]);

  useEffect(() => {
    mountedRef.current = true;
    detect();
    return () => {
      mountedRef.current = false;
    };
  }, [detect]);

  return { data, loading, error, accuracy: acc, refresh: detect };
}
