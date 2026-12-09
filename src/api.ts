import type { ReverseGeocodeResponse } from './types';

const BASE_URL = 'https://api.bigdatacloud.net/data/';

/**
 * Call the reverse-geocode-client endpoint.
 * Only live GPS coordinates from the calling device are permitted per the Fair Use Policy.
 * When latitude/longitude are omitted, the server uses the caller's IP (degraded fallback).
 */
export async function fetchReverseGeocode(
  latitude: number | null,
  longitude: number | null,
  localityLanguage: string
): Promise<ReverseGeocodeResponse> {
  const params = new URLSearchParams({ localityLanguage });
  if (latitude !== null && longitude !== null) {
    params.set('latitude', latitude.toFixed(5));
    params.set('longitude', longitude.toFixed(5));
  }
  const res = await fetch(`${BASE_URL}reverse-geocode-client?${params}`);
  if (!res.ok) {
    if (res.status === 402) {
      throw new Error(
        'BigDataCloud API error 402: Your IP has been temporarily banned for violating the Fair Use Policy. ' +
        'Only live, real-time device coordinates are permitted. ' +
        'See https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api'
      );
    }
    const body = await res.text();
    throw new Error(`BigDataCloud API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<ReverseGeocodeResponse>;
}
