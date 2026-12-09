import { fetchReverseGeocode } from '../api';
import {
  ADELAIDE_COORDINATES_RESPONSE,
  IP_GEOLOCATION_RESPONSE,
  ERROR_400_INVALID_COORDINATES,
  ERROR_402_BANNED,
} from './fixtures';

// Mock fetch globally
global.fetch = jest.fn();

describe('fetchReverseGeocode', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches with coordinates', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ADELAIDE_COORDINATES_RESPONSE,
    });

    const result = await fetchReverseGeocode(-34.9285, 138.6007, 'en');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en&latitude=-34.92850&longitude=138.60070'
    );
    expect(result).toEqual(ADELAIDE_COORDINATES_RESPONSE);
    expect(result.lookupSource).toBe('coordinates');
    expect(result.locality).toBe('Adelaide city centre');
  });

  it('fetches without coordinates (IP fallback)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => IP_GEOLOCATION_RESPONSE,
    });

    const result = await fetchReverseGeocode(null, null, 'en');

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en'
    );
    expect(result.lookupSource).toBe('ip geolocation');
  });

  it('throws on 400 error', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
      text: async () => JSON.stringify(ERROR_400_INVALID_COORDINATES),
    });

    await expect(
      fetchReverseGeocode(999, 999, 'en')
    ).rejects.toThrow('BigDataCloud API error 400');
  });

  it('throws specific error on 402 (banned)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 402,
      text: async () => JSON.stringify(ERROR_402_BANNED),
    });

    await expect(
      fetchReverseGeocode(-34.9285, 138.6007, 'en')
    ).rejects.toThrow(
      'BigDataCloud API error 402: Your IP has been temporarily banned for violating the Fair Use Policy'
    );
  });

  it('handles ocean points with empty strings', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({
        latitude: 0,
        longitude: -150,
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
      }),
    });

    const result = await fetchReverseGeocode(0, -150, 'en');
    expect(result.city).toBe('');
    expect(result.countryName).toBe('');
  });
});
