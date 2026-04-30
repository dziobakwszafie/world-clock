import { getTimeInOffset, formatOffset, getDateStringForOffset } from '../utils/time';

describe('getTimeInOffset', () => {
  it('returns hours, minutes, and seconds', () => {
    const t = getTimeInOffset(0);
    expect(t).toHaveProperty('hours');
    expect(t).toHaveProperty('minutes');
    expect(t).toHaveProperty('seconds');
    expect(t.hours).toBeGreaterThanOrEqual(0);
    expect(t.hours).toBeLessThan(24);
    expect(t.minutes).toBeGreaterThanOrEqual(0);
    expect(t.minutes).toBeLessThan(60);
  });

  it('handles fractional offsets', () => {
    const t = getTimeInOffset(5.5);
    expect(t.hours).toBeGreaterThanOrEqual(0);
    expect(t.hours).toBeLessThan(24);
  });
});

describe('formatOffset', () => {
  it('formats positive integer offsets', () => {
    expect(formatOffset(0)).toBe('UTC+0');
    expect(formatOffset(5)).toBe('UTC+5');
    expect(formatOffset(12)).toBe('UTC+12');
  });

  it('formats negative integer offsets', () => {
    expect(formatOffset(-5)).toBe('UTC-5');
    expect(formatOffset(-12)).toBe('UTC-12');
  });

  it('formats fractional offsets with minutes', () => {
    expect(formatOffset(5.5)).toBe('UTC+5:30');
    expect(formatOffset(-5.5)).toBe('UTC-5:30');
    expect(formatOffset(5.75)).toBe('UTC+5:45');
    expect(formatOffset(-9.5)).toBe('UTC-9:30');
  });
});

describe('getDateStringForOffset', () => {
  it('returns a non-empty date string', () => {
    const d = getDateStringForOffset(0);
    expect(d).toBeTruthy();
    expect(typeof d).toBe('string');
  });

  it('contains a year', () => {
    const d = getDateStringForOffset(0);
    expect(d).toMatch(/\d{4}/);
  });
});
