import React from 'react';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { useTimeFormat } from '../context/TimeFormatContext';

export const HoursFormatSwitch: React.FC = () => {
  const { is24h, toggle } = useTimeFormat();

  return (
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'flex-end' }} spacing={0.5}>
      <Typography variant="caption" sx={{ fontWeight: is24h ? 400 : 700, letterSpacing: '0.1em', color: is24h ? 'text.disabled' : 'text.primary' }}>
        AM/PM
      </Typography>
      <Switch checked={is24h} onChange={toggle} size="small" />
      <Typography variant="caption" sx={{ fontWeight: is24h ? 700 : 400, letterSpacing: '0.1em', color: is24h ? 'text.primary' : 'text.disabled' }}>
        24H
      </Typography>
    </Stack>
  );
};
