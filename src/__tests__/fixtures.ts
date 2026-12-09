/**
 * Recorded API fixtures for testing.
 * Tests must NOT hit the live API.
 */

export const ADELAIDE_COORDINATES_RESPONSE = {
  latitude: -34.9285,
  longitude: 138.6007,
  lookupSource: 'coordinates',
  localityLanguageRequested: 'en',
  continent: 'Oceania',
  continentCode: 'OC',
  countryName: 'Australia',
  countryCode: 'AU',
  principalSubdivision: 'South Australia',
  principalSubdivisionCode: 'AU-SA',
  city: 'Adelaide',
  locality: 'Adelaide city centre',
  postcode: '5000',
  plusCode: '4QQW3JC2+J7',
  localityInfo: {
    administrative: [
      {
        name: 'Australia',
        description: 'country in Oceania',
        isoName: 'Australia',
        isoCode: 'AU',
        adminLevel: 0,
        order: 1,
      },
      {
        name: 'South Australia',
        description: 'state of Australia',
        isoName: 'South Australia',
        isoCode: 'AU-SA',
        adminLevel: 4,
        order: 2,
      },
    ],
    informative: [
      {
        name: 'Oceania',
        description: 'continent',
        order: 1,
      },
      {
        name: 'Adelaide city centre',
        description: 'locality',
        order: 2,
      },
    ],
  },
};

export const OCEAN_POINT_RESPONSE = {
  latitude: 0.0,
  longitude: -150.0,
  lookupSource: 'coordinates',
  localityLanguageRequested: 'en',
  continent: '',
  continentCode: '',
  countryName: '',
  countryCode: '',
  principalSubdivision: '',
  principalSubdivisionCode: '',
  city: '',
  locality: '',
  localityInfo: {
    administrative: [],
    informative: [],
  },
};

export const IP_GEOLOCATION_RESPONSE = {
  latitude: 40.7128,
  longitude: -74.006,
  lookupSource: 'ip geolocation',
  localityLanguageRequested: 'en',
  continent: 'North America',
  continentCode: 'NA',
  countryName: 'United States of America',
  countryCode: 'US',
  principalSubdivision: 'New York',
  principalSubdivisionCode: 'US-NY',
  city: 'New York',
  locality: 'Manhattan',
  postcode: '10007',
  localityInfo: {
    administrative: [],
    informative: [],
  },
};

export const ERROR_400_INVALID_COORDINATES = {
  status: 401,
  description: 'invalid coordinates: latitude must be between -90 and 90',
};

export const ERROR_402_BANNED = {
  status: 402,
  description: 'Fair Use Policy violation - IP banned',
};
