/**
 * Describes how the location used for geocoding was obtained.
 * Always prefer FINE — IP_BASED is a last-resort fallback only.
 */
export type AccuracyLevel = 'FINE' | 'COARSE' | 'IP_BASED';

/** Response from the free reverse geocoding endpoint. */
export interface ReverseGeocodeResponse {
  latitude: number;
  longitude: number;
  lookupSource: string;
  localityLanguageRequested: string;
  continent: string;
  continentCode: string;
  countryName: string;
  /** ISO 3166-1 alpha-2 country code. */
  countryCode: string;
  principalSubdivision: string;
  principalSubdivisionCode: string;
  city: string;
  locality: string;
  postcode?: string;
  plusCode?: string;
  localityInfo: LocalityInfo;
  /** US only. */
  fips?: string;
  /** Canada only. */
  csdCode?: string;
}

export interface LocalityInfo {
  administrative: AdministrativeArea[];
  informative: AdministrativeArea[];
}

export interface AdministrativeArea {
  name: string;
  description: string;
  isoName?: string;
  isoCode?: string;
  adminLevel?: number;
  order: number;
}

/** A geocoding result with the accuracy level of the location used. */
export interface GeocodeResult {
  response: ReverseGeocodeResponse;
  accuracy: AccuracyLevel;
}

/** Hook state returned by useReverseGeocode. */
export interface UseReverseGeocodeState {
  data: GeocodeResult | null;
  loading: boolean;
  error: Error | null;
  /** The accuracy level of the last result. */
  accuracy: AccuracyLevel | null;
  /** Manually re-trigger location detection. */
  refresh: () => void;
}

