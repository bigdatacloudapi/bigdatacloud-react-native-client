# BigDataCloud React Native Client

[![npm](https://img.shields.io/npm/v/@bigdatacloudapi/react-native-client)](https://www.npmjs.com/package/@bigdatacloudapi/react-native-client)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Official React Native client for BigDataCloud's free reverse geocoding API.

**No API key required.** Works with Expo and bare React Native.

**Requirements**: React ≥18, React Native ≥0.76, expo-location ≥17 (optional).

## Installation

```bash
npm install @bigdatacloudapi/react-native-client@1.0.1
```

With Expo (recommended):
```bash
npx expo install expo-location
```

Bare React Native:
```bash
npm install @react-native-community/geolocation
```

## Permissions

**Note:** `useReverseGeocode()` requests location permission when the component mounts. Only render it where prompting the user is appropriate.

### Expo (`app.json`)
```json
{
  "expo": {
    "plugins": [
      ["expo-location", {
        "locationWhenInUsePermission": "Used to show your current location."
      }]
    ]
  }
}
```

### Bare React Native (`AndroidManifest.xml`)
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

### iOS (`Info.plist`)
```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>Used to show your current location.</string>
```

## Quick Start

```tsx
import { useReverseGeocode } from '@bigdatacloudapi/react-native-client';
import { ActivityIndicator, View, Text } from 'react-native';

export default function MyScreen() {
  const { data, loading, error, accuracy } = useReverseGeocode();

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Error: {error.message}</Text>;

  // Always show the accuracy level — never silently present IP-based as GPS
  const label = {
    FINE:     'GPS location',
    COARSE:   'Approximate location',
    IP_BASED: 'IP-based — enable location for better accuracy',
  }[accuracy ?? 'IP_BASED'];

  return (
    <View>
      <Text>{data?.response.city}, {data?.response.countryName}</Text>
      <Text>{label}</Text>
    </View>
  );
}
```

## Location Strategy

1. **FINE (GPS)** — `expo-location` with `Accuracy.High` (or RN Geolocation with `enableHighAccuracy: true`). Always requested first.
2. **COARSE (network/wifi)** — returned automatically when GPS accuracy is reduced.
3. **IP_BASED** — no coordinates available. Server uses caller's IP. Only when all location is denied.

Always surface the `accuracy` value to your users. Never silently present `IP_BASED` results as GPS.

## API

### `useReverseGeocode(localityLanguage?)`

| Return | Type | Description |
|--------|------|-------------|
| `data` | `GeocodeResult \| null` | Response + accuracy level |
| `loading` | `boolean` | True while fetching |
| `error` | `Error \| null` | Any error that occurred |
| `accuracy` | `AccuracyLevel \| null` | `'FINE'`, `'COARSE'`, or `'IP_BASED'` |
| `refresh` | `() => void` | Re-trigger detection |

### Response Fields

The `data.response` object contains:

| Field | Type | Description |
|-------|------|-------------|
| `latitude` | `number` | Latitude used for lookup |
| `longitude` | `number` | Longitude used for lookup |
| `lookupSource` | `string` | `"coordinates"` or `"ip geolocation"` |
| `city` | `string` | City name |
| `locality` | `string` | Locality/neighbourhood |
| `postcode` | `string?` | Postal code (when available) |
| `plusCode` | `string?` | Plus code |
| `principalSubdivision` | `string` | State/province |
| `principalSubdivisionCode` | `string` | State/province code (e.g. `"AU-SA"`) |
| `countryName` | `string` | Country name |
| `countryCode` | `string` | ISO 3166-1 alpha-2 country code |
| `continent` | `string` | Continent name |
| `continentCode` | `string` | Continent code |
| `localityInfo` | `LocalityInfo` | Administrative and informative areas |

### Error Handling

```tsx
const { data, error } = useReverseGeocode();

if (error) {
  if (error.message.includes('402')) {
    // IP banned for Fair Use Policy violation
    console.error('Banned:', error.message);
  } else {
    // Other API error
    console.error('Error:', error.message);
  }
}
```

**HTTP 402** means your IP has been temporarily banned for violating the [Fair Use Policy](https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api). This occurs when:
- Pre-stored or cached coordinates are sent
- Requests originate from a server instead of a device
- The API is used to geocode coordinates you already have

## Fair Use Policy

This library uses BigDataCloud's free client-side reverse geocoding API. They resolve the current device's real-time GPS location only. See the [Fair Use Policy](https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api).

**Client-side use only.** For server-side geocoding or to geocode coordinates you already have, use BigDataCloud's [Reverse Geocoding API](https://www.bigdatacloud.com/docs/reverse-geocoding/reverse-geocode-to-city-api) (includes 50,000 free queries per month) or [official SDKs](https://www.bigdatacloud.com/docs/sdks).

Key rules enforced by this library:
- Requests fresh device location (`maximumAge: 0`)
- Only passes live GPS/network coordinates to the API
- Falls back to IP geolocation when location permission is denied
- Does not cache or store coordinates

## Privacy

Requests to this free endpoint carry no API key, so BigDataCloud cannot link them to any app, website or person. BigDataCloud does not log requests in full; it keeps only limited samples of request data for service monitoring and abuse prevention. See the [BigDataCloud Privacy and Cookie Policy](https://www.bigdatacloud.com/privacy-and-cookie-policy).

The library itself does not log or store coordinates on the device.

## Documentation

- [Free Reverse Geocode to City API](https://www.bigdatacloud.com/docs/api/free-reverse-geocode-to-city-api)
- [Fair Use Policy](https://www.bigdatacloud.com/docs/article/fair-use-policy-for-free-client-side-reverse-geocoding-api)
- [BigDataCloud SDKs](https://www.bigdatacloud.com/docs/sdks)

## License

MIT — see [LICENSE](LICENSE).
