import ct from 'countries-and-timezones';
import type { CountryOffsetMap } from '../types';

function getCurrentOffset(tzName: string): number | null {
  try {
    const now = new Date();
    const utcStr = now.toLocaleString('en-US', { timeZone: 'UTC' });
    const tzStr = now.toLocaleString('en-US', { timeZone: tzName });
    const diffMs = new Date(tzStr).getTime() - new Date(utcStr).getTime();
    return Math.round((diffMs / 3_600_000) * 4) / 4;
  } catch {
    return null;
  }
}

function buildCountryOffsetMap(): CountryOffsetMap {
  const map: CountryOffsetMap = {};
  const allCountries = ct.getAllCountries();
  for (const [code, country] of Object.entries(allCountries)) {
    const tzs = country.timezones;
    if (!tzs || tzs.length === 0) continue;
    const offset = getCurrentOffset(tzs[0]);
    if (offset !== null) {
      map[code] = offset;
    }
  }
  return map;
}

export const COUNTRY_OFFSET_MAP: CountryOffsetMap = buildCountryOffsetMap();
