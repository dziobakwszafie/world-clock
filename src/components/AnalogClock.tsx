import React, { useRef } from 'react';
import { ClockSize, ClockTime } from '../types';
import { ClockColor } from '../constants/colors';
import { useDragInteraction } from '../hooks/useDragInteraction';

interface Props {
  time: ClockTime;
  size: ClockSize;
  currentOffset?: number;
  onHourDrag?: (newOffset: number) => void;
}

const CFG = {
  [ClockSize.Main]: { dim: 200, r: 88, cx: 100, cy: 100, fontSize: 13, hw: 3, mw: 2, sw: 1.5 },
  [ClockSize.Small]: { dim: 110, r: 48, cx: 55, cy: 55, fontSize: 8, hw: 2.5, mw: 1.5, sw: 1 },
} as const;

function toAngle(fraction: number): number {
  return fraction * Math.PI * 2 - Math.PI / 2;
}

function polarXY(cx: number, cy: number, fraction: number, len: number) {
  const a = toAngle(fraction);
  return { x: cx + Math.cos(a) * len, y: cy + Math.sin(a) * len };
}

export const AnalogClock: React.FC<Props> = ({ time, size, currentOffset = 0, onHourDrag }) => {
  const { dim, r, cx, cy, fontSize, hw, mw, sw } = CFG[size];
  const isMain = size === ClockSize.Main;
  const svgRef = useRef<SVGSVGElement>(null);

  useDragInteraction({
    svgRef,
    dim, cx, cy, r,
    currentOffset,
    onHourDrag: onHourDrag ?? (() => { }),
    enabled: isMain && !!onHourDrag,
  });

  const { hours, minutes, seconds } = time;
  const h12 = hours % 12;

  const secFrac = seconds / 60;
  const minFrac = (minutes + seconds / 60) / 60;
  const hourFrac = (h12 + minutes / 60) / 12;

  const gold = isMain ? ClockColor.Gold : ClockColor.GoldDim;
  const white_ = isMain ? ClockColor.White : ClockColor.WhiteDim;

  const hourTip = polarXY(cx, cy, hourFrac, r * 0.55);
  const hourTail = polarXY(cx, cy, (hourFrac + 0.5) % 1, r * 0.15);
  const minTip = polarXY(cx, cy, minFrac, r * 0.75);
  const minTail = polarXY(cx, cy, (minFrac + 0.5) % 1, r * 0.12);
  const secTip = polarXY(cx, cy, secFrac, r * 0.84);
  const secTail = polarXY(cx, cy, (secFrac + 0.5) % 1, r * 0.18);

  return (
    <svg
      ref={svgRef}
      width={dim} height={dim}
      viewBox={`0 0 ${dim} ${dim}`}
      style={{ cursor: isMain ? 'grab' : 'default', userSelect: 'none', display: 'block' }}
    >
      <circle cx={cx} cy={cy} r={r} fill={ClockColor.Face} stroke={gold} strokeWidth={isMain ? 1.5 : 1} />
      <circle cx={cx} cy={cy} r={r * 0.93} fill="none" stroke={gold} strokeWidth="0.4" strokeOpacity="0.2" />

      {Array.from({ length: 60 }, (_, i) => {
        if (i % 5 === 0) return null;
        const p1 = polarXY(cx, cy, i / 60, r * 0.93);
        const p2 = polarXY(cx, cy, i / 60, r * 0.87);
        return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
          stroke={gold} strokeWidth="0.5" strokeOpacity="0.25" />;
      })}

      {Array.from({ length: 12 }, (_, i) => {
        const num = i === 0 ? 12 : i;
        const frac = i / 12;
        const p1 = polarXY(cx, cy, frac, r * 0.93);
        const p2 = polarXY(cx, cy, frac, r * 0.79);
        const pn = polarXY(cx, cy, frac, r * (isMain ? 0.62 : 0.64));
        return (
          <g key={i}>
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
              stroke={gold} strokeWidth={isMain ? 1.5 : 1} strokeOpacity="0.7" />
            {isMain && (
              <text x={pn.x} y={pn.y} textAnchor="middle" dominantBaseline="central"
                fill={gold} fontSize={fontSize} fontFamily="'Lato', sans-serif" fillOpacity="0.85">
                {num}
              </text>
            )}
          </g>
        );
      })}

      <line x1={hourTail.x} y1={hourTail.y} x2={hourTip.x} y2={hourTip.y}
        stroke={gold} strokeWidth={hw} strokeLinecap="round" />
      <line x1={minTail.x} y1={minTail.y} x2={minTip.x} y2={minTip.y}
        stroke={white_} strokeWidth={mw} strokeLinecap="round" />
      <line x1={secTail.x} y1={secTail.y} x2={secTip.x} y2={secTip.y}
        stroke={gold} strokeWidth={sw} strokeLinecap="round" />

      <circle cx={cx} cy={cy} r={isMain ? 4 : 2.5} fill={gold} />
      <circle cx={cx} cy={cy} r={isMain ? 2 : 1.5} fill={ClockColor.Face} />
    </svg>
  );
};
