import { pad } from "./pad";

export function formatTime(
  hours: number,
  minutes: number,
  seconds: number,
  is24h: boolean,
): string {
  if (is24h) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  const suffix = hours >= 12 ? "PM" : "AM";
  const hoursFormat = hours % 12 || 12;
  return `${hoursFormat}:${pad(minutes)}:${pad(seconds)} ${suffix}`;
}
