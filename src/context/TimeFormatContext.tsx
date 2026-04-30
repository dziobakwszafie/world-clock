import React, { createContext, useContext, useState } from 'react';

type TimeFormat = '24h' | '12h';

interface TimeFormatValue {
  is24h: boolean;
  toggle: () => void;
}

const TimeFormatContext = createContext<TimeFormatValue>({
  is24h: true,
  toggle: () => {},
});

export const TimeFormatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [format, setFormat] = useState<TimeFormat>('24h');

  const value: TimeFormatValue = {
    is24h: format === '24h',
    toggle: () => setFormat((f) => (f === '24h' ? '12h' : '24h')),
  };

  return <TimeFormatContext.Provider value={value}>{children}</TimeFormatContext.Provider>;
};

export function useTimeFormat(): TimeFormatValue {
  return useContext(TimeFormatContext);
}
