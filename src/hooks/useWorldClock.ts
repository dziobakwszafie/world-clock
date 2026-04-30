import { useState, useEffect, useCallback } from 'react';
import type { TimezoneInfo } from '../types';
import { getTimeInOffset, formatOffset, getDateStringForOffset } from '../utils/time';

function detectLocalOffset(): number {
  return -(new Date().getTimezoneOffset() / 60);
}

export function useWorldClock() {
  const [selectedOffset, setSelectedOffset] = useState<number>(detectLocalOffset);
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const makeInfo = (offset: number): TimezoneInfo => ({
    timezone: offset === detectLocalOffset() ? localTz : '',
    offset,
    label: formatOffset(offset),
    time: getTimeInOffset(offset),
    date: getDateStringForOffset(offset),
  });

  const changeOffset = useCallback((offset: number) => {
    const rounded = Math.round(offset * 4) / 4;
    setSelectedOffset(Math.max(-12, Math.min(14, rounded)));
  }, []);

  return {
    selectedOffset,
    mainInfo: makeInfo(selectedOffset),
    prevInfo: makeInfo(selectedOffset - 1),
    nextInfo: makeInfo(selectedOffset + 1),
    changeOffset,
  };
}
