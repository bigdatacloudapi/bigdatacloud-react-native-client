# Changelog

All notable changes to `@bigdatacloudapi/react-native-client` will be documented here.

This project follows [Semantic Versioning](https://semver.org/).

---

## [1.1.0] - 2026-12-09

### ⚠️ Peer Dependency Changes

This release raises the minimum peer dependency versions. **npm 7+ will refuse to install this version** if your project uses older versions of these packages:

- **React**: `>=17` → `>=18.0.0`
- **React Native**: `>=0.68` → `>=0.76.0`
- **expo-location** (optional): `>=14` → `>=17.0.0`

If you cannot upgrade, stay on version 1.0.0.

### Fixed
- **Package build**: Added `prepublishOnly` script to build the package before publishing. The 1.0.0 tarball was broken (contained only `src/` while `main` pointed to `dist/index.js`).
- **API field names**: Fixed response types to match the actual API contract:
  - Changed `localityName` to `locality`
  - Removed `isEuropeanUnion` (not returned by the API)
  - Made `postcode`, `plusCode`, `fips`, `csdCode` optional
  - Added `lookupSource` and `localityLanguageRequested` fields
  - Made `adminLevel` optional in `AdministrativeArea` (informative items don't have it)
- **Dynamic import**: Replaced `new Function()` dynamic import of `expo-location` with a static optional `require()` pattern that works with Metro bundler and Expo.
- **Lockfile**: Regenerated `package-lock.json` to fix peer dependency conflicts that prevented `npm ci` from working.
- **Error handling**: Added specific error message for HTTP 402 (Fair Use Policy violation / temporary IP ban) with link to policy.
- **Unmount guard**: Added cleanup to prevent state updates after component unmount in `useReverseGeocode` hook.

### Added
- **Exports map**: Added package.json `exports` field for proper module resolution.
- **Optional peer dependency**: Added `@react-native-community/geolocation` as optional peer dependency for bare React Native users.

### Removed
- **Roaming detection**: Removed `useAmIRoaming()` hook and all roaming-related code per product requirements.

### Changed
- **Package files**: Removed `src/` from published tarball (only `dist/` is needed).
- **Build output**: Changed to CommonJS-only build for better React Native and Metro bundler compatibility. Avoids bundler shims that break optional `require()` calls.
- **Peer dependencies**: Raised to tested versions (React >=18, React Native >=0.76, expo-location >=17). This is a **breaking change** for projects on older versions.
- **README**: Rewritten in Australian English with correct API documentation, Fair Use Policy requirements, and proper error handling examples.
- **Tests**: Added comprehensive unit tests with recorded fixtures. Tests do not hit the live API.

---

## [1.0.0] - 2026-04-11

### Initial Release
- `useReverseGeocode(localityLanguage?)` hook — GPS-first, coarse fallback, IP-based last resort
- `useAmIRoaming()` hook — roaming detection via IP vs SIM country (removed in 1.0.1)
- `AccuracyLevel` — `'FINE' | 'COARSE' | 'IP_BASED'` always exposed to caller
- Works with Expo (`expo-location`) and bare React Native (`@react-native-community/geolocation`)
- Dynamic import of expo-location — library works without it if not installed
- No API key required — uses `api.bigdatacloud.net`
- Full TypeScript types exported
- Fair Use Policy prominently documented — pre-stored coordinates explicitly forbidden
