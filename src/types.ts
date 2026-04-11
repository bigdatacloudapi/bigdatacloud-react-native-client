/**
 * Describes how the location used for geocoding was obtained.
 * Always prefer FINE — IP_BASED is a last-resort fallback only.
 */
export type AccuracyLevel = 'FINE' | 'COARSE' | 'IP_BASED';

/** Response from the free reverse geocoding endpoint. */
export interface ReverseGeocodeResponse {
  city: string;
  /** Locality name (localityName in JSON). */
  localityName: string;
  postcode: string;
  plusCode: string;
  principalSubdivision: string;
  principalSubdivisionCode: string;
  countryName: string;
  /** ISO 3166-1 alpha-2 country code. */
  countryCode: string;
  continent: string;
  continentCode: string;
  isEuropeanUnion: boolean;
  localityInfo: LocalityInfo;
  latitude: number;
  longitude: number;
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
  adminLevel: number;
  order: number;
}

/** Response from the am-i-roaming endpoint. */
export interface RoamingResponse {
  /** True when the IP-detected country differs from the SIM's registered country. */
  isRoaming?: boolean;
  /** Country code detected from the caller's IP. */
  roamingCountryCode?: string;
  roamingCountryName?: string;
  /** Country code where the SIM is registered. */
  simRegisteredCountryCode?: string;
  simRegisteredCountryName?: string;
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

/** Hook state returned by useAmIRoaming. */
export interface UseAmIRoamingState {
  data: RoamingResponse | null;
  loading: boolean;
  error: Error | null;
  refresh: () => void;
}
