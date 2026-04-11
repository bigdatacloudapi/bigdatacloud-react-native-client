import { accuracyLevel } from '../location';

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
