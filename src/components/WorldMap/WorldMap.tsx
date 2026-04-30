import React, { useMemo, memo } from 'react';
import Box from '@mui/material/Box';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import { ISO_NUM_TO_ISO_A2 } from '../../constants/countryCodeMap';
import { COUNTRY_OFFSET_MAP } from '../../constants/countryOffsetMap';
import { MapColor } from '../../constants/colors';
import { getTimeInOffset, formatOffset } from '../../utils/time';
import { pad } from '../../utils/pad';
import { offsetToColor } from './offsetToColor';
import { MapLegend } from './MapLegend';
import { EXTERNAL_ROUTES } from '../../config/ExternalRoutes';

interface Props {
  selectedOffset: number;
  onSelectOffset: (offset: number) => void;
}

const WorldMapInner: React.FC<Props> = ({ selectedOffset, onSelectOffset }) => {
  const currentMinute = Math.floor(Date.now() / 60_000);
  const tooltipsByOffset = useMemo(() => {
    void currentMinute;
    const map = new Map<number, string>();
    for (const offset of new Set(Object.values(COUNTRY_OFFSET_MAP))) {
      const t = getTimeInOffset(offset);
      map.set(offset, `${formatOffset(offset)} \u00B7 ${pad(t.hours)}:${pad(t.minutes)}`);
    }
    return map;
  }, [currentMinute]);

  return (
    <Box sx={{ width: '100%' }}>
      <ComposableMap
        projectionConfig={{ scale: 180, center: [0, 0] }}
        style={{ width: '100%', height: 'auto' }}
      >
        <ZoomableGroup zoom={1} minZoom={1} maxZoom={6}>
          <Geographies geography={EXTERNAL_ROUTES.GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const numId: string = geo.id ?? geo.properties?.['id'] ?? '';
                const alpha2 = ISO_NUM_TO_ISO_A2[numId] ?? '';
                const countryOffset = alpha2 ? (COUNTRY_OFFSET_MAP[alpha2] ?? null) : null;
                const isSelected = countryOffset !== null && countryOffset === selectedOffset;
                const fill = countryOffset !== null
                  ? offsetToColor(countryOffset, selectedOffset)
                  : MapColor.Unknown;
                const tooltip = countryOffset !== null ? tooltipsByOffset.get(countryOffset) : null;
                const name = geo.properties?.name ?? '';

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fill}
                    stroke={isSelected ? MapColor.Selected : MapColor.Stroke}
                    strokeWidth={isSelected ? 0.8 : 0.3}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: countryOffset !== null ? MapColor.Hover : MapColor.HoverUnknown, outline: 'none', cursor: 'pointer' },
                      pressed: { outline: 'none' },
                    }}
                    onClick={() => {
                      if (countryOffset !== null) onSelectOffset(countryOffset);
                    }}
                  >
                    <title>
                      {name}
                      {tooltip ? `\n${tooltip}` : ''}
                    </title>
                  </Geography>
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
      <MapLegend selectedOffset={selectedOffset} />
    </Box>
  );
};

export const WorldMap = memo(WorldMapInner);
WorldMap.displayName = 'WorldMap';
