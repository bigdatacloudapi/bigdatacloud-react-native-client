import { accuracyLevel } from '../location';
import type { ReverseGeocodeResponse } from '../types';
import { ADELAIDE_COORDINATES_RESPONSE } from './fixtures';

describe('accuracyLevel', () => {
  it('returns FINE for accuracy < 100m', () => {
    expect(accuracyLevel(10)).toBe('FINE');
    expect(accuracyLevel(50)).toBe('FINE');
    expect(accuracyLevel(99)).toBe('FINE');
  });

  it('returns COARSE for accuracy >= 100m', () => {
    expect(accuracyLevel(100)).toBe('COARSE');
    expect(accuracyLevel(500)).toBe('COARSE');
    expect(accuracyLevel(5000)).toBe('COARSE');
  });
});

describe('AccuracyLevel values', () => {
  it('has the three expected string values', () => {
    const fine: import('../types').AccuracyLevel = 'FINE';
    const coarse: import('../types').AccuracyLevel = 'COARSE';
    const ipBased: import('../types').AccuracyLevel = 'IP_BASED';
    expect(fine).toBe('FINE');
    expect(coarse).toBe('COARSE');
    expect(ipBased).toBe('IP_BASED');
  });
});

describe('ReverseGeocodeResponse type', () => {
  it('matches the actual API shape', () => {
    const response: ReverseGeocodeResponse = ADELAIDE_COORDINATES_RESPONSE;
    expect(response.locality).toBe('Adelaide city centre');
    expect(response.lookupSource).toBe('coordinates');
    expect(response.plusCode).toBe('4QQW3JC2+J7');
  });

  it('allows optional fields', () => {
    const minimal: ReverseGeocodeResponse = {
      latitude: 0,
      longitude: 0,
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
      localityInfo: { administrative: [], informative: [] },
    };
    expect(minimal.postcode).toBeUndefined();
    expect(minimal.plusCode).toBeUndefined();
  });
});
