export enum ClockSize {
  Main = 'main',
  Small = 'small',
}

export interface ClockTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TimezoneInfo {
  timezone: string;
  offset: number;
  label: string;
  time: ClockTime;
  date: string;
}

export type CountryOffsetMap = Record<string, number>;
