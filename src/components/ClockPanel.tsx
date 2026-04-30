import React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { AnalogClock } from './AnalogClock';
import { DigitalClock } from './DigitalClock';
import { ClockSize, TimezoneInfo } from '../types';
import { useGeoLocation } from '../hooks/useGeoLocation';

interface Props {
  mainInfo: TimezoneInfo;
  prevInfo: TimezoneInfo;
  nextInfo: TimezoneInfo;
  selectedOffset: number;
  onHourDrag: (offset: number) => void;
}

export const ClockPanel: React.FC<Props> = ({ mainInfo, prevInfo, nextInfo, selectedOffset, onHourDrag }) => {
  const geo = useGeoLocation();
  const { date } = mainInfo;

  return (
    <Stack direction="row" spacing={5} sx={{ alignItems: 'center', justifyContent: 'center' }}>
      <Stack
        spacing={0.5}
        sx={{ alignItems: 'center', display: { xs: 'none', sm: 'flex' } }}
      >
        <Typography sx={{ fontSize: '0.825rem' }}>
          -1h
        </Typography>
        <AnalogClock time={prevInfo.time} size={ClockSize.Small} />
        <DigitalClock info={prevInfo} />
        <Typography variant="caption" sx={{ fontSize: '0.62rem', color: 'text.secondary', letterSpacing: '0.1em' }}>
          {prevInfo.label}
        </Typography>
      </Stack>

      <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
        <Typography variant="overline" sx={{ fontSize: '1.125rem', letterSpacing: '0.25em' }} color="primary">
          Current
        </Typography>
        {geo && (
          <Typography
            variant="caption"
            sx={{
              fontSize: '1rem',
              color: 'text.secondary',
              letterSpacing: '0.08em',
              mb: 0.25,
            }}
          >
            {geo.city}, {geo.country}
          </Typography>
        )}
        <Typography variant="caption" sx={{ fontSize: '0.875rem', color: 'text.disabled', letterSpacing: '0.15em', mt: 0.15 }}>
          drag hour hand to change zone
        </Typography>


        <AnalogClock time={mainInfo.time} size={ClockSize.Main} currentOffset={selectedOffset} onHourDrag={onHourDrag} />
        <DigitalClock info={mainInfo} />
        <Typography variant="caption" sx={{ fontSize: '0.82rem', letterSpacing: '0.1em' }} color="primary">
          {mainInfo.label}
        </Typography>

        <Stack sx={{ alignItems: 'center' }} spacing={0.15}>
          <Typography variant="overline" sx={{ fontSize: '0.52rem', letterSpacing: '0.25em', color: 'text.disabled' }}>
            DATE
          </Typography>
          <Typography sx={{ fontSize: '0.88rem', letterSpacing: '0.06em' }} color="primary">
            {date}
          </Typography>
        </Stack>

      </Stack>

      <Stack
        spacing={0.5}
        sx={{ alignItems: 'center', display: { xs: 'none', sm: 'flex' } }}
      >
        <Typography sx={{ fontSize: '0.825rem' }}>
          +1h
        </Typography>
        <AnalogClock time={nextInfo.time} size={ClockSize.Small} />
        <DigitalClock info={nextInfo} />
        <Typography variant="caption" sx={{ fontSize: '0.62rem', color: 'text.secondary', letterSpacing: '0.1em' }}>
          {nextInfo.label}
        </Typography>
      </Stack>
    </Stack>
  );
};
