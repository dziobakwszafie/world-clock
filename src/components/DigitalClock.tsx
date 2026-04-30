import React from 'react';
import Typography from '@mui/material/Typography';
import type { TimezoneInfo } from '../types';
import { formatTime } from '../utils/formatTime';
import { useTimeFormat } from '../context/TimeFormatContext';

interface Props {
  info: TimezoneInfo;
}

export const DigitalClock: React.FC<Props> = ({ info }) => {
  const { is24h } = useTimeFormat();
  return (
    <Typography variant="body2" sx={{ letterSpacing: '0.08em' }}>
      {formatTime(info.time.hours, info.time.minutes, info.time.seconds, is24h)}
    </Typography>
  );
};
