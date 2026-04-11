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
 * Always requests fine (high) accuracy first.
 * Returns null if the user denies all location access — triggers IP fallback.
 *
 * Fair Use: Only live, real-time device coordinates are passed to the API.
 * Pre-stored or externally-sourced coordinates must NOT be used.
 */
export async function getLiveLocation(): Promise<LiveLocation | null> {
  // Try expo-location first (works in both Expo and bare RN)
  try {
    // Dynamic import so the package works without expo-location installed
    // Use Function constructor to prevent TypeScript from resolving the module statically
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const ExpoLocation = await new Function('m', 'return import(m)')('expo-location');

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
    // expo-location not installed — fall back to React Native Geolocation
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
