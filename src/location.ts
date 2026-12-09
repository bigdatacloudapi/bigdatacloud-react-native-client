import type { AccuracyLevel } from './types';

export interface LiveLocation {
  latitude: number;
  longitude: number;
  accuracy: number; // metres
}

/**
 * Requests the device's current live location using expo-location if available,
 * falling back to React Native's built-in Geolocation API.
 *
 * Always requests fine (high) accuracy first (maximumAge: 0).
 * Returns null if the user denies all location access — triggers IP fallback.
 *
 * Fair Use: Only live, real-time device coordinates are passed to the API.
 * Pre-stored or externally-sourced coordinates must NOT be used.
 */
export async function getLiveLocation(): Promise<LiveLocation | null> {
  // Try expo-location first (optional peer dependency)
  let ExpoLocation: any;
  try {
    // Static optional require that works with Metro bundler
    ExpoLocation = require('expo-location');
  } catch {
    // expo-location not installed — will fall through to RN Geolocation
  }

  if (ExpoLocation) {
    try {
      // Request fine location first
      const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
      if (status !== 'granted') return null;

      const loc = await ExpoLocation.getCurrentPositionAsync({
        accuracy: ExpoLocation.Accuracy.High, // Fine GPS
      });
      return {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        accuracy: loc.coords.accuracy ?? 999,
      };
    } catch {
      // Permission denied or other expo-location error — fall through
    }
  }

  // Bare React Native fallback
  try {
    const Geolocation = require('@react-native-community/geolocation');
    return await new Promise<LiveLocation | null>((resolve) => {
      Geolocation.getCurrentPosition(
        (pos: any) => resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy ?? 999,
        }),
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  } catch {
    return null;
  }
}

/**
 * Derive accuracy level from the horizontal accuracy in metres.
 * < 100m = fine GPS, >= 100m = coarse (network/wifi).
 */
export function accuracyLevel(accuracyMetres: number): AccuracyLevel {
  return accuracyMetres < 100 ? 'FINE' : 'COARSE';
}
